import express from "expresss";

const app = express();
app.get("/tides", (req, res) => res.json([]));
export default app;
