import requests

url = "http://localhost:9103/"

def outHelp():
	try:
		with open("./.welcome.txt", "r") as fileOut:
			print(fileOut.read())
			quit()
	except IOError:
		print("Could not open help file!")

def healthcheck():
	url_healthcheck = url+"healthcheck"
	r = requests.get(url)
	exit()

