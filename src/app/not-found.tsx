import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] px-4 text-center">
      <h1 className="text-9xl font-extrabold text-accent/20 mb-4 tracking-tighter">
        404
      </h1>
      <h2 className="text-3xl md:text-4xl font-bold mb-6">Page introuvable</h2>
      <p className="text-foreground/60 max-w-md mb-8">
        Désolé, la page que vous cherchez n&apos;existe pas, a été supprimée ou
        est temporairement indisponible.
      </p>
      <Link
        href="/"
        className="inline-flex items-center gap-2 bg-accent text-white px-6 py-3 rounded-xl font-semibold hover:bg-accent/90 transition-all hover:scale-105 active:scale-95 cursor-pointer"
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="m15 18-6-6 6-6" />
        </svg>
        Retour à l&apos;accueil
      </Link>
    </div>
  );
}
