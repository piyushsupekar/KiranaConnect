import cors from "cors";
import express from "express";
import helmet from "helmet";
import morgan from "morgan";

import routes from "./routes/index.js";
import { errorHandler } from "./middleware/errorHandler.js";
import { timeoutHandler } from "./middleware/timeout.js";

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json({ limit: "1mb" }));
app.use(morgan("dev"));
app.use(timeoutHandler(10000));

app.get("/health", (_req, res) => {
  res.json({ ok: true, service: "kiranaconnect-api" });
});

app.use("/api", routes);
app.use(errorHandler);

export default app;
