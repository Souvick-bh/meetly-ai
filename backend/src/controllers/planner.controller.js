import {searchPlaces} from "../services/tavily.service.js";
import {generateAIPlan} from "../services/ai.service.js";

export async function generatePlan(req,res){
    try{
        const {occasion,location,budget,preferences}=req.body;
        if(!occasion || !location){

            return res.status(400).json({message:"Occasion and location required"});
        }

        const searchResults = await searchPlaces({location,occasion,budget});
        const aiResponse = await generateAIPlan({occasion,location,budget,preferences,searchResults});
        res.json({success:true,plan:aiResponse});

    }catch(error){
        console.log(error);
        res.status(500).json({message:"Failed to generate plan"});
}}