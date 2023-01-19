const db = require("../models");
const sequelize = db.sequelize;
var initModels = require("../models/init-models").initModels;
var models = initModels(sequelize);
const Sequelize = require('sequelize');
const op = Sequelize.Op;

//Retrieve Questionnaire info
exports.showQuestionnaire = (req, res) => {

  if (!req.params.questionnaireID) {
      res.status(400).json({
      message: "Please enter questionnaireID "
  });
  return;
  }

  const id = req.params.questionnaireID;

  models.questionnaires.findAll({
    include: {model: models.questions, required: true, attributes: ['qID', 'qText']},
    where: {questionnaireID: id},
    order: Sequelize.literal('qID')
  })
  .then(data => {
    if (data) {
      res.json(data);
    } else {
      res.status(404).send({
        message: `Cannot find Questionnaire with questionnaireID=${questionnaireID_param}.`
      });
    }
  })
  .catch(err => {
    res.status(500).json({
      message: "Couldn't load questionnaire with the id you provided "
    });
  });
};
