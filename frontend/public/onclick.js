// This files contains the client-side javascript that is served in clients browser
// and is run by his browser. THIS IS NOT RUN BY THE WEB SERVER!

// This function is run whenever the client presses "Next Question"
function findSelectedAndGoto() {
          // we use the window.sessionStorage to hold the answers a user has given to the questionnaire
          // and post it at the end of the questionnaire by calling many times the api call --> doanswer

          // checkRadio is the checked button
          var checkRadio = document.querySelector('input[name="selector"]:checked');
          // open_string is the completed textfield
          var open_string = document.querySelector('input[type="text"]');

          if(checkRadio!=null) {
              //addto sessionStorage
              //Storing nextqID in id for open answer and value for selector IS a hack but i cant find another way
              window.sessionStorage.setItem(document.URL.split('/').slice(-1), checkRadio.id);

              // if it is not the last question then load the next question based on answer given by radio button
              if(checkRadio.value!="on") {
                new_url = document.URL.split('/').slice(0,-1).join('/')+'/'+checkRadio.value;
              }
              // if it is the last question in the questionnaire the call function --> post_to_server() [defined below]
              else {
                post_to_server();
                return;
              }
          }
          // if current question has openstring type (text field) instead of radio buttons
          else if(open_string!=null) {
            
            // if string is not empty
            if(open_string.value!="") {
              // add to sessionStorage
              window.sessionStorage.setItem(document.URL.split('/').slice(-1), open_string.name+','+open_string.value);

              // if it is not the last question --> load next question
              if(open_string.id!="on") {
                new_url = document.URL.split('/').slice(0,-1).join('/')+'/'+open_string.id;
              }
              // if it is the last question in the questionnaire the call function --> post_to_server() [defined below] 
              else {
                post_to_server();
                return;
              }
            }
            else {
              return;
            }
          }
          else {
            return;
          }
          location.href = new_url;   
        }

// function that is called only at after the last questionnaire' question has been filled by user
// and calls webserver - to call api - to insert the answers to the database.
async function post_to_server() {
  try{
    const webserver_domain = "localhost"; // change this to your webserver domain name in case of real deployment
    //send post request to web server endpoint

    // get questionnaireID from URL you are in
    const questionnaireID = document.URL.split('/').slice(-2,-1);

    // send post request addanswers to webserver (that will call many times api call do answer)
    const response_from_addanswers = await fetch('https://'+webserver_domain+'/intelliq/addanswers/'+questionnaireID, {
      method: 'POST',
      headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json'
      },
      // the following is the data that holds the answers of the questionnaire given by a user
      body: JSON.stringify({
        "answers": window.sessionStorage,
        "length": window.sessionStorage.length,
      })
    });
    
    // Status Explained
    // response of the previous post request addanswers returns status=success 
    // only if every api call doanswer was successful
    // response of the previous post request addanswers returns status=failed 
    // only if at least one api call doanswer was unsuccessful

    // data from addanswer --> to get sessionID the Web Server assigned to the client
    const data = await response_from_addanswers.json(); // get the data from response_from_addanswers (to get sessionid)

    // if submiting the answers to db was successful load pug with success message and an
    // overview of the answers you submited :)
    if(response_from_addanswers.status==200) {
      window.sessionStorage.clear();
      location.href = "https://"+webserver_domain+"/intelliq/afterSubmit/"+questionnaireID+"/"+data.sessionid+"?status=success"
    }
    // if submiting the answers to db was unsuccessful load pug with failed message :(
    else {
      window.sessionStorage.clear();
      location.href = "https://"+webserver_domain+"/intelliq/afterSubmit/"+questionnaireID+"/"+data.sessionid+"?status=failed"
    }
    
  }
  // if for some reason something of the above fails to run then load pug with failed message :(
  catch(error){
    console.log(error);
    //goto error submitting page
    location.href = "https://"+webserver_domain+"/intelliq/afterSubmit/"+questionnaireID+"/"+data.sessionid+"?status=failed"
  }
}
