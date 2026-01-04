const express = require('express');
const cors = require('cors');
require('dotenv').config();
const { connectDB } = require('./config/mongo');
const app = express();
// console.log('Weather Key==>', process.env.OPENWEATHER_API_KEY);
const port = process.env.PORT;
connectDB();
app.use(cors());
app.use(express.json());

app.use('/api/products', require('./routes/product.routes'));
app.use('/api/users', require('./routes/user.routes'));
app.use('/api/orders', require('./routes/order.routes'));
app.use('/api/weather', require('./routes/weather.routes'));

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
