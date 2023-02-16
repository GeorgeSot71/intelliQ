import json
from api_caller import *
base_url = "https://localhost:9103/intelliq_api/"

def questionnaire(quest_id, format="json"):
	if(format==None):
		format="json"
	response = api_request('GET', base_url+"questionnaire/"+quest_id+"?format="+format)
	
	if(response.status_code == 200):
		if(format=="json"):
			print(json.dumps(response.json(), indent=4, ensure_ascii=False))
		else:
			print(response.content.decode("utf8"))
	elif(response.status_code == 404):
		print(response.json()["message"])
	elif(response.status_code == 500):
		if(response.json()["message"]):
			print("Could not receive the questionnaire's info with the following message:\n"+response.json()["message"])
		else:
			print("Got the following error message which could not be decoded:\n"+response.text)
	else:
		print("Got an unexpteced respone code, dumping response\n"+str(response))
	exit()

def question(questionnaire_id, question_id, format):
	if(format==None):
		format="json"
	response = api_request('GET',base_url+"question/"+questionnaire_id+"/"+question_id+"?format="+format)

	if(response.status_code == 200):
		if(format=="json"):
			print(json.dumps(response.json(), indent=4, ensure_ascii=False))
		else:
			print(response.content.decode("utf8"))
	elif(response.status_code == 404):
		print(response.json()["message"])
	elif(response.status_code == 500):
		if(response.json()["status"]=="failed"):
			print(response.json()["reason"])
		else:
			print("Got the following error message which could not be decoded:\n"+response.text)
	else:
		print("Got an unexpteced respone code, dumping response\n"+str(response))
	exit()

def doanswer(questionnaire_id, question_id, session_id, option_id, answertext):
	if(option_id.endswith("TXT")):
		if(answertext==None):
			print("Cannot answer an open text question without an input string")
			exit()
		else:
			response = api_request('POST',base_url+"doanswer/"+questionnaire_id+"/"+question_id+"/"+session_id+"/"+option_id+"?answertext="+answertext)
	else:
		response = api_request('POST',base_url+"doanswer/"+questionnaire_id+"/"+question_id+"/"+session_id+"/"+option_id)
		
	if(response.status_code == 200):
		print("Successfully answered\nQuestionnaire_ID: "+questionnaire_id+"\nQuestion_ID: "+question_id+"\nSession_ID: "+session_id+"\nOption_ID: "+option_id)
	elif(response.status_code in {400,404,500}):
		print(response.json()["message"])
	else:
		print("Got an unexpteced respone code, dumping response\n"+str(response))
	exit()

def getsessionanswers(questionnaire_id, session_id, format):
	if(format==None):
		format="json"
	response = api_request('GET',base_url+"getsessionanswers/"+questionnaire_id+"/"+session_id+"?format="+format)
	
	if(response.status_code == 200):
		if(format=="json"):
			print(json.dumps(response.json(), indent=4, ensure_ascii=False))
		else:
			print(response.content.decode("utf-8"))
	elif(response.status_code == 404):
		print(response.json()["status"])
	elif(response.status_code == 500):
		print(response.json()["status"]+"Got the following error message:\n")
		print(response.json()["reason"])
	else:
		print("Got an unexpteced respone code, dumping response\n"+str(response))
	exit()

def getquestionanswers(questionnaire_id, question_id, format):
	if(format==None):
		format="json"
	response = api_request('GET',base_url+"getquestionanswers/"+questionnaire_id+"/"+question_id+"?format="+format)
	
	if(response.status_code == 200):
		if(format=="json"):
			print(json.dumps(response.json(), indent=4, ensure_ascii=False))
		else:
			print(response.content.decode("utf-8"))
	elif(response.status_code in {404,500}):
		print(response.json()["message"])
	else:
		print("Got an unexpteced respone code, dumping response\n"+str(response))
	exit()