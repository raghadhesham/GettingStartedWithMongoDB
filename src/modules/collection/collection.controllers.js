import { Router } from "express";
const collectionRouter = Router();
import { AddBooks } from "../books/books.services.js";
import { addAuthor } from "../authors/authors.services.js";
import { createIndexes } from "../../setupIndexes.js";
collectionRouter.post('/books', AddBooks)
collectionRouter.post('/books/index',createIndexes)
collectionRouter.post('/authors',addAuthor)
export default collectionRouter 