import express from "express";
import userRoutes from "./routes/userRoutes.js";
import jobRoutes from "./routes/jobRoutes.js";

const app = express();
const port = 3000;

app.use(express.json());

app.use("/users", userRoutes);
app.use("/jobs", jobRoutes);

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
