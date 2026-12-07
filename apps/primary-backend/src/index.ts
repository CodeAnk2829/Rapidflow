import "dotenv/config";
import cors from "cors";
import express from "express";
import { userRouter } from "./router/user";
import { zapRouter } from "./router/zap";
import { actionRouter } from "./router/action";
import { triggerRouter } from "./router/trigger";
import { CORS_ORIGINS } from "./config";

const app = express();

app.use(express.json());
app.use(cors({ origin: CORS_ORIGINS }));

app.use("/api/v1/user", userRouter);
app.use("/api/v1/zap", zapRouter);
app.use("/api/v1/action", actionRouter);
app.use("/api/v1/trigger", triggerRouter);

app.listen(8080, () => console.log("server started"));