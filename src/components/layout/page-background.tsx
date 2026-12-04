export function PageBackground() {
  return (
    <div className="fixed inset-0 -z-10 pointer-events-none" aria-hidden="true">
      {/* Grille de fond */}
      <div
        className="absolute inset-0 opacity-[0.15] dark:opacity-[0.2]"
        style={{
          backgroundImage: `
            linear-gradient(to right, var(--accent) 1px, transparent 1px),
            linear-gradient(to bottom, var(--accent) 1px, transparent 1px)
          `,
          backgroundSize: "40px 40px",
          maskImage:
            "radial-gradient(ellipse at center, black 40%, transparent 80%)",
          WebkitMaskImage:
            "radial-gradient(ellipse at center, black 40%, transparent 80%)",
        }}
      />
      {/* Halo bleu en haut à droite */}
      <div
        className="absolute -top-40 -right-40 h-96 w-96 rounded-full opacity-20 blur-[100px] dark:opacity-40"
        style={{ backgroundColor: "var(--accent)" }}
      />
      {/* Halo bleu en bas à gauche */}
      <div
        className="absolute -bottom-40 -left-40 h-96 w-96 rounded-full opacity-10 blur-[100px] dark:opacity-30"
        style={{ backgroundColor: "var(--accent)" }}
      />
    </div>
  );
}
