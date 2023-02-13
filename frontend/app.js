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
app.get('/intelliq/statistics/:questionnaireID', async (req, res) =>{
	try{
		const response = await axios.get('https://localhost:9103/intelliq_api/admin/getstatistics/'+req.params.questionnaireID+'', {
			httpsAgent: httpsAgent,
		});
		for(j in response.data.questions){
			if(response.data.questions[j].qtext.includes("[*")){
				var start1 = response.data.questions[j].qtext.indexOf('*') + 1 //find the index of '*' character
				var end1 = response.data.questions[j].qtext.indexOf(']') //find the index of ']' character
				var result1 = response.data.questions[j].qtext.substring(start1,end1) //store the optID from qText
				var start2 = response.data.questions[j].qtext.lastIndexOf('*') + 1 //find the laste occurence of index of '*' character
				var end2 = response.data.questions[j].qtext.lastIndexOf(']') //find the last occurence of index of '*' character
				var result2 = response.data.questions[j].qtext.substring(start2,end2) //store the qID from qText
				// call axios in order to find the qText and opttxt of upper qID and optID
				const response2 = await axios.get('https://localhost:9103/intelliq_api/question/'+req.params.questionnaireID+'/'+result2+'', {
					httpsAgent: httpsAgent,
				});

				const previous_question = response2.data.qText
				var previous_answertext;
				// iterate through options in order to find the option which has optID = result1
				for(i in response2.data.options){
					if(response2.data.options[i].optID==result1){
						//if you find it strore the opttxt and breakß
						previous_answertext= response2.data.options[i].opttxt
						break;
					}
				}
				//merge properly the qText with the previous question and previous answertext
				response.data.questions[j].qtext = response.data.questions[j].qtext.substring(0,start1-2) +'"'+ previous_answertext+'"'+ response.data.questions[j].qtext.substring(end1+1,start2-2)+'"'+previous_question+'"'+ response.data.questions[j].qtext.substring(end2+1);
			}
		}
		res.render('statistics.pug', response.data);
	}
	catch(error){
			console.log(error.message);
			res.render('404page.pug', {missing: "statistics page"})
		}
});

//get question data
app.get('/intelliq/fill/:questionnaireID/:questionID', async (req, res) =>{
	try{
		const response = await axios.get('https://localhost:9103/intelliq_api/question/'+req.params.questionnaireID+'/'+req.params.questionID+'', {
			httpsAgent: httpsAgent,
		});

		const questionnairetitle = await axios.get('https://localhost:9103/intelliq_api/questionnaire/'+req.params.questionnaireID+'', {
			httpsAgent: httpsAgent,
		});

		console.log("Fetched questions and options from questionnaire: "+req.params.questionnaireID+" and question: "+req.params.questionID+" ");
		
		//check if a qText has [* character
		if(response.data.qText.includes("[*")){
			var start1 = response.data.qText.indexOf('*') + 1 //find the index of '*' character
			var end1 = response.data.qText.indexOf(']') //find the index of ']' character
			var result1 = response.data.qText.substring(start1,end1) //store the optID from qText
			var start2 = response.data.qText.lastIndexOf('*') + 1 //find the laste occurence of index of '*' character
			var end2 = response.data.qText.lastIndexOf(']') //find the last occurence of index of '*' character
			var result2 = response.data.qText.substring(start2,end2) //store the qID from qText
			// call axios in order to find the qText and opttxt of upper qID and optID
			const response2 = await axios.get('https://localhost:9103/intelliq_api/question/'+req.params.questionnaireID+'/'+result2+'', {
				httpsAgent: httpsAgent,
			});

			const previous_question = response2.data.qText
			var previous_answertext;
			// iterate through options in order to find the option which has optID = result1
			for(i in response2.data.options){
				if(response2.data.options[i].optID==result1){
					//if you find it strore the opttxt and break
					previous_answertext= response2.data.options[i].opttxt
					break;
				}
			}
			//merge properly the qText with the previous question and previous answertext
			response.data.qText = response.data.qText.substring(0,start1-2) +'"'+ previous_answertext+'"'+ response.data.qText.substring(end1+1,start2-2)+'"'+previous_question+'"'+ response.data.qText.substring(end2+1);
			//console.log(previous_question);
		}
		res.render('index.pug', {data: response.data, questionnaireTitle: questionnairetitle.data.questionnaireTitle});
	}
	catch(error){ 
		console.log(error.message);
		res.render('404page.pug', {missing: "question"})
	}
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
app.get('/intelliq/afterSubmit/:questionnaireID/:sessionid', async (req, res) =>{
	try{
		//call axios to get session answers
		const getsessionanswers = await axios.get('https://localhost:9103/intelliq_api/getsessionanswers/'+req.params.questionnaireID+'/'+req.params.sessionid+'', {
			httpsAgent: httpsAgent,
		});

		//call axios to get questionnaireTitle
		const questionnairetitle = await axios.get('https://localhost:9103/intelliq_api/questionnaire/'+req.params.questionnaireID+'', {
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
			const getquestionwithoptions = await axios.get('https://localhost:9103/intelliq_api/question/'+req.params.questionnaireID+'/'+getsessionanswers.data.answers[i].qID+'', {
				httpsAgent: httpsAgent,
			});
			//====================
			if(getquestionwithoptions.data.qText.includes("[*")){
				var start1 = getquestionwithoptions.data.qText.indexOf('*') + 1 //find the index of '*' character
				var end1 = getquestionwithoptions.data.qText.indexOf(']') //find the index of ']' character
				var result1 = getquestionwithoptions.data.qText.substring(start1,end1) //store the optID from qText
				var start2 = getquestionwithoptions.data.qText.lastIndexOf('*') + 1 //find the laste occurence of index of '*' character
				var end2 = getquestionwithoptions.data.qText.lastIndexOf(']') //find the last occurence of index of '*' character
				var result2 = getquestionwithoptions.data.qText.substring(start2,end2) //store the qID from qText
				// call axios in order to find the qText and opttxt of upper qID and optID
				const response2 = await axios.get('https://localhost:9103/intelliq_api/question/'+req.params.questionnaireID+'/'+result2+'', {
					httpsAgent: httpsAgent,
				});
	
				const previous_question = response2.data.qText
				var previous_answertext;
				// iterate through options in order to find the option which has optID = result1
				for(j in response2.data.options){
					if(response2.data.options[j].optID==result1){
						//if you find it strore the opttxt and break
						previous_answertext= response2.data.options[j].opttxt
						break;
					}
				}
				//merge properly the qText with the previous question and previous answertext
				getquestionwithoptions.data.qText = getquestionwithoptions.data.qText.substring(0,start1-2) +'"'+ previous_answertext+'"'+ getquestionwithoptions.data.qText.substring(end1+1,start2-2)+'"'+previous_question+'"'+ getquestionwithoptions.data.qText.substring(end2+1);
				//console.log(previous_question);
			}
			//================
			//build json
			for(j in getquestionwithoptions.data.options){
				if(getsessionanswers.data.answers[i].optID==getquestionwithoptions.data.options[j].optID){

					// call axios to get openstring answer
					const getanswer_text = await axios.get('https://localhost:9103/intelliq_api/getanswertext/'+req.params.questionnaireID+'/'+req.params.sessionid+'/'+getquestionwithoptions.data.options[j].optID+'', {
						httpsAgent: httpsAgent,
					});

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

		res.render('afterSubmit.pug', {status: req.query.status, data: usefulldata} );
	}
	catch(error){
		console.log(error);
	}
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
			res.status(200).json( {sessionid: session_id,} );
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