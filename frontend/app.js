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
		console.log(error);
		res.render('404page.pug', {message: "Error 404"})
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
		console.log(error);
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
		console.log(error);
		res.render('404page.pug', {missing: "questionnaire"})
	});
});


//get afterSubmit
app.get('/intelliq/afterSubmit', (req, res) =>{
	res.render('afterSubmit.pug', {status: req.query.status});
});

// vale tis apantiseis mesa kai redirect to submit page
app.post('/intelliq/addanswers/:questionnaireID', async(req, res) =>{
		try{
			session_id = Math.random().toString(36).substring(2,6);
			for (i in req.body.answers) {
				const qID = i;
				const option_ontextmerged = req.body.answers[i]; //eg. P00TXT,answersample if
				if(option_ontextmerged.split(",")[0].endsWith("TXT")){
					const answertext = option_ontextmerged.split(",")[1]; // eg. answersample
					const option_id = option_ontextmerged.split(",")[0];
					await axios.post('https://localhost:9103/intelliq_api/doanswer/'+req.params.questionnaireID+'/'+qID+'/'+session_id+'/'+option_id+'?answertext='+answertext+'',{}, {
						httpsAgent: httpsAgent,
					});
				}
				else{
					await axios.post('https://localhost:9103/intelliq_api/doanswer/'+req.params.questionnaireID+'/'+qID+'/'+session_id+'/'+option_ontextmerged+'',{}, {
						httpsAgent: httpsAgent,
					});
				}
			}
			res.sendStatus(200);
		}
		catch(error){
			console.log(error.message);
			res.status(500).json({
				status: "Failed",
				reason: error.message,  
			});
			return;
		}
	});

const httpServer = http.createServer(app);
httpsServer.listen(443, () => {
    console.log('HTTPS Server running on port 443');
});