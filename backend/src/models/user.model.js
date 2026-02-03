import mongoose from "mongoose";
import bcrypt from "bcrypt"

const userSchema = new mongoose.Schema({
      name:{
        type:String,
        required:true,
      },
      email:{
        type:String,
        required:true,
        unique:true,
      },
      password:{
        type:String,
        required:true,
        select: false        //yha select false taaki kahi aise hi select na hoke console me password dikh jaaye
      },
      avatar:{
        type:String,
        required:false,
        // default:function(){
       //     return getGravatarUrl(this.email);
        //},
        default:"https://www.gravatar.com/avatar/00000000000000000000?d=mp",
      },
    });

    function getGravatarUrl(email) {
        const hash = require('crypto')
        .createHash('md5')
        .update(email.trim().toLowerCase())
        .digest('hex');
        return `https://wwww.gravatar.com/avatar/${hash}?d=mp`;
    }
    //   links:[          //circular referencing nhi krte kabhi
    //     {
    //         type:mongoose.Schema.Types.ObjectId,
    //         ref:"ShortUrl",
    //     }
    //   ]
  
    userSchema.methods.comparePassword = async function (password) {
      return await bcrypt.compare(password, this.password);
    };
    
    userSchema.set('toJSON', {
      transform: function (doc, ret) {
        delete ret.password;
        delete ret.__v;
        return ret;
      }
    });

    userSchema.pre("save", async function (next) {
      if (!this.isModified("password")) return next();     //ye pehli baar nhi clega jab agli password dala to ye next pe cla jaayega
      this.password = await bcrypt.hash(this.password, 10);
      next();
    });

    const User = mongoose.model("User",userSchema);

   export default User;

