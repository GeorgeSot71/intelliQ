const db = require("../models");
const sequelize = db.sequelize;
var initModels = require("../models/init-models").initModels;
var models = initModels(sequelize);
const Sequelize = require('sequelize');
const op = Sequelize.Op;

//doanswer function is used to import an entry in chosen table,
// throuh this function we are importing an answer to a specific question of a questionnaire
exports.doanswer = async (req, res) => {
	try{
		if (!req.params.sessionID || !req.params.optionID || !req.params.questionID || !req.params.questionnaireID) {
	        res.status(400).send({
	        	message: "Content can not be empty!"
	    	});
	    return;
	    }

	    // check that the given question belongs to the given questionnaire
	    const question_belongs_questionnaire = await models.questions.findOne({
	    	where:{
	    		questionnaireID: req.params.questionnaireID,
	    		qID: req.params.questionID,
	    	},
	    	attributes: ['qID'],
		});
	    if(question_belongs_questionnaire.qID!=req.params.questionID){
	    	res.status(400).send({
					message: "Can't enter question that doesn't belong to questionnaire"
			});
			return;
	    }

	    // check that the given optID belongs to given question
	    const option_belongs_question = await models.options.findOne({
	    	where:{
	    		qID: req.params.questionID,
	    		optID: req.params.optionID,
	    	},
	    	attributes: ['optID'],
		});
	    if(option_belongs_question.qID!=req.params.optID){
	    	res.status(400).send({
					message: "Can't enter option that doesn't belong to question"
			});
			return;
	    }
	    //AFTER ALL THE CHECKS PASSED

		// this condition is for checking if we have an <open string> question or a multiple choice
		// we have assumed that answers with type <open string> have an optionID that 
		// ends up with TXT , e.g. P01TXT
		if(!req.params.optionID.endsWith("TXT")){
			const data = await models.chosens.create({
				sessionID: req.params.sessionID,
				optID: req.params.optionID,
				qID: req.params.questionID,
				questionnaireID: req.params.questionnaireID,
				answertext: null
			});
			res.send(data);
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
			const data = await models.chosens.create({
				sessionID: req.params.sessionID,
				optID: req.params.optionID,
				qID: req.params.questionID,
				questionnaireID: req.params.questionnaireID,
				answertext: req.query.answertext
			});
			res.send(data);
		}
	}
	catch(error){
		console.log(error.message);
		res.status(500).json({
				message: "Error inserting answer to database."
		});
	}
};

