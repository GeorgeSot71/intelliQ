const db = require("../models");
const sequelize = db.sequelize;
var initModels = require("../models/init-models").initModels;
var models = initModels(sequelize);
const Sequelize = require('sequelize');
const op = Sequelize.Op;

exports.findAllChosenforQuestion = (req, res) => {
  const questionnaireID_param = req.params.questionnaireID;
  const qID_param = req.params.questionID;

  models.questions.findOne({
    include: { model: models.chosens, required: true, attributes: ['sessionID', 'optID']},
    where: {
      qID : qID_param,
      questionnaireID: questionnaireID_param,
    },
    attributes: ['qID','questionnaireID'],
    order: Sequelize.literal('optID')
  })
    .then(data => {
      if (data) {
        res.json(data);
      } else {
        res.status(404).send({
          message: `Cannot find Question with qID=${qID_param} that belongs to a questionnaire with questionnaireID=${questionnaireID_param}.`
        });
      }
    })
    .catch(err => {
      res.status(500).send({
        message: "Error retrieving Question with qID=" +qID_param + " that belongs to a questionnaire with questionnaireID=" + questionnaireID_param
      });
    });
};

//search a single question with an qID and a questionnaireID (this function is for endpoint 'a')
exports.findAllforQuestion = (req, res) => {
  const questionnaireID_param = req.params.questionnaireID;
  const qID_param = req.params.questionID;

  models.questions.findOne({
    include: { model: models.options, required: true, attributes: ['optID', 'opttxt', 'nextqID']},
    where: {
      qID : qID_param,
      questionnaireID: questionnaireID_param,
    },
    order: Sequelize.literal('optID')
  })
    .then(data => {
      if (data) {
        res.json(data);
      } else {
        res.status(404).send({
          message: `Cannot find Question with qID=${qID_param} that belongs to a questionnaire with questionnaireID=${questionnaireID_param}.`
        });
      }
    })
    .catch(err => {
      res.status(500).send({
        message: "Error retrieving Question with qID=" +qID_param + " that belongs to a questionnaire with questionnaireID=" + questionnaireID_param
      });
    });
};