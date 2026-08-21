import axios from "axios";

const api = axios.create({baseURL: import.meta.env.VITE_BACKEND_API_KEY});

export async function generatePlan(data) {
    const response = await api.post("/planner/generate", data);

    return response.data;
}