var DataTypes = require("sequelize").DataTypes;
var _questionnaires = require("./questionnaire");
var _questions = require("./questions");
var _options = require("./options");
var _chosens = require("./chosen");


function initModels(sequelize) {
  var questionnaires = _questionnaires(sequelize, DataTypes);
  var questions = _questions(sequelize, DataTypes);
  var options = _options(sequelize, DataTypes);
  var chosens = _chosens(sequelize, DataTypes);


  questions.belongsTo(questionnaires, { foreignKey: "questionnaireID", onUpdate: 'cascade',onDelete: 'cascade'});
  questionnaires.hasMany(questions, { foreignKey: "questionnaireID"});
  
  options.belongsTo(questions, { foreignKey: "qID", onDelete: 'cascade', onUpdate: 'cascade'});
  questions.hasMany(options, { foreignKey: "qID"});
  
  chosens.belongsTo(questions, { foreignKey: "qID", onDelete: 'cascade', onUpdate: 'cascade'});
  questions.hasMany(chosens, { foreignKey: "qID"});

  chosens.belongsTo(questionnaires, { foreignKey: "questionnaireID", onDelete: 'cascade', onUpdate: 'cascade'});
  questionnaires.hasMany(chosens, { foreignKey: "questionnaireID"});

  chosens.belongsTo(options, { foreignKey: "optID", onDelete: 'cascade', onUpdate: 'cascade'});
  options.hasMany(chosens, { foreignKey: "optID"});

  console.log("mpika");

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
