import connection from "../database.js";

export const getJobs = async (req, res) => {
  const [rows] = await connection.query("SELECT * FROM jobs");

  res.json({
    ok: true,
    data: rows,
  });
};

export const createJob = async (req, res) => {
  const { title, description } = req.body;

  await connection.query(
    "INSERT INTO jobs (title, description) VALUES (?, ?)",
    [title, description],
  );

  res.json({
    ok: true,
    message: "Job created",
  });
};
