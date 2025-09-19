const mongoose= require("mongoose");
const Schema = mongoose.Schema;

const listingSchema = new Schema({
    title:{
        type:String,
        required: true
    },
    description:{
        type:String,
        
    },
    image:{
       url: String,
       filename: String
    },
   price:{
        type:Number,
        
    },
   location:{
        type:String,
        
    },
    country:{
        type:String,
        
    },
    reviews: [{
        type: Schema.Types.ObjectId,
        ref: "Review" 

    }],

    owner:{
        type: Schema.Types.ObjectId,
        ref: "User"
    },
    coordinates: {      
    lat: Number,
    lon: Number
  }, 
  category:{
    type: String,
    enum: ["Trending", "Rooms" , "Mountain", "Beaches", "Villa", "Farm",  "River side"],
    required:true
  }
    


  
});
  listingSchema.post("findOneAndDelete", async(listing)=>{
        if(listing){
            let rev= await Review.deleteMany({_id : {$in: listing.reviews}})
             console.log(rev);
        }
    })
const Listing = mongoose.model("Listing", listingSchema);

module.exports = Listing;