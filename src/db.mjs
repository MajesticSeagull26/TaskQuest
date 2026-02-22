import "./config.mjs";
import mongoose, { Schema } from "mongoose";
import { v4 as uuidv4 } from "uuid";
import bcrypt from "bcryptjs";

mongoose.connect(process.env.DSN).catch((err) => {
    console.error("MongoDB connection error:", err.message);
    console.error("\n⚠️  MongoDB is not running or connection string is incorrect.");
    console.error("Please make sure:");
    console.error("1. MongoDB is installed and running locally, OR");
    console.error("2. You have a valid MongoDB Atlas connection string in your .env file");
    console.error("3. Your .env file has: DSN=mongodb://localhost:27017/taskquest");
    process.exit(1);
});

const UserSchema = new mongoose.Schema(
    {
        username: { type: String, required: true, unique: true },
        email: { type: String, required: true, unique: true },
        password: { type: String, required: true },
        xp: { type: Number, default: 0 },
        level: { type: Number, default: 1 },
        achievements: [{ type: Schema.Types.ObjectId, ref: "Achievement" }],
        taskLists: [{ type: Schema.Types.ObjectId, ref: "TaskList" }],
    },
    { timestamps: true }
);

UserSchema.methods.comparePassword = function (candidate) {
    return bcrypt.compare(candidate, this.password);
};
const TaskListSchema = new mongoose.Schema(
    {
        user: { type: Schema.Types.ObjectId, ref: "User", required: true },
        title: { type: String, required: true },
        tasks: [{ type: Schema.Types.ObjectId, ref: "Task" }],
    },
    { timestamps: true }
);

const TaskSchema = new mongoose.Schema(
    {
        taskList: {
            type: Schema.Types.ObjectId,
            ref: "TaskList",
            required: true,
        },
        task_id: {
            type: String,
            unique: true,
            required: true,
            default: () => uuidv4(),
        },
        title: { type: String, required: true },
        description: { type: String },
        difficulty: {
            type: String,
            enum: ["easy", "medium", "hard"],
            default: "easy",
        },
        xp_reward: { type: Number, required: true },
        due_date: { type: Date, required: false },
        completed: { type: Boolean, default: false },
    },
    { timestamps: true }
);

const AchievementSchema = new mongoose.Schema(
    {
        name: { type: String, required: true, unique: true },
        description: { type: String, required: true },
        xp_reward: { type: Number, required: true },
    },
    { timestamps: true }
);

const User = mongoose.model("User", UserSchema);
const TaskList = mongoose.model("TaskList", TaskListSchema);
const Task = mongoose.model("Task", TaskSchema);
const Achievement = mongoose.model("Achievement", AchievementSchema);

export { User, TaskList, Task, Achievement };
