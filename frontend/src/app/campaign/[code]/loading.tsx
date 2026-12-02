export default function CampaignLoading() {
  return (
    <div className="min-h-screen bg-[#ECEBE6] flex flex-col">
      <div className="h-8 bg-[#0E0E0E]" />
      <div className="h-[72px] bg-[#ECEBE6] border-b border-[#D6D5D0]" />

      <div className="bg-[#2D2D2D] py-16 sm:py-20 px-4 sm:px-8 border-b border-[#D6D5D0]">
        <div className="max-w-4xl mx-auto flex flex-col items-center gap-4">
          <div className="h-6 w-48 bg-white/15" />
          <div className="h-12 w-3/4 max-w-xl bg-white/15" />
          <div className="h-4 w-2/3 max-w-lg bg-white/10" />
        </div>
      </div>

      <div className="max-w-[1440px] w-full mx-auto px-4 sm:px-8 py-14 bg-white flex-1">
        <div className="h-8 w-56 bg-[#F4F3EF] mb-8" />
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="border border-[#D6D5D0] bg-white">
              <div className="aspect-[3/4] bg-[#E2E1DC]" />
              <div className="p-4 space-y-2">
                <div className="h-3 w-20 bg-[#F4F3EF]" />
                <div className="h-4 w-3/4 bg-[#F4F3EF]" />
                <div className="h-4 w-16 bg-[#F4F3EF]" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
