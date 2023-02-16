// This is the main javascript file that has to be running in order for the Web Server to be running
// NodeJS Express with axios (for api calls) and pug (as HTML Template Engine)

// We require every node module we need in order to work
const express = require('express');
const path = require('path');
const https = require('https');
const http = require('http');
const fs = require('fs');
const app = express();
const axios = require('axios');
const api_domain = "localhost"; // change this to your domain for real deployment

// we initialize the https server with the ssl certificate
// we locate the certificate, the key and the CA crt
const httpsServer = https.createServer({
  key: fs.readFileSync(path.join(__dirname, '../cert', 'key.pem')),
  cert: fs.readFileSync(path.join(__dirname, '../cert', 'cert.pem')),
  ca: fs.readFileSync(path.join(__dirname, '../cert', 'Soft-Eng22-20.crt')),
}, app);

// we initialize the https Agent for tls encrypted (https) axios calls to api
// since api runs only on https
const httpsAgent = new https.Agent({
	ca: fs.readFileSync(path.join(__dirname, '../cert', 'Soft-Eng22-20.crt')),
	keepAlive: false 
});

// use express
app.use(express.json());

// serve everything in public folder to web interface
app.use(express.static('public'));



// The following is every request our Web Server Supports!



// GET statistics request
app.get('/intelliq/statistics/:questionnaireID', async (req, res) =>{
	try{
		// call api to getstatistics endpoint 
		const response = await axios.get('https://'+api_domain+':9103/intelliq_api/admin/getstatistics/'+req.params.questionnaireID+'', {
			httpsAgent: httpsAgent,
		});

		// REFERENCES TO QUESTIONS IN STATISTICS (works only in format [*example])
		// The following code is for references to other answers and previous 
		// questions in question text (Given that you answered [*Q01A1] to question [*Q01]
		// what's your answer to this ... ) to work
		for(j in response.data.questions){
			if(response.data.questions[j].qtext.includes("[*")){
				var start1 = response.data.questions[j].qtext.indexOf('*') + 1 //find the index of '*' character
				var end1 = response.data.questions[j].qtext.indexOf(']') //find the index of ']' character
				var result1 = response.data.questions[j].qtext.substring(start1,end1) //store the optID from qText
				var start2 = response.data.questions[j].qtext.lastIndexOf('*') + 1 //find the laste occurence of index of '*' character
				var end2 = response.data.questions[j].qtext.lastIndexOf(']') //find the last occurence of index of '*' character
				var result2 = response.data.questions[j].qtext.substring(start2,end2) //store the qID from qText

				// call axios in order to find the qText and opttxt of upper qID and optID
				const response2 = await axios.get('https://'+api_domain+':9103/intelliq_api/question/'+req.params.questionnaireID+'/'+result2+'', {
					httpsAgent: httpsAgent,
				});

				const previous_question = response2.data.qText
				var previous_answertext;

				// iterate through options in order to find the option which has optID = result1
				for(i in response2.data.options){
					if(response2.data.options[i].optID==result1){

						// if you find it strore the opttxt and breakß
						previous_answertext= response2.data.options[i].opttxt
						break;
					}
				}

				// merge properly the qText with the previous question and previous answertext
				response.data.questions[j].qtext = response.data.questions[j].qtext.substring(0,start1-2) +'"'+ previous_answertext+'"'+ response.data.questions[j].qtext.substring(end1+1,start2-2)+'"'+previous_question+'"'+ response.data.questions[j].qtext.substring(end2+1);
			}
		}
		// render pug with statistics
		res.render('statistics.pug', response.data);
	}
	catch(error){
			// output the error and render failed pug
			console.log(error.message);
			res.render('404page.pug', {missing: "statistics page"})
		}
});



// GET question data request
// is often used in the loading phase of every question and it's options
app.get('/intelliq/fill/:questionnaireID/:questionID', async (req, res) =>{
	try{

		// get request to api to get the necessery information from db
		const response = await axios.get('https://'+api_domain+':9103/intelliq_api/question/'+req.params.questionnaireID+'/'+req.params.questionID+'', {
			httpsAgent: httpsAgent,
		});

		// get request to api to get the questionnaireTitle from db (because the above call does not provide it)
		const questionnairetitle = await axios.get('https://'+api_domain+':9103/intelliq_api/questionnaire/'+req.params.questionnaireID+'', {
			httpsAgent: httpsAgent,
		});

		// Log message for every question that is loaded
		console.log("Fetched questions and options from questionnaire: "+req.params.questionnaireID+" and question: "+req.params.questionID+" ");
		
		
		// REFERENCES TO QUESTIONS IN QUESTION LOADING (works only in format [*example])
		// The following code is for references to other answers and previous 
		// questions in question text (Given that you answered [*Q01A1] to question [*Q01]
		// what's your answer to this ... ) to work
		if(response.data.qText.includes("[*")){
			var start1 = response.data.qText.indexOf('*') + 1 //find the index of '*' character
			var end1 = response.data.qText.indexOf(']') //find the index of ']' character
			var result1 = response.data.qText.substring(start1,end1) //store the optID from qText
			var start2 = response.data.qText.lastIndexOf('*') + 1 //find the laste occurence of index of '*' character
			var end2 = response.data.qText.lastIndexOf(']') //find the last occurence of index of '*' character
			var result2 = response.data.qText.substring(start2,end2) //store the qID from qText

			// call axios in order to find the qText and opttxt of upper qID and optID
			const response2 = await axios.get('https://'+api_domain+':9103/intelliq_api/question/'+req.params.questionnaireID+'/'+result2+'', {
				httpsAgent: httpsAgent,
			});

			const previous_question = response2.data.qText
			var previous_answertext;

			// iterate through options in order to find the option which has optID = result1
			for(i in response2.data.options){
				if(response2.data.options[i].optID==result1){

					// if you find it strore the opttxt and break
					previous_answertext= response2.data.options[i].opttxt
					break;
				}
			}
			// merge properly the qText with the previous question and previous answertext
			response.data.qText = response.data.qText.substring(0,start1-2) +'"'+ previous_answertext+'"'+ response.data.qText.substring(end1+1,start2-2)+'"'+previous_question+'"'+ response.data.qText.substring(end2+1);
		}
		// render pug with the information for the current question and it's options
		res.render('index.pug', {data: response.data, questionnaireTitle: questionnairetitle.data.questionnaireTitle});
	}
	catch(error){ 
		// output the error and render failed pug
		console.log(error.message);
		res.render('404page.pug', {missing: "question"})
	}
});



// GET questionnaire landing page
// is often used to load the landing page of the questionnaire
app.get('/intelliq/start/:questionnaireID', (req, res) =>{
	// call axios to retrieve questionnaireTitle
	axios.get('https://'+api_domain+':9103/intelliq_api/questionnaire/'+req.params.questionnaireID+'', {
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



// GET afterSubmit
// route called by onclick.js (client side javascript) to load the afterSubmit page
// that is either success (loads overview page with answers) or failed and loads failed page
app.get('/intelliq/afterSubmit/:questionnaireID/:sessionid', async (req, res) =>{
	if(req.params.sessionid==-1) {
		res.render('afterSubmit.pug', {status: req.query.status} );
		return;
	}
	try{
		// call axios to get session answers
		const getsessionanswers = await axios.get('https://'+api_domain+':9103/intelliq_api/getsessionanswers/'+req.params.questionnaireID+'/'+req.params.sessionid+'', {
			httpsAgent: httpsAgent,
		});

		//call axios to get questionnaireTitle
		const questionnairetitle = await axios.get('https://'+api_domain+':9103/intelliq_api/questionnaire/'+req.params.questionnaireID+'', {
			httpsAgent: httpsAgent,
		});
		
		//start building json as we want it to be in pug
		var usefulldata={
			questionnaireID: req.params.questionnaireID,
			questionnaireTitle: questionnairetitle.data.questionnaireTitle,
			sessionid: req.params.sessionid,
			answers:[],
		};

		//for every question call axios to get qText and opttxt
		for(i in getsessionanswers.data.answers){
			const getquestionwithoptions = await axios.get('https://'+api_domain+':9103/intelliq_api/question/'+req.params.questionnaireID+'/'+getsessionanswers.data.answers[i].qID+'', {
				httpsAgent: httpsAgent,
			});

			// REFERENCES TO QUESTIONS IN ANSWERS OVERVIEW PAGE (works only in format [*example])
			// The following code is for references to other answers and previous 
			// questions in question text (Given that you answered [*Q01A1] to question [*Q01]
			// what's your answer to this ... ) to work
			if(getquestionwithoptions.data.qText.includes("[*")){
				var start1 = getquestionwithoptions.data.qText.indexOf('*') + 1 //find the index of '*' character
				var end1 = getquestionwithoptions.data.qText.indexOf(']') //find the index of ']' character
				var result1 = getquestionwithoptions.data.qText.substring(start1,end1) //store the optID from qText
				var start2 = getquestionwithoptions.data.qText.lastIndexOf('*') + 1 //find the laste occurence of index of '*' character
				var end2 = getquestionwithoptions.data.qText.lastIndexOf(']') //find the last occurence of index of '*' character
				var result2 = getquestionwithoptions.data.qText.substring(start2,end2) //store the qID from qText

				// call axios in order to find the qText and opttxt of upper qID and optID
				const response2 = await axios.get('https://'+api_domain+':9103/intelliq_api/question/'+req.params.questionnaireID+'/'+result2+'', {
					httpsAgent: httpsAgent,
				});
	
				const previous_question = response2.data.qText
				var previous_answertext;

				// iterate through options in order to find the option which has optID = result1
				for(j in response2.data.options){
					if(response2.data.options[j].optID==result1){

						// if you find it strore the opttxt and break
						previous_answertext= response2.data.options[j].opttxt
						break;
					}
				}
				//merge properly the qText with the previous question and previous answertext
				getquestionwithoptions.data.qText = getquestionwithoptions.data.qText.substring(0,start1-2) +'"'+ previous_answertext+'"'+ getquestionwithoptions.data.qText.substring(end1+1,start2-2)+'"'+previous_question+'"'+ getquestionwithoptions.data.qText.substring(end2+1);
			}

			// start building json step by steo
			for(j in getquestionwithoptions.data.options){
				if(getsessionanswers.data.answers[i].optID==getquestionwithoptions.data.options[j].optID){

					// call axios to get openstring answer
					const getanswer_text = await axios.get('https://'+api_domain+':9103/intelliq_api/getanswertext/'+req.params.questionnaireID+'/'+req.params.sessionid+'/'+getquestionwithoptions.data.options[j].optID+'', {
						httpsAgent: httpsAgent,
					});

					// fill the data for each selected option
					usefulldata.answers[i]={
						qID: getquestionwithoptions.data.qID,
						qtext: getquestionwithoptions.data.qText,
						optID: getquestionwithoptions.data.options[j].optID,
						opttxt: getquestionwithoptions.data.options[j].opttxt,
						answertext: getanswer_text.data.answertext,
					};
				}
			}
		}
		// render afterSubmit page sending it the usefull data for the answers' overview or if failed loads the failed page
		// differenciates success case from failed case from status (this check is done locally)
		res.render('afterSubmit.pug', {status: req.query.status, data: usefulldata} );
	}
	catch(error){
		console.log(error);
	}
});



// POST request to addanswers to db via api call doanswer
app.post('/intelliq/addanswers/:questionnaireID', async(req, res) =>{
		try{
			// generate sessionID (there is no conflict in sessionID's as each client send only 1 post request at the end of the questionnaire
			// and enters only once in here), the only case of sessionID conflict is if two random 4 digit strings are equal 
			// (very little chance... 70+ characters gives probability of 1/(70^4) at the second generated sessionID)
			const session_id = Math.random().toString(36).substring(2,6);

			// iterate through answers
			for (i in req.body.answers) {
				const qID = i;
				const option_ontextmerged = req.body.answers[i]; //eg. P00TXT,answersample if

				// if openstring type question
				if(option_ontextmerged.split(",")[0].endsWith("TXT")){
					const answertext = option_ontextmerged.split(",")[1]; // eg. answersample
					const option_id = option_ontextmerged.split(",")[0];
					// call api to post answer to db
					await axios.post('https://'+api_domain+':9103/intelliq_api/doanswer/'+req.params.questionnaireID+'/'+qID+'/'+session_id+'/'+option_id+'?answertext='+answertext+'',{}, {
						httpsAgent: httpsAgent,
					});
				}
				// if radio button question
				else{
					// call api to post answer to db
					await axios.post('https://'+api_domain+':9103/intelliq_api/doanswer/'+req.params.questionnaireID+'/'+qID+'/'+session_id+'/'+option_ontextmerged+'',{}, {
						httpsAgent: httpsAgent,
					});
				}
			}
			res.status(200).json( {sessionid: session_id} );
		}
		catch(error){
			console.log(error.message);
			res.status(500).json({
				status: "Failed",
				reason: error.message,
				sessionid: -1
			});
			return;
		}
	});



// The initialization of the web server to run on port 443 (default https)
// with https (encrypted) connection
const httpServer = http.createServer(app);
httpsServer.listen(443, () => {
    console.log('HTTPS Server running on port 443');
});