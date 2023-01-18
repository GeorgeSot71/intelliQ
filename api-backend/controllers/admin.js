const db = require("../models");
const sequelize = db.sequelize;
const databaseConfig = require("../config/db_config.js");

var initModels = require("../models/init-models").initModels;
var models = initModels(sequelize);
const Sequelize = require('sequelize');
const op = Sequelize.Op;

exports.healthcheck = (req, res) => {
	let connectionString =
		'dialect='+
        databaseConfig.dialect +
        '; host=' +
		databaseConfig.HOST +
        '; db_name=' +
        databaseConfig.DB +
        '; port=' +
		databaseConfig.PORT +
		'; user=' +
		databaseConfig.USER;
    sequelize.authenticate()
    .then(() => {
        res.status(200).json({
            status: 'OK',
            dbconnection: connectionString,
        });
        console.log("Success connecting to database!");    
    })
    .catch(err => {
        res.status(500).json({
            status: 'failed',
            dbconnection: connectionString,
            error: err.message
        });
        console.error("Unable to connect to the database", err);
    });
};

exports.delete = (req, res) => {
    const id = req.params.questionnaireID;
  
    models.chosens.destroy({
      where: { questionnaireID: id }
    })
      .then(num => {
        if (num == 1) {
          res.json({
            status: "OK",
          });
        } else {
          res.json({
            message: `Something went wrong!Can't delete questionnaire with id=${id}.`
          });
        }
      })
      .catch(err => {
        res.status(500).json({
          status: "failed",
          reason: err.message,
        });
      });
};

//george
//it works --> empties all tables questionnaires, questions (through CASCADE), options (through CASCADE), chosens (through CASCADE)
exports.resetall = (req, res) => {
  
    models.questionnaires.destroy({
        where: {},
    })
    .then(function() {
        //console.log("Reseted all the tables! Starting Fresh!")
        res.send({
            status: "OK"
        });
    }).catch(err => {
        res.status(500).json({
            status: "failed",
            reason: err.message
        });
    });
};


//it works!!!
exports.importquestionnaire = async (req, res) => {
    const questionnaireID = req.body.questionnaireID; // gia na thimate to questionnaireid sto questions table

    try{
        await models.questionnaires.create({
            questionnaireID: req.body.questionnaireID,
            questionnaireTitle: req.body.questionnaireTitle,
        });
    }
    catch(err){
        res.status(500).json({
            status: "Failed to import questionnaire",
            reason: err.message,
        });
        return;
    }

    // add every question
    for (var question_iterator in req.body.questions){
        try{
            await models.questions.create({
                qID: req.body.questions[question_iterator].qID,
                qtext: req.body.questions[question_iterator].qtext,
                questionnaireID: questionnaireID,
            });
        }
        catch(err){
            res.status(500).json({
                status: "Failed to import questionnaire",
                reason: err.message,
            });
            return;
        }
    }

    // for every question
    for (var question_iterator in req.body.questions){
        const qID = req.body.questions[question_iterator].qID; // gia na thimate to qid sto options table
        // add every option
        for (var option_iterator in req.body.questions[question_iterator].options){
            
            let dash = "-";
            let nextqID = req.body.questions[question_iterator].options[option_iterator].nextqID;
            if (nextqID == dash){
                nextqID = null;
            }
            try{
                await models.options.create({
                    qID: qID,
                    optID: req.body.questions[question_iterator].options[option_iterator].optID,
                    opttxt: req.body.questions[question_iterator].options[option_iterator].opttxt,
                    nextqID: nextqID,
                });
            }
            catch(err){
                res.status(500).json({
                    status: "Failed to import questionnaire",
                    reason: err.message,
                });
                return; 
            }
        }
    }
    res.status(200).json({
        status: "The questionnaire has been imported successfully"
    });
};

exports.statistics = async (req, res) => {
      //after checks
      var output = {
        questionnaireID: req.params.questionnaireID,
      };

      var key = 'statistics';
      output[key] = [];

    try{
        const stats = await models.chosens.findAll({
            where: {
                questionnaireID: req.params.questionnaireID,
            },
            attributes: ['optID', [sequelize.fn('count', sequelize.col('optID')), 'Times Selected']],
            group: ['optID'],
            raw: true,
            order: Sequelize.literal('optID'),
        });
        output[key]=stats;
    }
    catch(err){
        res.status(500).json({
            status: "Failed to retrive statistics",
            reason: err.message,  
        });
        return;
    }
    res.status(200).json(output);

};