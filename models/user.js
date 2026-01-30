/* This code snippet is defining a Mongoose schema for a user in a Node.js application. Here's a
breakdown of what the code is doing: */
const { createHmac, randomBytes } = require('node:crypto');
const { Schema, model } = require('mongoose');
const { createTokenForUser } = require("../services/authentication");


const userSchema = new Schema({
    fullname: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    salt: {
        type: String,

    },
    password: {
        type: String,
        required: true,
    },
    profileImgURL: {
        type: String,
        default: "./public/img/default.png"
    },
    role: {
        type: String,
        enum: ["USER", "ADMIN"],
        default: "USER"
    }
}, { timestamps: true })

/* This part of the code snippet is a pre-save hook in Mongoose that is responsible for hashing the
user's password before saving it to the database. Here's a breakdown of what it does: */


userSchema.pre("save", function (next) {

    const user = this;
    if (!user.isModified("password")) return next();

    const salt = randomBytes(16).toString('hex');
    
    const hashedPassword = createHmac('sha256', salt)
        .update(user.password)
        .digest('hex');

    this.salt = salt;
    this.password = hashedPassword;

    
});

/* This part of the code defines a static method `matchPasswordAndGenerateToken` on the `userSchema`.
When this method is called on the `User` model, it takes an `email` and `password` as parameters. */

userSchema.static('matchPasswordAndGenerateToken', async function (email, password) {
    
    const user = await this.findOne({ email });
    if (!user) throw new Error('User Not Found');


    const salt = user.salt;
    const hashedPassword = user.password;

    const userProvidedHash = createHmac('sha256', salt)
        .update(password)
        .digest('hex');

    if (hashedPassword !== userProvidedHash) throw new Error('Incorrect Password');

    const token = createTokenForUser(user);
    return token;
})


const User = model('user', userSchema);

module.exports = User;