export default function ProductLoading() {
  return (
    <div className="min-h-screen bg-[#FAFBFD] -mt-[68px] sm:-mt-[84px] pt-[176px] sm:pt-[210px] px-4 sm:px-6" aria-busy="true">
      <div className="max-w-[1392px] mx-auto animate-pulse">
        <div className="grid md:grid-cols-2 gap-10 lg:gap-14">
          <div className="aspect-square rounded-2xl sm:rounded-[28px] bg-slate-100 border border-trl-black/[0.06]" />
          <div className="flex flex-col gap-5 pt-2">
            <div className="h-6 w-1/3 rounded-full bg-slate-100" />
            <div className="h-12 w-3/4 rounded-2xl bg-slate-100" />
            <div className="h-8 w-1/4 rounded-xl bg-slate-100" />
            <div className="h-20 rounded-2xl bg-slate-100" />
            <div className="h-12 w-full rounded-full bg-slate-100" />
          </div>
        </div>
      </div>
    </div>
  );
}
