//CREATE OWN SERVER USING NODE JS
//ARCHITECTURE OF NODE JS
//AS CLIENT GIVE REQ TO NODEJS SERVER 
// IT GOES TO EVENT QUEUEU
//THEN EVENT LOOP
//THEN REQ CAN BE OF TWO TYPES BLOCKING AND NON BLOCKING REQS
//ASYNCHRONOUS IS THE ON EWHICH IS NON BLOCKING WHICH LERSE OTHERS EXECUTE
//WHILE SYNC IS BLOCKING  AS IT NEEDS THREADS
//DEFAAULT THREADS AVAILABLE ARE 4

//PACKAGE JSON IMSTALL KRLO NPM INIT SE


//http module is used to build node js server

const http = require("http");
const fs = require("fs");

//arrow function in http create server is used to handle qhat is requesteed to server and whats the reponse of server


const myserver = http.createServer(function (req, res) {
    let filePath = __dirname + "/index.html";

    // console.log(req.url)


    //as someone requests the server the server writes that user information in aa file that youre appemding bewlow thi stxt file will be created and will contain data
    
// const myServer = http.createServer((req, res)> (

// const log = '${Date.now()}: New Req Received\n";

// fs.appendFile("log.txt", log, (err, data) => {


// res.end("Hello From Server Again");



// });



// });



    if (req.url == "/" || req.url == "/about"|| req.url == "/contactus") {
        let path = req.url.split("/")[1].toUpperCase();
        console.log(req.method)
        fs.readFile(filePath, { encoding: "utf-8" }, (err, data) => {
            if (err) {
                throw new Error("Not found");
            } else {
                data  = data.replace("[path]" , path == "" ? "Code thread" : path)

                //to end the reponse or give the response
                res.end(data);
            }
        });
    } else {
        return res.end(JSON.stringify({ message: "not found" }));
    }
});

//thi sis server and it will work on which port on which door web browserrS


myserver.listen(3000, () => {
    console.log("server started");
});




//FOR GET AND POST
//USING GET THE USER REQUESTES THE DATA FROM THE SERVER
//WHILE USING POST USERS DATA IS POSTED TO THE SERVER
if (req.method == "GET") res.end("This is a signup Form"

else if (req.method = "POST") {

//THE POSTED DATA CAN BE INSERTED IN TEH DATA BASSES

// DB Query


res.end("Success");



}



default:

29

res.end("404 Not Found");