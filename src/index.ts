import express, { Request, Response } from "express";
import loadRoutes from "./routes";

const app = express();
app.use(express.json({}))
loadRoutes(app);

app.listen(3000, () => {
  console.log("Service running on:", 3000);
});