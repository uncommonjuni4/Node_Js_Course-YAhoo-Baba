

import express from 'express';

import moognose  from 'mongoose';

import  contactRoute  from  '../models/contact.model.mjs';




export const getContact = async(req, res)=>{


   

    const data =  await contactRoute.find();

    // res.send(data)
    res.render('home',{data})


//  res.json(data)
};




export const AddContact = (req,res)=>{

    res.render('add-contact');



}






export const AddContactPage  = async (req,res)=>{


    


     

    const conact = await contactRoute.insertOne({
   

         firstName: req.body.first_name,
         lastName: req.body.last_name,
         email: req.body.email,
         phone: req.body.phone,

    }
);

    // alert("User Added");
  
    res.redirect('/');
    


    // res.send(conact);
}







 export const ShowContact = async (req, res) => {

    // 1. Pehle ID check karein
    if (!moognose.Types.ObjectId.isValid(req.params.id)) {
        return res.render('404', { message: "Invalid ID" });
    }



    try{
          const data = await contactRoute.findOne({ _id: req.params.id });
    if (!data) {
        return res.render('404', { message: "Contact Not Found" });

    }

      res.render('ShowProfile', { data });

    }catch(error){

     res.render('500',{message : error})
    }

  
}



 export const updateContact = async(req,res)=>{


    const data = await contactRoute.findOne({_id: req.params.id});



     // 1. Pehle ID check karein
    if (!moognose.Types.ObjectId.isValid(req.params.id)) {
        return res.render('404', { message: "Invalid ID" });
    }



    try{

        const data = await contactRoute.findOne({ _id: req.params.id });
    if (!data) {
        return res.render('404', { message: "Contact Not Found" });

    }

     res.render('update' ,{data});

    }catch(error){

     res.render('500',{message : error})
    }


    

}



export const updateContactPost = async (req, res) => {

    const { firstName, lastName, email, phone, Address } = req.body;

    if (!moognose.Types.ObjectId.isValid(req.params.id)) {
        return res.render('404', { message: "Invalid ID" });
    }

    try {
        const data = await contactRoute.findOne({ _id: req.params.id });
        
        if (!data) {
            return res.render('404', { message: "Contact Not Found" });
        };

        await contactRoute.findByIdAndUpdate(req.params.id, { firstName, lastName, email, phone, Address });

        res.redirect('/');

    } catch (error) {
        res.render('500', { message: error });
    }
}






export const  DelateContact= async(req,res)=>{
   

    if(!moognose.Types.ObjectId.isValid(req.params.id)){
        res.render('404',{message:"Invalid Id"});
    }


    try{

       
     await contactRoute.findByIdAndDelete(req.params.id);
     res.redirect('/');

    }catch(error){
       res.render('500',{message:error});
    }


     
}