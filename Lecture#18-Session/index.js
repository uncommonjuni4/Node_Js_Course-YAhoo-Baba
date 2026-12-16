const  express = require('express');

const app = express();


const session  = require('express-session');

const mnogoStore =  require('connect-mongo').default;



// make server 

app.use(session({

    secret:"JuniKey",
    resave:false,
    saveUninitialized:false,
    store: mnogoStore.create({ mongoUrl: "mongodb://127.0.0.1:27017/session" }),
    cookie:{maxAge: 1000 * 60 * 60 *24}
}))




app.listen(3000, ()=>{
    console.log('Server successfully Run at Port 3000');

})


////see username
app.get('/',(req, res)=>{

     if(req.session.name){

 res.send(`User Name :  ${req.session.name} in Session `)
    }else{
        res.send(`User Name is Not set in  session `)
    }

})



app.get('/set-user',(req,res)=>{

    req.session.name = "Junaid Hassan"

    res.send("<h1>User name successfully Set in Seeions</h1>");
})



app.get('/get-user',(req, res)=>{

    if(req.session.name){

 res.send(`User Name :  ${req.session.name} in Session `)
    }else{
        res.send(`User Name is Not set in  session `)
    }

})



app.get('/destory',(req, res)=>{

    req.session.destroy((error)=>{

        if(error){
         res.status(500).send("Server Error");
        }
res.send( "Session successfully Destoryed");

    })
})