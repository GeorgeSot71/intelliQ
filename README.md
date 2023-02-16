# Software Engineering Project 2022-2023
intelliQ Questionnaire Software
## SoftEng-2022-20
#### The File Structure of our repo is the following:
- /vpp --> Documentation of the Project (Visual Paradigm, Software Requirments Specification pdf, openAPI 3.0 documentation yaml)
- /api-backend --> REST API Server
- /test --> Test Scripts (Postman, CLI Functional Testing)
- /frontent --> Web Server
- /cli --> CLI Python Code
- /data --> JSON Test questionnaires
## Contributors
Members: 
- el19001 - [@MichalisTsilimigkounakis](https://www.github.com/ntua-el19001)
- el19096 -  [@PanagiotisStefanis](https://github.com/ntua-el19096)
- el19848 - [@GeorgeSotiropoulos](https://github.com/ntua-el19848)
- el18431 - Alexandros Tzanakakis
  
## Web Interface
Questionnaire Landing Page![home](https://user-images.githubusercontent.com/76242811/218558771-d31e07ac-5eb2-44ba-9adc-e42ae9407549.png)
Text Field Question![textfield](https://user-images.githubusercontent.com/76242811/218560590-a98680c2-c243-45c9-b167-adb2024c0247.png)
Radio Button Question![radio](https://user-images.githubusercontent.com/76242811/218560652-74c76a75-d711-4c47-83e7-e477bf4c500b.png)
Answers Review![answerreview](https://user-images.githubusercontent.com/76242811/218560699-87669ab1-c882-4e16-9d7a-886ea15a57ad.png)
Statistics![statistics](https://user-images.githubusercontent.com/76242811/218561678-b7f7a7bc-719e-43de-8b9b-3428827a84fd.gif)

## Used Stack
#### Database
  - MySQL
  
#### REST API
  - Node.JS
  - Express
  - Sequelize
  
#### Web Server
  - Node.Js
  - Express
  - Axios
  - PUG (HTML Template Engine)

#### CLI 
  - Python
  - Argparse
  - Requests
## HTTPS Certificate Trust
This software supports only HTTPS encrypted connections both in api and webserver. At this stage because the certificate is Self-Signed to fill a
questionnaire a client must trust the CA via the web browser which is in /cert/Soft-Eng22-20.crt
## Deployment
#### To install
- MySQL
- Python 3.10
- NodeJS
#### To deploy 
- Go to /api-backend/config.js to modify your MySQL password (default password is root)
- Create database intelliQ with two alternate ways
```bash
  1) Run MYSQL command --> CREATE DATABASE intelliQ;
  2) Go to /cli and run the reinit_db script (" ./reinit_db ")
```
- Go to /api-backend
```bash
  npm install
```
```bash
  node server.js
```

- Go to /frontend
```bash
  npm install
```
```bash
  node app.js
```

- For CLI usage:
```bash
  cd cli
  pip3 install argparse requests colorama
  ./se2220
```
  *Running the CLI interface without any arguments should give you a help message with the available arguments*

## JSON Object Questionnaire Input
To import the questionnaire the JSON object has to obey to the following rules:
- It must not contain commas (,) in the ID's.
- If you want a question to be answered with open string text field, the optID must end with TXT.
- If you want to refer to a previous question text or option text, you must refer to the previous question or option as [*qID] or [*optID] in the current question text.
#### We assume that the questionnaire JSON object we take as input has the following structure:
```Javascript
Questionnaire_schema = {
    "type": "object",
    "properties": {
        "questionnaireID":{
            "type": "string"
        },
        "questionnaireTitle":{
            "type": "string"
        },
        "questions":{
            "type": "array",
            "minItems": 1,
            "items": [{
                type: "object",
                "properties":{
                    "qID":{
                        "type":"string"
                    },
                    "qText":{
                        "type":"string"
                    },
                    "options":{
                        "type": "array",
                        "minItems": 1,
                        "items": [{
                            type: "object",
                            "properties":{
                                "optID":{
                                    "type":"string"
                                },
                                "optttxt":{
                                    "type": "string"
                                },
                                "nextqID":{
                                    "type":"string"
                                }
                            },
                            "required": [
                                "optID",
                                "opttxt",
                                "nextqID",
                            ]
                        }]
                    }
                },
                "required": [
                    "qID",
                     "qtext",
                     "options"
                ]
            }]
        },
    },
    "required": [
        "questionnaireID",
        "questionnaireTitle",
        "questions"
    ]
};
````
