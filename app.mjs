import express from 'express'
import hbs from "hbs";
import path from 'path'
import dotenv from "dotenv";
import { fileURLToPath } from 'url';
import "./db.mjs";
import mongoose from "mongoose";
import sanitize from "mongo-sanitize";
import passport from 'passport';
import local from 'passport-local'


dotenv.config();

const app = express();
app.set("view engine", "hbs");
app.use(express.urlencoded({ extended: false }));

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
app.use(express.static(path.join(__dirname, "public")));

app.listen(process.env.PORT || 3000);
app.get("/", (req, res) => {
    res.render("home");
});