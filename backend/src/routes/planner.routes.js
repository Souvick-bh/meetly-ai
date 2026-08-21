import express from "express";
import {generatePlan} from "../controllers/planner.controller.js";

const router=express.Router();

router.post("/generate",generatePlan);

export default router;