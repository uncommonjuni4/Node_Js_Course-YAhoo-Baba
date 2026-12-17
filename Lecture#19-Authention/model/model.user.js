const mongose = require('mongoose');


const userSchema = mongose.Schema({

    UserName:{
        type : String,
        required: true,
        unique:true
    },
    UserPassword:{
        type:String,
        required:true
    }

})

module.exports= mongose.model("User", userSchema);
