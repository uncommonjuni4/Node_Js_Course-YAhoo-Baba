const express = require('express');


const app = express();


const mongoose = require('mongoose');



const StudentRoutes= require('./routes/students.routes');


const PORT = process.env.PORT||3000;

const DbConnect = require('./config/database');


DbConnect();


app.use(express.json());

app.use(express.urlencoded({extended:false}));


app.use('/api/students',StudentRoutes)


app.listen(PORT,()=>{
    
    console.log(`Server run at  ${PORT} Port  `);
    
})