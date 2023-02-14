const db = require("../models");
const sequelize = db.sequelize;
var initModels = require("../models/init-models").initModels;
var models = initModels(sequelize);
const sendResponse = require('../auxilary/checkSendFormat');
const Sequelize = require('sequelize');
const op = Sequelize.Op;

// getquestionanswers call, calls findAllChosenforQuestion function that returns 
// for a given question every answer that has been submited by every user
exports.findAllChosenforQuestion = (req, res) => {
  const questionnaireID_param = req.params.questionnaireID;
  const qID_param = req.params.questionID;
  // simple join between questions and chosens table that retrieves the 
  // answers for every question
  models.questions.findOne({
    include: { model: models.chosens, required: true, attributes: ['sessionID', 'optID']},
    where: {
      qID : qID_param,
      questionnaireID: questionnaireID_param,
    },
    attributes: ['questionnaireID','qID'],
    order: Sequelize.literal('optID')
  })
    .then(data => {
      if(data==null){
        res.status(404).json({
          message: `Cannot find Question with qID=${qID_param} that belongs to a questionnaire with questionnaireID=${questionnaireID_param}, or maybe the question doesn't have any asnwers yet.`
        });
        return;
      }
      else if (data) {
        // check if we want csv format
        return sendResponse(req,res,200,data);
      }
    })
    .catch(err => {
      res.status(500).send({
        message: "Error retrieving Question with qID=" +qID_param + " that belongs to a questionnaire with questionnaireID=" + questionnaireID_param
      });
    });
};