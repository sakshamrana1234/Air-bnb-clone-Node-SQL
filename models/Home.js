const db=require("../utils/databaseUtil")
module.exports= class Home{
constructor(houseName,location,Price,Rating,description,id){
  this.houseName=houseName;
  this.location=location;
  this.Price=Price;
  this.Rating=Rating;
  this.description=description ;
  this.id=id;
}

save() {

  return db.execute(
    `INSERT INTO homes (houseName, Location, Price, Rating, description) VALUES (?, ?, ?, ?, ?)`,
    [this.houseName, this.location, this.Price, this.Rating, this.description]
    
  );
}

  static fetchAllHomes() {
    return db.execute("SELECT * FROM homes");
  }

static findById(id){
   return db.execute('SELECT * FROM homes WHERE id=?',[id])
}

static deleteById(id) {
  return db.execute('DELETE FROM homes WHERE id = ?', [id])
    .then(([result]) => {
      console.log("Delete result:", result);
      return result;
    });
}
}