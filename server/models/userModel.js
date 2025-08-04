import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    clerkId: { type: String, required:true, unique: true },
    email: { type: String, reuired: true, unique: true },
    photo: { type: String, reuired: true },
    firstName: { type: String },
    lastName: { type: Number, defaults:5 }


})

const userModel = mongoose.model.user || mongoose.model("user",userSchema)

export default userModel;