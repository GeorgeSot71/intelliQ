DROP DATABASE IF EXISTS intelliQ;
CREATE DATABASE intelliQ;
USE intelliQ;

CREATE TABLE Questionnaire (
	questionnaireID VARCHAR(255) NOT NULL,
	questionnaireTitle VARCHAR(255) NOT NULL,
	PRIMARY KEY (questionnaireID)
) ENGINE=InnoDB;

CREATE TABLE Questions (
	qID VARCHAR(255) NOT NULL,
	qtext VARCHAR(100) NOT NULL,
    questionnaireID VARCHAR(255) NOT NULL,
	PRIMARY KEY (qID),
    FOREIGN KEY (questionnaireID) REFERENCES Questionnaire(questionnaireID)
) ENGINE=InnoDB;

CREATE TABLE Options (
	qID VARCHAR(255) NOT NULL,
	optID VARCHAR(100) NOT NULL,
    nextqID VARCHAR(255) NOT NULL,
    opttxt VARCHAR (100) NOT NULL,
	PRIMARY KEY (optID),
    FOREIGN KEY (qID) REFERENCES Questions(qID),
    FOREIGN KEY (nextqID) REFERENCES Questions(qID)
) ENGINE=InnoDB;

CREATE TABLE Chosen (
    sessionID VARCHAR(4) NOT NULL,
	qID VARCHAR(255) NOT NULL,
	optID VARCHAR(255) NOT NULL,
    questionnaireID VARCHAR(255) NOT NULL,
	PRIMARY KEY (sessionID, qID),
    FOREIGN KEY (questionnaireID) REFERENCES Questionnaire(questionnaireID),
    FOREIGN KEY (optID) REFERENCES Options(optID),
    FOREIGN KEY (qID) REFERENCES Questions(qID)
) ENGINE=InnoDB;
