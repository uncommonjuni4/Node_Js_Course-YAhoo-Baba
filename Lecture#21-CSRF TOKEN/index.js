///import express
const express = require('express');
const app = express()

//import crefu


const csrf = require('csurf');
const cookieParser = require('cookie-parser');




app.set('view engine','ejs');

app.use(express.json())

app.use(express.urlencoded({extended:false}));


app.use(cookieParser());


const csrfProtection = csrf({cookie:true});


app.get('/',(req,res)=>{

    res.send("Welcome to HomePage");
})



app.get('/form',csrfProtection, (req, res)=>{

    res.render('form', {csrfToken :req.csrfToken()});

})

app.post('/submit',csrfProtection,(req, res)=>{

    res.send(req.body);

    
})

app.listen(3000, ()=>{
    console.log("Server Run  at Port 3000");
    
})


