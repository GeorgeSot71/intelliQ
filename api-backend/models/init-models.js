// This file describes the relations between the MySQL tables
// It sets all the foreign key constraints.
// It also provides info like "ON DELETE CASCADE" and etc.

var DataTypes = require("sequelize").DataTypes;
var _questionnaires = require("./questionnaire");
var _questions = require("./questions");
var _options = require("./options");
var _chosens = require("./chosen");
const sequelize = require("sequelize");


function initModels(sequelize) {
  var questionnaires = _questionnaires(sequelize, DataTypes);
  var questions = _questions(sequelize, DataTypes);
  var options = _options(sequelize, DataTypes);
  var chosens = _chosens(sequelize, DataTypes);

  //the relation between tables: questions, questionnaires
  questions.belongsTo(questionnaires, { foreignKey: "questionnaireID", onUpdate: 'cascade',onDelete: 'cascade'});
  questionnaires.hasMany(questions, { foreignKey: "questionnaireID"});
  
  //the relation between tables: questions, options
  options.belongsTo(questions, { foreignKey: "qID", onDelete: 'cascade', onUpdate: 'cascade'});
  questions.hasMany(options, { foreignKey: "qID"});
  
  //the relation between tables: questions, chosens
  chosens.belongsTo(questions, { foreignKey: "qID", onDelete: 'cascade', onUpdate: 'cascade'});
  questions.hasMany(chosens, { foreignKey: "qID"});

  //the relation between tables: chosens, questionnaires
  chosens.belongsTo(questionnaires, { foreignKey: "questionnaireID", onDelete: 'cascade', onUpdate: 'cascade'});
  questionnaires.hasMany(chosens, { foreignKey: "questionnaireID"});

  //the relation between tables: chosens, options
  chosens.belongsTo(options, { foreignKey: "optID", onDelete: 'cascade', onUpdate: 'cascade'});
  options.hasMany(chosens, { foreignKey: "optID"});

  return {
    questionnaires,
    questions,
    options,
    chosens,
  };
}

module.exports = initModels;
module.exports.initModels = initModels;
module.exports.default = initModels;
