const express = require('express')
require('dotenv').config()
const cors = require('cors')
const cookieParser = require('cookie-parser')

//File imports
const auth = require('./routes/auth-router')
const home = require('./routes/home-router')
const db = require('./utils/db')

const app = express();
//configuration
app.use(cors({
    origin: "http://localhost:3000",
    methods:["GET", "POST", "PUT", "DELETE"],
    credentials: true
}))
app.use(cookieParser())
app.use(express.json())
app.use(express.urlencoded({extended: true}))


app.use('/auth', auth)
app.use('/', home)

app.listen(process.env.PORT, function(){
    console.log('Server is running on port: ', process.env.PORT);    
})