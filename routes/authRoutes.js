import express from "express";
import passport from "passport";

import User from "../models/User.js";

const router = express.Router();

router.get("/register", (req, res) => {
  res.render("auth/register");
});

router.post("/register", async (req, res) => {
  try {
    const user = new User({
      username: req.body.username,
    });

    const registeredUser = await User.register(
      user,
      req.body.password
    );

    req.login(registeredUser, (err) => {
      if (err) return next(err);

      res.redirect("/");
    });

  } catch (e) {
    console.log(e);

    res.redirect("/register");
  }
});

router.get("/login", (req, res) => {
  res.render("auth/login");
});

router.post(
  "/login",
  passport.authenticate("local", {
    failureRedirect: "/login",
  }),
  (req, res) => {
    res.redirect("/");
  }
);

router.get("/logout", (req, res) => {
  req.logout(() => {
    res.redirect("/");
  });
});

export default router;