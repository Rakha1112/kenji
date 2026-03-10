import connection from "../database.js";

export const getUsers = async (req, res) => {
  try {
    const [users] = await connection.query("SELECT * FROM users");

    res.status(200).json({
      ok: true,
      data: users,
    });
  } catch (error) {
    res.status(500).json({
      ok: false,
      message: error.message,
    });
  }
};

export const createUser = async (req, res) => {
  try {
    const { name, email } = req.body;

    if (!name || !email) {
      return res.status(400).json({
        ok: false,
        message: "name dan email wajib diisi",
      });
    }

    await connection.query("INSERT INTO users (name,email) VALUES (?,?)", [
      name,
      email,
    ]);

    res.status(201).json({
      ok: true,
      message: "user berhasil dibuat",
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      ok: false,
      message: error.message,
    });
  }
};

export const updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email } = req.body;

    const [result] = await connection.query(
      "UPDATE users SET name=?, email=? WHERE id=?",
      [name, email, id],
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        ok: false,
        message: "user tidak ditemukan",
      });
    }

    res.json({
      ok: true,
      message: "user berhasil diupdate",
    });
  } catch (error) {
    res.status(500).json({
      ok: false,
      message: error.message,
    });
  }
};

export const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;

    const [result] = await connection.query("DELETE FROM users WHERE id=?", [
      id,
    ]);

    if (result.affectedRows === 0) {
      return res.status(404).json({
        ok: false,
        message: "user tidak ditemukan",
      });
    }

    res.json({
      ok: true,
      message: "user berhasil dihapus",
    });
  } catch (error) {
    res.status(500).json({
      ok: false,
      message: error.message,
    });
  }
};
