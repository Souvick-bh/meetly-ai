import { Link } from "react-router-dom";

function Navbar() {
    return (
        <nav className="border-b bg-white">
            <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">

                <Link
                    to="/"
                    className="text-2xl font-bold tracking-tight"
                >
                    Meetly
                </Link>

                <Link
                    to="/planner"
                    className="rounded-lg bg-black px-5 py-2 text-white transition hover:opacity-90"
                >
                    Plan Event
                </Link>

            </div>
        </nav>
    );
}

export default Navbar;