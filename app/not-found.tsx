import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="bg-blueprint-dark flex min-h-[80vh] items-center justify-center px-4 pt-28 pb-20 text-white">
      <div className="max-w-xl text-center">
        <span className="font-mono-tech text-xs tracking-[0.22em] text-[var(--accent)] uppercase">
          ERROR // 404
        </span>
        <h1 className="font-display mt-3 text-[clamp(4.5rem,12vw,8rem)] font-bold leading-none text-white">
          404
        </h1>
        <h2 className="font-display mt-2 text-3xl font-bold uppercase">
          Blueprint Route Not Found
        </h2>
        <p className="mt-4 text-sm leading-relaxed text-neutral-400">
          The requested engineering page or specification route could not be located. Return to the
          Mistri homepage or explore our services directory.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-[var(--accent)] px-7 py-3.5 text-xs font-bold tracking-[0.15em] text-white uppercase hover:bg-[var(--accent-hover)]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Home</span>
          </Link>
          <Link
            href="/services"
            className="inline-flex items-center border border-white/20 px-7 py-3.5 text-xs font-bold tracking-[0.15em] text-white uppercase hover:border-white"
          >
            View Services
          </Link>
        </div>
      </div>
    </section>
  );
}
