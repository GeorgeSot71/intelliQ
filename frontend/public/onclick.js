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
          console.log(new_url);
          location.href = new_url;   
        }

        function post_to_server() {
          console.log("got to end");
          //send post request to web endpoint
          //clear storage
        }
