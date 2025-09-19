const mongoose= require("mongoose");
const initData = require("./data.js");
const Listing= require("../models/listing.js");
main().then(()=>{
    console.log("chalu ho gaya");
    
})

.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/wanderlust');

  
}
const initDB = async()=>{
    await Listing.deleteMany({});
  initData.data=   initData.data.map((obj) => ({...obj, owner: "68c2bb16a99c1bdf93579e78"}));
     await Listing.insertMany(initData.data);
console.log("data inserted");
}
initDB();