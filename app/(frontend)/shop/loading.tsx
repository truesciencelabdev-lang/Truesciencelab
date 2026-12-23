export default function ShopLoading() {
  return (
    <div className="min-h-screen bg-[#FAFBFD] -mt-[68px] sm:-mt-[84px] pt-[176px] sm:pt-[210px]" aria-busy="true">
      <div className="animate-pulse">
        <div className="max-w-[1392px] mx-auto px-4 sm:px-6">
          <div className="h-10 w-1/2 sm:w-1/3 rounded-xl bg-slate-200 mb-4" />
          <div className="h-5 w-2/3 sm:w-1/2 rounded-lg bg-slate-100 mb-10" />
          <div className="h-14 rounded-2xl bg-slate-100 mb-10" />
          <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-6 pb-14">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="trl-card rounded-2xl p-3">
                <div className="aspect-square rounded-xl bg-slate-100 mb-4" />
                <div className="h-4 w-3/4 rounded bg-slate-100 mb-2" />
                <div className="h-4 w-1/3 rounded bg-slate-100" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
