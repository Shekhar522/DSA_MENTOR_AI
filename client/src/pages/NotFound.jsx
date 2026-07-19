import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="h-screen bg-slate-950 flex flex-col items-center justify-center text-white">
      <h1 className="text-7xl font-bold">404</h1>

      <p className="text-slate-400 mt-3">
        Page Not Found
      </p>

      <Link
        to="/"
        className="mt-8 bg-blue-600 px-6 py-3 rounded-xl"
      >
        Go Home
      </Link>
    </div>
  );
};

export default NotFound;