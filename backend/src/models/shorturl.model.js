import mongoose from "mongoose";

const shortUrlSchema = new mongoose.Schema({

    full_url:{
         type:String,
         required:true
    },
    short_url:{
        type:String,
        required:true,
        index:true,           //indexing kr rhe b tree banta nhi to search krna pad rha millions of urls me just open the cabinet like anurag to uske cabinet se aa gyi url
        unique:true
    },
    Clicks:{
         type:Number,
         required:true,
         default:0
    },
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
       // required:true  but there are times user nhi to required true hta diya
    }
});
//shortUrlSchema.index({ short_url: 1, user: 1 });   chahe to aise bhi indexing de skte upar dene ki wajah  

const shortUrl = mongoose.model("shortUrl",shortUrlSchema);

export default shortUrl;