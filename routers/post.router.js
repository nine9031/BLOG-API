const express = require("express");
const multer = require("multer");
const router = express.Router();
const { uploadToFirebase,upload } = require("../middlewares/fire.middleware");

const {
  createPost,
  getAll,
  getById,
  getByAuthorId,
  updateById,
  deleteById,
  patchById,
} = require("../controllers/post.controller");

const { verifyToken } = require("../middlewares/authJWT.middleware");

// http://localhost:5000/api/v1/post
router.post("/", verifyToken, upload,
  uploadToFirebase, createPost);
router.get("/", getAll);
router.get("/author/:id", getByAuthorId);
router.get("/:id", getById);

router.put("/:id", verifyToken, upload,
  uploadToFirebase, updateById);
router.patch("/:id", verifyToken, patchById);
router.delete("/:id", verifyToken, deleteById);

module.exports = router;
