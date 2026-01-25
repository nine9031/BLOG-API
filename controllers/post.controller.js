const Post = require("../models/Post");

createPost = async (req, res) => {
  try {
    console.log("BODY:", req.body);
    console.log("FILE:", req.file);
    console.log("AUTHOR:", req.authorId);

    const { title, summary, content } = req.body;
    const authorId = req.authorId;

    const cover = req.coverUrl;

    if (!title || !summary || !content) {
      return res.status(400).json({
        message: "title, summary, content are required",
      });
    }

    if (!cover) {
      return res.status(400).json({
        message: "cover image is required",
      });
    }

    const post = await Post.create({
      title,
      summary,
      content,
      cover,
      author: authorId,
    });

    res.json({
      message: "Post Created Successfully.",
      post,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      msg: "Server error at create post",
      error: error.message,
    });
  }
};


getAll = async (req, res) => {
  try {
    // populate คือการ join table
    // -1 revert
    const posts = await Post.find()
      .populate("author", ["username"])
      .sort({ created: -1 })
      .limit(10);
    // เอาไว้เช็ค หน้าบ้าน (อันนี้ logic)
    // if (posts.length <= 0) {
    //   res.send("no post");
    // }
    // อันนี้ ้เช็ค bug
    if (!posts) {
      return res.status(404).json({ message: "Post not found" });
    }

    res.send(posts);
  } catch (error) {
    return res.status(500).json({ msg: "Server error at get all", error });
  }
};

getById = async (req, res) => {
  try {
    const { id } = req.params;
    if (!id) {
      return res.status(400).send({ message: "Id is missing" });
    }

    const post = await Post.findById(id).populate("author", ["username"]);
    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    res.send(post);
  } catch (error) {
    return res.status(500).json({ msg: "Server error at find by id", error });
  }
};

getByAuthorId = async (req, res) => {
  try {
    const { id } = req.params;
    if (!id) {
      return res.status(400).send({ message: "author is missing" });
    }

    const posts = await Post.find({ author: id }).populate("author", [
      "username",
    ]);
    if (!posts) {
      return res.status(404).json({ message: "Post not found" });
    }

    res.send(posts);
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Server error at find by id", error });
  }
};

updateById = async (req, res) => {
  try {
    const { id } = req.params;
    const authorId = req.authorId;

    const { title, summary, content } = req.body || {};
    const coverUrl = req.coverUrl; //  ใช้ตัวนี้

    if (!id) {
      return res.status(400).json({ message: "id is required" });
    }

    if (!title && !summary && !content && !coverUrl) {
      return res
        .status(400)
        .json({ message: "at least one field is required" });
    }

    const updatedData = {
      ...(title && { title }),
      ...(summary && { summary }),
      ...(content && { content }),
      ...(coverUrl && { cover: coverUrl }), // ✅ เก็บ URL
    };

    const updated = await Post.findOneAndUpdate(
      { _id: id, author: authorId },
      updatedData,
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({ message: "Post not found" });
    }

    res.json({
      message: "Post Updated Successfully!",
      post: updated,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Server error at update by id",
      error: error.message,
    });
  }
};




patchById = async (req, res) => {
  try {
    const { id } = req.params;
    const authorId = req.authorId;
    if (!id) {
      return res.status(400).json({ message: "id is required!" });
    }

    const { title, summary, content, cover } = req.body;
    // ถ้า “ไม่มีค่าเลยสัก field เดียว” → ให้ error
    if (!title && !summary && !content && !cover) {
      return res
        .status(400)
        .json({ message: "at least one field is required" });
    }

    const updated = await Post.findOneAndUpdate(
      { _id: id, author: authorId },
      { title, summary, content, cover },
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({ message: "Post not found" });
    }

    res.json({ message: "Patch Updated Successfully!", result: updated });
  } catch (error) {
    console.log(error);
    return res
      .status(500)
      .json({ message: "Server error at update by id", error: error });
  }
};

deleteById = async (req, res) => {
  try {
    const { id } = req.params;
    const authorId = req.authorId;
    if (!id) {
      return res.status(400).json({ message: "id is required!" });
    }

    const deleted = await Post.findOneAndDelete({ _id: id, author: authorId });
    if (!deleted) {
      return res.status(500).json({ message: "Can't Delete The Post" });
    }

    res.json({ message: "Post Deleted Successfully" });
  } catch (error) {
    return res.status(500).json({ message: "Server error at delete by id" });
  }
};

module.exports = { createPost, getAll, getById, getByAuthorId, updateById, deleteById, patchById };