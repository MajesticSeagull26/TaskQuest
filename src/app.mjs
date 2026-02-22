import "./config.mjs";
import express from "express";
import session from "express-session";
import path from "path";
import { fileURLToPath } from "url";
import { TaskList, Task, Achievement } from "./db.mjs";
import passport from "passport";
import configurePassport from "./passport-config.mjs";
import cookieParser from "cookie-parser";
import * as auth from "./auth.mjs";
import sanitize from "mongo-sanitize";

const app = express();
export default app;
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

export class TaskXPManager {
    constructor(user) {
        this.user = user;
    }

    adjustXP(xpChange) {
        this.user.xp = Math.max(0, this.user.xp + xpChange);
        while (this.user.xp >= 100) {
            this.user.xp -= 100;
            this.user.level += 1;
        }
    }
}

function ensureAuthenticated(req, res, next) {
    if (req.isAuthenticated()) {
        return next();
    }
    res.redirect("/login");
}
app.get("/", ensureAuthenticated, async (req, res) => {
    try {
        const taskLists = await TaskList.find({ user: req.user._id }).populate("tasks").lean();
        let totalPendingXP = 0;
        taskLists.forEach((list) => {
            totalPendingXP += list.tasks.reduce((sum, task) => {
                if (!task.completed) {
                    return sum + task.xp_reward;
                }
                return sum;
            }, 0);
        });
        res.render("home", {
            user: req.user,
            taskLists,
            totalPendingXP
        });
        
    } catch (err) {
        console.error(err);
        res.render("home", {
            user: req.user,
            error: "Failed to load tasks.",
        });
    }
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
            return res.redirect("/");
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
        res.redirect("/");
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
    const userInitial = req.user.username ? req.user.username.charAt(0).toUpperCase() : 'U';
    res.render("profile", { user: req.user, userInitial });
});
app.get("/tasklist", ensureAuthenticated, (req, res) => {
    res.render("addTaskList");
});

app.post("/tasklist", ensureAuthenticated, async (req, res) => {
    try {
        const existingList = await TaskList.findOne({
            user: req.user._id,
            title: req.body.title,
        });
        if (existingList) {
            return res.render("addTaskList", {
                error: "You already have a task list with that title.",
            });
        }
        const newTaskList = new TaskList({
            user: req.user._id,
            title: req.body.title,
        });
        await newTaskList.save();
        res.redirect("/");
    } catch (err) {
        console.error(err);
        res.render("addTaskList", { error: "Failed to create task list" });
    }
});

app.get("/task", ensureAuthenticated, async (req, res) => {
    const taskLists = await TaskList.find({ user: req.user._id });
    res.render("addTask", { taskLists });
});

app.post("/task", ensureAuthenticated, async (req, res) => {
    try {
        const xpMap = {
            easy: 15,
            medium: 30,
            hard: 45,
        };
        const difficulty = req.body.difficulty;
        const xp_reward = xpMap[difficulty];
        const newTask = new Task({
            taskList: req.body.taskListId,
            title: req.body.title,
            description: req.body.description,
            difficulty: difficulty,
            xp_reward: xp_reward,
            due_date: req.body.due_date,
        });
        await newTask.save();
        await TaskList.findByIdAndUpdate(req.body.taskListId, {
            $push: { tasks: newTask._id },
        });
        res.redirect("/");
    } catch (err) {
        console.error(err);
        res.render("addTask", { error: "Failed to create task" });
    }
});
app.post("/task/toggle", ensureAuthenticated, async (req, res) => {
    try {
        const task = await Task.findById(req.body.taskId);
        if (!task) return res.redirect("/");
        const xpChange = task.completed ? -task.xp_reward : task.xp_reward;
        task.completed = !task.completed;
        await task.save();
        const xpManager = new TaskXPManager(req.user);
        xpManager.adjustXP(xpChange);
        await req.user.save();
        res.redirect("/");
    } catch (err) {
        res.status(500).send("Error toggling task completion");
    }
});

app.listen(process.env.PORT ?? 3000, () => {
    console.log(`Server running at ${process.env.PORT}`);
});
