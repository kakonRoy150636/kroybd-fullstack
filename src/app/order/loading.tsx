export default function OrderLoading() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-20 text-center">
      <div className="animate-pulse flex flex-col items-center gap-4">
        <div className="w-1/2 h-8 bg-white/10 rounded-lg"></div>
        <div className="w-full h-[400px] bg-white/5 rounded-3xl animate-pulse"></div>
      </div>
    </div>
  );
}
