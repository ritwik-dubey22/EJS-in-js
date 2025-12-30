const express = require("express");


const app = express();
const path = require("path");



app.set("view engine", "ejs ") // we does not have to require the ejs 
    // because it internally  required by the express 
const port = 3000;

app.set("view engine", "ejs");
app.set("views", Path.join(__dirname, "/views"));


app.get("/", (req, res) => {
    res.render("home.ejs");
})

app.get("/hello", (req, res) => {
    res.send("hello guyzz");
})




app.listen(port, () => {
    console.log(`listenning  on the port `)
});