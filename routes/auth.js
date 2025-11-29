// const express=require("express");
// const authRouter=express.Router();
// const {validateSignUpData}=require("../Utils/validation.js");
// const User=require("../models/user.js");
// const bcrypt=require('bcrypt');




// authRouter.post("/signup",async (req,res)=>{
  
//   try{
//     //validation of the data

//      validateSignUpData(req);
     
//    const {firstName,lastName,email,password}=req.body;
//    //Encription the password
//    const passwordHash= await bcrypt.hash(password,10);
//    console.log(passwordHash);

//    const user=new User({
//     firstName,
//     lastName,
//     email,
//     password:passwordHash,
//    });
// //never trust the new user
//    // const user=new User(req.body);

    
//      await user.save();
//     res.send("user added successfully");

//     }catch(err){
//         res.status(400).send("Error while saving the data into the database"+ err.message);
//     }
//    // our server is not able to  understand the data in json format

// });
// authRouter.post("/login", async (req, res) => {
//     try {
//         // validate the email and password
//         const { email, password } = req.body;

       
//         const user = await User.findOne({ email });
        

//         if (!user) {
//             throw new Error("Invalid credential you are not loggindin");
//         }


        
//         const isPasswordValid = await user.validatePassword(password);
          
//         if (isPasswordValid) {
//             //create the jwt token
//             const token=await user.getJWT();
//              res.cookie("token", token, {
//             httpOnly: true,
//             expires: new Date(Date.now() + 8 * 3600000),
//            });


//             res.send("Login successfully");
//         } else {
//             throw new Error("Invalid credential");
//         }
//     } catch (err) {
//         res.status(400).send("ERROR: " + err.message);
//     }
// });


// authRouter.post("/logout",async (req,res)=>{
//     res.cookie("token",null,{
//         expires: new Date(Date.now()),
//     });
//     res.send("user logout properly!!!!!");

// })

// module.exports = authRouter;


const express = require("express");
const bcrypt = require("bcrypt");
const User = require("../models/user.js");
const { validateSignUpData } = require("../Utils/validation.js");

const authRouter = express.Router();

authRouter.post("/signup", async (req, res) => {
  try {
    validateSignUpData(req);

    const { firstName, lastName, email, password } = req.body;
    const passwordHash = await bcrypt.hash(password, 10);

    const user = new User({
      firstName,
      lastName,
      email: email.toLowerCase().trim(),
      password: passwordHash,
    });

    await user.save();
    res.send("User added successfully");
  } catch (err) {
    res.status(400).send("Error while saving data: " + err.message);
  }
});

authRouter.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email: email.toLowerCase().trim() });
    if (!user) throw new Error("Invalid credentials: user not found");

    const isPasswordValid = await user.validatePassword(password);
    if (!isPasswordValid) throw new Error("Invalid credentials: wrong password");

    const token = await user.getJWT();
    res.cookie("token", token, {
      httpOnly: true,
      expires: new Date(Date.now() + 8 * 3600000),
    });

    res.send("Login successful");
  } catch (err) {
    res.status(400).send("ERROR: " + err.message);
  }
});

authRouter.post("/logout", async (req, res) => {
  res.cookie("token", null, { expires: new Date(Date.now()) });
  res.send("User logged out properly!");
});

module.exports = authRouter;
