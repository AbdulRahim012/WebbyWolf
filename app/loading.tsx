export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-white">
      <div className="flex flex-col items-center">
        <div className="h-16 w-16 border-4 border-[#1959AC] border-t-transparent rounded-full animate-spin mb-4" />
        <p className="text-[#222222]">Loading...</p>
      </div>
    </div>
  );
}

