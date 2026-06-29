const mongoose = require("mongoose");
const initData = require("./data.js");
const Listning = require("../models/listning.js");

const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";

main().then(() => {
    console.log("connected to db");  
}).catch((err) => {
    console.log(err);
});

async function main() {
    await mongoose.connect(MONGO_URL);
}

const initDB = async ()=>{
    await Listning.deleteMany({ });
    initData.data = initData.data.map((obj)=>({...obj,owner:"694ec8baf4974611bb8b1577"}))
    await Listning.insertMany(initData.data);
    console.log("data was instilized");
    
}

initDB();