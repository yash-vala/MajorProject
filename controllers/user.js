const User = require("../models/user.js");

module.exports.renderSignupRouteUser =  (req,res) =>{
    res.render("./users/signup.ejs")
}

module.exports.signupRouteUser = async(req,res) =>{
    try {
        let {username,email,password} = req.body;
        const newUser = new User({email,username});
        const registerdUser = await User.register(newUser,password);
        console.log(registerdUser);
        req.login(registerdUser,(err) => {
        if (err) {
           return next(err); 
        }
        req.flash("success" , "Welcome to the Wanderlust");
        res.redirect("/listings")
    })
        
    } catch (error) {
        req.flash("error", error.message);
        res.redirect("/signup")
    }
}

module.exports.renderLoginRouteUser = (req,res) =>{
    res.render("./users/login.ejs")
}

module.exports.loginRouteUser = async (req,res)=>{
    req.flash("success" , "Welcome back to the Wanderlust");
    let redirectUrl = res.locals.redirectUrl || "/listings";
    res.redirect(redirectUrl)
}

module.exports.logoutRouteUser = (req,res,next) =>{
    req.logout((err) => {
        if (err) {
           return next(err); 
        }
    })
    req.flash("success" ," you are logged out!")
    res.redirect("/listings");
}