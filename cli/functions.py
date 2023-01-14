import requests

base_url = "http://localhost:9103/intelliq_api/"

def outHelp():
	try:
		with open("./.welcome.txt", "r") as fileOut:
			print(fileOut.read())
			quit()
	except IOError:
		print("Could not open help file!")

def healthcheck():
	url_healthcheck = base_url+"healthcheck"
	#do this in a try catch manner to catch connection issues
	try:
		response = requests.get(url_healthcheck)
	except:
		print("Cannot establish a connection to the API")
	exit()

def resetall():
	exit()