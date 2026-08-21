import { Link } from "react-router-dom";

function Home() {
    return (
        <section className="mx-auto flex min-h-[85vh] max-w-6xl flex-col items-center justify-center px-6 text-center">

            <p className="mb-4 rounded-full border px-4 py-2 text-sm text-gray-600">
                AI Powered Event Planning
            </p>

            <h1 className="max-w-3xl text-5xl font-bold leading-tight">
                Plan memorable dates,
                meetups and events
                with AI.
            </h1>

            <p className="mt-6 max-w-2xl text-lg text-gray-600">
                Tell us your budget, location and occasion.
                Meetly searches real places and creates
                a personalized itinerary in seconds.
            </p>

            <Link
                to="/planner"
                className="mt-10 rounded-xl bg-black px-8 py-4 text-lg text-white transition hover:scale-105"
            >
                Start Planning
            </Link>

        </section>
    );
}

export default Home;