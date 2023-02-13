# Software Engineering Project 2022-2023
intelliQ Questionnaire Software
## SoftEng-2022-20
Members: 
- el19001 - [@MichalisTsilimigkounakis](https://www.github.com/ntua-el19001)
- el19096 -  [@PanagiotisStefanis](https://github.com/ntua-el19096)
- el19848 - [@GeorgeSotiropoulos](https://github.com/ntua-el19848)


## Web Interface

Insert![home](https://user-images.githubusercontent.com/76242811/218558771-d31e07ac-5eb2-44ba-9adc-e42ae9407549.png)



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

## JSON Object Questionnaire Input
To import the questionnaire the JSON object has to obey to the following rules:
- It must not contain commas (,) in the ID's.
- If you want a question to be answered with open string text field, the optID must end with TXT.
- If you want to refer to a previous question text or option text, you must refer to the previous question or option as [*qID] or [*optID] in the current question text.
#### We assume that the questionnaire JSON object we take as input has the following structure:
```
{
	"questionnaireID": "QQ0001",
	"questionnaireTitle": "Questionnaire about Environment",
	"keywords": [
		"forest",
		"water",
		"electric"
	],
	"questions": [
		{
			"qID": "P00_2",
			"qtext": "Ποιο είναι το mail σας;",
			"required": "FALSE",
			"type": "profile",
			"options": [
				{
					"optID": "P00_2TXT",
					"opttxt": "<open string>",
					"nextqID": "P01_2"
				}
			]
		},
		{
			"qID": "P01_2",
			"qtext": "Ποια είναι η ηλικία σας;",
			"required": "TRUE",
			"type": "profile",
			"options": [
				{
					"optID": "P01A1_2",
					"opttxt": "<30",
					"nextqID": "Q01_2"
				},
				{
					"optID": "P01A2_2",
					"opttxt": "30-50",
					"nextqID": "Q01_2"
				},
				{
					"optID": "P01A3_2",
					"opttxt": "50-70",
					"nextqID": "Q01_2"
				},
				{
					"optID": "P01A4_2",
					"opttxt": ">70",
					"nextqID": "Q01_2"
				}
			]
		},
		{
			"qID": "Q01_2",
			"qtext": "Πως πιστεύετε είναι η σημερινή κατάσταση στο περιβάλλον;",
			"required": "TRUE",
			"type": "question",
			"options": [
				{
					"optID": "Q01A1_2",
					"opttxt": "Εξαιρετική,δεν υπάρχει κανένα πρόβλημα",
					"nextqID": "Q04_2"
				},
				{
					"optID": "Q01A2_2",
					"opttxt": "Μέτρια, υπάρχουν κάποια λίγα προβλήματα",
					"nextqID": "Q03_2"
				},
				{
					"optID": "Q01A3_2",
					"opttxt": "Κάκιστη,υπάρχουν πολλά προβλήματα",
					"nextqID": "Q02_2"
				}
			]
		},
		{
			"qID": "Q02_2",
			"qtext": "Δεδομένου ότι απαντήσατε [*Q01A3_2] στην ερώτηση [*Q01_2] Γνωρίζετε παραδείγματα περιβαλλοντικών προβλημάτων;",
			"required": "TRUE",
			"type": "question",
			"options": [
				{
					"optID": "Q02A1_2",
					"opttxt": "Ναι",
					"nextqID": "Q03_2"
				},
				{
					"optID": "Q02A2_2",
					"opttxt": "Οχι",
					"nextqID": "Q04_2"
				}
			]
		},
		{
			"qID": "Q03_2",
			"qtext": "Ποιο θεωρείτε το μεγαλύτερο περιβαλλοντικό πρόβλημα του πλανήτη;",
			"required": "TRUE",
			"type": "question",
			"options": [
				{
					"optID": "Q03A1_2",
					"opttxt": "Τρύπα του Οζοντος",
					"nextqID": "-"
				},
				{
					"optID": "Q03A2_2",
					"opttxt": "Αποψίλωση/Καταστροφή των δασών",
					"nextqID": "-"
				},
				{
					"optID": "Q03A3_2",
					"opttxt": "Τοξικά απόβλητα",
					"nextqID": "-"
				}
			]
		},
	]
}
````
