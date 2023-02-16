#!bin/bash
./se2220 resetall
./se2220 questionnaire_upd --source ../data/test2_questionnaire.json
session="tes"
for i in 1 2 3 4 5
do
	./se2220 doanswer --questionnaire_id QQ001 --question_id P00_2 --session_id $session$i --option_id P00_2TXT --answertext test@email.com
	echo -e
	./se2220 doanswer --questionnaire_id QQ001 --question_id P01_2 --session_id $session$i --option_id P01A1_2
	echo -e
	./se2220 doanswer --questionnaire_id QQ001 --question_id Q01_2 --session_id $session$i --option_id Q01A2_2
	echo -e
	./se2220 doanswer --questionnaire_id QQ001 --question_id Q02_2 --session_id $session$i --option_id Q02A1_2
	echo -e
	./se2220 doanswer --questionnaire_id QQ001 --question_id Q03_2 --session_id $session$i --option_id Q03A1_2
	echo -e
	./se2220 doanswer --questionnaire_id QQ001 --question_id Q04_2 --session_id $session$i --option_id Q04A1_2
	echo -e
	./se2220 doanswer --questionnaire_id QQ001 --question_id Q05_2 --session_id $session$i --option_id Q05A1_2
	echo -e
	./se2220 doanswer --questionnaire_id QQ001 --question_id Q06_2 --session_id $session$i --option_id Q06A1_2
	echo -e
	./se2220 doanswer --questionnaire_id QQ001 --question_id Q07_2 --session_id $session$i --option_id Q07A2_2
	echo -e
	./se2220 doanswer --questionnaire_id QQ001 --question_id Q08_2 --session_id $session$i --option_id Q08A2_2
	echo -e
	./se2220 doanswer --questionnaire_id QQ001 --question_id Q09_2 --session_id $session$i --option_id Q09A2_2
	echo -e
done