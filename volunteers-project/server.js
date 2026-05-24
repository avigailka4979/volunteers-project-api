const express = require('express');

const helpRequestsController = require('./controllers/helpRequestsController');
const volunteersController = require('./controllers/volunteersController');

const app = express();
const PORT = 3000;

app.use(express.json());

app.get('/', (req, res) => res.send('Server is running'));

app.use('/api/helpRequests', helpRequestsController);
app.use('/api/volunteers', volunteersController);

app.listen(PORT, () => {
  console.log('Server is running on port ' + PORT);
});
