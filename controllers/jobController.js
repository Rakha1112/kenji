import connection from "../database.js";

export const getJobs = async (req, res) => {
  try {
    const [jobs] = await connection.query(`
      SELECT 
        jobs.id,
        jobs.title,
        jobs.description,
        users.name AS user_name
      FROM jobs
      JOIN users ON jobs.user_id = users.id
    `);

    res.json({
      ok: true,
      data: jobs,
    });
  } catch (error) {
    res.status(500).json({
      ok: false,
      message: error.message,
    });
  }
};

export const createJob = async (req, res) => {
  try {
    const { title, description, user_id } = req.body;

    await connection.query(
      "INSERT INTO jobs (title, description, user_id) VALUES (?,?,?)",
      [title, description, user_id],
    );

    res.status(201).json({
      ok: true,
      message: "Job berhasil dibuat",
    });
  } catch (error) {
    res.status(500).json({
      ok: false,
      message: error.message,
    });
  }
};

export const updateJob = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, user_id } = req.body;

    await connection.query(
      "UPDATE jobs SET title=?, description=?, user_id=? WHERE id=?",
      [title, description, user_id, id],
    );

    res.json({
      ok: true,
      message: "Job berhasil diupdate",
    });
  } catch (error) {
    res.status(500).json({
      ok: false,
      message: error.message,
    });
  }
};

export const deleteJob = async (req, res) => {
  try {
    const { id } = req.params;

    await connection.query("DELETE FROM jobs WHERE id=?", [id]);

    res.json({
      ok: true,
      message: "Job berhasil dihapus",
    });
  } catch (error) {
    res.status(500).json({
      ok: false,
      message: error.message,
    });
  }
};
