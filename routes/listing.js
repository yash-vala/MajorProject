const express = require("express")
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const expressError = require("../utils/expressError.js");
const Listning = require("../models/listning.js");
const {listningSchema }  = require("../schema.js");
const {isLoggedIn ,isOwner ,validateListing}  = require("../middleware.js");
const listingController  = require("../controllers/listing.js");
const multer  = require('multer')
const {storage} = require("../cloudConfig.js")
const upload = multer({ storage })



router.route("/")
    .get( wrapAsync(listingController.index) )
    // create route
    .post(validateListing,isLoggedIn,upload.single("listing[image]"), wrapAsync(listingController.createRouteListing )) // upload.single('avatar')
    

router.get("/new",isLoggedIn,wrapAsync(listingController.newRouteListing))

router.route("/:id")
    //read route
    .get(wrapAsync(listingController.readRouteListing ))
    //update route
    .put(upload.single("listing[image]"),validateListing,isLoggedIn,isOwner,wrapAsync(listingController.updateRouteListing))
    //delete route
    .delete(isLoggedIn,isOwner,wrapAsync( listingController.destroyRouteListing));

//edit route
router.get("/:id/edit" ,isLoggedIn,isOwner,wrapAsync( listingController.editRouteListing));

;



module.exports = router;