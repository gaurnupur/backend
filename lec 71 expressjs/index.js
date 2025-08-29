const express = require("express");
const app = express();
//this app is a handler fucntion
const path = require("path");
const fs = require("fs");
//have to install npm install express

// app.METHOD(path , handler) fromat for using S

//all the function get.post,difft conditojns that we were giving to the last server code was being very co picated fo rwhich we have express which does that for us it makes that whole handler ucntion itself taking req and response as an option
// app.use()

// app.post("/", (req, res) => {
//     res.send("hello");
// });

// app.put("/user", (req, res) => {
//     res.send("Got a PUT request at /user");
// });

// app.delete("/user", (req, res) => {
//     res.send("Got a DELETE request at /user");
// });
//RETURNSQUERY AS WE WANT REQ.QUERY.NAME
// app.get("/about", (req, res) => {

//  return res.send('Hello $(req.query.name}`);

//  });



function dynamicData(req, res, route) {
    fs.readFile(__dirname + "/index.html", { encoding: "utf-8" }, (err, data) => {
        if (err) {
            throw new Error("Not found");
        } else {
            data = data.replace("[path]", route == "" ? "Code thread" : route);
            res.send(data);
        }
    });
}

// app.get("/", (request, response) => {
//     // console.log("hello");
//     // response.json({ message: "hello ji" });
//     dynamicData(request, response, "");
// });

// app.get("/contactus", (request, response) => {
//     dynamicData(request, response, "contactus");
// });

// app.get("/about", (request, response) => {
//     dynamicData(request, response, "about");
// });

app.get([ "/" , "/about" , "/contactus"], (request, response) => {
    let path = request.url.split("/")[1]
        fs.readFile(__dirname + "/index.html", { encoding: "utf-8" }, (err, data) => {
            if (err) {
                throw new Error("Not found");
            } else {
                data  = data.replace("[path]" , path == "" ? "Code thread" : path)
                response.send(data);
            }
        })
});


app.listen(3000, () => {
    console.log("chl gaya bhaiye server");
});
