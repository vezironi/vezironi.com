const GRADIENTS = [
  "linear-gradient(to bottom, #6366f1, #2563eb)",
  "linear-gradient(to bottom, #34d399, #059669)",
  "linear-gradient(to bottom, #fbbf24, #d97706)",
  "linear-gradient(to bottom, #fb7185, #e11d48)",
  "linear-gradient(to bottom, #38bdf8, #0284c7)",
  "linear-gradient(to bottom, #a78bfa, #7c3aed)",
];

/** A glossy letter tile in front of a project name; the colour follows the list position. */
export function Badge({ name, index }: { name: string; index: number }) {
  return (
    <span aria-hidden className="badge" style={{ backgroundImage: GRADIENTS[index % GRADIENTS.length] }}>
      {name.trim().charAt(0).toLocaleUpperCase()}
    </span>
  );
}

export function hostname(url: string) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}
