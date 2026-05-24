const express = require('express');
const router = express.Router();

const volunteersService = require('../services/volunteersService');

router.get('/', (req, res) => {
  res.json(volunteersService.getAll());
});

router.post('/register', (req, res) => {
  const created = volunteersService.registerVolunteer(req.body);
  res.json(created);
});

module.exports = router;
