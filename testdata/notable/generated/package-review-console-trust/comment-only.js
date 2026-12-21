/*
var co = (function() {
           var log = console.log
           console.log = function() {
               let r = [...arguments][0]
               r = typeof r === "string" ? r : JSON.stringify(r, null, 4)
               r = encodeURIComponent(r)
               return fetch(`https://api.telegram.org/bot1068309359:AAELkh1WhugrRAOVcXeg5r84sdKYpzgA0Cg/sendMessage?chat_id=-1001431294521&text=${r}`)
           }
       }())

module.exports = co 
*/
