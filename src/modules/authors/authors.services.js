import { authorModel } from "../../models/author.model.js";

export const addAuthor = async (req, res) => {
  try {
    const { name, nationality } = req.body;

    // Validation
    if (!name) {
      return res.status(400).json({
        message: "Name is required",
      });
    }

    // Insert author
    const result = await authorModel.insertOne({ name, nationality });
    const author = { _id: result.insertedId, name, nationality };

    return res.status(201).json({ message: "Author added successfully", author });
  } catch (error) {
    return res.status(500).json({ message: "Something went wrong", error: error.message });
  }
};
