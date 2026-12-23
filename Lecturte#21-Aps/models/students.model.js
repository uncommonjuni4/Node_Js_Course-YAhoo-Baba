const mongoose = require('mongoose');



const StudentsSchema = new mongoose.Schema(
    {

     first_Name:{
        type :String,
        require:true,
     },

     last_Name:{
        type :String,
        require:true,
     },


     email:{
        type :String,
        require:true,
        unique:true,
     },


     phone_No:{
         type :String,
        require:true,
        unique:true,
     },


      gender:{
           type :String,
        require:true,
        enum:['male', 'female', 'other']
      },




    }
)



const student = mongoose.model('Students', StudentsSchema);

module.exports =student;