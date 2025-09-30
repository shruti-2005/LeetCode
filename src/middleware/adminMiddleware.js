const jwt = require("jsonwebtoken");
const User = require("../models/user");
const redisClient = require("../config/redis");


const adminMiddleware = async(req,res,next)=>{
  try {
    
    const {token} = req.cookies;
    if(!token){
      throw new Error("Token is not present");
    }

   const payload = jwt.verify(token,process.env.JWT_KEY);

   const{_id} = payload;

   if(!_id){
    throw new Error("Invalid token");
   }

   const result = await User.findById(_id);

   //Check if admin is trying to register

   if(payload.role!='admin')
       throw new Error("Invalid token");

   if(!result){
    throw new Error("User doesn't exist !")
   }

   //check if token isnt present in redish blocklist
  
    const isBlocked = await redisClient.exists(`token:${token}`);

    if(isBlocked)
        throw new Error("Invalid token");

    req.result = result;

    next();


  } catch (error) {
      res.status(401).json({ error: error.message });
  }
}

module.exports = adminMiddleware;