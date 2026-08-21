export function plannerPrompt({occasion,location,budget,preferences,searchResults}) {
    return `Create a detailed event plan.
            User Details:
            Occasion:${occasion}
            Location:${location}
            Budget:${budget}
            Preferences:${preferences || "None"}
            Available Places:${JSON.stringify(searchResults, null, 2)}
            Return:
            1. Event title
            2. Hour by hour timeline
            3. Places to visit
            4. Food recommendations
            5. Transportation suggestions
            6. Cost breakdown
            7. Backup options
            Make it practical and realistic.`;
}