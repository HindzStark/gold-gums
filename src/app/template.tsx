/**
 * Route transition: an oxblood sheet and a dark sheet sweep off upward while the new page rises in.
 * Pure CSS (see globals.css) so it plays even before JavaScript hydrates and never blocks content.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <>
      <div aria-hidden className="route-sheet route-sheet--ember" />
      <div aria-hidden className="route-sheet route-sheet--bark" />
      <div className="route-enter">{children}</div>
    </>
  );
}
