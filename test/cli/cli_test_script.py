#!/usr/bin/env python3
import subprocess
from capture_output import capture_output
from colorama import Fore
from os import path

#test correct import of nonexisting  questionnaire
#to do that we firstly have to drop the database to test a known questionnaire
print(Fore.YELLOW+"To test the functionality of the CLI the API must be running."+Fore.WHITE)

#test healthcheck all function
cmd = "../../cli/se2220 healthcheck"
ret = capture_output(cmd)
if("Connection with database is up" in ret):
	print("Healthcheck function: "+Fore.GREEN+"PASS"+Fore.WHITE)
else:
	print("Healthcheck function: "+Fore.RED+"FAIL"+Fore.WHITE)

#test reset all function
cmd = "../../cli/se2220 resetall"
ret = capture_output(cmd)
if("Database reseted successfully" in ret):
	print("Resetall function: "+Fore.GREEN+"PASS"+Fore.WHITE)
else:
	print("Resetall function: "+Fore.RED+"FAIL"+Fore.WHITE)

#test new questionnaire import
cmd = "../../cli/se2220 questionnaire_upd --source ../../data/test_questionnaire.json"
ret = capture_output(cmd)
if("The questionnaire has been imported successfully" in ret):
	print("Insert new questionnaire: "+Fore.GREEN+"PASS"+Fore.WHITE)
	flag = True
else:
	print("Insert new questionnaire: "+Fore.RED+"FAIL"+Fore.WHITE)
	flag = False

#test already imported questionnaire import
ret = capture_output(cmd)
if("Validation error" in ret and flag):
	print("Insert existing questionnaire: "+Fore.GREEN+"PASS"+Fore.WHITE)
elif(flag):
	print("Insert existing questionnaire: "+Fore.RED+"FAIL")
else:
	print("Insert existing questionnaire: "+Fore.WHITE+"SKIP "+Fore.WHITE+"(skipping due to above FAIL)")

#imported wrong questionnaire import
cmd = "../../cli/se2220 questionnaire_upd --source ../../data/wrong_questionnaire.json"
ret = capture_output(cmd)
if("Validation error" in ret):
	print("Insert wrong questionnaire: "+Fore.GREEN+"PASS"+Fore.WHITE)
else:
	print("Insert wrong questionnaire: "+Fore.RED+"FAIL"+Fore.WHITE)

#test the doanswer functionality
cmd = "../../cli/se2220 doanswer --questionnaire_id QQ000 --question_id Q01 --session_id 1 --option_id Q01A1"
ret = capture_output(cmd)
if("Successfully answered" in ret):
	print("Doanswer function: "+Fore.GREEN+"PASS"+Fore.WHITE)
else:
	print("Doanswer function: "+Fore.RED+"FAIL"+Fore.WHITE)

#test the doanswer for the same question functionality
cmd = "../../cli/se2220 doanswer --questionnaire_id QQ000 --question_id Q01 --session_id 1 --option_id Q01A1"
ret = capture_output(cmd)
if("Error inserting" in ret):
	print("Doanswer duplicate: "+Fore.GREEN+"PASS"+Fore.WHITE)
else:
	print("Doanswer duplicate: "+Fore.RED+"FAIL"+Fore.WHITE)

#test the resetq functionality
cmd = "../../cli/se2220 resetq --questionnaire_id QQ000"
ret = capture_output(cmd)
if("initialized successfully" in ret):
	print("Resetq function: "+Fore.GREEN+"PASS"+Fore.WHITE)
else:
	print("Resetq function: "+Fore.RED+"FAIL"+Fore.WHITE)

#test the resetq functionality of empty questionnaire
cmd = "../../cli/se2220 resetq --questionnaire_id QQ000"
ret = capture_output(cmd)
if("Something went wrong!" in ret):
	print("Resetq empty function: "+Fore.GREEN+"PASS"+Fore.WHITE)
else:
	print("Resetq empty function: "+Fore.RED+"FAIL"+Fore.WHITE)

#test the questionnaire fetch functionality with json parameter
cmd = "../../cli/se2220 questionnaire --questionnaire_id QQ000 --format json"
ret = capture_output(cmd)
if("\"questionnaireID\"" in ret):
	print("Get questionnaire function (json): "+Fore.GREEN+"PASS"+Fore.WHITE)
else:
	print("Get questionnaire function (json): "+Fore.RED+"FAIL"+Fore.WHITE)

#test the questionnaire fetch functionality with csv parameter
cmd = "../../cli/se2220 questionnaire --questionnaire_id QQ000 --format csv"
ret = capture_output(cmd)
if("\"questionnaireID\"" in ret):
	print("Get questionnaire function (csv): "+Fore.GREEN+"PASS"+Fore.WHITE)
else:
	print("Get questionnaire function (csv): "+Fore.RED+"FAIL"+Fore.WHITE)

#test the question fetch functionality with json parameter
cmd = "../../cli/se2220 question --questionnaire_id QQ000 --question_id Q01 --format json"
ret = capture_output(cmd)
if("\"questionnaireID\"" in ret):
	print("Get question function (json): "+Fore.GREEN+"PASS"+Fore.WHITE)
else:
	print("Get question function (json): "+Fore.RED+"FAIL"+Fore.WHITE)

#test the question fetch functionality with csv parameter
cmd = "../../cli/se2220 question --questionnaire_id QQ000 --question_id Q01 --format csv"
ret = capture_output(cmd)
if("\"questionnaireID\"" in ret):
	print("Get question function (csv): "+Fore.GREEN+"PASS"+Fore.WHITE)
else:
	print("Get question function (csv): "+Fore.RED+"FAIL"+Fore.WHITE)

#test the getsessioanswers functionality without answers in database (json)
cmd = "../../cli/se2220 getsessionanswers --questionnaire_id QQ000 --session_id 1"
ret = capture_output(cmd)
if("not found" in ret):
	print("Get session answers function (no answers, json): "+Fore.GREEN+"PASS"+Fore.WHITE)
else:
	print("Get session answers function (no answers, json): "+Fore.RED+"FAIL"+Fore.WHITE)

#test the getsessioanswers functionality without answers in database (csv)
cmd = "../../cli/se2220 getsessionanswers --questionnaire_id QQ000 --session_id 1 --format csv"
ret = capture_output(cmd)
if("not found" in ret):
	print("Get session answers function (no answers, csv): "+Fore.GREEN+"PASS"+Fore.WHITE)
else:
	print("Get session answers function (no answers, csv): "+Fore.RED+"FAIL"+Fore.WHITE)

#test the getsessioanswers functionality with answers in database (json)
cmd = "../../cli/se2220 doanswer --questionnaire_id QQ000 --question_id Q01 --session_id 1 --option_id Q01A1"
ret = capture_output(cmd)
cmd = "../../cli/se2220 getsessionanswers --questionnaire_id QQ000 --session_id 1"
ret = capture_output(cmd)
if("\"questionnaireID\"" in ret):
	print("Get session answers function (with answers, json): "+Fore.GREEN+"PASS"+Fore.WHITE)
else:
	print("Get session answers function (with answers, json): "+Fore.RED+"FAIL"+Fore.WHITE)

#test the getquestionsanswer functionality with answers in database (csv)
cmd = "../../cli/se2220 doanswer --questionnaire_id QQ000 --question_id Q01 --session_id 1 --option_id Q01A1 --format csv"
ret = capture_output(cmd)
cmd = "../../cli/se2220 getsessionanswers --questionnaire_id QQ000 --session_id 1"
ret = capture_output(cmd)
if("\"questionnaireID\"" in ret):
	print("Get session answers function (with answers, csv): "+Fore.GREEN+"PASS"+Fore.WHITE)
else:
	print("Get session answers function (with answers, csv): "+Fore.RED+"FAIL"+Fore.WHITE)

#test the getquestionsanswer functionality with answers in database (json)
cdm = "../../cli/se2220 getquestionanswers --questionnaire_id QQ000 --question_id Q01 --format json"
ret = capture_output(cmd)
if("\"questionnaireID\"" in ret):
	print("Get question answers (with answers, json): "+Fore.GREEN+"PASS"+Fore.WHITE)
else:
	print("Get question answers (with answers, json): "+Fore.RED+"FAIL"+Fore.WHITE)

#test the getquestionsanswer functionality with answers in database (csv)
cdm = "../../cli/se2220 getquestionanswers --questionnaire_id QQ000 --question_id Q01 --format csv"
ret = capture_output(cmd)
if("\"questionnaireID\"" in ret):
	print("Get question answers (with answers, csv): "+Fore.GREEN+"PASS"+Fore.WHITE)
else:
	print("Get question answers (with answers, csv) "+Fore.RED+"FAIL"+Fore.WHITE)

capture_output("../../cli/se2220 resetall")
#test the getquestionsanswer functionality without answers in database (json)
cmd = "../../cli/se2220 getquestionanswers --questionnaire_id QQ000 --question_id Q01 --format json"
ret = capture_output(cmd)
if("Cannot find Question" in ret):
	print("Get question answers (without answers, json): "+Fore.GREEN+"PASS"+Fore.WHITE)
else:
	print("Get question answers (without answers, json): "+Fore.RED+"FAIL"+Fore.WHITE)

#test the getquestionsanswer functionality without answers in database (csv)
cmd = "../../cli/se2220 getquestionanswers --questionnaire_id QQ000 --question_id Q01 --format csv"
ret = capture_output(cmd)
if("Cannot find Question" in ret):
	print("Get question answers (without answers, csv): "+Fore.GREEN+"PASS"+Fore.WHITE)
else:
	print("Get question answers (without answers, csv): "+Fore.RED+"FAIL"+Fore.WHITE)