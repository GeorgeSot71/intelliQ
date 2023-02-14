// This model describes the questions table in MySQL.
// It is initialized here and for every attribute it describes the type, primarykey or not
// foreign key or not and other constraints
module.exports = (sequelize, Sequelize) => { 

    const Questions = sequelize.define("questions", {
      
      qID: {
        type: Sequelize.STRING,
        primaryKey: true,
        allowNull: false,
      },

      qtext:{
        type:Sequelize.STRING,
        allowNull: false,
      },

      questionnaireID: {
        type: Sequelize.STRING,
        allowNull: false,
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