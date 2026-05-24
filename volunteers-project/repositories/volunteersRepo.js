let volunteers = [
  { code: 1234, name: 'דנה', phone: '0509999999' }
];

function getAll() {
  return volunteers;
}

function addVolunteer(volunteer) {
  volunteers.push(volunteer);
  return volunteer;
}

function isCodeExists(code) {
  return volunteers.some(v => v.code == code);
}
function getByCode(code) {
  return volunteers.find(v => v.code == code) || null;
}


module.exports = { getAll, addVolunteer, isCodeExists, getByCode };

