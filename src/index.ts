
import express from "express";
import dotenv from "dotenv";
import { connectDB } from "./lib/db";
import routes from "./routes";
import { requestLogger } from "./middleware/requestLogger";
import { errorLogger } from "./middleware/errorLogger";
import { requestId } from "./middleware/requestId";

dotenv.config();

const app = express();

app.use(express.json());
app.use(requestId);

app.use(requestLogger);

connectDB();

app.use("/api", routes);
app.use(errorLogger);

app.listen(3000, () => {
  console.log("Server running");
});