import axios from "axios";

export async function searchPlaces({location,occasion,budget}) {
    const query =`Best ${occasion} places in ${location}under budget ${budget}restaurants activities events`;

    const response =
        await axios.post("https://api.tavily.com/search",
            { api_key: process.env.TAVILY_API_KEY,query,search_depth: "ultra-fast",max_results: 5});

    return response.data.results.map(
        item => ({title: item.title,content: item.content,url: item.url}));
}