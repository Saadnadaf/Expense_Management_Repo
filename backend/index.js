const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
require('dotenv').config();
const connectDB = require('./Models/db')
const AuthRouter = require('./Routes/AuthRouter')
const ExpenseRouter = require('./Routes/ExpenseRouter')
const ensureAuthenticated = require('./Middlewares/Auth');

const app = express();

const PORT = process.env.PORT || 8080;


app.get('/ping', (req, res) => {
    res.send('PONG');
});

app.use(bodyParser.json());
app.use(cors());
app.use('/auth',AuthRouter)
app.use('/expenses',ensureAuthenticated,ExpenseRouter)

connectDB();

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
