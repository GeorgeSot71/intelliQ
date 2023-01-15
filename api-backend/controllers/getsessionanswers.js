const db = require("../models");
const sequelize = db.sequelize;
var initModels = require("../models/init-models").initModels;
var models = initModels(sequelize);
const Sequelize = require('sequelize');
const op = Sequelize.Op;

exports.getsessionanswers = (req, res) => {
  const questionnaireID_param = req.params.questionnaireID;
  const sessionID_param = req.params.sessionID;

  models.chosens.findAll({
    where: {
      sessionID : sessionID_param,
      questionnaireID: questionnaireID_param,
    },
    attributes: ['questionnaireID', 'sessionID', 'qID', 'optID'],
    order: Sequelize.literal('qID')
  })
    .then(data => {
      if (data) {
        res.json(data);
      } else {
        res.status(404).json({
          message: `Cannot find answers for questionnaire from sessionID and questionnaireID you provided`
        });
      }
    })
    .catch(err => {
      res.status(500).json({
        message: "Error retrieving session answers!"
      });
    });
};