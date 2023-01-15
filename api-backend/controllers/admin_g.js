const db = require("../models");
const sequelize = db.sequelize;
var initModels = require("../models/init-models").initModels;
var models = initModels(sequelize);
const Sequelize = require('sequelize');
const op = Sequelize.Op;

//it works --> empties all tables questionnaires, questions (through CASCADE), options (through CASCADE), chosens (through CASCADE)
exports.resetall = (req, res) => {
	
    models.questionnaires.destroy({
        where: {},
    })
    .then(function() {
        console.log("Reseted all the tables! Starting Fresh!")
        res.send({
            status: "OK"
        });
    }).catch(function() {
        res.status(500).json({
            status: "failed",
            reason: "Could not reset all tables!"
        });
    });
};

exports.importquestionnaire = (req, res) => {
    if (!req.body.questionnaireTitle || !req.body.questionnaireID) {
        res.status(400).send({
            message: "Content can not be empty!"
        });
    return;
    }

    models.questionnaires.create({
        questionnaireID: req.body.questionnaireID,
        questionnaireTitle: req.body.questionnaireTitle,
    })
    .then(data => {
      res.json(data);
    })
    .catch(err => {
        res.status(500).json({
            message: "Error inserting questionnaire (with questions and options) to databse."
        });
    });
};