//import {Request,Response,NextFunction} from "express";
//import {AppError} from "../errors/AppError"

//ye jo err dikh rha isi se pta chal rha computer ko ki ye error handle kr rha
//ye global error handler jo ki saari errors ko check krta
export const errorHandler = (err,req,res,next) => {        
    if (err instanceof AppError) {
      return res.status(err.statusCode).json({
        success: false,
        message: err.message,
      });
    }

   console.error(err);
    res.status(500).json({
      success: false,
      message: err.message || "Internal Server Error",
    });
  };
  
  //apperror ye khud se ek class banayi
  export class AppError extends Error {  
      statusCode;
      isOperational;   //ye operational error hai ya business logic me error hai
    
      //by default ye constructor call hota 
      constructor(message, statusCode = 500, isOperational = true) {
        super(message); // ye extended cheej hai
        this.statusCode = statusCode;
        this.isOperational = isOperational;
        Error.captureStackTrace(this, this.constructor);
      }
    }
    
    export class NotFoundError extends AppError {
      constructor(message = "Resource not found") {
        super(message, 404);
      }
    }
    
    export class ConflictError extends AppError {
      constructor(message = "Conflict occurred") {
        super(message, 409);
      }
    }
    
    export class BadRequestError extends AppError {
      constructor(message = "Bad request") {
        super(message, 400);
      }
    }
    
    export class UnauthorizedError extends AppError {
      constructor(message = "Unauthorized") {
        super(message, 401);
      }
    }