import requests
import json
base_url = "https://localhost:9103/intelliq_api/admin/"
certificate =  "../cert/Soft-Eng22-20.crt"

#debug functio  to print a new request before sendind it out
def get_raw_request(request):
    request = request.prepare() if isinstance(request, requests.Request) else request
    headers = '\r\n'.join(f'{k}: {v}' for k, v in request.headers.items())
    body = '' if request.body is None else request.body.decode() if isinstance(request.body, bytes) else request.body
    return f'{request.method} {request.path_url} HTTP/1.1\r\n{headers}\r\n\r\n{body}'

#implements the call to the healthcheck endpoint
def healthcheck():
	try:
		response = requests.get(base_url+"healthcheck", verify = certificate)
	except requests.exceptions.HTTPError as e:
		print("HTTP Error from API"+str(e))
		exit()
	except requests.exceptions.ConnectionError as e:
		print("Could not establish a connection to the API\n"+str(e))
		exit()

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

#implements the call to the resetall endpoint
def resetall():
	try:
		response = requests.post(base_url+"resetall", verify = certificate)
	except requests.exceptions.HTTPError as e:
		print("HTTP Error from API"+str(e))
		exit()
	except requests.exceptions.ConnectionError as e:
		print("Could not establish a connection to the API\n"+str(e))
		exit()
	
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

#implements upload questionnaire call
def questionnaire_upd(infile):
	#openfile
	try:
		input = open(infile,'r')
	except IOError as err:
		print("Could not open file: "+infile+""+" because of the following error:\n"+err.strerror)
		exit()

	try:
		response = requests.post(base_url+"questionnaire_upd", files = {'file': input}, verify=certificate)
		input.close()
	except requests.exceptions.HTTPError as e:
		print("HTTP Error from API"+str(e))
		exit()
	except requests.exceptions.ConnectionError as e:
		print("Could not establish a connection to the API\n"+str(e))
		exit()
	
	#print(get_raw_request(response.request))
	
	if(response.status_code == 200):
		if(response.json()["status"]):
			print(response.json()["status"])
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
	try:
		response = requests.post(base_url+"resetq/"+quest_id, verify = certificate)
	except requests.exceptions.HTTPError as e:
		print("HTTP Error from API"+str(e))
		exit()
	except requests.exceptions.ConnectionError as e:
		print("Could not establish a connection to the API\n"+str(e))
		exit()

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