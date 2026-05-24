const helpRequestsRepo = require('../repositories/helpRequestsRepo');
const volunteersService = require('./volunteersService');

function getAll(filters) {
  return helpRequestsRepo.getAll(filters);
}

function assignVolunteer(requestId, volunteerCode) {
  return helpRequestsRepo.assignVolunteer(requestId, volunteerCode);
}


function volunteerFlow(body) {
  const requestId = body.requestId;

  let volunteer = null;

  
  if (body.volunteerCode) {
    volunteer = volunteersService.getByCode(body.volunteerCode);
    if (!volunteer) return { ok: false, error: 'VOLUNTEER_NOT_FOUND' };
  }
  
  else {
    if (!body.name || !body.phone) return { ok: false, error: 'MISSING_VOLUNTEER_DETAILS' };
    volunteer = volunteersService.registerVolunteer({ name: body.name, phone: body.phone });
  }

  const updated = helpRequestsRepo.assignVolunteer(requestId, volunteer.code);
  if (!updated) return { ok: false, error: 'REQUEST_NOT_FOUND' };

  return { ok: true, request: updated, volunteer };
}

module.exports = { getAll, assignVolunteer, volunteerFlow };
