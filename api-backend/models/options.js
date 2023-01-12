module.exports = (sequelize, Sequelize) => { 

    const Options = sequelize.define("options", {
      
      optID: {
        type: Sequelize.STRING,
        primaryKey: true,
        allowNull: false,
      },

      opttxt: {
        type: Sequelize.STRING,
        allowNull: false,
      },

      nextqID: {
        type: Sequelize.STRING,
        allowNull: false,
        references: {
          model: 'questions',
          key: 'qID'
        }
      },

      qID: {
        type: Sequelize.STRING,
        allowNull: false,
        references: {
          model: 'questions',
          key: 'qID'
        }
      }
    },

    {
      timestamps: false,
    });
    
    return Options;
  };