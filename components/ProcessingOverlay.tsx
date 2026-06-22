'use client';

export function ProcessingOverlay({
  message = 'Processing your image...',
}: {
  message?: string;
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <div className="bg-[#202025] border border-white/10 rounded-2xl p-8 flex flex-col items-center gap-3 max-w-sm w-full mx-4">
        <div className="w-10 h-10 border-2 border-[#f19a3e] border-t-transparent rounded-full animate-spin" />
        <p className="text-sm text-[#a1a1aa]">{message}</p>
      </div>
    </div>
  );
}
