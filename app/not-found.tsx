import Link from "next/link";
import { Monograma } from "./components/ui";

export default function NaoEncontrada() {
  return (
    <main className="grid min-h-screen place-items-center bg-petroleo px-4 text-center text-linho">
      <div>
        <Monograma className="mx-auto h-16 w-16" />
        <h1 className="mt-8 font-title text-5xl font-medium">Este caminho não leva ao vale.</h1>
        <p className="mt-4 text-linho/70">A página que você procurou não existe ou mudou de lugar.</p>
        <Link href="/" className="mt-10 inline-flex min-h-12 items-center rounded-[2px] bg-ouro px-6 text-[0.82rem] font-medium uppercase tracking-[0.18em] text-petroleo">
          Voltar ao início
        </Link>
      </div>
    </main>
  );
}
