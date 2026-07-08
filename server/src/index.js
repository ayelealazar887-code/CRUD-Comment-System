const express = require('express');
const dotenv = require("dotenv");
const cors = require("cors");
const CreateUserTable  = require('./data/createUserTable.js');
const pool  = require("./config/data.js");
const router = require('./routes/userRoutes.js');
const errorHandler = require("./middleware/errorHandler.js");
const commentRouter = require('./routes/commentRoute.js');
const authRouter = require('./routes/Users.js');
dotenv.config();

const app = express();

app.use(express.json());
app.use(cors());
app.use('/api', router);
app.use('/comments',commentRouter)
app.use('/auth', authRouter);
app.use(errorHandler);

CreateUserTable()

app.get('/', async (req, res) => { 
    try {
        const result = await pool.query("SELECT current_database();");
        res.send(`Connected to the DATABASE: ${result.rows[0].current_database}`);
    } catch (error) {
        console.log('Error Connecting To The DATABASE',error);
        res.status(500).send("Error Connecting to the DATABASE");
    }
 })

const port = process.env.PORT || 3000;

app.listen(port, () => { 
    console.log(`server runnig on port ${port}`)
 })