const express = require("express");
const passport = require("passport");
const User = require("../models/User");
const router = express.Router();

// GET /register - Hiển thị trang đăng ký
router.get("/register", (req, res) => {
    res.render("register");
});

// POST /register - Xử lý đăng ký tài khoản
router.post("/register", async(req, res) => {
    // Log để debug body nhận được từ client
    console.log("req.body (POST /register):", req.body);

    try {
        const { username, password } = req.body;
        await User.create({ username, password });
        res.redirect("/login");
    } catch (err) {
        res.send("Error: " + err.message);
    }
});

// GET /login - Hiển thị trang đăng nhập
router.get("/login", (req, res) => {
    res.render("login");
});

// POST /login - Xử lý đăng nhập
router.post(
    "/login",
    passport.authenticate("local", {
        successRedirect: "/profile",
        failureRedirect: "/login"
    })
);

// GET /profile - Hiển thị trang cá nhân (chỉ cho user đã đăng nhập)
router.get("/profile", isAuthenticated, (req, res) => {
    res.render("profile", { user: req.user });
});

// GET /logout - Đăng xuất tài khoản
router.get("/logout", (req, res) => {
    req.logout(() => {
        res.redirect("/login");
    });
});

// Middleware kiểm tra đã đăng nhập chưa
function isAuthenticated(req, res, next) {
    if (req.isAuthenticated()) return next();
    res.redirect("/login");
}

module.exports = router;