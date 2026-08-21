import axios from "axios";
import {plannerPrompt} from "../prompts/planner.prompt.js";

export async function generateAIPlan(data){

const prompt = plannerPrompt(data);

const response = await axios.post("https://openrouter.ai/api/v1/chat/completions", {model: "nvidia/nemotron-3-ultra-550b-a55b:free",
    messages:[
        { role:"system", content: "You are an expert event planner"}, 
        {role:"user",content:prompt }
    ]},
    { headers:{ Authorization:`Bearer ${process.env.OPENROUTER_API_KEY}`,"Content-Type": "application/json"}}
);

return response.data.choices[0].message.content;
}