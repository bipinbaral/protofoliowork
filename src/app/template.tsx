// Page entrance runs as a CSS animation (see `.page-enter` in globals.css)
// so the page is painted straight away instead of waiting for JavaScript.
// The template remounts on every navigation, which replays the entrance.
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-enter">{children}</div>;
}
