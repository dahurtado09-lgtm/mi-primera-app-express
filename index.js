console.log("Mi primera app en Express.js");
require('dotenv').config();
const express = require('express');
const app = express();
const PORT = process.env.PORT;
app.use(express.json());

app.get('/', (req, res) => {
    res.json({
        message: '¡Hola! Express funcionando',
        timestamp: new Date().toISOString(),
        status: 'success'
    });
});

app.get('/products', (req, res) =>{
    res.json({
        message: 'productos',
        timestamp: new Date().toISOString(),
        status : 'success', 
        products: products
    });
});

app.listen(PORT, () => {
    console.log(`Servidor en http://localhost:${PORT}`);
});