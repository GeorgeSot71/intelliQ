const db = require("../models");
const sequelize = db.sequelize;
var initModels = require("../models/init-models").initModels;
var models = initModels(sequelize);
const Sequelize = require('sequelize');
const op = Sequelize.Op;

//doanswer function is used to import an entry in chosen table,
// throuh this function we are importing an answer to a specific question of a questionnaire
exports.doanswer = (req, res) => {
	
	if (!req.params.sessionID || !req.params.optionID || !req.params.questionID || !req.params.questionnaireID) {
        res.status(400).send({
        	message: "Content can not be empty!"
    	});
    return;
    }
	// this condition is for checking if we have an <open string> question or a multiple choice
	// we have assumed that answers with type <open string> have an optionID that 
	// ends up with TXT , e.g. P01TXT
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
	// here we have the case of <open string> question,
	// we take the answertext that inputs the user as a query parameter
	else {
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

