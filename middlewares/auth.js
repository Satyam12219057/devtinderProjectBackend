// const jwt = require("jsonwebtoken");
// const User = require("../models/user.js");
   const mongoose = require("mongoose");

// const userAuth = async (req, res, next) => {
//   try {
//     const { token } = req.cookies;

//     if (!token) {
//       throw new Error("Token is not found!");
//     }

//     const decodedObj = await jwt.verify(token, "DEV@Tinder$790");
//     const { _id } = decodedObj;

//     const user = await User.findById(_id);
//     if (!user) {
//       throw new Error("User not found");
//     }

//     req.user = user;

    
//     if (typeof next === "function") {
//       next();
//     } else {
//       res.status(200).send("Authenticated successfully");
//     }

//   } catch (err) {
//     res.status(400).send("Error: " + err.message);
//   }
// };

// module.exports = { userAuth };


const jwt = require("jsonwebtoken");
const User = require("../models/user.js");

const userAuth = async (req, res, next) => {
  try {
    const { token } = req.cookies;

    if (!token) {
      throw new Error("Token is not found!");
    }

    const decodedObj = await jwt.verify(token, "DEV@Tinder$790");
    const { _id } = decodedObj;

    const user = await User.findById(_id);
    if (!user) {
      throw new Error("User not found");
    }

    req.user = user;
    next(); 
  } catch (err) {
    res.status(400).send("Error: " + err.message);
  }
};

module.exports = { userAuth };

