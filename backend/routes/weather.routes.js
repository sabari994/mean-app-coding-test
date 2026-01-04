const express = require('express');
const axios = require('axios');
const router = express.Router();

router.get('/', async (req, res) => {
  try {
    // console.log("sasa==>",process.env.OPENWEATHER_API_KEY);
    const response = await axios.get(
      'https://api.openweathermap.org/data/2.5/weather',
      {
        params: {
          q: 'Chennai',
          appid: process.env.OPENWEATHER_API_KEY,
          units: 'metric'
        }
      }
    );
    res.json(response.data);
  } catch (error) {
    console.error(error.response?.data || error.message);
    res.status(500).json({ 
      message: 'Failed to fetch weather data' 
    });
  }
});

module.exports = router;
