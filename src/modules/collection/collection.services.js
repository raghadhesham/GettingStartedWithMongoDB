import { db } from "../../DB/connectionDB.js";
//3
export const createCappedLogs = async (req, res) => {
  try {

    await db.createCollection("logs", {
      capped: true,
      size: 1024 * 1024 // 1MB
    });

    return res.status(201).json({
      message: "Capped collection 'logs' created successfully",
    });
  } catch (error) {
    // if collection already exists
    if (error.codeName === "NamespaceExists") {
      return res.status(400).json({
        message: "Collection 'logs' already exists",
      });
    }

    return res.status(500).json({
      message: "Something went wrong",
      error: error.message,
    });
  }
};
