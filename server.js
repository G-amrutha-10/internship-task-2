const express = require("express");
const path = require("path");
const nunjucks = require("nunjucks");

const app = express();
const PORT = 3000;

// 🔹 Set views folder
app.set("views", path.join(__dirname, "src", "templates"));
app.set("view engine", "njk");

// 🔹 Configure Nunjucks
nunjucks.configure(path.join(__dirname, "src", "templates"), {
  autoescape: true,
  express: app,
});

// 🔹 Serve static assets
app.use("/assets", express.static(path.join(__dirname, "src", "assets")));

// 🔹 Routes
app.get("/", (req, res) => {
  res.render("index.njk");
});

app.get("/explore", (req, res) => {
  res.render("explore.njk");
});

app.get("/apply", (req, res) => {
  res.render("apply.njk");
});

app.get("/contact", (req, res) => {
  res.render("contact.njk");
});

app.get("/viewall", (req, res) => {
  res.render("viewall.njk");
});

// 🔹 Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
