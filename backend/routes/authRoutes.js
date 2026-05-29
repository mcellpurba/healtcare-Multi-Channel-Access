const express = require('express');
const router = express.Router();

const { register } = require('../controllers/authController');

router.post('/register', register);

const { login } = require('../controllers/authController');

router.post('/login', login);

module.exports = router;