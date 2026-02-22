import './config.mjs'
import { User, TaskList, Task } from "./db.mjs";
import bcrypt from "bcryptjs";

export async function register(username, email, password) {
    if (username.length < 5) {
        throw new Error("Username must be at least 5 characters long");
    }
    if (password.length < 8) {
        throw new Error("Password must be at least 8 characters long");
    }
    const existing = await User.findOne({ username });
    if (existing) {
        throw new Error("Username already exists. Please choose a different username.");
    }
    const existingEmail = await User.findOne({ email });
    if (existingEmail) {
        throw new Error("Email already exists. Please use a different email address.");
    }
    const salt = bcrypt.genSaltSync(10);
    const hash = bcrypt.hashSync(password, salt);
    const newUser = new User({
        username,
        email,
        password: hash,
    });
    await newUser.save();
    return newUser;
}

export async function startAuthenticatedSession(req, user) {
    return new Promise((resolve, reject) => {
        req.login(user, (err) => {
            if (err) return reject(err);
            resolve();
        });
    });
}
