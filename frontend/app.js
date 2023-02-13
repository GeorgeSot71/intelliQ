const express = require('express');
const path = require('path');
const https = require('https');
const http = require('http');
const fs = require('fs');
const app = express();
const axios = require('axios');

const httpsServer = https.createServer({
  key: fs.readFileSync(path.join(__dirname, '../cert', 'key.pem')),
  cert: fs.readFileSync(path.join(__dirname, '../cert', 'cert.pem')),
  ca: fs.readFileSync(path.join(__dirname, '../cert', 'Soft-Eng22-20.crt')),
}, app);

const httpsAgent = new https.Agent({
	ca: fs.readFileSync(path.join(__dirname, '../cert', 'Soft-Eng22-20.crt')),
	keepAlive: false 
});

app.use(express.json());
app.use(express.static('public'));

//get statistics
app.get('/intelliq/statistics/:questionnaireID', (req, res) =>{
	axios.get('https://localhost:9103/intelliq_api/admin/getstatistics/'+req.params.questionnaireID+'', {
		httpsAgent: httpsAgent,
	})
	.then(response => {
		res.render('statistics.pug', response.data);
	})
	.catch(error => {
		console.log(error.message);
		res.render('404page.pug', {missing: "statistics page"})
	});
});

//get question data
app.get('/intelliq/fill/:questionnaireID/:questionID', (req, res) =>{
	axios.get('https://localhost:9103/intelliq_api/question/'+req.params.questionnaireID+'/'+req.params.questionID+'', {
		httpsAgent: httpsAgent,
	})
	.then(response => {
		console.log("Fetched questions and options from questionnaire: "+req.params.questionnaireID+" and question: "+req.params.questionID+" ");
		res.render('index.pug', response.data);
	})
	.catch(error => {
		console.log(error.message);
		res.render('404page.pug', {missing: "question"})
	});
});

//get questionnaire landing page
app.get('/intelliq/start/:questionnaireID', (req, res) =>{
	axios.get('https://localhost:9103/intelliq_api/questionnaire/'+req.params.questionnaireID+'', {
		httpsAgent: httpsAgent,
	})
	.then(response => {
		res.render('landingpage.pug', response.data);
	})
	.catch(error => {
		console.log(error.message);
		res.render('404page.pug', {missing: "questionnaire"})
	});
});

//get afterSubmit
app.get('/intelliq/afterSubmit', (req, res) =>{
	res.render('afterSubmit.pug', {status: req.query.status});
});

// vale tis apantiseis mesa kai redirect to submit page
app.post('/intelliq/addanswers/:questionnaireID', async (req, res) =>{
	console.log(req.params.questionnaireID);
	console.log((req.body));
	res.sendStatus(200);
});

const httpServer = http.createServer(app);
httpsServer.listen(443, () => {
    console.log('HTTPS Server running on port 443');
});