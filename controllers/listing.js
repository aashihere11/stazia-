const Listing = require("../models/listing.js");
// const fetch = require('node-fetch');
// Node 18+ agar nahi hai
const fetch = (...args) => import('node-fetch').then(({default: fetch}) => fetch(...args));



module.exports.index = async(req, res)=>{
  console.log(req.query);
 const { category } = req.query; 
  if (category) {
    allListings = await Listing.find({ category });
  } else {
    allListings = await Listing.find({});
  }
  res.render("listings/index.ejs", { allListings , page: "listings"});
  };

  module.exports.search = async(req, res)=>{
    console.log(req.query);
    const{location} = req.query;
    let allListings;
    if(location){
         allListings = await Listing.find({location: {$regex: location, $options: "i" }})
    }  else {
    allListings = await Listing.find({});
   
  }
  res.render("listings/index.ejs", {allListings});
  };

 module.exports.renderNewForm = (req, res)=>{
 res.render("listings/new.ejs");
  ;}

module.exports.showListing = async(req, res)=>{
 let {id} = req.params;
const listing = await Listing.findById(id).populate({path :"reviews", populate: {path: "author"}}).populate("owner");
  if(!listing) {
   req.flash("error", "listing not found");
    return res.redirect("/listings");
     }
     res.render("listings/show.ejs", {listing});
      }

 module.exports.createListing = async(req,res) =>{
  const location = req.body.listing.location;
  const response = await fetch(`https://us1.locationiq.com/v1/search.php?key=${process.env.LOCATIONIQ_KEY}&q=${encodeURIComponent(location)}&format=json`);
  const data = await response.json();
  const lat = parseFloat(data[0]?.lat);
  const lon =  parseFloat(data[0]?.lon);
  if (!lat || !lon) {
    req.flash("error", "Invalid location, please try again");
    return res.redirect("/listings/new");
}
const category = req.body.listing.category|| "Trending";
  const newListing = new Listing({
    ...req.body.listing, 
    category : category,
    coordinates: { lat, lon },
    })
console.log("coordinates:", lat, lon);
 let url = req.file.path;
 let filename = req.file.filename;
  newListing.owner = req.user._id
 newListing.image = {url, filename};
  await newListing.save();

 req.flash("success", "new listing created");

 res.redirect("/listings");

}; 

 module.exports.editListing = async(req, res) =>{
   let {id} = req.params;
   const listing = await Listing.findById(id);
   if(!listing) {
   req.flash("error", "listing not found");
   return res.redirect("/listings");
   }
   console.log(listing);
   res.render("listings/edit.ejs", {listing});
   };



 module.exports.updateListing = async(req,res) =>{
  let {id} = req.params;
  let listing = await Listing.findByIdAndUpdate(id, {...req.body.listing}, { new: true });
  if(typeof req.file !== "undefined"){
   let url = req.file.path;
   let filename = req.file.filename;
   listing.image = {url, filename};
   await listing.save();
    }
  
   req.flash("success", "listing updated");
   res.redirect(`/listings/${id}`)
   };
   





 module.exports.deleteListing = async(req, res)=> {

 let {id} = req.params;

 await Listing.findByIdAndDelete(id);

 req.flash("success", "listing deleted");

res.redirect("/listings");

};