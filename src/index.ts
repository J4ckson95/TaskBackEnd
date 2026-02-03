import express from "express";
import config from "./Config/config.js";
import userRouter from "./Router/user.router.js";

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/users", userRouter);

app.listen(config.PORT, () =>
  console.log(`Running Servert at port ${config.PORT}`),
);
