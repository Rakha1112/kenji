import express from "express";
import {
  getJobs,
  createJob,
  updateJob,
  deleteJob,
} from "../controllers/jobController.js";

const jobRoutes = express.Router();

jobRoutes.get("/", getJobs);
jobRoutes.post("/", createJob);
jobRoutes.put("/:id", updateJob);
jobRoutes.delete("/:id", deleteJob);

export default jobRoutes;
