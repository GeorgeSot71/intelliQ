const db = require("../models");
const Options = db.options;
const Op = db.Sequelize.Op;

//Insert new questionnaire
exports.create = (req, res) => {
    if (!req.body.opttxt) {
        res.status(400).send({
        message: "Content can not be empty!"
    });
    return;
    }
    
  // Create a questionnaire
  const options = {
    qID: req.body.qID,
    optID: req.body.optID,
    nextqID: req.body.nextqID,
    opttxt: req.body.opttxt
  };

  // Save questionnaire in the database
  Options.create(options)
    .then(data => {
      res.send(data);
    })
    .catch(err => {
      res.status(500).send({
        message:
          err.message || "Error occurred while creating the Questions table."
      });
    });
};