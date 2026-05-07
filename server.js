import express from "express";
import mongoose from "mongoose";
import path from "path";
import methodOverride from "method-override";
import session from "express-session";
import passport from "passport";
import { Strategy as LocalStrategy } from "passport-local";
import { fileURLToPath } from "url";

import User from "./models/User.js";

import taskRoutes from "./routes/taskRoutes.js";
import authRoutes from "./routes/authRoutes.js";

const app = express();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);



// ======================
// MongoDB Connection
// ======================

mongoose
  .connect("mongodb://127.0.0.1:27017/taskManager")
  .then(() => {
    console.log("MongoDB Connected Successfully");
  })
  .catch((err) => {
    console.log("MongoDB Connection Error:");
    console.log(err);
  });



// ======================
// View Engine
// ======================

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));



// ======================
// Middleware
// ======================

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use(methodOverride("_method"));

app.use(express.static(path.join(__dirname, "public")));



// ======================
// Session Configuration
// ======================

app.use(
  session({
    secret: "secretkey",
    resave: false,
    saveUninitialized: false,
  })
);



// ======================
// Passport Configuration
// ======================

app.use(passport.initialize());
app.use(passport.session());

passport.use(new LocalStrategy(User.authenticate()));

passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());



// ======================
// Global Variables
// ======================

app.use((req, res, next) => {
  res.locals.currentUser = req.user;
  next();
});



// ======================
// Routes
// ======================

app.use(taskRoutes);
app.use(authRoutes);



// ======================
// Home Route
// ======================

app.get("/", (req, res) => {
  res.redirect("/tasks");
});



// ======================
// Test Route
// ======================

app.get("/test", (req, res) => {
  res.send("Server Working");
});



// ======================
// 404 Route
// ======================

app.use((req, res) => {
  res.status(404).send("Page Not Found");
});



// ======================
// Start Server
// ======================

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});