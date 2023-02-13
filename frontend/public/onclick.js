function findSelectedAndGoto() {
          //Storing nextqID in id for open answer and value for selector IS a hack but i cant find another way

          var checkRadio = document.querySelector('input[name="selector"]:checked');
          var open_string = document.querySelector('input[type="text"]');

          if(checkRadio!=null) {
              //addto sessionStorage

              window.sessionStorage.setItem(document.URL.split('/').slice(-1), checkRadio.id);

              if(checkRadio.value!="on") {
                new_url = document.URL.split('/').slice(0,-1).join('/')+'/'+checkRadio.value;
              }
              else {
                post_to_server();
                return;
              }
          }
          else if(open_string!=null) {
            
            if(open_string.value!="") {
              //addto sessionStorage
              window.sessionStorage.setItem(document.URL.split('/').slice(-1), open_string.name+','+open_string.value);

              if(open_string.id!="on") {
                new_url = document.URL.split('/').slice(0,-1).join('/')+'/'+open_string.id;
              }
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

async function post_to_server() {
  try{
    //send post request to web endpoint
    const questionnaireID = document.URL.split('/').slice(-2,-1);
    const response_from_addanswers = await fetch('https://localhost/intelliq/addanswers/'+questionnaireID, {
      method: 'POST',
      headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        "answers": window.sessionStorage,
        "length": window.sessionStorage.length,
      })
    });
    
    const data = await response_from_addanswers.json(); // get the data from response_from_addanswers (to get sessionid)

    if(response_from_addanswers.status==200) {
      location.href = "https://localhost/intelliq/afterSubmit/"+questionnaireID+"/"+data.sessionid+"?status=success"
    }
    else {
      location.href = "https://localhost/intelliq/afterSubmit/"+questionnaireID+"/"+data.sessionid+"?status=failed"
    }
    
  }
  catch(error){
    console.log(error);
    //goto error submitting page
    location.href = "https://localhost/intelliq/afterSubmit/"+questionnaireID+"/"+data.sessionid+"?status=failed"
  }
}
