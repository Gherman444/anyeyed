export default function PageLoader() {
  return (
    <div className="fixed inset-0 bg-[#0e0e0e] flex items-center justify-center z-[10000]">
      <div className="w-32 h-[2px] bg-[#222] overflow-hidden rounded-full">
        <div className="h-full bg-[#FFCC00] animate-[loader_1s_ease-in-out_infinite]" />
      </div>
    </div>
  );
}
