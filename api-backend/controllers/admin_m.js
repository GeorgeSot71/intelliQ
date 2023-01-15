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
		databaseConfig.USER +
		'; password=' +
		databaseConfig.PASSWORD;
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
            error: error.message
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
          res.send({
            message: "Successfully deleted questionnaire!"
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
