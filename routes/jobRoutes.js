import express from "express";
import { getJobs, createJob } from "../controllers/jobController.js";

const jobRoutes = express.Router();

jobRoutes.get("/", getJobs);
jobRoutes.post("/", createJob);

export default jobRoutes;
