// const mongoose = require('mongoose');
import  mongoose  from 'mongoose';

import dotenv from 'dotenv'


dotenv.config();

export const ConnectDb = ()=>{

mongoose.connect(process.env.Mogo_URL).then(()=>{
    
    console.log("DataBase Connected ");
})

};





