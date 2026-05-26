// const mongoose = require('mongoose');
// // mongoose.set("strictQuery", true)

// // mongoose.connect("mongodb+srv://teachLancer:teachLancer@cluster0.ktqzdyg.mongodb.net/teach-lancer").
// mongoose.connect("mongodb://127.0.0.1:27017/teach-lancer").

// then(()=>{
//     console.log("Database Connected!")
//     console.log("=========================================================================");
// }).catch((err)=>{
//     console.log(err);
//     console.log("Database Not Connected!")
// })

// // mongodb+srv://teachLancer:teachLancer@cluster0.ktqzdyg.mongodb.net/teach-lancer   


const mongoose = require("mongoose");
require("dotenv").config();
const mongourl = "mongodb://127.0.0.1:27017/teach-lancer";
console.log(mongourl);
mongoose
  .connect(mongourl)
  .then(() => {
    console.log("===============================");
    console.log("Database Connected..");
    console.log("===============================");
  })
  .catch((error) => {
    console.log("===============================");
    console.log("Database Not Connected", error);
    console.log("===============================");
  });
