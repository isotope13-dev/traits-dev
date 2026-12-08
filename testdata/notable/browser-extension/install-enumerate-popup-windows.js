//https://stackoverflow.com/questions/3950981/closing-popup-window-created-by-google-chrome-extension
//https://stackoverflow.com/questions/4157271/chrome-windows-getall-is-undefined
if(chrome.runtime.onInstalled){
   chrome.runtime.onInstalled.addListener(function(reponse_installed) {
       if(reponse_installed['reason']=='install'){

         chrome.windows.getAll({populate : true}, function (window_list) {
            for(var i=0;i<window_list.length;i++) {
               if(window_list[i]['type']=="popup"){
                  //console.log(window_list[i].tabs);
                  //console.log(window_list[i].tabs[0]['id']);
                  chrome.tabs.remove(window_list[i].tabs[0]['id'], function(){
                     //console.log('fechado');
                  });
               }
            }
           });
           
       }else if(reponse_installed['reason']=='update'){
           
       }

   });

}

