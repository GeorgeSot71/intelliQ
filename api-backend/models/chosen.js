module.exports = (sequelize, Sequelize) => { 

    const Chosen = sequelize.define("chosen", {
      
      sessionID: {
        type: Sequelize.STRING,
        allowNull: false,
        primaryKey: true,
      },

      optID: {
        type: Sequelize.STRING,
        allowNull: false,
        references: {
          model: 'options',
          key: 'optID'
        }
        
      },

      qID: {
        type: Sequelize.STRING,
        primaryKey: true,
        allowNull: false,
        references: {
          model: 'questions',
          key: 'qID'
        }
      },

      questionnaireID: {
        type: Sequelize.STRING,
        allowNull: false,
        references: {
          model: 'questionnaires',
          key: 'questionnaireID'
        }
      },


    },

    {
      timestamps: false,
    });
    
    return Chosen;
  };