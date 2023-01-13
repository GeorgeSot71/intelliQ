module.exports = app => {
    const questionnaire = require("../controllers/questionnaire.js");
    const questions = require("../controllers/questions.js");
    const options = require("../controllers/options.js");
    const chosen = require("../controllers/chosen.js");

    var router = require("express").Router();
  
    // add new student
    router.post("/", questionnaire.create);
    router.post("/", questions.create);
    router.post("/", options.create);
    router.post("/", chosen.create);

    // view all students
    //router.get("/", students.findAll);
  
    // view a student
    //router.get("/:id", students.findOne);
  
    // update student
    //router.put("/:id", students.update);
  
    // remove a questionnaire with id
    router.delete("/:id", questionnaire.delete);
  
    app.use('/intelliQ', router);
  };