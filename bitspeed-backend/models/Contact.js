const mongoose = require("mongoose")

const contactSchema = new mongoose.Schema({

 phoneNumber:{
  type:String,
  default:null
 },

 email:{
  type:String,
  default:null
 },

 linkedId:{
  type:mongoose.Schema.Types.ObjectId,
  default:null
 },

 linkPrecedence:{
  type:String,
  enum:["primary","secondary"],
  required:true
 }

},{
 timestamps:true
})

module.exports = mongoose.model("Contact",contactSchema)