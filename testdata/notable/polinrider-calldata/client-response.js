const id = (await response.json()).hash;
fetch(url, {method:"POST",body:JSON.stringify({params:[id]})});
