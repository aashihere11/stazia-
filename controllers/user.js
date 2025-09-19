const User = require("../models/user.js");

 module.exports.signup = (req, res)=> {
  res.render("users/signup.ejs");
  };
module.exports.register = async(req, res, next)=>{
   try{
    let {username, email, password} = req.body;
    let newuser = new User({username, email});
    let reguser = await User.register(newuser, password);
    console.log(reguser);
    req.login(reguser, (err)=>{
       if(err){
         return next(err);
        }
    req.flash("success", "welcome to wanderlust");
    res.redirect("/listings");
    })
     } catch (e){
       req.flash("error", e.message);
       res.redirect("/signup");         
     }};

module.exports.login = async(req, res)=> {
  res.render("users/login.ejs");
   };

module.exports.redirect = (req, res) =>{
  req.flash("success", "login successful");
  let redirectUrl = res.locals.redirectto || "/listings";
  res.redirect(redirectUrl);
  };

module.exports.logout = (req, res, next)=>{
  req.logout(err => {
        if(err) return next(err);
  req.flash("success", "logged out ");
  res.redirect("/login");
})
};