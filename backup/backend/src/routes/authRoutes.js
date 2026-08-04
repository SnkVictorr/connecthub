// Route recebe a url e direciona para o controller

const express = require("express");
const router = express.Router();
const authController = require("../controllers/authController");

const validateMiddleware = require("../middlewares/validateMiddleware");
const authSchema = require("../schemas/authSchema");

const authMiddleware = require("../middlewares/authMiddleware");

router.post(
  "/login",
  validateMiddleware(authSchema.authSchema, "body"),
  authController.login,
);

router.post("/refresh", authController.refreshToken);

router.post("/logout", authMiddleware, authController.logout);

module.exports = router;
