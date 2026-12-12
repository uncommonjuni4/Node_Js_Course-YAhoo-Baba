// const mongoose =  require('mongoose');


import mongoose from 'mongoose';

import  monogosePageinate from 'mongoose-paginate-v2'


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


contactScehma.plugin(monogosePageinate);






const contactRoute = mongoose.model("contacts",contactScehma);

// module.exports = contactApp;

export default contactRoute;