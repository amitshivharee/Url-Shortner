// kabhi kabhar services me class component bhi dekhne ko mil skte hai
//jisme chote chote methods ya function bne ho skte jaise mongoose ke methos mongoose.findById
//ab hamara application itna bda nhi to hum normal functions se kaam chla skte no need to make class
//and on the same time hme inheritence bhi nhi krna
//bahut choti applicatino hai hamari

import { generateNanoId } from "../utils/helper.js";
import urlSchema from "../models/shorturl.model.js  ";
import { getCustomShortUrl, saveshortUrl } from "../dao/shortUrl.js";


export const createShortUrlWithoutUser = async (url) => {
    
      const shortUrl = await generateNanoId(7); 
      if(!shortUrl) throw new Error("Short URL not generated"); 
       await saveshortUrl(shortUrl,url)   //here url - longUrl
       return shortUrl; 
   
}

export const createShortUrlWithUser = async (url,userId,slug = null) => {        //sirf withuser ke pass ki adhikar custom url ka ho skta pehle se koi same custom url ho to wo bhi ckeck krna hoga
    const shortUrl = slug ||  generateNanoId(7);
    const exists = await getCustomShortUrl(slug);
    if(exists) throw new Error("This Custom Url already exists");
    await saveshortUrl(shortUrl,url,userId);
    return shortUrl;
}



// export const createShortUrlWithoutUser = async (url) => {
//     const shortUrl = await generateNanoId(7); 
//    //ye itna code ab dao me likh diya
//     // const newUrl = new urlSchema({
//     //     full_url:url,
//     //     short_url:shortUrl
//     // })
//     // newUrl.save();
//     await saveshortUrl(url,shortUrl)   //here url - longUrl
//     return shortUrl
//      //console.log(url);
//     //res.send(nanoid(15));  
// }