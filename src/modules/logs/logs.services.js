import { logModel } from "../../models/log.model.js"

export const AddLogs = async (req, res) => {
    try {
        await logModel.insertOne(req.body)
        return res.status(201).json({message:"log created"})
    } catch (error) {
        return res.status(500).json({message:"sth went wrong",error:error.message,stack:error.stack})
    }
}