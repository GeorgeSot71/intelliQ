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
      questionnaireID:{
        type: Sequelize.STRING,
        //references: {
         //   model: Questionnaire,
         //   key: 'questionnaireID'
        //}
      }
    },
    {
        timestamps: false,
    });
    
    //Questions.belongsTo(Questionnaire, {foreignKey: 'questionnaireID'});
    return Questions;
  };