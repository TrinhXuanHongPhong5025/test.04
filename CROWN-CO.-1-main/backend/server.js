const express = require('express');
const cors = require('cors');
const productRoutes = require('./routes/productRoutes');
const chatRoutes = require('./routes/chatRoutes');

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

app.use('/api/products', productRoutes);
app.use('/api/chat', chatRoutes);

app.get('/', (req, res) => {
  res.json({ message: 'CROWN-CO Backend API' });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
