import express from "express";
import { checkConnectionDB } from "./DB/connectionDB.js";
import configServices from "./config/config.services.js";
import collectionRouter from "./modules/collection/collection.controllers.js";
import bookRouter from "./modules/books/books.controllers.js";
import logRouter from "./modules/logs/logs.controllers.js";
const app = express();
const PORT = configServices.port.port;

const bootstrap = () => {
  app.use(express.json());
  checkConnectionDB();
  app.listen(PORT, () => {
    console.log(`Server is running on PORT ${PORT}`);
  });
  app.get("/", (req, res) => {
    res.send("Hi");
  });
  app.use("/collection", collectionRouter)
  app.use("/books", bookRouter)
  app.use("/logs",logRouter)
  app.use("{/*dummy}", (req, res) => {
    return res.status(404).json({ message: "Invalid application routing" });
  });
};
export default bootstrap;
