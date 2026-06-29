const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const Review = require("./review.js");
const User = require("./user.js");

const listningSchema = new Schema({
    title : {
        type : String,
        required : true,
    },
    description : String ,
    
  image: {
    filename: {
      type: String,
      default: "default-image"
    },
    url: {
      type: String,
      default: "https://images.unsplash.com/photo-1602343168117-bb8ffe3e2e9f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8dmlsbGF8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60"
    }
  },

    price : Number,
    location : String,
    country : String,
    reviews: [
    {
      type: mongoose.Schema.Types.ObjectId,  
      ref: "Review"
    }
  ],
 owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"   
  },

})

listningSchema.post("findOneAndDelete" , async (listnig) =>{
  if(listnig){
    await Review.deleteMany({_id: {$in: listnig.reviews}})
  }
})

const Listning = mongoose.model("Listning",listningSchema,"listings");
module.exports = Listning;