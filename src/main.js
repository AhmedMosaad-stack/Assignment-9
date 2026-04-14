import express from "express";
import dbConnection from "./database/db.connection.js";
import * as controllers from "./modules/index.js";
import { globalErrorHandler } from "./Middlewares/index.js";
import envConfig from "./env.config.js";

const port = envConfig.PORT || 3000;

const app = express();

dbConnection();

// Core app middleware and module routes.
app.use(express.json());
app.use("/users", controllers.userController);
app.use("/notes", controllers.noteController);

// Fallback and global error handling should be registered at the end.
app.use((req, res, next) => {
  next(new Error("ERROR 404.", { cause: { status: 404 } }));
});
app.use(globalErrorHandler);

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
