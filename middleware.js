const Listing = require("./models/listing.js");
const{listingSchema, reviewSchema} = require("./schema.js");
const Review = require("./models/review.js");
const ExpressError = require("./utils/ExpressError.js");
module.exports.islogedin = (req, res ,next)=>{
     if(!req.isAuthenticated()){
        req.session.redirectto = req.originalUrl;
        req.flash("error", "login in to your account");
        return res.redirect("/login");
    }
    next();
}
module.exports.saveRedirectUrl = (req, res, next) =>{
    if(req.session.redirectto){
        res.locals.redirectto = req.session.redirectto;
    }
    next();

   
}

 module.exports.isOwner = async (req, res, next) =>{
    let {id} = req.params;
    let listing = await Listing.findById(id);
    if(req.user && !listing.owner.equals(res.locals.currUser._id)){
         req.flash("error", "you are not the owner of the listing");
        return res.redirect(`/listings/${id}`);
    }
    next();
 };

 module.exports.validateListing = (req, res, next) =>{
 let {error} = listingSchema.validate(req.body.listing);
      
      if(error){
         let errMsg = error.details.map((el)=> el.message).join(",");
         throw new ExpressError(400, errMsg);
      }else{next();}
     
 }

 module.exports.validatereview = (req, res, next) =>{
    let {error} = reviewSchema.validate(req.body);
     
     if(error){
        let errMsg = error.details.map((el)=> el.message).join(",");
        throw new ExpressError(400, errMsg);
     }else{next();}
}

 module.exports.isreviewauthor = async (req, res, next) =>{
    let {id, reviewId} = req.params;
    let review = await Review.findById(reviewId);
    if(!review.author.equals(res.locals.currUser._id)){
         req.flash("error", "you are not the author of the review");
        return res.redirect(`/listings/${id}`);
    }
    next();
 };