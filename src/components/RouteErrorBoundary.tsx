import { isRouteErrorResponse, Link, useRouteError } from "react-router-dom";

const RouteErrorBoundary = () => {
  const error = useRouteError();

  const description = isRouteErrorResponse(error)
    ? `${error.status} ${error.statusText}`
    : "Something went wrong while rendering this page.";

  return (
    <div className="flex min-h-screen items-center justify-center bg-muted px-4">
      <div className="max-w-md rounded-xl border border-border bg-background p-8 text-center shadow-sm">
        <h1 className="mb-3 text-3xl font-bold text-foreground">Page unavailable</h1>
        <p className="mb-6 text-sm text-muted-foreground">{description}</p>
        <Link
          to="/"
          className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
        >
          Return home
        </Link>
      </div>
    </div>
  );
};

export default RouteErrorBoundary;
