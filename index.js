// ===============================
// Import Packages
// ===============================

const express = require("express");
const path = require("path");
const methodOverride = require("method-override");
const { v4: uuidv4 } = require("uuid");

// ===============================
// Create Express App
// ===============================

const app = express();
const port = 8080;

// ===============================
// Middleware
// ===============================

// Parse Form Data
app.use(express.urlencoded({ extended: true }));

// Parse JSON Data
app.use(express.json());

// Method Override
app.use(methodOverride("_method"));

// Static Files
app.use(express.static(path.join(__dirname, "public")));

// View Engine
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// ===============================
// Dummy Instagram Profile
// ===============================

let profile = {

    username: "shraddhakapoor",
    name: "Shraddha ✶",
    followers: "93.3M",
    following: "796",
    bio: "Living the dream! 💫🦄🤍",
    profileImg: "/images/shraddha.jpg"

};

// ===============================
// Dummy Instagram Posts
// ===============================

let posts = [

    {
        id: uuidv4(),
        username: "shraddhakapoor",
        image: "/images/post1.jpg",
        caption: "Office wale attendance lagao🙋‍♀️",
        likes: 3500000,
        liked: false
    },

    {
        id: uuidv4(),
        username: "shraddhakapoor",
        image: "/images/post2.jpg",
        caption: "🥹🎂❤️",
        likes: 2500000,
        liked: false
    },

    {
        id: uuidv4(),
        username: "shraddhakapoor",
        image: "/images/post3.jpg",
        caption: "Agar cakes ab tak khatam nahi hue, toh birthday bhi nahi hua na??? 🎂",
        likes: 3800000,
        liked: false
    },

    {
        id: uuidv4(),
        username: "shraddhakapoor",
        image: "/images/post4.jpg",
        caption: "Angle badlo, rang nahi 🙃",
        likes: 2500000,
        liked: false
    },

    {
        id: uuidv4(),
        username: "shraddhakapoor",
        image: "/images/post5.jpg",
        caption: "Raja Babu 😎 ka female version banane bolun David Sir ko?",
        likes: 3200000,
        liked: false
    },

    {
        id: uuidv4(),
        username: "shraddhakapoor",
        image: "/images/post6.jpg",
        caption: "Naa khud piyungi, naa tujhe peene dungi 😝 #NimbusSoda",
        likes: 2300000,
        liked: false
    }

];

// ===============================
// Home Route
// ===============================

app.get("/", (req, res) => {

    res.redirect("/profile");

});

// ===============================
// Profile Page
// ===============================

app.get("/profile", (req, res) => {

    res.render("index", {

        profile,
        posts

    });

});

// ===============================
// Show Single Post
// ===============================

app.get("/posts/:id", (req, res) => {

    const { id } = req.params;

    const post = posts.find((post) => post.id === id);

    if (!post) {

        return res.send("❌ Post Not Found");

    }

    res.render("show", {

        post

    });

});

// ===============================
// New Post Form
// ===============================

app.get("/posts/new", (req, res) => {

    res.render("new");

});

// ===============================
// Create New Post
// ===============================

app.post("/posts", (req, res) => {

    const {

        username,
        image,
        caption

    } = req.body;

    const newPost = {

        id: uuidv4(),

        username,

        image,

        caption,

        likes: 0,

        liked: false

    };

    posts.push(newPost);

    res.redirect("/profile");

});

// ===============================
// Edit Post Form
// ===============================

app.get("/posts/:id/edit", (req, res) => {

    const { id } = req.params;

    const post = posts.find((post) => post.id === id);

    if (!post) {
        return res.send("❌ Post Not Found");
    }

    res.render("edit", { post });

});

// ===============================
// Update Post
// ===============================

app.patch("/posts/:id", (req, res) => {

    const { id } = req.params;
    const { caption } = req.body;

    let post = posts.find((post) => post.id === id);

    if (!post) {
        return res.send("❌ Post Not Found");
    }

    post.caption = caption;

    res.redirect("/profile");

});

// ===============================
// Like / Unlike Post
// ===============================

app.patch("/posts/:id/like", (req, res) => {

    const { id } = req.params;

    let post = posts.find((post) => post.id === id);

    if (!post) {
        return res.send("❌ Post Not Found");
    }

    if (post.liked) {

        post.likes--;
        post.liked = false;

    } else {

        post.likes++;
        post.liked = true;

    }

    res.redirect("/profile");

});

// ===============================
// Delete Post
// ===============================

app.delete("/posts/:id", (req, res) => {

    const { id } = req.params;

    posts = posts.filter((post) => post.id !== id);

    res.redirect("/profile");

});

// ===============================
// 404 Route
// ===============================

app.use((req, res) => {

    res.status(404).send("🚫 404 Page Not Found");

});

// ===============================
// Start Server
// ===============================

app.listen(port, () => {

    console.log(`🚀 Server Running at http://localhost:${port}/profile`);

});