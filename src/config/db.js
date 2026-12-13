const mongoose = require("mongoose");

function connectToDB (){

    mongoose.connect(process.env.MONGO_URI)

    .then(() =>{
        console.log("connect to DB");
    })
    .catch(err => {
        console.log("error to connect DB");
        process.exit(1)
    })
    
}


module.exports = connectToDB;