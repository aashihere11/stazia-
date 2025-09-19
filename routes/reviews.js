const express= require("express");
const router = express.Router({mergeParams: true} );
const{listingSchema, reviewSchema} = require("../schema.js")
const wrapAsync = require("../utils/wrapAsync.js");
const ExpressError = require("../utils/ExpressError.js");
const Review = require("../models/review.js");
const Listing = require("../models/listing.js");
const {validatereview} = require("../middleware.js")
const {islogedin} = require("../middleware.js");
const {isreviewauthor} = require("../middleware.js")
const reviewController = require("../controllers/review.js")


 router.post("/", islogedin, validatereview, 
  wrapAsync(reviewController.createReview
  ));

 // dlt route for review
 router.delete("/:reviewId",islogedin, isreviewauthor,
     wrapAsync(reviewController.deleteReview));

 module.exports = router;