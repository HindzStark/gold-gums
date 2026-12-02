import { manufactured } from "@/lib/data";

/**
 * Corrugated board running off the line: printed top liner, fluting with adhesive at every tip,
 * bottom liner. All one sheet, so it moves as one. Styles are in globals.css.
 */
export default function ProductBoard() {
  return (
    <section aria-label="Products we manufacture" className="board py-12 md:py-16">
      <div className="board-track">
        {[0, 1].map((copy) => (
          <div key={copy} className="shrink-0" aria-hidden={copy === 1}>
            <ul className="flex bg-cream-300 py-5 md:py-7">
              {manufactured.map((m) => (
                <li
                  key={m}
                  className="whitespace-nowrap pr-12 font-sans text-xl font-medium tracking-tight text-bark-900 md:pr-20 md:text-3xl"
                >
                  {m}
                </li>
              ))}
            </ul>
            <div className="board-flute" />
            <div className="h-3 bg-cream-300 md:h-4" />
          </div>
        ))}
      </div>
    </section>
  );
}
