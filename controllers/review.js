const Review = require("../models/review.js");
 const Listing = require("../models/listing.js");

module.exports.createReview = async(req, res)=>{
 let{id} = req.params;
 const listing = await Listing.findById(id);
 let newreview = new Review(req.body.review);
 newreview.author = req.user._id;
 listing.reviews.push(newreview);
 await newreview.save();
 await listing.save(); 
 req.flash("success", "review created");
 console.log("review saved")
 res.redirect(`/listings/${listing._id}`);
}

module.exports.deleteReview = async (req, res)=>{
 let{id, reviewId} = req.params;
  console.log(id);
   await Listing.findByIdAndUpdate(id, {$pull:{reviews: reviewId}});
   await Review.findByIdAndDelete(reviewId);
   req.flash("success", "review deleted");
   res.redirect(`/listings/${id}`);
    };