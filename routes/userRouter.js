const express=require('express')
const userRouter=express.Router()
const userHomes=require('../controller/homes')
userRouter.get("/",userHomes.getHomes) 
userRouter.get("/homes/:homeId",userHomes.getHomeDetails)
userRouter.get("/favourites",userHomes.getFavourites)  
userRouter.post("/favourites",userHomes.postAddFavourite) 
  module.exports=userRouter;
  