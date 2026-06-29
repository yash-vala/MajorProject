const Listning = require("../models/listning.js");

module.exports.index = async (req,res)=>{
    const allListnings = await Listning.find({});
    res.render("listnings/index.ejs" , {allListnings});
}

module.exports.newRouteListing = async (req,res)=>{
     res.render("listnings/new.ejs");
}

module.exports.readRouteListing = async (req, res) => {
    let { id } = req.params;
    const listing = await Listning.findById(id).populate({path:"reviews",populate:{path:"author"}}).populate("owner");
    if(!listing){
        req.flash("error" ,"Listing not found!")
        res.redirect("./listings");
    }
    res.render("./listnings/show.ejs", { listing });
}

module.exports.createRouteListing = async(req,res,next)=>{
        let url =req.file.path;
        let filename = req.file.filename;

        const newListing = new Listning(req.body.listing);
        newListing.owner = req.user._id;
        newListing.image = {url,filename};
        await newListing.save();
        req.flash("success" ,"New listing created!")
        res.redirect("/listings");

}

module.exports.editRouteListing = async (req, res) => {
    let { id } = req.params;
    const listing = await Listning.findById(id);
    if(!listing){
        req.flash("error" ,"Listing not found!")
        res.redirect("./listings");
    }

    let originalImageUrl = listing.image.url;
    originalImageUrl = originalImageUrl.replace("/upload" , "/upload/h_200,w_250");
    res.render("./listnings/edit.ejs", { listing ,originalImageUrl });
}

module.exports.updateRouteListing = async (req, res) => {

    let { id } = req.params;
    let listingData = req.body.listing;
    

    if (!listingData.image || !listingData.image.url) {
      delete listingData.image;
    }

    let listing =  await Listning.findByIdAndUpdate(id, listingData);
    if (typeof req.file !== "undefined") {
            let url =req.file.path;
            let filename = req.file.filename;
            listing.image = {url,filename};
            await listing.save();
     }
    req.flash("success", "Listing updated!");
    res.redirect(`/listings/${id}`);
  }

module.exports.destroyRouteListing = async (req, res) => {
    let { id } = req.params;
    let deleteListing = await Listning.findByIdAndDelete(id);
    console.log(deleteListing);
    req.flash("success" ,"listing deleted!")
    res.redirect("/listings");
}