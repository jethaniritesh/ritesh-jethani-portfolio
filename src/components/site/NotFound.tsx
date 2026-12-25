import { Link } from "@tanstack/react-router";

import { btn } from "./ui";

export function NotFound() {
  return (
    <div className="container-page flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <p className="font-heading text-7xl font-bold text-primary">404</p>
      <h1 className="mt-4 text-2xl font-semibold">Page not found</h1>
      <p className="mt-2 max-w-md text-sm">
        The page you're looking for doesn't exist or has been moved.
      </p>
      <Link to="/" className={btn({ className: "mt-6" })}>
        Go home
      </Link>
    </div>
  );
}
