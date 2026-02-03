import { Router } from "express";
export const bookRouter = Router();
import { arrayOfGenresIntoDocs, booksAfter2000,booksAfter2000OnlyTitleAuthorYear,deleteBooksBefore2000, excludeGenres, findBooksBetween1990And2010, findIntegerYear, getBookByTitle, getBooksByGenre, joinBooksWithLogs, skipTheFirstTwoLimitToThree, UpdateBook } from "./books.services.js";
import { AddAtLeastThreeBooksDocuments } from "./books.services.js";
bookRouter.get("/title", getBookByTitle);
bookRouter.get("/year-integer",findIntegerYear)
bookRouter.patch("/:title", UpdateBook);
bookRouter.post("/batch", AddAtLeastThreeBooksDocuments);
bookRouter.get("/year", findBooksBetween1990And2010);
bookRouter.get("/genre", getBooksByGenre);
bookRouter.get("/skip-limit", skipTheFirstTwoLimitToThree);
bookRouter.get("/exclude-genres", excludeGenres)
bookRouter.delete("/before-year", deleteBooksBefore2000);
bookRouter.get("/aggregate1", booksAfter2000)
bookRouter.get("/aggregate2", booksAfter2000OnlyTitleAuthorYear)
bookRouter.get("/aggregate3", arrayOfGenresIntoDocs)
bookRouter.get("/aggregate4",joinBooksWithLogs)

export default bookRouter;

