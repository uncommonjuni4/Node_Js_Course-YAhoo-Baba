const express = require('express');
const app = express();


const cookierParser= require('cookie-parser');



app.use(cookierParser());




///homepage 

app.get('/', (req, res)=>{

    const  UserName = req.cookies.UserName;

    if(!UserName){
    
        return res.send("<h1>Cookies not Found </h1>");

    }else{

        return res.send(`Welcome To Home Page Dear  : ${UserName} !`);
    }

})

//setcooke

app.get('/setCookie', (req, res)=>{


    res.cookie("UserName" ,"Junaid Hassan", {
 
        maxAge:60000,
        httpOnly:true,


    })

    res.send("Cookeies send SuucessFully");

})


//get cookie

app.get('/getCookie',(req,res)=>{

    const  UserName = req.cookies.UserName;

    if(!UserName){
    
        return res.send("<h1>Cookies not Found </h1>");

    }else{

        return res.send(`Cookies Found : ${UserName}`);
    }
})


//delate cookie

app.get('/clearCookie',(req, res)=>{

    res.clearCookie("UserName");

    res.send("Cookies SuucessFully  Remove")
})
app.listen(3000, () => {
    console.log('Server successfully Run at Port 3000');
});
