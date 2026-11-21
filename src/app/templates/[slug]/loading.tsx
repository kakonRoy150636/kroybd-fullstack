export default function TemplateLoading() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-20">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 h-[500px] bg-white/10 rounded-3xl animate-pulse" />
        <div className="lg:col-span-5 space-y-6">
          <div className="h-20 bg-white/10 rounded-2xl animate-pulse" />
          <div className="h-12 bg-white/10 rounded-xl animate-pulse" />
          <div className="h-6 bg-white/10 rounded animate-pulse" />
          <div className="h-6 bg-white/10 rounded animate-pulse" />
          <div className="h-6 bg-white/10 rounded animate-pulse" />
        </div>
      </div>
    </div>
  );
}
