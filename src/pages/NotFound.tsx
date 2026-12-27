import { Link } from "react-router";
import { Buddy } from "../components/Buddy";

export function NotFound() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
      <title>Page not found | 1up Engineering</title>
      <Buddy className="h-28 w-24 rotate-180" />
      <h1 className="mt-8 text-4xl sm:text-6xl">This level doesn't exist</h1>
      <p className="mt-4 text-lg">The link may be old or mistyped.</p>
      <Link to="/" className="key key-sun mt-8">Back to the start</Link>
    </div>
  );
}
