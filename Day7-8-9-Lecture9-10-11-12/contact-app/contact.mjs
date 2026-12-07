// const express = require('express');

import express from 'express'
import dotenv from 'dotenv'


dotenv.config();
const app = express();

import {ConnectDb}  from './Config/database.mjs';




// const ContactRoutes = require('./Routes/contacts.routes.mjs');

import  Route from './Routes/contacts.routes.mjs';


////consct our scheen 

// dtabase connection 

ConnectDb();


const PORT = process.env.PORT;





// const contactApp = require('./models/contact.model');




app.use(express.urlencoded({ extended: false }));




///listen server 


app.listen(PORT, ()=>{
    console.log(`SucessFully Run at Port ${PORT}`);
    
})



app.set('view engine', 'ejs')
app.use(express.static('public'));

app.use(Route);

