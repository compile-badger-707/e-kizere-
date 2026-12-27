export default function Loading() {
  return (
    <main aria-label="Loading E-Kizere page" className="min-h-[70vh] bg-[#F5FFFE] px-5 py-12">
      <div className="mx-auto max-w-6xl animate-pulse">
        <div className="h-4 w-36 rounded-full bg-[#D1F4F2]" />
        <div className="mt-5 h-12 max-w-xl rounded-2xl bg-[#D1F4F2]" />
        <div className="mt-4 h-5 max-w-2xl rounded-full bg-[#D1F4F2]/80" />
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          <div className="h-72 rounded-[2rem] bg-[#D1F4F2]/70" />
          <div className="h-72 rounded-[2rem] bg-[#D1F4F2]/50" />
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          <div className="h-36 rounded-2xl bg-[#D1F4F2]/60" />
          <div className="h-36 rounded-2xl bg-[#D1F4F2]/60" />
          <div className="h-36 rounded-2xl bg-[#D1F4F2]/60" />
        </div>
      </div>
    </main>
  );
}
