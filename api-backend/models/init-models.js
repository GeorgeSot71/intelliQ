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


  questions.belongsTo(questionnaires, { foreignKey: "questionnaireID"});
  questionnaires.hasMany(questions, { foreignKey: "questionnaireID", onDelete: 'cascade', onUpdate: 'cascade'});
  
  options.belongsTo(questions, { foreignKey: "qID"});
  questions.hasMany(options, { foreignKey: "qID", onDelete: 'set null', onUpdate: 'cascade'});
  
  chosens.belongsTo(questions, { foreignKey: "qID"});
  questions.hasMany(chosens, { foreignKey: "qID", onDelete: 'set null', onUpdate: 'cascade'});

  chosens.belongsTo(questionnaires, { foreignKey: "questionnaireID"});
  questionnaires.hasMany(chosens, { foreignKey: "questionnaireID", onDelete: 'set null', onUpdate: 'cascade'});

  chosens.belongsTo(options, { foreignKey: "optID"});
  options.hasMany(chosens, { foreignKey: "optID", onDelete: 'set null', onUpdate: 'cascade'});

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
