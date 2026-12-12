
// const express = require('express');

import express from 'express';

const Route = express.Router();

// import  contactRoute  from  '../models/contact.model.mjs';

import {getContact ,AddContact, AddContactPage  , ShowContact  ,updateContact  ,updateContactPost   ,DelateContact } from '../controllers/controler.mjs'



Route.get('/',  getContact)

// 2nd route;
Route.get('/add-contact',AddContact)

//for get data of update 

Route.post('/add-contact',AddContactPage);




//for show singe user data
Route.get('/show-contact/:id',ShowContact )




///for uPDATE contec


Route.get('/update/:id',updateContact )


Route.post('/update/:id',updateContactPost)


//for elete user


Route.get('/delete/:id',DelateContact )



export default Route;