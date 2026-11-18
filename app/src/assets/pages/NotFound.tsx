import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-4 p-4 text-center">
      <h1 className="text-3xl font-bold">Page not found</h1>
      <p>The page you're looking for doesn't exist or has moved.</p>
      <Link
        to="/"
        className="bg-(--cl-base-dark) text-(--cl-white) px-4 py-2 rounded"
      >
        Go to Home
      </Link>
    </div>
  );
}

export default NotFound;
