const db = require("../models");
const sequelize = db.sequelize;
const databaseConfig = require("../config/db_config.js");

var initModels = require("../models/init-models").initModels;
var models = initModels(sequelize);
const Sequelize = require('sequelize');
const op = Sequelize.Op;

// healthcheck function through sequelize.authenticate checks 
// if we have a succesful connection with database or something went wrong about this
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

// delete function deletes through destroy from sequelize all chosens answers 
//from a specified ,by path parameters, questionnaire
exports.delete = (req, res) => {
    const id = req.params.questionnaireID;
  
    models.chosens.destroy({
      where: { questionnaireID: id }
    })
      .then(num => {
        if (num == 1) {
          res.status(200).json({
            status: "OK",
          });
        } else {
          res.status(404).json({
            status: "failed",
            reason: `Something went wrong! Can't delete questionnaire with id = ${id}. Maybe it doesn't exist or doesn't have any answers!`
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


//resetall function empties through destroy all tables :
//questionnaires,questions (through CASCADE), options (through CASCADE), chosens (through CASCADE)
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


// importquestionnaire function imports a questionnaire with all its questions and answers in database
// we use the concept of transaction.
// if something goes wrong during the importing, we use transaction to rollback
// so that we don't have half-completed questionnaires in our database
exports.importquestionnaire = async (req, res) => {
    const file = req.file
    const jsonData = JSON.parse(file.buffer.toString());
    const questionnaireID = jsonData.questionnaireID; // gia na thimate to questionnaireid sto questions table

    try{
        const result = await sequelize.transaction(async (t) => {
            await models.questionnaires.create({
                questionnaireID: jsonData.questionnaireID,
                questionnaireTitle: jsonData.questionnaireTitle,
            },
            {
                transaction: t,
            });

            // add every question
            for (var question_iterator in jsonData.questions){

                await models.questions.create({
                    qID: jsonData.questions[question_iterator].qID,
                    qtext: jsonData.questions[question_iterator].qtext,
                    questionnaireID: questionnaireID,
                },
                {
                    transaction: t,
                });
            }

            // for every question
            for (var question_iterator in jsonData.questions){
                const qID = jsonData.questions[question_iterator].qID; // gia na thimate to qid sto options table
                for (var option_iterator in jsonData.questions[question_iterator].options){
                    let dash = "-";
                    let nextqID = jsonData.questions[question_iterator].options[option_iterator].nextqID;
                    if (nextqID == dash){
                        nextqID = null;
                    }
                    await models.options.create({
                        qID: qID,
                        optID: jsonData.questions[question_iterator].options[option_iterator].optID,
                        opttxt: jsonData.questions[question_iterator].options[option_iterator].opttxt,
                        nextqID: nextqID,
                    },
                    {
                        transaction: t,
                    });
                }
            }
            
        });
        
        res.status(200).json({
          status: "The questionnaire has been imported successfully"
        });
    }
    catch(error){
        res.status(500).json({
            status: "Failed to import questionnaire",
            reason: error.message
        });
        console.log(error)
    }
};

// statistics function is used to extract statistics in each question for a particular questionnaire
// we divide the number of times an answer has been chosen with the total number of users
// (different sessionID) that have answered the questionnaire.
exports.statistics = async (req, res) => {
    
    try{

        //kanw prwta ola ta queries kai meta xtizw to json opws to thelw...
        //this is for taking the title of questionnaire
        const questionnaireTitle = await models.questionnaires.findOne({
            where: {
                questionnaireID: req.params.questionnaireID,
            },
            attributes: ['questionnaireTitle'],
        });

        const questions = await models.questions.findAll({
            where: {
                questionnaireID: req.params.questionnaireID,
            },
            attributes: ['qID', 'qtext'],
        });
        
        //o paranomasths
        const TotalSessionCount = await models.chosens.count({
            where: {
                questionnaireID: req.params.questionnaireID,
            },
            col: 'sessionID',
            distinct: true,
        });

    
            
        // =========================ARXIZW TO XTISIMO======================

        // arxizw na xtizw to json
        var output = {
            questionnaireID: req.params.questionnaireID,
            questionnaireTitle: questionnaireTitle.questionnaireTitle,
            questions: [],
        };

        //vale tou mesa ta questions
        for(i in questions){
            output.questions[i]={
                qID: questions[i].qID,
                qtext: questions[i].qtext,
                options: [],
            };
        }
        
        //pare ta count
        for(i in questions){
            const OptionCount = await models.chosens.findAll({
                attributes: [
                    'optID',
                    [sequelize.fn('count', sequelize.col('optID')), 'Count'],
                ],
                group: ['optID'],
                raw: true,
                where: {
                    questionnaireID: req.params.questionnaireID,
                    qID: output.questions[i].qID,
                },
                order: Sequelize.literal('optID'),
            });

            for(j in OptionCount){                
                output.questions[i].options[j]={
                    optID: OptionCount[j].optID,
                    Count: (OptionCount[j]).Count,
                    Percentage: ((((OptionCount[j]).Count)/(TotalSessionCount))*100).toFixed(3), 
                    opttxt: "",
                };
            }
        }

        //pare tous titlous twn options
        for(i in questions){
            for(j in output.questions[i].options){

                const OptionText = await models.options.findOne({
                    attributes: ['opttxt'],
                    where: {
                        qID: output.questions[i].qID,
                        optID: output.questions[i].options[j].optID,
                    },
                });

                output.questions[i].options[j].opttxt=OptionText.opttxt;
            }
        }
        
        res.status(200).json(output);
    }
    catch(err){
        res.status(500).json({
            status: "Failed to retrieve statistics",
            reason: err.message,  
        });
        return;
    }
};