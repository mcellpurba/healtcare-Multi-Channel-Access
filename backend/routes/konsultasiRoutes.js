const express = require('express');
const router = express.Router();

const {
  createKonsultasi,
  getAllKonsultasi,
  getKonsultasiByUser,
  updateStatus,
  replyKonsultasi,
  deleteKonsultasi,
  getStats
} = require('../controllers/konsultasiController');

router.post('/', createKonsultasi);
router.get('/', getAllKonsultasi);
router.get('/user/:user_id', getKonsultasiByUser);
router.put('/:id/status', updateStatus);
router.put('/:id/reply', replyKonsultasi);
router.delete('/:id', deleteKonsultasi);
router.get('/stats', getStats);

module.exports = router;