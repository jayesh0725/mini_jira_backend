const express = require('express');

const authRoutes = require('./routes/authRoutes');
const projectRoutes = require('./routes/projectRoutes');
const ticketRoutes = require('./routes/ticketRoutes');
const commentRoutes = require('./routes/commentRoutes');

const app = express();
app.use(express.json());

app.get('/', (req, res) => {
  res.send('Server is working');
});

app.use(authRoutes);
app.use(projectRoutes);
app.use(ticketRoutes);
app.use(commentRoutes);

app.listen(8000, () => {
  console.log('Server started on port 8000');
});
