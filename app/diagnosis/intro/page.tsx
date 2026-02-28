import Link from "next/link";
import { loadMeta, loadGlossary } from "@/lib/diagnosis/loader";

export default async function IntroPage() {
  const [meta, glossary] = await Promise.all([loadMeta(), loadGlossary()]);
  return (
    <div className="flex min-h-screen flex-col bg-white px-4 py-8">
      <main className="mx-auto w-full max-w-2xl">
        <h1 className="text-2xl font-bold text-black">{meta.title}</h1>
        <p className="mt-4 text-black">{meta.introDetail ?? meta.description}</p>
        {meta.estimatedTime && (
          <p className="mt-2 text-sm text-black">
            {meta.estimatedTime} / {meta.questionCount}
          </p>
        )}
        {glossary.length > 0 && (
          <div className="mt-8 space-y-4">
            <h2 className="text-lg font-semibold text-black">用語</h2>
            <ul className="space-y-3">
              {glossary.map((g) => (
                <li
                  key={g.id}
                  className="rounded-lg border-2 border-[#d4d4d4] bg-white p-4"
                >
                  <span className="font-medium text-black">{g.label}</span>
                  <p className="mt-1 text-sm text-black">{g.description}</p>
                </li>
              ))}
            </ul>
          </div>
        )}
        <div className="mt-12 flex flex-col gap-3">
          <Link
            href="/diagnosis/question/0"
            className="rounded-lg bg-[#CAE5CD] px-6 py-3 text-center font-medium text-black transition-colors hover:bg-[#b8ddbc]"
          >
            診断を開始する
          </Link>
        </div>
      </main>
    </div>
  );
}
