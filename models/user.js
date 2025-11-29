
const mongoose =require('mongoose');
const validator=require('validator');
const jwt =require('jsonwebtoken'); 
const bcrypt=require('bcrypt');
const userSchema= new mongoose.Schema({
    firstName:{
        type:String,
        required:true,
        minLength:4,
        maxLength:100,
    },
    lastName:{
        type:String,
        minLength:2,

            },
    email: {
        type: String,
        lowercase:true,
        required:true,
        unique: true,
        trim:true,
        validator(value){
            if(!validator.isEmail(value)){
                throw new Error("Invalid email address"+value)
            }

        }

    },
    password:{
        type:String,
        required:true,
        validator(value) {
            if (!validator.isStrongPassword(value)) {
                throw new Error("Invalid password check your password"+value);
            }
}

    },
    age:{
        type:Number,
        min:18,

    },
    gender:{
        type:String,

        validate(value){
            if(!["male","female","others"].includes(value)){
                throw new Error ("Gender data not valid ");
            }
        }

    },
    photoUrl:{
        type:String,
        default:"https://t4.ftcdn.net/jpg/02/44/43/69/360_F_244436923_vkMe10KKKiw5bjhZeRDT05moxWcPpdmb.jpg",
        validator(value) {
            if (!validator.isURL(value)) {
                throw new Error("Invalid URL"+value);
            }
        }

    },
    about:{
        type:String,
        default:"This is default about the user!"
    },
    skills:{
        type:[String]
    }

},{
    timestamps:true,
});
// userSchema.index({firstName:1});
// userSchema.index({lastName:1});
//we  donot use the arrow function in schemamethord
userSchema.methods.getJWT= async function(){
    const user=this;
    const token=await jwt.sign({_id:this._id},"DEV@Tinder$790",{expiresIn:"7d",})
    return token;
};


userSchema.methods.validatePassword= async function(passwordInputByUser){
    const user=this;
    const passwordHash=user.password;
    const isPasswordValid=await bcrypt.compare(passwordInputByUser, passwordHash);
    return isPasswordValid;
}

module.exports= mongoose.model("User",userSchema);



// //required:true mens it is mendetory to fill this option
// //unique is used to save from the duplicate  information
// //trim is remove the unnecessary widespace

// //validate function is only called when the new entry were coming into the database
// //not for the data already present before the implementation of the function


// const mongoose = require('mongoose');
// const validator = require('validator');
// const jwt = require('jsonwebtoken');
// const bcrypt = require('bcrypt');

// const userSchema = new mongoose.Schema({
//   firstName: {
//     type: String,
//     required: true,
//     minLength: 4,
//     maxLength: 100,
//   },
//   lastName: {
//     type: String,
//     minLength: 2,
//   },
//   email: {
//     type: String,
//     lowercase: true,
//     required: true,
//     unique: true,
//     trim: true,
//     validate(value) {
//       if (!validator.isEmail(value)) {
//         throw new Error("Invalid email address: " + value);
//       }
//     },
//   },
//   password: {
//     type: String,
//     required: true,
//     validate(value) {
//       if (!validator.isStrongPassword(value)) {
//         throw new Error("Weak password: " + value);
//       }
//     },
//   },
//   age: {
//     type: Number,
//     min: 18,
//   },
//   gender: {
//     type: String,
//     validate(value) {
//       if (!["male", "female", "others"].includes(value)) {
//         throw new Error("Invalid gender value");
//       }
//     },
//   },
//   photoUrl: {
//     type: String,
//     default: "https://t4.ftcdn.net/jpg/02/44/43/69/360_F_244436923_vkMe10KKKiw5bjhZeRDT05moxWcPpdmb.jpg",
//     validate(value) {
//       if (!validator.isURL(value)) {
//         throw new Error("Invalid URL: " + value);
//       }
//     },
//   },
//   about: {
//     type: String,
//     default: "This is default about the user!",
//   },
//   skills: {
//     type: [String],
//   },
// }, { timestamps: true });

// userSchema.methods.getJWT = async function () {
//   return jwt.sign({ _id: this._id }, "DEV@Tinder$790", { expiresIn: "7d" });
// };

// userSchema.methods.validatePassword = async function (passwordInputByUser) {
//   return bcrypt.compare(passwordInputByUser, this.password);
// };

// module.exports = mongoose.model("User", userSchema);
