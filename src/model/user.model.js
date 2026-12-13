const mongoose = require('mongoose');
const bcrypt = require("bcryptjs");

const userSchema = new mongoose.Schema({

    email: {
        type: String,
        required: [true, "email is required"],
        trim: true,
        lowercase: true,
        match: [/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/, "Please fill a valid email address"],
        unique: [true, "email already exists"]
    },
    name: {
        type: String,
        required: [true, "name is required"],
        trim: true
    },
    password: {
        type: String,
        required: [true, "password is required"],
        minlength: [6, "password must be at least 6 characters long"]
    }
},{timestamps: true}
);

userSchema.pre("save", async function(){
    if(!this.isModified("password")){
        return next();
    }
       const hash = await bcrypt.hash(this.password, 10);
       this.password = hash;
       return next();
})

userSchema.methods.comparePassword = async function(password){
    return await bcrypt.compare(password, this.password);
}


const userModel = mongoose.model("user",userSchema);

module.exports = userModel;