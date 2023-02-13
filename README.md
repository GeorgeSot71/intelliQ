# Software Engineering Project 2022-2023
intelliQ Questionnaire Software
## SoftEng-2022-20
Members: 
- el19001 - [@MichalisTsilimigkounakis](https://www.github.com/ntua-el19001)
- el19096 -  [@PanagiotisStefanis](https://github.com/ntua-el19096)
- el19848 - [@GeorgeSotiropoulos](https://github.com/ntua-el19848)


## Demo

Insert gif or link to demo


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
