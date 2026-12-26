export function PageBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10" aria-hidden="true">
      {/* Grille de fond (voir l'utilitaire `bg-grid` dans globals.css) */}
      <div className="bg-grid absolute inset-0 opacity-[0.15] dark:opacity-[0.2]" />

      {/* Halo bleu en haut à droite (logique : start/end) */}
      <div className="absolute -top-40 -inset-e-40 h-96 w-96 rounded-full bg-accent opacity-20 blur-[100px] dark:opacity-40" />

      {/* Halo bleu en bas à gauche (logique : start/end) */}
      <div className="absolute -bottom-40 -inset-s-40 h-96 w-96 rounded-full bg-accent opacity-10 blur-[100px] dark:opacity-30" />
    </div>
  );
}
