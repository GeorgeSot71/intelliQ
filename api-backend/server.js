// This is the main javascript file that has to be running in order for the api to be running
// NodeJS Express

// Requiring the necessery middleware
const cors = require("cors");
const express = require("express");
const app = express();
const db = require("./models");
var bodyParser = require('body-parser');
const https = require('https');
var fs = require('fs');
const path = require('path');

//connect to endpoints to routers folder
const questions = require("./routes/questions");
const questionnaire = require("./routes/questionnaire");
const getquestionanswers = require("./routes/getquestionanswers");
const doanswer = require("./routes/doanswer");
const getsessionanswers = require("./routes/getsessionanswers");
const admin = require("./routes/admin");
const getanswertext = require("./routes/getanswertext");


//this will re-set the database everytime you start the server
db.sequelize.sync({ force: false }).then(
  (onFullfilled) => {
  console.log("synced with the database");
  },
  (onRejected) => {
  console.log("#could not create the database tables");
  console.log(onRejected);
  }
);

// parse requests of content-type - application/json
app.use(bodyParser.json());

// use express
app.use(express.json());

// parse requests of content-type - application/x-www-form-urlencoded
app.use(express.urlencoded({ extended: true }));

// locate key file, certificate file and CA crt file to initialize the https ssl server
const sslServer = https.createServer(
    {
        key: fs.readFileSync(path.join(__dirname, '../cert', 'key.pem')),
        cert: fs.readFileSync(path.join(__dirname, '../cert', 'cert.pem')),
        ca: fs.readFileSync(path.join(__dirname, '../cert', 'Soft-Eng22-20.crt')),
    }, app)


// simple route as base
app.get("/intelliq_api", (req, res) => {
  res.json({ message: "Welcome to Student App - Backend!!!" });
});

// locate all the routes initialized in routes folder
app.use('/intelliq_api/questionnaire', questionnaire);
app.use('/intelliq_api/question', questions);
app.use('/intelliq_api/getquestionanswers', getquestionanswers);
app.use('/intelliq_api/doanswer', doanswer);
app.use('/intelliq_api/getsessionanswers', getsessionanswers);
app.use('/intelliq_api/admin',admin);
app.use('/intelliq_api/getanswertext',getanswertext);

module.exports = app;

// start api and define port for the api to run on
// including ssl
const PORT = process.env.PORT || 9103;
sslServer.listen(PORT, () => {
  console.log(`Server is up and running on port ${PORT}.`);
});