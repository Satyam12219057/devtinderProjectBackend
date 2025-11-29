const express = require('express');
const userRouter = express.Router();
const {userAuth} = require("../middlewares/auth.js");
const ConnectionRequest=require("../models/connectionRequest.js")

userRouter.get("/user/requests/received", userAuth, async (req, res) => {
  try {
    const loggedInUser = req.user;
    const connectionRequest=await ConnectionRequest.find({
        toUserId:loggedInUser._id,
        status:"interested",
        
    }).populate("froUserId",["firstName","lastName","photoUrl","age","about","skills"]);
    res.json({message:"Data fetched successfully",
        data:loggedInUser,
    });

  } catch (err) {
   
    res.status(400).send("Error: " + err.message);
  }
});



userRouter.get("/user/connections",userAuth,async (req,res)=>{
  try{
    const loggedInUser=req.user;
    const connectionRequest=await ConnectionRequest.find({
      //now i am finding all the user where to userId and fromUserId are same
      $or: [
        {toUserId:loggedInUser._id,status:"accepted"},
        {fromUserId:loggedInUser._id,status:"accepted"},
      ],
    }).populate("froUserId",["firstName","lastName","photoUrl","age","about","skills"])
    .populate("toUserId",["firstName","lastName","photoUrl","age","about","skills"]);

    const data=connectionRequest.map((row)=>{
          if(row.fromUserId.toString()===loggedInUser._id.toString()){
            return  row.toUserId;
          }

      row.fromUserId});
    
    res.json({data});


  }
  catch(err){
    res.status(400).send({message:err.message});
  }
})

userRouter.get("/feed",userAuth,async (req,res)=>{
  try{
           //User should see all the user cards excepts
           //his own cards
           //his connections are
           //2 .ignored people
           //already send the connection request


           const loggedInUser=req.user;
           //find  all connection request that i have send or receive
           const connectionRequest= await ConnectionRequest.find({
            $or:[{
              
            }]
           })

  }
  catch(err){
    res.status(400).json({message:err.message});
  }
})

module.exports = userRouter;


//by the help of ref and populate we can join the two collection of the data
//we cannot directly compare the id of themongoose id