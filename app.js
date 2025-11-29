//it is the starting point of our project
const express=require("express");
const connectDB=require("./config/database");
const app=express();
const cookieParser=require("cookie-parser");
const jwt =require('jsonwebtoken');


//this is a middelware  which convert the json data into the javascript object format

app.use(express.json());
app.use(cookieParser());
const authRouter=require("./routes/auth");
const profileRouter = require("./routes/profile");
const requestRouter = require("./routes/request");
const userRouter = require("./routes/user.js"); 



app.use("/",authRouter);
app.use("/",profileRouter);
app.use("/",requestRouter);
app.use("/",userRouter)



    connectDB().then(()=>{
    console.log("Database connection established.....");
    app.listen(7777, () => {
        console.log("Server is successfully running on port 7777");
    });
    }).catch(err=>{
    console.log("DataBase connection Error!!!!!", err);
   });



