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
  
    models.questionnaires.destroy({
      where: { questionnaireID: id }
    })
      .then(num => {
        if (num == 1) {
          res.json({
            message: "Successfully deleted questionnaire!",
          });
        } else {
          res.json({
            message: `Something went wrong!Can't delete questionnaire with id=${id}.`
          });
        }
      })
      .catch(err => {
        res.status(500).json({
          message: "Can't delete questionnaire with id=" + id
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
        console.log("Reseted all the tables! Starting Fresh!")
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


//under construction --> IT DOESNT WORK :(
exports.importquestionnaire = (req, res) => {
    if (!req.body.questionnaireTitle || !req.body.questionnaireID) {
        res.status(400).send({
            message: "Content can not be empty!"
        });
    return;
    }

    var jsondata = req.body;
    var values = [];

    for(var i=0; i< jsondata.length; i++)
      values.push([jsondata[i].name,jsondata[i].age]);

    //Bulk insert using nested array [ [a,b],[c,d] ] will be flattened to (a,b),(c,d)
    sequelize.query('INSERT INTO questionnaires INNER JOIN questions INNER JOIN options (questionnaireID, questionnaireTitle, qID, qtext, optID, opttxt, nextqID) VALUES ?', [values], function(err,result) {
      if(err) {
         res.send('Error');
      }
     else {
         res.send('Success');
      }
    });
};
