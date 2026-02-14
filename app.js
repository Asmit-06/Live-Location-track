const express = require("express");
const app = express();
const http = require("http");

const socketio = require("socket.io");

const server = http.createServer(app);

const io = socketio(server);
app.set('view engine',"ejs")
 

app.get("/", (req, res) => {
  res.send("hey there");
});

server.listen(3000);
