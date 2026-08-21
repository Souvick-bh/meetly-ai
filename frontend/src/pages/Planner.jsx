import { useState } from "react";

import PlannerForm from "../components/PlannerForm";
import Loading from "../components/Loading";

import { generatePlan } from "../api/planner";

function Planner() {

    const [loading, setLoading] = useState(false);

    const [result, setResult] = useState("");

    const [error, setError] = useState("");

    async function handleGenerate(data) {

        try {

            setLoading(true);

            setError("");

            setResult("");

            const response = await generatePlan(data);

            setResult(response.plan);

        } catch (err) {

            console.error(err);

            setError(
                err.response?.data?.message ||
                "Something went wrong."
            );

        } finally {

            setLoading(false);

        }

    }

    return (

        <div className="mx-auto max-w-6xl px-6 py-12">

            <h1 className="mb-8 text-4xl font-bold">
                AI Planner
            </h1>

            <div className="grid gap-8 lg:grid-cols-2">

                <div className="rounded-xl border bg-white p-6">

                    <PlannerForm
                        onSubmit={handleGenerate}
                        loading={loading}
                    />

                </div>

                <div className="rounded-xl border bg-white p-6">

                    {loading && <Loading />}

                    {error && (
                        <div className="rounded-lg bg-red-50 p-4 text-red-600">
                            {error}
                        </div>
                    )}

                    {!loading && !error && !result && (

                        <p className="text-gray-500">
                            Your generated itinerary will appear here.
                        </p>

                    )}

                    {result && (

                        <pre className="whitespace-pre-wrap leading-7">
                            {result}
                        </pre>

                    )}

                </div>

            </div>

        </div>

    );

}

export default Planner;