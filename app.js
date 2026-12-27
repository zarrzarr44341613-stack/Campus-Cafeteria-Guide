
const express = require('express');
const app = express();

app.use(express.static('public'));
app.set('view engine', 'ejs');

app.get('/', (req, res) => {
    res.render('home');
});

app.get('/about', (req, res) => {
    res.render('about');
});

app.get('/cafeterias', (req, res) => {
    res.render('cafeterias');
});

app.get('/menu', (req, res) => {
    res.render('menu');
});

app.get('/campus-map', (req, res) => {
    res.render('campus-map');
});

app.get('/reviews', (req, res) => {
    res.render('reviews');
});

app.get('/contact', (req, res) => {
    res.render('contact');
});

app.listen(3000, () => {
    console.log('Server is running on port 3000');
});
