const Favourite = require("../models/favourite")
const Home = require("../models/Home")


exports.Addtohome =(req,res,next)=>{
    res.render('host/addHome',{pageTitle:'Add your home',currentPage:'HomeAdded'})
}

exports.PostAddHome=(req,res,next)=>{

  const{housename,location,Rooms,Rating,description}=req.body
  const home=new Home(housename,location,Rooms,Rating,description)
  home.save();
  res.render('host/homeAdded',{pageTitle:'Home Added Successfully',currentPage:'HomeAdded'})
}

exports.getHomes=(req,res,next)=>{
    Home.fetchAllHomes().then(([houseNames])=>{
      
 res.render('store/home-list',{houseNames:houseNames,pageTitle:'Airbnb Home',currentPage:'Home'})
    })
  }

  
exports.getHomeDetails=(req,res,next)=>{
    const homeId=req.params.homeId;
   
     Home.findById(homeId).then(([homes])=>{
      const home=homes[0];
      if(!home){
       res.redirect("/")
      }
    else{console.log("Home details found yes",home)
     res.render('store/home-detail',
      {pageTitle:'Home Detail',currentPage:'Home', 
        home:home     
     })}
      
     })
     
  }

  exports.getFavouritesList=(req,res,next)=>{
    const houseNames= Home.fetchAllHomes().then(([houseNames])=>{
 res.render('store/home-list',
  {houseNames:houseNames,
    pageTitle:'Airbnb Home',
    currentPage:'Home'})
    })
  }

  exports.postAddFavourite=(req,res,next)=>{
    console.log("here is your response",req.body)
      console.log("your id is ",req.body.homeId)
    Favourite.addToFavourite(req.body.homeId,error=>{
      if(error){
        console.log("Error in adding to favourite",error)
      }

     res.redirect('/favourites')
    })
    
  } 


exports.getFavourites=(req,res,next)=>{
  Favourite.getFavourites(favourites=>{
     Home.fetchAllHomes().then(([houseNames])=>{
      const favouriteHomes=houseNames.filter(home=>favourites.includes(home.id))
      console.log("favourite homes are",favouriteHomes)
res.render('store/favourites',{pageTitle:'My favourites',currentPage:'favourite',favouriteHomes:favouriteHomes})
   } ) 
  }
)

}

exports.postDeleteHome = (req, res, next) => {
  const homeId = req.params.homeId;
  console.log('Came to delete ', homeId);
  Home.deleteById(homeId).then(() => {
    res.redirect("/");
  }).catch(error => {
    console.log('Error while deleting ', error);
  })
};