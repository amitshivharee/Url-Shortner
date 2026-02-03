//dao - data access object
//hme jab kabhi bhi mongodb ki jagah kuch aur use krna to bus ye itna code change krna
import urlSchema from "../models/shorturl.model.js"
import { ConflictError } from "../utils/errorHandler.js";

export const saveshortUrl = async(shortUrl,longUrl,userId) => {
    try{
    const newUrl = new urlSchema({
        full_url:longUrl,
        short_url:shortUrl
    })
     if(userId){
        newUrl.user = userId
     }
    await newUrl.save();
    }
    catch(err){    //jaruri nhi conflict aaye kuch aur bhi ho skta error code 11000 ke liye conflict error aata
        if(err.code == 11000){
           throw new ConflictError("Shost Url already exists");
        }
        throw new Error(err);
    }
};
  
export const getShortUrl = async (shortUrl) => {
    return await urlSchema.findOneAndUpdate({short_url:shortUrl},{$inc:{Clicks:1}});
}

export const getCustomShortUrl = async(slug) => {
    return await urlSchema.findOne({short_url:slug});
}