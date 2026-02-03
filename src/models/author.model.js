import { db } from "../DB/connectionDB.js";
//2
export const authorModel = await db.collection("authors");
// howa hena lesa m3mlsh collection fa it has no meaning to make a validator, it will run but it will not work (silent failure) which is worse lol