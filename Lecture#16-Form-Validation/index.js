const  express =   require("express");



const app = express();


const {body , validationResult}= require('express-validator');

////use   middleware


app.set('view engine', 'ejs');


app.use(express.urlencoded({extended:false}));


app.use(express.json());




const validRegistteration = [

    body('name')
    .notEmpty().withMessage("UserName Must be Required")
    .isAlpha().withMessage("UserNAme must be in   character")
    .custom(value =>{
        if(value == "admin"){
        
            throw new Error("Admin name canneotb be  admin")

        }
    }),
    body('email')
    .isEmail().withMessage("Plz provide correct mail"),
    body('password')
    .isLength({min:4}).withMessage("Plaz give  xocrect oassowe"),

    body('city')
    .isAlpha().withMessage("Message must be in letters"),

    body('select')
    .isIn(['Sahiwal,Sahiwal2,Sahiwal3,Sahiwal4,'])
    .withMessage("select between Sahiwal,Sahiwal2,Sahiwa3,Sahiwal4")

]



//make server


app.listen(3000, ()=>{
    console.log("Server SucessFully Run at 3000");
    
});




app.get('/', (req, res)=>{

    
    // res.send('hwe')
    res.render('form1', {error:[]} );

})


app.post('/form-submit',validRegistteration,(req, res)=>{
    const error = validationResult(req);


    if(error.isEmpty()){


        return res.send(req.body);
        
    }
    
    
    
     res.render('form1', {error:error.array()})
    
})








