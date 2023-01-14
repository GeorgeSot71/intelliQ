const db = require("../models");
const sequelize = db.sequelize;
var initModels = require("../models/init-models").initModels;
var models = initModels(sequelize);
const Sequelize = require('sequelize');
const op = Sequelize.Op;

//Retrieve Questionnaire info
exports.showQuestionnaire = (req, res) => {
  consol.log("mpika sto retrieve");
    if (!req.params.questionnaireID) {
        res.status(400).json({
        message: "Please enter questionnaireID "
    });
    return;
    }

  const id = req.params.questionnaireID;

  models.questionnaires.findByPk(id)
    .then(data => {
      res.json(data);
    })
    .catch(err => {
      res.status(500).json({
        message: "Couldnt load questionnaire with the id you provided "
      });
    });
};