import express from "express";
import dbConnection from "./DB/connectionDB.js";
import userRouter from "./modules/users/user.routes.js";
import noteRouter from "./modules/notes/note.routes.js";

const app = express();
app.use(express.json());

dbConnection();

app.use("/users", userRouter);
app.use("/notes", noteRouter);

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
