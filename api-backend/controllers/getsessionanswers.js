const db = require("../models");
const sequelize = db.sequelize;
var initModels = require("../models/init-models").initModels;
var models = initModels(sequelize);
const sendResponse = require('../auxilary/checkSendFormat');
const Sequelize = require('sequelize');
const op = Sequelize.Op;

// getsessionanswers function returns all the answers for every question 
// for a given sessionID and a given questionnaireID
exports.getsessionanswers = async (req, res) => {
  const questionnaireID_param = req.params.questionnaireID;
  const sessionID_param = req.params.sessionID;

  try{
    // some checks to see if questionnaireID has been answered by user with sessionID
    const check = await models.chosens.findOne({
          where: {
            sessionID: sessionID_param,
            questionnaireID: questionnaireID_param,
          }
    });
    if(check==null){
      res.status(404).json({
          status: "Questionnaire or session IDs not found or maybe not associated",
      });
      return;
    }
  }
  catch(err){
    res.status(500).json({
          status: "Internal Server Error",
          reason: err.message
    });
    return;
  }


  //we have to build our json step by step because sequelize does not provide us the format we want
  var output = {
    questionnaireID: questionnaireID_param,
    sessionID: sessionID_param,
  };

  var key = 'answers';
  output[key] = [];

  try{
      //we get all the info we want from chosens table
      const specified = await models.chosens.findAll({
          where: {
            sessionID: sessionID_param,
            questionnaireID: questionnaireID_param,
          },
          attributes: ['qID', 'optID'],
      });
      output[key]=specified;
  }
  catch(err){
      res.status(500).json({
          status: "Failed to find the chosen answers related to that questionnaire and session IDs",
          reason: err.message,
      });
      return;
  }
  if(req.query.format=='csv'){
    // check if we want csv format
    return sendResponse(req,res,200,[output]);
  }
  else{
    res.status(200).json(output);
  }
  
};