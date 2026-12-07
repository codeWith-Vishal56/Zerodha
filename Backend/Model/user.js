const mongoose = require("mongoose");
const {Schema,model} = mongoose;
const passportLocalMongoose = require('passport-local-mongoose').default;

const userSchema = new Schema({
    username:{
        type:String,
        required:[true,"Please write username"],
        unique:true
    },
    email:{
        type:String,
        required:[true,"email is compulsory"],
    }
});


userSchema.plugin(passportLocalMongoose);

const User = model("Users",userSchema);

module.exports = User;