const mongoose =  require('mongoose');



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



const contactApp = mongoose.model("contact",contactScehma);

module.exports = contactApp;