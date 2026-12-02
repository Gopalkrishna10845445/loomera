import { Product } from "@/types";
import {
  getCampaignByCode,
  validateCampaignRecord,
  ValidatedCampaign,
} from "./campaign-service";
import { getProductsFromDb } from "@/lib/products";

export type CampaignPageState =
  | {
      status: "ready";
      requestedCode: string;
      campaign: ValidatedCampaign;
      products: Product[];
      productsUnavailable: boolean;
    }
  | {
      status: "not_found" | "inactive" | "expired" | "invalid" | "db_error";
      requestedCode: string;
      campaign: null;
      products: [];
      productsUnavailable: boolean;
    };

export interface CampaignLoaderDeps {
  fetchCampaignByCode?: (code: string) => Promise<unknown>;
  fetchProducts?: (opts: { limit: number }) => Promise<Product[]>;
  now?: Date;
}

function normalizeCampaignCode(rawCode: unknown): string {
  if (typeof rawCode !== "string") return "";
  let decoded = rawCode;
  try {
    decoded = decodeURIComponent(rawCode);
  } catch {
    decoded = rawCode;
  }
  return decoded.trim().toUpperCase().slice(0, 64);
}

function isValidProductItem(item: unknown): item is Product {
  if (!item || typeof item !== "object") return false;
  const p = item as Partial<Product>;
  return (
    typeof p.id === "string" &&
    p.id.trim().length > 0 &&
    typeof p.title === "string" &&
    p.title.trim().length > 0 &&
    typeof p.price === "number" &&
    Number.isFinite(p.price) &&
    typeof p.image === "string" &&
    p.image.trim().length > 0 &&
    Array.isArray(p.sizes) &&
    Array.isArray(p.swatches)
  );
}

/**
 * Resolves and validates campaign + eligible product state without throwing.
 * Never fabricates fake campaign products or suppresses real errors silently.
 */
export async function resolveCampaignPageState(
  rawCode: unknown,
  deps: CampaignLoaderDeps = {}
): Promise<CampaignPageState> {
  const requestedCode = normalizeCampaignCode(rawCode);
  if (!requestedCode) {
    return {
      status: "not_found",
      requestedCode: "",
      campaign: null,
      products: [],
      productsUnavailable: false,
    };
  }

  const fetchCampaignByCode = deps.fetchCampaignByCode ?? getCampaignByCode;
  const fetchProducts = deps.fetchProducts ?? getProductsFromDb;
  const now = deps.now ?? new Date();

  let rawCampaign: unknown = null;
  try {
    rawCampaign = await fetchCampaignByCode(requestedCode);
  } catch (error) {
    console.error("[LOOMERA CampaignPage] Failed to load campaign from database:", {
      requestedCode,
      message: error instanceof Error ? error.message : "Unknown database error",
    });
    return {
      status: "db_error",
      requestedCode,
      campaign: null,
      products: [],
      productsUnavailable: true,
    };
  }

  const validation = validateCampaignRecord(rawCampaign, now);
  if (!validation.valid) {
    if (validation.reason === "invalid") {
      console.error("[LOOMERA CampaignPage] Invalid or incomplete campaign record:", {
        requestedCode,
      });
    }
    const status = validation.reason === "missing" ? "not_found" : validation.reason;
    return {
      status,
      requestedCode,
      campaign: null,
      products: [],
      productsUnavailable: false,
    };
  }

  let products: Product[] = [];
  let productsUnavailable = false;
  try {
    const rawProducts = await fetchProducts({ limit: 12 });
    if (Array.isArray(rawProducts)) {
      products = rawProducts.filter(isValidProductItem);
    } else {
      console.error("[LOOMERA CampaignPage] Invalid products response type:", {
        requestedCode,
        receivedType: typeof rawProducts,
      });
      productsUnavailable = true;
    }
  } catch (error) {
    console.error("[LOOMERA CampaignPage] Failed to load campaign products:", {
      requestedCode,
      message: error instanceof Error ? error.message : "Unknown database error",
    });
    productsUnavailable = true;
  }

  return {
    status: "ready",
    requestedCode,
    campaign: validation.campaign,
    products,
    productsUnavailable,
  };
}
