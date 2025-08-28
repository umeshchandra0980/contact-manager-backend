const { request } = require("express");
const mongoose = require("mongoose");
const userSchema = mongoose.Schema({
    username:{
        type:String,
        required:[true,"plese add to the contact name"]
    },
    email: {
        type:String,
        required:[true,"plese add the contact email adress"],
        unique:[true,"emai address already exits"]
    },
    password: {
        type:String,
       
        unique:[true,"emai address already exits"],
        required:[true,"plese add password number"]
    },

},

{
    timestamps: true 
}
   
)

module.exports = mongoose.model("User",userSchema)