import express from "express";
import registerRouter from "./routes/register";
import exitRouter from "./routes/exit";
import enterRouter from "./routes/enter";
import employeesRouter from "./routes/employees";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());
app.use("/api", registerRouter);
app.use("/api", exitRouter);
app.use("/api", enterRouter);
app.use("/api", employeesRouter);


app.get("/", (req, res) => {
  res.send("Backend is running");
});

app.listen(3001, () => {
  console.log("Server running on port 3001");
});