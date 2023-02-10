const express = require('express');
const path = require('path');
const https = require('https');
const http = require('http');
const fs = require('fs');
const app = express();
const axios = require('axios');


app.use(express.static(path.join(__dirname, 'public')));




app.get('/intelliq', (req, res) => {
    //res.sendFile(path.join(__dirname, 'public', 'index.html'));
});


const httpsServer = https.createServer({
  key: fs.readFileSync(path.join(__dirname, '../cert', 'key.pem')),
  cert: fs.readFileSync(path.join(__dirname, '../cert', 'cert.pem')),
  ca: fs.readFileSync(path.join(__dirname, '../cert', 'Soft-Eng22-20.crt')),
}, app);

const httpsAgent = new https.Agent({
	ca: fs.readFileSync(path.join(__dirname, '../cert', 'Soft-Eng22-20.crt')),
	keepAlive: false 
});

app.get('/intelliq_frontend/question/:questionnaireID/:questionID', (req, res) =>{

	axios.get('https://localhost:9103/intelliq_api/question/'+req.params.questionnaireID+'/'+req.params.questionID+'', {
		httpsAgent: httpsAgent,
	})
	.then(response => {
		console.log(response.data);
		res.render('index.pug', response.data);
	})
	.catch(error => {
	console.log(error);
	});
});



//apo edw kai katw doulevei===============================

const httpServer = http.createServer(app);




httpsServer.listen(443, () => {
    console.log('HTTPS Server running on port 443');
});