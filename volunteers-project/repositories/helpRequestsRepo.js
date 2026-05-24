let helpRequests = [
  {
    id: 1,
    locationCode: 1,
    description: 'תקלה ברכב בצד הדרך',
    phone: '0500000000',
    status: 'ממתין',
    peopleCount: 2,
    priorityCode: 3,
    volunteerCode: null
  },
  {
    id: 2,
    locationCode: 2,
    description: 'תקועים בלי דלק',
    phone: '0501111111',
    status: 'ממתין',
    peopleCount: 1,
    priorityCode: 2,
    volunteerCode: null
  },
  {
    id: 3,
    locationCode: 3,
    description: 'צריך סיוע בהחלפת גלגל',
    phone: '0502222222',
    status: 'בטיפול',
    peopleCount: 1,
    priorityCode: 1,
    volunteerCode: 1234
  }
];

function getAll(filters) {
  let result = helpRequests;

  if (filters.locationCode) {
    result = result.filter(r => r.locationCode == filters.locationCode);
  }

  if (filters.status) {
    result = result.filter(r => r.status == filters.status);
  }

  if (filters.priorityCode) {
    result = result.filter(r => r.priorityCode == filters.priorityCode);
  }

  return result;
}


function assignVolunteer(requestId, volunteerCode) {
  const req = helpRequests.find(r => r.id == requestId);
  if (!req) return null;

  req.status = 'בטיפול';
  req.volunteerCode = volunteerCode;
  return req;
}
module.exports = { getAll, assignVolunteer };

