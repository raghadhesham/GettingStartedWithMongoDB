import { bookModel } from "./models/book.model.js";
//4
export const createIndexes = async (req, res) => {
  try {
    await bookModel.createIndex({ title: 1 }, { unique: true });
    console.log("index on books' titles created");
    res.status(201).json({ message: "created" });
  } catch (error) {
      res.status(500).json({message:"failed"})
  }
};
  