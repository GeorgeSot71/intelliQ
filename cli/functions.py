import requests
base_url = "http://localhost:9103/intelliq_api/"

def outHelp():
	try:
		with open("./.welcome.txt", "r") as fileOut:
			print(fileOut.read())
			quit()
	except IOError:
		print("Could not open help file!")

#function that implements calling to the healthcheck endpoint
def healthcheck():
	try:
		response = requests.get(base_url+"admin/healthcheck")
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
			print("Got an unexpected response, dumping it and terminating\n"+response.json())
	elif(response.status_code == 500):
		if(response.json()["status"]=="failed"):
			print("Connection with database is down with the following configuration and error message:\n"+response.json()["dbconnection"]+"\n"+response.json()["error"])
		else:
			print("Got an unexpected response, dumping it and terminating...\n"+response.json())
	exit()


def resetall():
	exit()