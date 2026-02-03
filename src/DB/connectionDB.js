import { MongoClient } from "mongodb";
import configServices from "../config/config.services.js";
const client = new MongoClient(configServices.db.uri,{serverSelectionTimeoutMS:5000});
const dbName = configServices.db.name;
export const db = client.db(dbName);

export const checkConnectionDB=async()=> {
    try {  
        await client.connect();
        console.log("MongoDB connected!");
  
        
    } catch (error) {
        console.log("Failed",error);
        
    }
}
