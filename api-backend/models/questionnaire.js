module.exports = (sequelize, Sequelize) => {
    
    const Questionnaire = sequelize.define("questionnaire", {
     
      questionnaireID: {
        type: Sequelize.STRING,
        //type: Sequelize.INTEGER,
        //autoIncrement: true,
        allowNull: false,
        primaryKey: true
      },

      questionnaireTitle:{
        type:Sequelize.STRING
      }
    },

    {
        timestamps: false,
    });
  
    return Questionnaire;
  };