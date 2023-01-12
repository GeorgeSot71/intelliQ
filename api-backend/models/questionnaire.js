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