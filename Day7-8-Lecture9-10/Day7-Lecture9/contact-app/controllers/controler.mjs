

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
  
    res.redirect('/')
    // res.send(conact);
}







 export const ShowContact  =async(req,res)=>{

    const data = await contactRoute.findOne({_id: req.params.id});

    // res.json(data);


    res.render('ShowProfile' ,{data});
}


 export const updateContact = async(req,res)=>{

    const data = await contactRoute.findOne({_id: req.params.id});

    // res.json(data);


    res.render('update' ,{data});

}



export const updateContactPost = async(req,res)=>{
    
    // await contactRoute.findByIdAndUpdate(req.params.id,)

    // res.send(req.body)

    const {firstName ,lastName,email, phone , Address}= req.body;



    await contactRoute.findByIdAndUpdate(req.params.id,{firstName ,lastName,email, phone , Address} );

    res.redirect('/');
     

}





export const  DelateContact= async(req,res)=>{
   
     await contactRoute.findByIdAndDelete(req.params.id);
     res.redirect('/')
}