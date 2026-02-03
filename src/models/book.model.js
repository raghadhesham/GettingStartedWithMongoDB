import { db } from "../DB/connectionDB.js";
export const bookModel = await db.createCollection("books", {
    validator: {
        $jsonSchema: {
            bsonType:"object",
            required: ["title"],
            properties: {
                title: {
                    bsonType: "string",
                    minLength: 1,
                    description: "title must be a non-empty string"
                },
                genres: {
                    bsonType: "array",
                }, 
                authors: { 
                    bsonType: "array",
                }
            } 
        }
    }

})