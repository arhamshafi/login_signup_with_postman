import mongoose from "mongoose";
import bcrypt, { hash } from "bcrypt"

const UserSchema = new mongoose.Schema({

    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true, minLength: [6, "Password Must Be 6 Characters"] },
    role: { type: String, enum: ["user", "admin"], default: "user" },
    verifiedAccount: { type: Boolean, default: false },
    verifyToken: { type: String, default: null },
    Expireverifytoken: { type: Date, default: null },
    VerifiedAt: { type: Date }

}, { timestamps: true })


UserSchema.pre("save", async function () {
    if (!this.isModified("password")) return
    const salt = await bcrypt.genSalt(12)
    this.password = await bcrypt.hash(this.password, salt)
})


const UserData = mongoose.model("USER", UserSchema);
export default UserData;
