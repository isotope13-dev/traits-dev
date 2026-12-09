const chain = "middleware:middleware";
fetch(server, {headers: {"x-middleware-subrequest": chain}});
