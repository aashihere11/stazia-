const express= require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const{listingSchema, reviewSchema} = require("../schema.js")
const ExpressError = require("../utils/ExpressError.js");
const {isOwner} = require("../middleware.js") 
const Listing = require("../models/listing.js");
const {islogedin} = require("../middleware.js");
const listingController = require("../controllers/listing.js")
const {validateListing} = require("../middleware.js")
const multer  = require('multer')
const {storage} = require("../cloudconfig.js");
const upload = multer({ storage });
const fetch = (...args) => import('node-fetch').then(({default: fetch}) => fetch(...args));

  router
   .route("/")
    .get(  wrapAsync(listingController.index))
     .post(islogedin, upload.single('listing[image]'),wrapAsync(listingController.createListing), 
      (req, res) =>{
      res.send("file reached");
       })
    
       router.get("/search", wrapAsync(listingController.search));
    

  router.get("/new", 
    islogedin,
     listingController.renderNewForm);

  router
    .route("/:id")
    .get( wrapAsync(listingController.showListing))
    .put(islogedin, isOwner, validateListing, upload.single('listing[image]'), wrapAsync(listingController.updateListing))
    .delete( islogedin , isOwner, wrapAsync(listingController.deleteListing));
   
  async function updateOldListings() {
  const listings = await Listing.find({ coordinates: { $exists: false } });
    for (let listing of listings) {
      try {
        const response = await fetch
        (`https://us1.locationiq.com/v1/search.php?key=${process.env.LOCATIONIQ_KEY}&q=${encodeURIComponent(listing.location)}&format=json`);
        const data = await response.json();
         if (data[0]) {
         listing.coordinates = {
          lat: parseFloat(data[0].lat),
          lon: parseFloat(data[0].lon)
         };
         await listing.save();
         console.log(`Updated: ${listing.title}`);
         }
         } catch (err) {
         console.log(`Failed: ${listing.title}`, err);
         }
         }
  
         }

         updateOldListings();

        router.get("/:id/edit", islogedin ,
           isOwner, 
           wrapAsync(listingController.editListing));
          

         module.exports = router;