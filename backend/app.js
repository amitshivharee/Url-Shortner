import express from "express";
import dotenv from "dotenv";

import connectDB from "./src/config/mongo.config.js";
// import urlSchema from "./src/models/shorturl.model.js";
import short_Url from "./src/routes/shortUrl.route.js";
import {nanoid} from "nanoid";
import { redirectFromShortUrl } from "./src/controller/shortUrl.controller.js";
import auth_routes from "./src/routes/auth.routes.js";
import cookieParser from "cookie-parser";

dotenv.config("./.env");

import { errorHandler } from "./src/utils/errorHandler.js";
import cors from "cors";
import { attachUser } from "./src/utils/attachUser.js";

const app = express();

app.use(cors({
    origin:"http://localhost:5173",             //your React app 
    credentials:true      //this allows the the  cookie to be sent
}));         //hmne ise set nhi kra to sabko allow karega good for practice not for production


app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(cookieParser());

app.use(attachUser)     //ye login krke rakhega user ko 5 min ke liye 

//auth pupose 
app.use("/api/auth",auth_routes);
//POST -- create short url
app.use("/api/create",short_Url); // hum app ko bol rhe ki use karo routes me jao wha post and get ka pta chlega
//GET -- Redirection
app.get("/:id",redirectFromShortUrl); 

//error handler
app.use(errorHandler);

app.listen(3000,() => {
      connectDB();      //ab connect to ho gya par data daalne ke liye schema banana padega
    console.log(`Server is listening on http://localhost:3000`);
})









//abhi hame routes kitne chahiye
      // /api/:shortUrl




//app.get("/:id",async(req,res) => {       // /api/:shortUrl
    //const {shortUrl} = req.params;
//     const {id} = req.params;
//     const url = await urlSchema.findOne({short_url:id})   //short_url:shortUrl
//     if(url){
//         res.redirect(url.full_url)
//     }else{
//         res.status(404).send("Not Found")
//     }
// });

