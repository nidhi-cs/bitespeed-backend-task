const Contact = require("../models/Contact")

module.exports = async (req,res)=>{
console.log( "req body",req.body)
 console.log("Headers:", req.headers);
 const {email,phoneNumber} = req.body || {};

 try{

  // find existing contacts
  const existingContacts = await Contact.find({
   $or:[
    {email:email},
    {phoneNumber:phoneNumber}
   ]
  })

  // CASE 1 : No contact exists
  if(existingContacts.length === 0){

   const newContact = await Contact.create({
    email,
    phoneNumber,
    linkPrecedence:"primary"
   })

   return res.json({
    contact:{
     primaryContactId:newContact._id,
     emails:[email],
     phoneNumbers:[phoneNumber],
     secondaryContactIds:[]
    }
   })
  }

  // find primary contact
  let primaryContact = existingContacts.find(
   c => c.linkPrecedence === "primary"
  )

  if(!primaryContact){
   primaryContact = existingContacts[0]
  }

  // get all linked contacts
  const linkedContacts = await Contact.find({
   $or:[
    {_id:primaryContact._id},
    {linkedId:primaryContact._id}
   ]
  })

  let emails = []
  let phones = []
  let secondaryIds = []

  linkedContacts.forEach(c=>{
   if(c.email && !emails.includes(c.email)) emails.push(c.email)
   if(c.phoneNumber && !phones.includes(c.phoneNumber)) phones.push(c.phoneNumber)

   if(c.linkPrecedence === "secondary"){
    secondaryIds.push(c._id)
   }
  })

  // if new info arrives create secondary
  if(!emails.includes(email) || !phones.includes(phoneNumber)){

   const newSecondary = await Contact.create({
    email,
    phoneNumber,
    linkedId:primaryContact._id,
    linkPrecedence:"secondary"
   })

   secondaryIds.push(newSecondary._id)

   if(email && !emails.includes(email)) emails.push(email)
   if(phoneNumber && !phones.includes(phoneNumber)) phones.push(phoneNumber)
  }

  res.json({
   contact:{
    primaryContactId:primaryContact._id,
    emails,
    phoneNumbers:phones,
    secondaryContactIds:secondaryIds
   }
  })

 }
 catch(error){
  console.log(error)
  res.status(500).json({error:"Server Error"})
 }

}

