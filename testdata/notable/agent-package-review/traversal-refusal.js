server.listen(0, "127.0.0.1");
const r = await fetch("http://127.0.0.1/..;/admin");
expectThat(r.status === 403, "must refuse traversal");
