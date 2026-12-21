const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const postRoutes = require('./routes/postRoutes');
const pageRoutes = require('./routes/pageRoutes');
const userRoutes = require('./routes/userRoutes');
const categoryRoutes = require('./routes/categoryRoutes');
const productRoutes = require('./routes/productRoutes');
const themeRoutes = require('./routes/themeRoutes');
const sliderRoutes = require('./routes/sliderRoutes');
const menuRoutes = require('./routes/menuRoutes');
const app = express();

const PORT = process.env.PORT || 3000;


// Middleware
app.use(cors());
app.use(express.json());

app.use(express.urlencoded({
    extended: true
}));


// Home
app.get('/', (req, res) => {
    res.json({
        success: true,
        message: 'Node.js Blog API is running'
    });
});


// Post routes
app.use('/api/posts', postRoutes);
app.use('/api/pages', pageRoutes);
app.use('/api/users', userRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/products', productRoutes);
app.use('/api/theme', themeRoutes);
app.use('/api/sliders', sliderRoutes);
app.use('/api/menus', menuRoutes);
app.use(
    '/uploads',
    express.static(
        path.join(__dirname, 'uploads')
    )
);
// 404
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'Route not found'
    });
});


app.use(
    express.urlencoded({
        extended: true
    })
);

app.use(
    '/uploads',
    express.static(
        path.join(__dirname, 'uploads')
    )
);

app.use(
    '/api/theme',
    themeRoutes
);

//app.use( '/uploads', express.static( path.join(__dirname, 'uploads') ) );
// Start server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});