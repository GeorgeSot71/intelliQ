// This model describes the questionnaires table in MySQL.
// It is initialized here and for every attribute it describes the type, primarykey or not
// foreign key or not and other constraints
module.exports = (sequelize, Sequelize) => {
    
    const Questionnaire = sequelize.define("questionnaire", {
     
      questionnaireID: {
        type: Sequelize.STRING,
        allowNull: false,
        primaryKey: true
      },

      questionnaireTitle:{
        type:Sequelize.STRING,
        allowNull: false,
      }
    },

    {
        timestamps: false,
    });
  
    return Questionnaire;
  };