const express = require('express');
const app = express();
const projectRoutes = require('./routes/projectRoutes');


app.use(express.json());
app.use('/api', projectRoutes);

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));