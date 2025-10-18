const express = require("express");
const path = require("path");
const server = express();
const port = 5000;

server.use(
  "/css",
  express.static(path.join(__dirname, "node_modules/bootstrap/dist/css"))
);
server.use(
  "/js",
  express.static(path.join(__dirname, "node_modules/bootstrap/dist/js"))
);
server.use(
  "/js",
  express.static(path.join(__dirname, "node_modules/jquery/dist"))
);
server.use(express.static(path.join(__dirname, "public")));
server.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "views/index.html"));
});

server.listen(port, () => {
  console.log(`server is running on port ${port}`);
});
