
if(process.env.NODE_ENV != "production"){
    require('dotenv').config()
 }

const express = require("express");
const app = express();
const mongoose= require("mongoose");
const path = require("path");
const methodOverride = require("method-override");
app.use(methodOverride("_method"));
const ejsMate= require("ejs-mate");
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({extended:true}));
app.engine("ejs", ejsMate);
app.use(express.static("public"));
const ExpressError = require("./utils/ExpressError.js");
const listingsRouter = require("./routes/listings.js");
const reviewsRouter = require("./routes/reviews.js");
const cookieParser = require("cookie-parser");
const Session = require("express-session");
const MongoStore = require('connect-mongo');
const flash = require("connect-flash")
const passport = require("passport");
const LocalStrategy =require("passport-local");
const User = require("./models/user.js");
const userRouter= require("./routes/user.js");
app.use(cookieParser());
const dbUrl = process.env.MONGODB_URL;


 console.log('Connecting with URI:', process.env.MONGODB_URL);
  main().then(()=>{
 console.log("chalu ho gaya");
 })

 .catch(err => console.log(err));


  async function main() {
  await mongoose.connect(dbUrl)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));
   }

   const store = MongoStore.create({ 
    mongoUrl:dbUrl,
    crypto:{
     secret:  process.env.SECRET},
    touchAfter: 24 * 3600,   
})


const sessionoptions ={
    secret: process.env.SECRET,
    store,
    resave : false,
    saveUninitialized: true,
    cookie:{
      expires : Date.now() + 7 * 24 * 60 * 60 * 1000,
      maxAge : 7 * 24 * 60 * 60 * 1000,
      httpOnly: true,
    },
};
store.on("error", ()=> {
    console.log("error in mongo session store");
});


app.use(Session(sessionoptions));
app.use(flash());
app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(User.authenticate()));
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());



// flash 
app.use((req, res, next) =>{
    res.locals.success = req.flash("success");
res.locals.error = req.flash("error");
res.locals.currUser = req.user;
    next();
})


// listings route
app.use("/listings", listingsRouter);

// review route
app.use("/listings/:id/reviews", reviewsRouter)
 
// user route
app.use("/", userRouter)


app.all(/.*/, (req, res, next) =>{
    next(new ExpressError(404, "page not found"));
});



app.use((err, req, res, next) => {
    let {statusCode = 500, message ="some error"} = err;
res.status(statusCode).render("error.ejs", {err})
});



app.listen(8080, ()=>{
console.log("server working");
});










