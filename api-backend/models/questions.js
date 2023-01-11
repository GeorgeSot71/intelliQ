module.exports = (sequelize, Sequelize) => { 

    const Questions = sequelize.define("questions", {
      
      qID: {
        type: Sequelize.STRING,
        //type: Sequelize.INTEGER,
        //autoIncrement: true,
        primaryKey: true
      },

      qtext:{
        type:Sequelize.STRING
      },

      questionnaireID: {
        type: Sequelize.STRING,
        //allowNull: false,
        references: {
          model: 'questionnaires',
          key: 'questionnaireID'
        }
      }
    },
    {
      timestamps: false,
    });
    
    return Questions;
  };