from api_caller import *
base_url = "https://localhost:9103/intelliq_api/admin/"

def healthcheck():
	
	response = api_request('GET', base_url+"healthcheck")

	if(response.status_code == 200):
		if(response.json()["status"]=="OK"):
			print("Connection with database is up, got the following messag:\n"+response.json()["dbconnection"])
		else:
			print("Got an unexpected response, dumping it and terminating\n"+response.content)
	elif(response.status_code == 500):
		if(response.json()["status"]=="failed"):
			print("Connection with database is down with the following configuration and error message:\n"+response.json()["dbconnection"]+"\n"+response.json()["error"])
		else:
			print("Got an unexpected response, dumping it and terminating...\n"+response.content)
	else:
		print("Got an unexpteced respone code, dumping response\n"+str(response))
	exit()

def resetall():

	response = api_request('POST', base_url+"resetall")

	if(response.status_code == 200):
		if(response.json()["status"]=="OK"):
			print("Database reseted successfully")
		else:
			print("Got an unexpected response, dumping it and terminating\n"+response.content)
	elif(response.status_code == 500):
		if(response.json()["status"]=="failed"):
			print("Could not reset database and got the following error message:\n"+response.json()["reason"])
		else:
			print("Got an unexpected response, dumping it and terminating...\n"+response.content)
	else:
		print("Got an unexpteced respone code, dumping response\n"+str(response))
	exit()

def questionnaire_upd(infile):
	#openfile
	try:
		input = open(infile,'r')
	except IOError as err:
		print("Could not open file: "+infile+""+" because of the following error:\n"+err.strerror)
		exit()

	response = api_request('POST',base_url+"questionnaire_upd", to_send = {'file': input})
	input.close()
	
	if(response.status_code == 200):
		if(response.json()["status"]):
			print(response.json()["status"])
			print("Questionnaire is up and can be answered through the following link:\nhttps://localhost/intelliq/start/"+response.json()["questionnaire_id"])
			print("Statistics about its answers can be viewed from:\nhttps://localhost/intelliq/statistics/"+response.json()["questionnaire_id"])
		else:
			print("Got an unexpected response, dumping it and terminating\n"+response.content)
	elif(response.status_code == 500):
		if(response.json()["status"]):
			print("Could not insert questionnaire and got the following error message:\n"+response.json()["reason"])
		else:
			print("Got an unexpected response, dumping it and terminating...\n"+response.content)
	else:
			print("Got an unexpteced respone code, dumping response\n"+str(response))
	exit()

def resetq(quest_id):

	response = api_request('POST',base_url+"resetq/"+quest_id)

	if(response.status_code == 200):
		if(response.json()["status"]=="OK"):
			print("Questionnaire with ID "+quest_id+" initialized successfully")
		else:
			print("Got an unexpected response, dumping it and terminating\n"+response.text)
	elif(response.status_code == 404):
		if(response.json()["status"]=="failed"):
			print(response.json()["reason"])
		else:
			print("Got an unexpected response, dumping it and terminating...\n"+response.text)
	elif(response.status_code == 500):
		if(response.json()["status"]=="failed"):
			print("Could not reinitialize questionnaire with ID "+quest_id+" and got the following error message:\n"+response.json()["reason"])
		else:
			print("Got an unexpected response, dumping it and terminating...\n"+response.text)
	else:
		print("Got an unexpteced respone code, dumping response\n"+str(response))
	exit()