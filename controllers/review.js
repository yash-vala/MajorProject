const Review = require("../models/review.js");
const Listning = require("../models/listning.js");

module.exports.createRouteReview = async (req, res) => {
  const listing = await Listning.findById(req.params.id);

  if (!listing) {
    return res.status(404).send("Listing not found");
  }

  const newReview = new Review(req.body.review);
  newReview.author = req.user._id;
  listing.reviews.push(newReview._id);
  console.log(newReview);
  
  await newReview.save();
  await listing.save();
  req.flash("success" ,"New review added!")
  res.redirect(`/listings/${listing._id}`);
}

module.exports.destroyRouteReview = async (req, res) => {
    let { id , reviewId } = req.params;
    await Listning.findByIdAndUpdate(id,{$pull :{reviews :reviewId}});
    await Review.findByIdAndDelete(reviewId);
    req.flash("success" ," review deleted!")
    res.redirect(`/listings/${id}`);
}