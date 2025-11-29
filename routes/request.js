const express = require("express");
const { validateSignUpData } = require("../Utils/validation.js");
const requestRouter = express.Router();
const { userAuth } = require("../middlewares/auth.js");
const ConnectionRequest = require("../models/connectionRequest.js");
const User=require("../models/user.js");
const { connection } = require("mongoose");
const mongoose = require("mongoose");


requestRouter.post(
  "/request/send/:interested/:toUserId",
  userAuth,
  async (req, res) => {
    try {
      const fromUserId = req.user._id;
      const toUserId = req.params.toUserId.trim();

      const status = req.params.interested;
      const allowedStatus = ["interested", "ignored"];

      if (!allowedStatus.includes(status)) {
        return res
          .status(400)
          .json({ message: "Invalid status type: " + status });
      }

      const  toUser=await User.findById(toUserId);
      if(!toUser){
         return res.status(404).json({
            message:"User not found"
         });
      }


      
      const existingConnectionRequest = await ConnectionRequest.findOne({
        //or query in the mongodb
        $or: [
          {
            fromUserId,
            toUserId,
          },
          {
            fromUserId: toUserId,
            toUserId: fromUserId,
          },
        ],
      });

      if (existingConnectionRequest) {
        return res
          .status(400)
          .send({ message: "Connection Request Already exits!!!!" });
      }

      const connectionRequest = new ConnectionRequest({
        fromUserId,
        toUserId,
        status,
      });

      const data = await connectionRequest.save();
      res.json({
        message: req.user.firstName + "is"+ status + "in" + toUser.firstName,
        data,
      });
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  }
);





requestRouter.post(
  "/request/review/:status/:requestId",
  userAuth,
  async (req, res) => {
    try {
      const loggedInUser = req.user;
      const { status, requestId } = req.params;

      const allowedStatus = ["accepted", "rejected"];
      if (!allowedStatus.includes(status)) {
        return res.status(400).json({ error: "Invalid status value" });
      }

      if (!mongoose.Types.ObjectId.isValid(requestId)) {
        return res.status(400).json({ error: "Invalid requestId format" });
      }

      const connectionRequest = await ConnectionRequest.findOne({
        _id: requestId,
        toUserId: loggedInUser._id,
        status: "interested",
      });

      if (!connectionRequest) {
        return res.status(404).json({ error: "Connection request not found" });
      }

      connectionRequest.status = status;
      const data = await connectionRequest.save();

      res.json({ message: `Connection request ${status}`, data });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: "Internal server error" });
    }
  }
);

module.exports = requestRouter;


// userRouter.get("/feed",userAuth,(req,res)=>{
//   try{
//     //User should see all the user card except
//     //0. his own card
//     //his connection request
//     //2. ignored profile
//     //3.already send the connection request

//     const loggedInUser=req.user;
//     //find all the connection request that i have send or receive

//     const connectionRequest= await ConnectionRequest.find({
//       $or:[
//       {fromUserId:loggedInUser._id},
//       {toUserId:loggedInUser._id }]
//     });

    

//   }
//   catch(err){
//     res.status(400).json({message:err.message});
//   }
// })



