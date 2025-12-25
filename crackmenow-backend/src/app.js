import express from "express";
import cors from "cors";
import routes from "./routes/index.js";
import { errorHandler } from "./middleware/error.middleware.js";

const app = express();

app.use(cors());
app.use(express.json()); 

/* Routes AFTER json middleware */
app.use("/api", routes);

/* Error handler LAST */
app.use(errorHandler);

export default app;
