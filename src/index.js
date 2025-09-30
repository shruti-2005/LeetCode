require('dotenv').config();
const express = require('express');
const app = express();
const main = require('./config/db')
const cookieParser = require('cookie-parser')
const authRouter= require("./routes/userAuth.js");
const redisClient = require('./config/redis.js');

app.use(express.json());
app.use(cookieParser());

app.use('/user',authRouter)

const InitializeConnection = async () =>{
  try {
    await Promise.all([main(),redisClient.connect()])
    console.log("DB Connected");

    app.listen(process.env.PORT, ()=>{
  console.log("Server listening at port number:"+ process.env.PORT);
})

  } catch (error) {
    console.error("Connection Error:", error.message);

  }
}

InitializeConnection();



