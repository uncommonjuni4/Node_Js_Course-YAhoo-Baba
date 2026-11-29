const express = require('express');

const app = express();

const mongoose = require('mongoose');


////consct our scheen 


const contactApp = require('./models/contact.model');

app.use(express.urlencoded({ extended: false }));

const contactData = mongoose.connect("mongodb://127.0.0.1:27017/Contact").then(()=>{
    
    console.log("DataBase Connected ");
})




///listen server 


app.listen(3000, ()=>{
    console.log("SucessFully Run at Port 3000");
    
})



app.set('view engine', 'ejs')
app.use(express.static('public'));



app.get('/',  async(req, res)=>{

    const data =  await contactApp.find();
    res.render('home',{data})

//  res.json(data)
})

// 2nd route;
app.get('/add-contact',(req,res)=>{
    res.render('add-contact');
})

//for get data of update 

app.post('/add-contact',(req,res)=>{
   
})




//for show singe user data
app.get('/show-contact/:id',  async(req,res)=>{

    const data = await contactApp.findOne({_id: req.params.id});

    // res.json(data);


    res.render('show-update' ,{data});
})




///for uPDATE contec


app.get('/update',(req,res)=>{
    res.render('update');
})


app.post('/update',(req,res)=>{
    
})


//for elete user


app.get('/delete',(req,res)=>{
    res.send('welcome to Delete ')
})