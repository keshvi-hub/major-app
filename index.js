require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use(cors());
app.use('/uploads', express.static('uploads'));
app.use(express.urlencoded({ extended: true }));

// API routes
app.use('/api', require('./routes/userRoute'));
app.use('/api/categories', require('./routes/categoryRoute'));
app.use('/api/products', require('./routes/productRoute'));
app.use("/api/cart", require("./routes/cartRoutes"));
app.use("/api/orders", require("./routes/orderRoutes"));

mongoose
  .connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/plant_db')
  .then(() => console.log('MongoDB connected successfully'))
  .catch((err) => console.log('MongoDB connection error:', err));

app.get('/', (req, res) => res.send('Hello World!'));
app.listen(port, () => console.log(`app listening on port ${port}!`));
