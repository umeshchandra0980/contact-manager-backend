const asyncHandler = require("express-async-handler");
const bcrpt = require("bcrypt")
const User = require("../Models/userModel");
const { use } = require("../routes/ContactRoute");
const jwt = require("jsonwebtoken")

// @desc Get all users
// @route GET /api/users
// @access Public
const registerUsers= asyncHandler(async (req, res) => {

    const {username,email,password} = req.body
    // if(!username || !email ||!password){
    //     res.status(400);
    //     con sole.log("dddd")
    //     throw new Error("All feilds are madotayry")
    // }
   console.log(`${username}`)
    const userAvaiable = await User.findOne({email});
    if (userAvaiable){
        res.status(400)
        throw new Error("User already exits ")
    }


 //hash 
 console.log(password)
 const hashedPassword = await bcrpt.hash(password,10)
 const user = await User.create({
    username,email,password:hashedPassword
})

if(user) {
    res.status(201).json({id:user.id,email:user.email,})
}
else{
    res.status(400)
    throw new Error("user dara u not valud")
}
console.log(hashedPassword)
//  res.send({message:"ffffff"})
});

const loginUser= asyncHandler(async (req, res) => {
  
    const {email,password} = req.body
    if (!email || !password){
        res.status(400)
        throw new Error("ALL fields are madatory")
    }

    const user = await User.findOne({email});
    if(user && (await bcrpt.compare(password,user.password))){
       const  acccestoken = jwt.sign({
        user:{
            username:user.username,
            email:user.email,
            id:user.id
        },
       },process.env.ACCESS_TOKEN_SECRET,{expiresIn:"40m"})
        res.status(200).json({acccestoken})
    }
else{
    res.status(401)
    throw new Error("email or password is not valid")
}
   });


   //privae user information
   const currentUser= asyncHandler(async (req, res) => {
    res.send({message:"currect user Information"})
   });

   
   

module.exports = {registerUsers,loginUser,currentUser};