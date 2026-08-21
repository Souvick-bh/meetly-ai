import { useState } from "react";

function PlannerForm({ onSubmit, loading }) {
    const [form, setForm] = useState({
        occasion: "",
        location: "",
        budget: "",
        preferences: "",
    });

    const [errors, setErrors] = useState({});

    function handleChange(e) {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    }

    function validate() {
        const newErrors = {};

        if (!form.occasion.trim())
            newErrors.occasion = "Occasion is required";

        if (!form.location.trim())
            newErrors.location = "Location is required";

        if (!form.budget)
            newErrors.budget = "Budget is required";

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    }

    function handleSubmit(e) {
        e.preventDefault();

        if (!validate()) return;

        onSubmit({
            ...form,
            budget: Number(form.budget),
        });
    }

    return (
        <form
            onSubmit={handleSubmit}
            className="space-y-6"
        >
            <div>
                <label className="mb-2 block font-medium">
                    Occasion
                </label>

                <input
                    type="text"
                    name="occasion"
                    value={form.occasion}
                    onChange={handleChange}
                    placeholder="Birthday, Date..."
                    className="w-full rounded-lg border p-3"
                />

                {errors.occasion && (
                    <p className="mt-1 text-sm text-red-500">
                        {errors.occasion}
                    </p>
                )}
            </div>

            <div>
                <label className="mb-2 block font-medium">
                    Location
                </label>

                <input
                    type="text"
                    name="location"
                    value={form.location}
                    onChange={handleChange}
                    placeholder="Kolkata"
                    className="w-full rounded-lg border p-3"
                />

                {errors.location && (
                    <p className="mt-1 text-sm text-red-500">
                        {errors.location}
                    </p>
                )}
            </div>

            <div>
                <label className="mb-2 block font-medium">
                    Budget
                </label>

                <input
                    type="number"
                    name="budget"
                    value={form.budget}
                    onChange={handleChange}
                    placeholder="3000"
                    className="w-full rounded-lg border p-3"
                />

                {errors.budget && (
                    <p className="mt-1 text-sm text-red-500">
                        {errors.budget}
                    </p>
                )}
            </div>

            <div>
                <label className="mb-2 block font-medium">
                    Preferences
                </label>

                <textarea
                    rows="5"
                    name="preferences"
                    value={form.preferences}
                    onChange={handleChange}
                    placeholder="Romantic outdoor evening"
                    className="w-full rounded-lg border p-3"
                />
            </div>

            <button
                disabled={loading}
                className="w-full rounded-lg bg-black py-3 text-white disabled:opacity-50"
            >
                {loading ? "Generating..." : "Generate Plan"}
            </button>
        </form>
    );
}

export default PlannerForm;