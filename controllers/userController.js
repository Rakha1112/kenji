import connection from "../database.js";

export const getUsers = async (req, res) => {
  const [rows] = await connection.query(`
    SELECT users.id, users.name, users.email, jobs.title AS job
    FROM users
    JOIN jobs ON users.job_id = jobs.id
  `);

  res.json({
    ok: true,
    message: "Get users with jobs",
    data: rows,
  });
};

export const createUser = async (req, res) => {
  const { name, email, job_id } = req.body;

  await connection.query(
    "INSERT INTO users (name, email, job_id) VALUES (?, ?, ?)",
    [name, email, job_id],
  );

  res.json({
    ok: true,
    message: "User created",
  });
};
