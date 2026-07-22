import { Link} from "@tanstack/react-router";

export function Footer() {


  return (
    <footer className="_footer">
      <div className="container mx-auto flex  items-center justify-center px-4 w-full text-center">

        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-2"
        >
          <span className="font-normal text-sm">
            © 2026 Project Name. All rights reserved.
          </span>
        </Link>


      </div>
    </footer>
  );
}