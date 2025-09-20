import mongoose from "mongoose";

const authSchema = mongoose.Schema({
    email: {type: String, required: true, unique: true},
    password: {type: String, required: true, minlenght: 6}
})

const Auth = mongoose.model("Auth", authSchema);

export default Auth;