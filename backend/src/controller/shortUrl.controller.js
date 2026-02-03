//const hum kitne bhi export kr skte par default ek hi kar skte
//async daal diya kyuki await wagera use karenge future me

import { getShortUrl } from "../dao/shortUrl.js";
import { createShortUrlWithUser, createShortUrlWithoutUser } from "../services/shortUrl.service.js";
//import { generateNanoId } from "../utils/helper.js";
import wrapAsync from "../utils/tryCatchWrapper.js";

export const createShortUrl = wrapAsync( async (req,res) => {//async (req,res,next) => {
   
    let data = req.body;       //ye sirf post request me work krti hai //yaha slug bhi likh sakte sath me {url,slug} par jaruri nhi slug mile as if without useer to
    let shortUrl
    if(req.user){
        shortUrl = await createShortUrlWithUser(data.url,req.user._id,data.slug)
    }else{  
        shortUrl = await createShortUrlWithoutUser(data.url)
       }
     //const shortUrl = await createShortUrlWithoutUser (url); // aur ye kuch time lega
    // res.send(process.env.APP_URL + shortUrl);
     res.status(200).json({shortUrl : process.env.APP_URL + shortUrl}); 
})

//ye banane ki no need
// export const createShortUrlAuth = wrapAsync(async(req,res) => {
//     const {url} = req.body;
//     const shortUrl = await createShortUrlWithUser(url,req.user._id)
//     res.status(200).json({shortUrl : process.env.APP_URL + shortUrl})
// })

export const redirectFromShortUrl = wrapAsync(async (req,res) => {
    const {id} = req.params;
    const url = await getShortUrl(id);  //as such service ka kuch kaam nhi bus data fetch krna
    if(!url) throw new Error("Short URL not found");
    res.redirect(url.full_url);
})


export const createCustomShortUrl = wrapAsync(async (req,res)=>{
    const {url,slug} = req.body
    const shortUrl = await createShortUrlWithoutUser(url,customUrl)
    res.status(200).json({shortUrl : process.env.APP_URL + shortUrl})
})  













// export const createShortUrl = async (req,res) => {
//     let {url} = req.body;       //ye sirf post request me work krti hai
//     //const shortUrl = nanoid(7); //isko hum dekh rhe ek function me convert kr skte to utils me bna diya function
          
//     //ye pura service me daal diya

//     //    const shortUrl = generateNanoId(7); 
// //     const newUrl = new urlSchema({
// //         full_url:url,
// //         short_url:shortUrl
// //     })
// //     newUrl.save();
// //      console.log(url);
// //     res.send(nanoid(15));  
//    const shortUrl = await createShortUrlService(url); // aur ye kuch time lega
//     //res.send(shortUrl);
//     res.send(process.env.APP_URL + shortUrl);
// }