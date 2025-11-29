const express=require("express");
const {validateSignUpData}=require("../Utils/validation.js");
const profileRouter=express.Router();
const {userAuth}=require("../middlewares/auth.js");
const {validateEdiProfileData}=require("../Utils/validation.js");



profileRouter.get("/profile", userAuth,async (req,res)=>{
   try{ 
    const  user=req.user;
        if(!user){
            throw new Error("user is invalid!!!!..");
        }
  
    res.send(user);
    }catch(err){
    res.status(400).send("ERROR: " + err.message);
    }
});

//profile edit 
profileRouter.patch("/profile/edit",userAuth,(req,res)=>{
    //data validation ans senatization
    try{
        if(!validateEdiProfileData(req)){
           throw new Error("Invalid Edit request");
        }
        const loguser=req.user;
        console.log(loguser);
       Object.keys(req.body).forEach((key)=>{
        loguser[key]=req.body[key]
      });

       loguser.save();
      res.json({message:`${loguser.firstName},your profile updated successfully`,
    data:loguser,
     });
    }
    catch(err){
       res.status(400).send("ERROR: "+err.message); 
    }
})

//logout api 

module.exports=profileRouter;