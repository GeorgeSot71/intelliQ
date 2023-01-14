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
    attributes: ['questionnaireID','qID'],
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