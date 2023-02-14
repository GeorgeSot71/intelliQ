const db = require("../models");
const sequelize = db.sequelize;
var initModels = require("../models/init-models").initModels;
var models = initModels(sequelize);
const sendResponse = require('../auxilary/checkSendFormat');
const Sequelize = require('sequelize');
const op = Sequelize.Op;

// function that retrieves alla questionnaire information such us questionnaireID, questionnaireTitle and for every question
// its questionID and questionText
exports.showQuestionnaire = (req, res) => {
  //if questionnaireID is not given
  if (!req.params.questionnaireID) {
      res.status(400).json({
      message: "Please enter questionnaireID "
  });
  return;
  }

  // sequelize query (joins questionnaires with questions tables) to retrieve the data we described above
  const id = req.params.questionnaireID;

  models.questionnaires.findAll({
    include: {model: models.questions, required: true, attributes: ['qID', 'qText']},
    where: {questionnaireID: id},
    order: Sequelize.literal('qID')
  })
  .then(data => {
    if (data.length!=0) {
      //send response to check if we want csv format
      return sendResponse(req,res,200,data[0]);
    } else {
      res.status(404).send({
        message: `Cannot find Questionnaire with questionnaireID = ${id}.`
      });
    }
  })
  .catch(err => {
    res.status(500).json({
      message: err.message
    });
  });
};
