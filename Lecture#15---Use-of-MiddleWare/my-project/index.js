const express =  require('express');

const app =  express();




app.listen(3000, ()=>{
    console.log("Server succesfully Run at Port  3000");
    
})



////1___Apppication MiiddleWare 


/// make    middewasre for all 

// app.use((req ,res, next)=>{
//     console.log("MiddleWare Created succesfully");
//     next();
// });




////if we want to run   the commmand at single url 

// const  homeMidleWare  =  ((req ,res, next)=>{
//     console.log("MiddleWare Created succesfully");
//     next();
// });




//make route for  home page

// app.get('/',homeMidleWare,(req, res)=>{

//     res.send("Welcome to Home PAge");

    
// })




// for about page 

// app.get('/about', (req, res)=>{


//     res.send("About Page");
// })


// 2_ Router MiddleWare



// const router = express.Router();


// router.use((req, res, next)=>{
//     console.log("Router base  middeware");

//     next();

    
// })



// // ////make home   page usel
// router.get('/', (req, res)=>{
//     res.send("Router middeware home Page");

// })



// app.use('/', router);






// ----3----Error base    middleware



app.get('/',(req, res)=>{
    res.send("Welocme ro Home  Page");

})




app.use((err, req,res, next)=>{

    console.log(err);
    res.status(500).send("Somryhing brokw");

    
})

// if user wnter not etist iurl 


app.use((req, res)=>{
    res.send("404 Ertror : page not Found");
})