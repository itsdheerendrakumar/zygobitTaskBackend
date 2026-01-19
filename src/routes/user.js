const express = require("express");
const { register, login, getProfile } = require("../controllers/user");

const router = express.Router();

router.post("/signup", register)
router.post("/login", login)
router.get("/profile", getProfile)

module.exports = router;