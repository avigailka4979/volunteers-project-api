const express = require('express');
const router = express.Router();

const helpRequestsService = require('../services/helpRequestsService');

router.get('/', (req, res) => {
  const filters = {
    locationCode: req.query.locationCode,
    status: req.query.status,
    priorityCode: req.query.priorityCode
  };

  const data = helpRequestsService.getAll(filters);
  res.json(data);
});

router.post('/assign', (req, res) => {
  const { requestId, volunteerCode } = req.body;

  const updated = helpRequestsService.assignVolunteer(requestId, volunteerCode);

  if (!updated) {
    return res.status(404).json({ message: 'Help request not found' });
  }

  res.status(200).json({
    message: 'Volunteer assigned successfully',
    requestId,
    volunteerCode
  });
});

router.post('/volunteer', (req, res) => {
  const result = helpRequestsService.volunteerFlow(req.body);
  res.json(result);
});


module.exports = router;
