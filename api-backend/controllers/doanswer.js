const db = require("../models");
const sequelize = db.sequelize;
var initModels = require("../models/init-models").initModels;
var models = initModels(sequelize);
const Sequelize = require('sequelize');
const op = Sequelize.Op;

exports.doanswer = (req, res) => {
	
	if (!req.params.sessionID || !req.params.optionID || !req.params.questionID || !req.params.questionnaireID) {
        res.status(400).send({
        	message: "Content can not be empty!"
    	});
    return;
    }
	if(!req.params.optionID.endsWith("TXT")){
		models.chosens.create({
			sessionID: req.params.sessionID,
			optID: req.params.optionID,
			qID: req.params.questionID,
			questionnaireID: req.params.questionnaireID,
			answertext: null
		})
		.then(data => {
		res.send(data);
		})
		.catch(err => {
			res.status(500).json({
				message: "Error inserting answer to database."
			});
		});
	}
	else {
		console.log("teleioni me txt");
		if(!req.query.answertext){
			res.status(400).send({
				message: "Answert text can not be empty!"
			});
		return;
		}
		models.chosens.create({
			sessionID: req.params.sessionID,
			optID: req.params.optionID,
			qID: req.params.questionID,
			questionnaireID: req.params.questionnaireID,
			answertext: req.query.answertext
		})
		.then(data => {
		res.send(data);
		})
		.catch(err => {
			res.status(500).json({
				message: "Error inserting answer to databse."
			});
		});
	}
};

