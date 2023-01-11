const db = require("../models");
const Chosen = db.chosen;
const Op = db.Sequelize.Op;

exports.create = (req, res) => {
    if (!req.body.sessionID) {
        res.status(400).send({
        message: "Content can not be empty!"
    });
    return;
    }
    

  const chosen = {
    sessionID: req.body.sessionID,
    optID: req.body.optID,
    qID: req.body.qID,
    questionnaireID: req.body.questionnaireID
  };


  Chosen.create(chosen)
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