import os

def outHelp():
	try:
		with open("./.welcome.txt", "r") as fileOut:
			print(fileOut.read())
	except IOError:
		print("Could not open help file!")
		print(IOError)

