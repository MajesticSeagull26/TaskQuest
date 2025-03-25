import './config.mjs'
import express from "express";
import session from "express-session";
import path from "path";
import { fileURLToPath } from "url";
import "./db.mjs";
import passport from "passport";
import configurePassport from "./passport-config.mjs";
import cookieParser from "cookie-parser";
import * as auth from "./auth.mjs";
import sanitize from "mongo-sanitize";
/* import { body, validationResult } from "express-validator"; */

const app = express();
app.use(express.urlencoded({ extended: false }));
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
app.set("view engine", "hbs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));
app.use(cookieParser());
app.use(
    session({
        secret: "secret",
        resave: false,
        saveUninitialized: false,
    })
);
configurePassport(passport);
app.use(passport.initialize());
app.use(passport.session());

app.get("/", (req, res) => {
    res.render("home", { user: req.user });
});

app.get("/login", (req, res) => {
    res.render("login");
});
app.get("/register", (req, res) => {
    res.render("register");
});
app.post("/login", (req, res, next) => {
    passport.authenticate("local", (err, user, info) => {
        if (err) return next(err);
        if (!user) {
            return res.render("login", {
                error: "Invalid username or password",
            });
        }
        req.logIn(user, (err) => {
            if (err) return next(err);
            return res.redirect("/profile");
        });
    })(req, res, next);
});
app.post("/register", async (req, res) => {
    try {
      const newUser = await auth.register(
        sanitize(req.body.username),
        sanitize(req.body.email),
        req.body.password
      );
      await auth.startAuthenticatedSession(req, newUser);
      res.redirect("/profile");
    } catch (err) {
      console.error(err);
      res.render("register", {
        error: err.message || "Registration failed",
      });
    }
  });
app.get("/logout", (req, res, next) => {
    req.logout((err) => {
        if (err) return next(err);
        res.redirect("/");
    });
});
app.get("/profile", (req, res) => {
    if (!req.isAuthenticated()) {
        return res.redirect("/login");
    }
    res.render("profile", { user: req.user });
});

app.listen(process.env.PORT ?? 3000, () => {
    console.log(`Server running at ${process.env.PORT}`);
});
