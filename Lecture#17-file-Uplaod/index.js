const express = require('express');

const app = express();

const multer =   require('multer');

const path = require('path');



app.set('view engine', 'ejs');


app.use(express.json());

app.use(express.urlencoded({extended: false}));



app.listen(3000,()=>{

   console.log('server successfully run at 3000');
})






// make url 

app.get('/upload', (req,res)=>{

    res.render('form');
})




///nake  the stirage  mean 

const storage = multer.diskStorage({
    destination:(req, file , cb)=>{

        cb(null, './uploads');
    },
    filename: (req , file ,  cb)=>{
const NewFileName = Date.now()+ path.extname(file.originalname) ;
        cb(null,NewFileName)
    }
})


//make  chelc to ukpad onky i,ah
// const fileFilter = (req,file , cb )=>{

//     if(file.mimetype.startsWith('image/')){
//         cb(null, true)
        
//     }else{
//         cb(new Error("Only uplaod  image "), false)

//     }
// }



// makr chek for ous mulid fields


const fileFilter = (req,file , cb )=>{

    if(file.fieldname == 'filedata'){

        if(file.mimetype.startsWith('image/')){
        cb(null, true)
        
    }else{
        cb(new Error("Only uplaod  image "), false)

    }
    }else if(file.fieldname == 'filedoc'){
        
 if(file.mimetype.startsWith('application/pdf')){
        cb(null, true)
        
    }else{
        cb(new Error("Only uplaod  pdf "), false)
        
    }
    
}else{
    

    cb(new Error("unkow feeild "), false)
    }

    
}


///2nd set limi

const uplaod = multer({
    storage:storage,
    limit :{
    filesize: 1024*1024 *3
    },
    fileFilter:fileFilter
})



///nake  rroute for post 

// app.post('/form-submit', uplaod.single('filedata'), (req,res)=>{

//     if(!req.file ){
//         return res.status(400).send("File not uplaod")
//     };
//     res.send(req.file);
// })


///if we eant to ukod mar than 1 file


// app.post('/form-submit', uplaod.array('filedata', 3), (req,res)=>{

//     if(!req.files ){
//         return res.status(400).send("File not uplaod")
//     };
//     res.send(req.files);
// })



// if we wanr to enter more  fiels 

app.post('/form-submit', uplaod.fields([


    {name : "filedata" , maxCount:1},{name:"filedoc", maxCount:3}

]), (req,res)=>{

    if(!req.files ){
        return res.status(400).send("File not uplaod")
    };
    res.send(req.files);
})

app.use((error, req, res, next)=>{
    if(error instanceof multer.MulterError){

        if(error.code == "LIMIT_UNEXPECTED_FILE"){
          return res.status(400).send(`multer Error : ${error.code} `)   
        }
        return res.status(400).send(`multer Error :#${error.message}  `)
    }else if(error){
return res.status(500).send(`Something wents Wrong `)
    }

    next();
});

