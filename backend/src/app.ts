import express from "express";
import registerRouter from "./routes/register";
import exitRouter from "./routes/exit";
import employeesRouter from "./routes/employees";

const app = express();
app.use(express.json());
app.use("/api", registerRouter);
app.use("/api", exitRouter);
app.use("/api", employeesRouter);


app.get("/", (req, res) => {
  res.send("Backend is running");
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});