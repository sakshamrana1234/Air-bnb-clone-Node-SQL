const fs=require('fs');
const path=require('path');
const rootDir=require('../utils/pathUtil');


  const FavouriteDataPath=path.join(rootDir,'data','favourite.json');
  
module.exports= class Favourite{
  static addToFavourite(id,callback){
   Favourite.getFavourites((favourites)=>{

   if(favourites.includes(id)){
    return callback("Already in favourites");}
       
   else {
    
   favourites.push(id);
   fs.writeFile(FavouriteDataPath,JSON.stringify(favourites),callback);
   
    }
     })
  }

  static getFavourites(callback){
    fs.readFile(FavouriteDataPath,(err,data)=>{
    callback(!err? JSON.parse(data.toString()):[]);
  });
}
}
