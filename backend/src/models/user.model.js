import mongoose, { Schema } from "mongoose";
// import bcrypt from "bcrypt"

const userSchema = new Schema(
    {
        username:{
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true, //NOTE: removes white spaces
            minLength: 3,
            maxLength: 15
        },
        password:{
            type: String,
            required: true,
            minLength: 6,
            maxLength: 20
        },
        email:{
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true,
        }
    },
    {
        timestamps: true
    }
)


//password hasing

//password hasing

// userSchema.pre("save", async function(next){
//     if(!this.isModified("password")) return next();
//     this.password = await bcrypt.hash(this.password, 10);

//     next();
// });

// // compare passwords
// userSchema.methods.comparePassword = async function(password) {
//     return await bcrypt.compare(password, this.password);
// }

export const User = mongoose.model("User", userSchema)