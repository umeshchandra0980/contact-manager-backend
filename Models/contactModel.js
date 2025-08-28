const { request } = require("express");
const mongoose = require("mongoose");
const contactSchema = mongoose.Schema({
    user_id:{
        type:mongoose.Schema.Types.ObjectId,
        required:true,
        ref:"user",
    },

    name:{
        type:String,
        required:[true,"plese add to the contact name"]
    },
    email: {
        type:String,
       
      
        required:[true,"plese add the contact email adress"]
    },
    phone: {
        type:String,
       
      
        required:[true,"plese add the contact phone number"]
    }
    ,

    




},

{
    timestamps: true 
}
   
)

module.exports = mongoose.model("contact",contactSchema)