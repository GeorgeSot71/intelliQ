function findSelectedAndGoto() {
          //Storing nextqID in id for open answer and value for selector IS a hack but i cant find another way

          var checkRadio = document.querySelector('input[name="selector"]:checked');
          var open_string = document.querySelector('input[name="openanswer"]');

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
              console.log("here");
              window.sessionStorage.setItem(document.URL.split('/').slice(-1), open_string.value);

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

function post_to_server() {
  //send post request to web endpoint

  fetch('https://localhost/intelliq/addanswers/'+document.URL.split('/').slice(-2,-1), {
    method: 'POST',
    headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      "answers": window.sessionStorage,
      "length": window.sessionStorage.length,
    })
  })
  .then(response => {
    if(response.status==200) {
      location.href = "https://localhost/intelliq/afterSubmit?status=success"
    }
    else {
      location.href = "https://localhost/intelliq/afterSubmit?status=failed"
    }

  })
  .catch(error => {
    console.log(error);
    //goto error submitting page
    location.href = "https://localhost/intelliq/afterSubmit?status=failed"
  });
}
