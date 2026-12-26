import ballerina/http;

service /leave on new http:Listener(8080) {
    resource function post chat(http:Request request) returns string|error {
        string reply = check leaveAssistantAgent.run(request.message, request.session_id);
        return reply;
    }
}
