const db = require("../models");
//const Questionnaire = db.questionnaire;
//const Op = db.Sequelize.Op;

const sequelize = db.sequelize;
var initModels = require("../models/init-models").initModels;
var models = initModels(sequelize);
// end of require models

const Sequelize = require('sequelize');
const op = Sequelize.Op;

//Insert new questionnaire
exports.create = (req, res) => {
    if (!req.body.questionnaireTitle) {
        res.status(400).send({
        message: "Content can not be empty!"
    });
    return;
    }
    
  // Create a questionnaire
  const questionnaire = {
    questionnaireID: req.body.questionnaireID, //auto tha figei
    questionnaireTitle: req.body.questionnaireTitle
  };

  // Save questionnaire in the database
  models.questionnaires.create(questionnaire)
    .then(data => {
      res.send(data);
    })
    .catch(err => {
      res.status(500).send({
        message:
          err.message || "Error occurred while creating the Questionnaire."
      });
    });
};

// remove a questionnaire with the given id 
exports.delete = (req, res) => {
  const id = req.params.id;

  Questionnaire.destroy({
    where: { id: id }
  })
    .then(num => {
      if (num == 1) {
        res.send({
          message: "Successfully deleted questionnaire!"
        });
      } else {
        res.send({
          message: `Something went wrong!Can't delete Questionnaire with id=${id}.`
        });
      }
    })
    .catch(err => {
      res.status(500).send({
        message: "Can't delete Questionnaire with id=" + id
      });
    });
};



/*
// Retrieve all questionnaire
exports.findAll = (req, res) => {

  const name = req.query.name;
  var condition = name ? { name: { [Op.like]: `%${name}%` } } : null;

  Questionnaire.findAll({ where: condition })
    .then(data => {
      res.send(data);
    })
    .catch(err => {
      res.status(500).send({
        message:
          err.message || "Some error occurred while retrieving data."
      });
    });
  
};

//search a single questionnaire with an id
exports.findOne = (req, res) => {
  const id = req.params.id;

  Questionnaire.findByPk(id)
    .then(data => {
      if (data) {
        res.send(data);
      } else {
        res.status(404).send({
          message: `Cannot find Questionnaire with id=${id}.`
        });
      }
    })
    .catch(err => {
      res.status(500).send({
        message: "Error retrieving Questionnaire with id=" + id
      });
    });
};

// Update a questionnaire details by the id in the request
exports.update = (req, res) => {
  const id = req.params.id;

  Questionnaire.update(req.body, {
    where: { id: id }
  })
    .then(num => {
      if (num == 1) {
        res.send({
          message: "Successfully Updated Questionnaire."
        });
      } else {
        res.send({
          message: `Can't update questionnaire with id=${id}.Something has gone wrong!`
        });
      }
    })
    .catch(err => {
      res.status(500).send({
        message: "Can't update Questionnaire with id=" + id
      });
    });
};

// remove a questionnaire with the given id 
exports.delete = (req, res) => {
  const id = req.params.id;

  Questionnaire.destroy({
    where: { id: id }
  })
    .then(num => {
      if (num == 1) {
        res.send({
          message: "Successfully deleted questionnaire!"
        });
      } else {
        res.send({
          message: `Something went wrong!Can't delete Questionnaire with id=${id}.`
        });
      }
    })
    .catch(err => {
      res.status(500).send({
        message: "Can't delete Questionnaire with id=" + id
      });
    });
};
*/