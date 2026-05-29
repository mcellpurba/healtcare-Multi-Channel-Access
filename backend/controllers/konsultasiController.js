const pool = require('../config/DataBase');
const sendTelegramMessage = require('../services/telegramService');

exports.createKonsultasi = async (req, res) => {
  try {
    const { user_id, keluhan } = req.body;
    await pool.query(
      `INSERT INTO konsultasi (user_id, keluhan, status) VALUES ($1, $2, 'Pending')`,
      [user_id, keluhan]
    );

    const userResult = await pool.query(`SELECT * FROM users WHERE id=$1`, [user_id]);
    const user = userResult.rows[0];

    const message = `Konsultasi Baru\n\nNama: ${user.nama}\n\nKeluhan:\n${keluhan}\n\nStatus: Pending`;
    await sendTelegramMessage(message);

    res.json({ message: "Konsultasi berhasil dibuat" });
  } catch (error) {
    console.log(error);
    res.status(500).json(error);
  }
};

exports.getAllKonsultasi = async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT k.*, u.nama as user_nama 
      FROM konsultasi k 
      JOIN users u ON k.user_id = u.id 
      ORDER BY k.created_at DESC
    `);
    res.json(result.rows);
  } catch (error) {
    res.status(500).json(error);
  }
};

exports.getKonsultasiByUser = async (req, res) => {
  try {
    const { user_id } = req.params;
    const result = await pool.query(`
      SELECT * FROM konsultasi 
      WHERE user_id = $1 
      ORDER BY created_at DESC
    `, [user_id]);
    res.json(result.rows);
  } catch (error) {
    res.status(500).json(error);
  }
};

exports.updateStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    await pool.query(`UPDATE konsultasi SET status = $1 WHERE id = $2`, [status, id]);
    res.json({ message: "Status updated" });
  } catch (error) {
    res.status(500).json(error);
  }
};

exports.replyKonsultasi = async (req, res) => {
  try {
    const { id } = req.params;
    const { balasan } = req.body;
    
    // Update balasan and set status to 'Selesai' (or you can keep it 'Diproses', let's say 'Selesai')
    await pool.query(`UPDATE konsultasi SET balasan = $1, status = 'Selesai' WHERE id = $2`, [balasan, id]);
    
    // Fetch the consultation details for telegram notification
    const result = await pool.query(`
      SELECT k.*, u.nama as user_nama 
      FROM konsultasi k 
      JOIN users u ON k.user_id = u.id 
      WHERE k.id = $1
    `, [id]);
    const kon = result.rows[0];

    const message = `Balasan Konsultasi untuk ${kon.user_nama}\n\nKeluhan: ${kon.keluhan}\n\nBalasan Admin:\n${balasan}\n\nStatus: Selesai`;
    await sendTelegramMessage(message);

    res.json({ message: "Balasan berhasil dikirim" });
  } catch (error) {
    res.status(500).json(error);
  }
};

exports.deleteKonsultasi = async (req, res) => {
  try {
    const { id } = req.params;
    await pool.query(`DELETE FROM konsultasi WHERE id = $1`, [id]);
    res.json({ message: "Konsultasi dihapus" });
  } catch (error) {
    res.status(500).json(error);
  }
};

exports.getStats = async (req, res) => {
  try {
    const usersResult = await pool.query(`SELECT COUNT(*) as count FROM users`);
    const konResult = await pool.query(`SELECT COUNT(*) as count FROM konsultasi`);
    res.json({
      totalUsers: parseInt(usersResult.rows[0].count),
      totalKonsultasi: parseInt(konResult.rows[0].count)
    });
  } catch (error) {
    res.status(500).json(error);
  }
};