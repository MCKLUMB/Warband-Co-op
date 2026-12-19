const express = require("express");
const { loadSnapshot } = require("./state");
const playersRouter = require("./routes/players");
const battlesRouter = require("./routes/battles");

loadSnapshot();

const app = express();
app.use(express.json({ limit: "1mb" }));
app.get("/health", (_req, res) => res.json({ status: "ok" }));
app.use("/api/players", playersRouter);
app.use("/api/battles", battlesRouter);

const port = Number(process.env.PORT || 3000);
app.listen(port, () => {
  console.log(`Warband Co-op Bridge listening on port ${port}`);
});
