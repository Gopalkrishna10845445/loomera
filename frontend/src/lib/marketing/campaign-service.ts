/**
 * LOOMERA — Marketing & Customer Acquisition Service
 * Manages promotional banners, editorial campaigns, and referral tracking.
 */

import { eq, desc, and, sql } from "drizzle-orm";
import { db } from "@/db";
import { marketingCampaigns } from "@/db/schema";
import { recordAdminAuditLog } from "@/lib/admin/audit";

export interface CreateCampaignInput {
  name: string;
  code: string;
  headline: string;
  bannerText: string;
  ctaText: string;
  ctaLink: string;
  startsAt?: Date;
  endsAt?: Date;
  isActive?: boolean;
}

/**
 * Retrieves currently active campaigns within their scheduled flight dates.
 */
export async function getActiveCampaigns() {
  const now = new Date();

  const active = await db
    .select()
    .from(marketingCampaigns)
    .where(
      and(
        eq(marketingCampaigns.isActive, true),
        sql`${marketingCampaigns.startsAt} <= ${now}`,
        sql`(${marketingCampaigns.endsAt} IS NULL OR ${marketingCampaigns.endsAt} >= ${now})`
      )
    )
    .orderBy(desc(marketingCampaigns.createdAt));

  return active;
}

/**
 * Retrieves a single campaign by unique campaign code (case-insensitive).
 * Validates input and logs sanitized database errors before rethrowing so
 * callers can distinguish missing campaigns from database outages.
 */
export async function getCampaignByCode(code: string) {
  if (typeof code !== "string") {
    return null;
  }

  const clean = code.trim().toUpperCase();
  if (!clean) {
    return null;
  }

  try {
    const [campaign] = await db
      .select()
      .from(marketingCampaigns)
      .where(eq(marketingCampaigns.code, clean));

    return campaign || null;
  } catch (error) {
    console.error("[LOOMERA Campaign] Database query failed in getCampaignByCode:", {
      campaignCode: clean,
      message: error instanceof Error ? error.message : "Unknown database error",
      code:
        typeof error === "object" && error !== null && "code" in error
          ? String((error as { code?: unknown }).code)
          : undefined,
    });
    throw error;
  }
}

export interface ValidatedCampaign {
  id: string;
  name: string;
  code: string;
  headline: string;
  bannerText: string;
  ctaText: string;
  ctaLink: string;
  startsAt: Date | null;
  endsAt: Date | null;
  isActive: boolean;
}

export type CampaignValidationResult =
  | { valid: true; campaign: ValidatedCampaign }
  | { valid: false; reason: "missing" | "invalid" | "inactive" | "expired" };

function toValidDate(value: unknown): Date | null {
  if (value === null || value === undefined) return null;
  const date = value instanceof Date ? value : new Date(String(value));
  return Number.isNaN(date.getTime()) ? null : date;
}

/**
 * Validates that a campaign database record has all required display fields
 * and is currently active within its scheduled window.
 */
export function validateCampaignRecord(
  raw: unknown,
  now: Date = new Date()
): CampaignValidationResult {
  if (!raw || typeof raw !== "object") {
    return { valid: false, reason: "missing" };
  }

  const rec = raw as Record<string, unknown>;

  const id = typeof rec.id === "string" ? rec.id.trim() : "";
  const name = typeof rec.name === "string" ? rec.name.trim() : "";
  const code = typeof rec.code === "string" ? rec.code.trim().toUpperCase() : "";
  const headline = typeof rec.headline === "string" ? rec.headline.trim() : "";
  const bannerText = typeof rec.bannerText === "string" ? rec.bannerText.trim() : "";
  const ctaText =
    typeof rec.ctaText === "string" && rec.ctaText.trim().length > 0
      ? rec.ctaText.trim()
      : "Explore Collection";
  const rawCtaLink = typeof rec.ctaLink === "string" ? rec.ctaLink.trim() : "";
  const ctaLink = rawCtaLink.startsWith("/") ? rawCtaLink : "/collections/men";

  if (!id || !name || !code || !headline || !bannerText) {
    return { valid: false, reason: "invalid" };
  }

  if (typeof rec.isActive !== "boolean") {
    return { valid: false, reason: "invalid" };
  }

  if (!rec.isActive) {
    return { valid: false, reason: "inactive" };
  }

  const startsAt = toValidDate(rec.startsAt);
  const endsAt = toValidDate(rec.endsAt);

  if (rec.startsAt !== undefined && rec.startsAt !== null && !startsAt) {
    return { valid: false, reason: "invalid" };
  }
  if (rec.endsAt !== undefined && rec.endsAt !== null && !endsAt) {
    return { valid: false, reason: "invalid" };
  }

  if (startsAt && startsAt.getTime() > now.getTime()) {
    return { valid: false, reason: "inactive" };
  }

  if (endsAt && endsAt.getTime() < now.getTime()) {
    return { valid: false, reason: "expired" };
  }

  return {
    valid: true,
    campaign: {
      id,
      name,
      code,
      headline,
      bannerText,
      ctaText,
      ctaLink,
      startsAt,
      endsAt,
      isActive: rec.isActive,
    },
  };
}

/**
 * Increments campaign impression counter atomically.
 */
export async function recordCampaignImpression(campaignId: string) {
  await db
    .update(marketingCampaigns)
    .set({
      impressions: sql`${marketingCampaigns.impressions} + 1`,
      updatedAt: new Date(),
    })
    .where(eq(marketingCampaigns.id, campaignId));
}

/**
 * Increments campaign click counter atomically.
 */
export async function recordCampaignClick(campaignId: string) {
  await db
    .update(marketingCampaigns)
    .set({
      clicks: sql`${marketingCampaigns.clicks} + 1`,
      updatedAt: new Date(),
    })
    .where(eq(marketingCampaigns.id, campaignId));
}

/**
 * Admin: creates a new marketing campaign.
 */
export async function createAdminCampaign(params: {
  input: CreateCampaignInput;
  adminId: string;
  ipAddress?: string | null;
}) {
  const { input, adminId, ipAddress } = params;
  const cleanCode = input.code.trim().toUpperCase();

  const [campaign] = await db
    .insert(marketingCampaigns)
    .values({
      name: input.name.trim(),
      code: cleanCode,
      headline: input.headline.trim(),
      bannerText: input.bannerText.trim(),
      ctaText: input.ctaText.trim(),
      ctaLink: input.ctaLink.trim(),
      startsAt: input.startsAt || new Date(),
      endsAt: input.endsAt || null,
      isActive: input.isActive ?? true,
    })
    .returning();

  await recordAdminAuditLog({
    adminId,
    action: "MARKETING_CAMPAIGN_CREATED",
    resourceType: "CAMPAIGN",
    resourceId: campaign.id,
    previousState: null,
    newState: { name: campaign.name, code: cleanCode },
    ipAddress,
  });

  return campaign;
}

/**
 * Admin: retrieves all marketing campaigns with click-through metrics.
 */
export async function getAdminCampaigns() {
  const campaigns = await db
    .select()
    .from(marketingCampaigns)
    .orderBy(desc(marketingCampaigns.createdAt));

  return campaigns.map((c) => ({
    ...c,
    ctrPercent: c.impressions > 0 ? Number(((c.clicks / c.impressions) * 100).toFixed(2)) : 0,
  }));
}

/**
 * Admin: updates an existing marketing campaign.
 */
export async function updateAdminCampaign(params: {
  campaignId: string;
  updates: Partial<CreateCampaignInput>;
  adminId: string;
  ipAddress?: string | null;
}) {
  const { campaignId, updates, adminId, ipAddress } = params;

  const [existing] = await db
    .select()
    .from(marketingCampaigns)
    .where(eq(marketingCampaigns.id, campaignId));

  if (!existing) {
    throw new Error(`Campaign with ID ${campaignId} not found`);
  }

  const patch: Partial<typeof marketingCampaigns.$inferInsert> = { updatedAt: new Date() };
  if (updates.name !== undefined) patch.name = updates.name.trim();
  if (updates.headline !== undefined) patch.headline = updates.headline.trim();
  if (updates.bannerText !== undefined) patch.bannerText = updates.bannerText.trim();
  if (updates.ctaText !== undefined) patch.ctaText = updates.ctaText.trim();
  if (updates.ctaLink !== undefined) patch.ctaLink = updates.ctaLink.trim();
  if (updates.startsAt !== undefined) patch.startsAt = updates.startsAt;
  if (updates.endsAt !== undefined) patch.endsAt = updates.endsAt;
  if (updates.isActive !== undefined) patch.isActive = updates.isActive;

  const [updated] = await db
    .update(marketingCampaigns)
    .set(patch)
    .where(eq(marketingCampaigns.id, campaignId))
    .returning();

  await recordAdminAuditLog({
    adminId,
    action: "MARKETING_CAMPAIGN_UPDATED",
    resourceType: "CAMPAIGN",
    resourceId: campaignId,
    previousState: { isActive: existing.isActive, headline: existing.headline },
    newState: { isActive: updated.isActive, headline: updated.headline },
    ipAddress,
  });

  return updated;
}

/**
 * Admin: permanently deletes or deactivates a campaign.
 */
export async function deleteAdminCampaign(params: {
  campaignId: string;
  adminId: string;
  ipAddress?: string | null;
}) {
  const { campaignId, adminId, ipAddress } = params;

  const [deleted] = await db
    .delete(marketingCampaigns)
    .where(eq(marketingCampaigns.id, campaignId))
    .returning();

  if (deleted) {
    await recordAdminAuditLog({
      adminId,
      action: "MARKETING_CAMPAIGN_DELETED",
      resourceType: "CAMPAIGN",
      resourceId: campaignId,
      previousState: { code: deleted.code, name: deleted.name },
      newState: null,
      ipAddress,
    });
  }

  return deleted || null;
}
