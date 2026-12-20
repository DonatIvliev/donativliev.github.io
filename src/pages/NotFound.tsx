import { Link } from "react-router-dom";

const NotFound = () => (
  <main className="flex min-h-screen items-center">
    <div className="wrap">
      <p className="t-label">Page not found</p>
      <h1 className="t-h2 mt-3 max-w-[18ch]">This page is not on the map.</h1>
      <p className="mt-4 max-w-[48ch] t-muted">The address may be old or mistyped. Everything on this site is on the home page.</p>
      <Link to="/" className="btn btn-primary mt-8">
        Go to the home page
      </Link>
    </div>
  </main>
);

export default NotFound;
