// const mongoose =  require('mongoose');


import mongoose from 'mongoose';

const contactScehma = mongoose.Schema({


    firstName :
    {
        type: String
    },
    lastName :{
        type: String
    },

    email :{
        type: String
    },

    phone :{
        type: String
    },

    Address:{
        type: String
    }



})



const contactRoute = mongoose.model("contacts",contactScehma);

// module.exports = contactApp;

export default contactRoute;