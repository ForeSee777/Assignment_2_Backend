require('dotenv').config();
const express = require('express');
const axios = require('axios');
const app = express();

app.use(express.static('public')); 
app.use(express.json());

app.get('/api/weather', async (req, res) => {
    const city = req.query.city;
    const apiKey = process.env.WEATHER_API_KEY;
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {
        const response = await axios.get(url);
        const data = response.data;

        const weatherData = {
            temperature: data.main.temp,
            description: data.weather[0].description,
            coordinates: data.coord,
            feels_like: data.main.feels_like,
            wind_speed: data.wind.speed,
            country_code: data.sys.country, 
            rain_3h: data.rain ? data.rain['3h'] || 0 : 0
        };

        res.json(weatherData);
    } catch (error) {
        console.error("Weather Error:", error.message);
        res.status(500).json({ error: 'Ошибка получения погоды' });
    }
});

app.get('/api/country', async (req, res) => {
    const countryCode = req.query.code;
    const url = `https://restcountries.com/v3.1/alpha/${countryCode}`;

    try {
        const response = await axios.get(url);
        const country = response.data[0]; 

        res.json({
            name: country.name.common,
            capital: country.capital ? country.capital[0] : 'No Capital',
            population: country.population,
            flag: country.flags.svg, 
            region: country.region
        });
    } catch (error) {
        console.error("Country API Error:", error.message);
        res.json(null); 
    }
});

app.get('/api/holidays', async (req, res) => {
    const countryCode = req.query.code;
    const year = new Date().getFullYear(); 
    const url = `https://date.nager.at/api/v3/PublicHolidays/${year}/${countryCode}`;

    try {
        const response = await axios.get(url);
        res.json(response.data); 
    } catch (error) {
        console.error("Holidays API Error:", error.message);
        res.json([]); 
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));