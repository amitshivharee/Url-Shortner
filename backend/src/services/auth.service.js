import  jsonwebtoken from "jsonwebtoken";
import User from "../models/user.model.js";
import { createUser, findUserByEmail, findUserByEmailByPassword } from "../dao/user.dao.js";
import { ConflictError } from "../utils/errorHandler.js";
import { signToken } from "../utils/helper.js";

export const registerUser = async(name,email,password) => {
     const user = await findUserByEmail(email);
     if(user) throw ConflictError("User already exists");
    
     const newUser = await createUser(name,email,password);
     
     const token = await signToken({id:newUser._id});
     //return newUser;
    return {token,user};
}

export const loginUser = async(email,password) => {
     const user = await findUserByEmailByPassword(email);
     // if(!user) throw new Error("User not found");
     if(!user) throw new Error("Invalid email or password")
 
     const isPasswordValid = await user.comparePassword(password)
     if(!isPasswordValid) throw new Error("Invalid email or password")
     //if(!user || user.password !== password) throw new Error("Invalid credentials");
     
     const token = signToken({id:user._id});
     //return newUser;
    return {token,user};
}