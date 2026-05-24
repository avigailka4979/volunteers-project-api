const volunteersRepo = require('../repositories/volunteersRepo');

function getAll() {
  return volunteersRepo.getAll();
}

function getByCode(code) {
  return volunteersRepo.getByCode(code);
}

function registerVolunteer(data) {
  const newVolunteer = {
    code: generateCode(),
    name: data.name,
    phone: data.phone
  };

  return volunteersRepo.addVolunteer(newVolunteer);
}

function generateCode() {
  let code = Math.floor(1000 + Math.random() * 9000);
  while (volunteersRepo.isCodeExists(code)) {
    code = Math.floor(1000 + Math.random() * 9000);
  }
  return code;
}

module.exports = { getAll, getByCode, registerVolunteer };
