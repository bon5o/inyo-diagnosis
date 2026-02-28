import Link from "next/link";
import { loadMeta } from "@/lib/diagnosis/loader";

export default async function Home() {
  const meta = await loadMeta();
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-white px-4">
      <main className="w-full max-w-lg rounded-2xl border-2 border-[#d4d4d4] bg-white p-8">
        <h1 className="text-2xl font-bold text-black">{meta.title}</h1>
        <p className="mt-4 text-black">{meta.description}</p>
        <div className="mt-8 flex flex-col gap-3">
          <Link
            href="/diagnosis"
            className="rounded-lg bg-[#CAE5CD] px-6 py-3 text-center font-medium text-black transition-colors hover:bg-[#b8ddbc]"
          >
            診断を始める
          </Link>
        </div>
      </main>
    </div>
  );
}
