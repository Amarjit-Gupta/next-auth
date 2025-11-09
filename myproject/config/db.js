import mongoose from "mongoose";

if(!mongoose.connection.readyState){
    mongoose.connect("mongodb://localhost:27017/merndata").then(()=>{
        console.log("database connected...");
    }).catch((err)=>{
        console.log("something went wrong...",err.message);
    });
}

const userSchema = new mongoose.Schema({
    name:{type:String},
    email:{type:String,required:true,unique:true},
    password:{type:String,required:true}
});

const User = mongoose.models.Data || mongoose.model("Data",userSchema);

export default User;