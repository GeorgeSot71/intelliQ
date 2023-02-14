const db = require("../models");
const sequelize = db.sequelize;
var initModels = require("../models/init-models").initModels;
var models = initModels(sequelize);
const sendResponse = require('../auxilary/checkSendFormat');
const Sequelize = require('sequelize');
const op = Sequelize.Op;

// function that returns for a given questionID its text and its options
exports.findAllforQuestion = (req, res) => {
  const questionnaireID_param = req.params.questionnaireID;
  const qID_param = req.params.questionID;

  // sequelize join in tables options and questions to get qText and optID, opttxt, nextqID
  models.questions.findOne({
    include: { model: models.options, required: true, attributes: ['optID', 'opttxt', 'nextqID']},
    where: {
      qID : qID_param,
      questionnaireID: questionnaireID_param,
    },
    attributes: ['questionnaireID','qID','qText'],
    order: Sequelize.literal('optID')
  })
    .then(data => {
      if (data) {
        //res.json(data);
        return sendResponse(req,res,200,data);
      } else {
        res.status(404).send({
          message: `Cannot find Question with qID = ${qID_param} that belongs to a questionnaire with questionnaireID = ${questionnaireID_param}`
        });
      }
    })
    .catch(err => {
      res.status(500).send({
        status: "failed",
        reason: "Error retrieving Question with qID = " +qID_param + " that belongs to a questionnaire with questionnaireID = " + questionnaireID_param + "with the following error: \n" + err.message
      });
    });
};