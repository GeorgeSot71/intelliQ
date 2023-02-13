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


var corsOptions = {
  origin: "http://localhost:9103"
};

app.use(cors(corsOptions));
app.use(bodyParser.json());
// parse requests of content-type - application/json
app.use(express.json());

// parse requests of content-type - application/x-www-form-urlencoded
app.use(express.urlencoded({ extended: true }));

const sslServer = https.createServer(
    {
        key: fs.readFileSync(path.join(__dirname, '../cert', 'key.pem')),
        cert: fs.readFileSync(path.join(__dirname, '../cert', 'cert.pem')),
        ca: fs.readFileSync(path.join(__dirname, '../cert', 'Soft-Eng22-20.crt')),
    }, app)

// simple route
app.get("/intelliq_api", (req, res) => {
  res.json({ message: "Welcome to Student App - Backend!!!" });
});

app.use('/intelliq_api/questionnaire', questionnaire);
app.use('/intelliq_api/question', questions);
app.use('/intelliq_api/getquestionanswers', getquestionanswers);
app.use('/intelliq_api/doanswer', doanswer);
app.use('/intelliq_api/getsessionanswers', getsessionanswers);
app.use('/intelliq_api/admin',admin);
app.use('/intelliq_api/getanswertext',getanswertext);

module.exports = app;

// set port, listen for requests
const PORT = process.env.PORT || 9103;
sslServer.listen(PORT, () => {
  console.log(`Server is up and running on port ${PORT}.`);
});