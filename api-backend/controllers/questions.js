const db = require("../models");
const Questions = db.questions;
const Op = db.Sequelize.Op;

//Insert new questionnaire
exports.findAllforQuestion = (req, res) => {
    if (!req.body.qText) {
        res.status(400).send({
        message: "Content can not be empty!"
    });
    return;
    }
    
  const questions = {
    qID: req.body.qID,
    qText: req.body.qText,
    questionnaireID: req.body.questionnaireID
  };

  Questions.create(questions)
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