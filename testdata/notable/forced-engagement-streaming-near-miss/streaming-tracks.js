// near miss: media streaming relay bench code
const trace = JSON.parse(readFile("trace.json"));
const media = trace.media.map((v, i) => (i >= at ? v + length : v));
const readers = remotes.map((remote) => remote.track("video").subscribe(withMax({ delay: { max: null } })));
const line = samples.map((s) => JSON.stringify(s)).join("\n");
for (const track of viewer.media) track.close();
