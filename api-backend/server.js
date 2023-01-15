const cors = require("cors");
const express = require("express");
const app = express();
const db = require("./models");

//connect to endpoints to routers folder
const questions = require("./routes/questions");
const questionnaire = require("./routes/questionnaire");
const getquestionanswers = require("./routes/getquestionanswers");
const doanswer = require("./routes/doanswer");
const getsessionanswers = require("./routes/getsessionanswers");
<<<<<<< HEAD
const admin_g = require("./routes/admin_g");
=======
const admin_m = require("./routes/admin_m");

>>>>>>> d899feb7fa860df8861edee82a8b4d006892dc07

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

// parse requests of content-type - application/json
app.use(express.json());

// parse requests of content-type - application/x-www-form-urlencoded
app.use(express.urlencoded({ extended: true }));

// simple route
app.get("/intelliq_api", (req, res) => {
  res.json({ message: "Welcome to Student App - Backend!!!" });
});

app.use('/intelliq_api/questionnaire', questionnaire);
app.use('/intelliq_api/question', questions);
app.use('/intelliq_api/getquestionanswers', getquestionanswers);
app.use('/intelliq_api/doanswer', doanswer);
app.use('/intelliq_api/getsessionanswers', getsessionanswers);
app.use('/intelliq_api/admin',admin_m);



app.use('/intelliq_api/admin', admin_g);

module.exports = app;

// set port, listen for requests
const PORT = process.env.PORT || 9103;
app.listen(PORT, () => {
  console.log(`Server is up and running on port ${PORT}.`);
});