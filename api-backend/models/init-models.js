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

  // sequelize.query(
  // `DELIMITER $$ 
  // CREATE TRIGGER options_among_possible BEFORE INSERT ON chosens 
  // FOR EACH ROW BEGIN IF NEW.optID NOT IN 
  // (SELECT options.optID FROM options 
  // INNER JOIN questions ON options.optID=questions.qID) 
  // THEN SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'You cannot add a chosen in an option ,that does not exist among possibles answers'; 
  // END IF; 
  // END;$$ 
  // DELIMITER;`);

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
