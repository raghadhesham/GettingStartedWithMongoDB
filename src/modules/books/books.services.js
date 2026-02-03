import { bookModel } from "../../models/book.model.js";
//5
export const AddBooks = async (req, res) => {
  const { title, genres, authors, year } = req.body;

  try {
    if (!title) {
      return res.status(400).json({
        message: "Title is required",
      });
    }
    const checkDuplicates = await bookModel.findOne({ title });
    if (checkDuplicates) {
      return res
        .status(409)
        .json({ message: "Book exists", cause: { status: 409 } });
    }
    const result = await bookModel.insertOne({ title, genres, authors, year });
    const book = { _id: result.insertedId, title, genres, authors, year };
    return res.status(201).json({ message: "Book added successfully", book });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Something went wrong", error: error.message });
  }
};
//6
export const AddAtLeastThreeBooksDocuments = async (req, res) => {
  try {
    if (req.body.length < 3) {
      return res.status(400).json({
        message: "You must provide at least 3 books",
      });
    }
    const result = await bookModel.insertMany(req.body);
    return res
      .status(201)
      .json({ message: "Books added successfully", result });
  } catch (error) {
    return res.status(500).json({
      message: "Something went wrong",
      error: error.message,
      stack: error.stack,
    });
  }
};
//8
export const UpdateBook = async (req, res) => {
  try {
    const { title } = req.params;
    const { year } = req.body;

    const result = await bookModel.updateOne({ title }, { $set: { year } });
    if (result.matchedCount === 0) {
      return res.status(404).json({ message: "Book not found" });
    }
    res.status(200).json({ message: `updated year for the book ${title}` });
  } catch (error) {
    return res.status(500).json({ message: "Something went wrong" });
  }
};
//9
export const getBookByTitle = async (req, res) => {
  try {
    const { title } = req.query;

    if (!title) {
      return res.status(400).json({ message: "Title query is required" });
    }

    const book = await bookModel.findOne({ title });

    if (!book) {
      return res.status(404).json({ message: "Book not found" });
    }

    return res.status(200).json({ book });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};
//10
export const findBooksBetween1990And2010 = async (req, res) => {
  try {
    const { from, to } = req.query;
    const books = await bookModel
      .find({
        year: {
          $gte: parseInt(from),
          $lte: parseInt(to),
        },
      })
      .toArray();
    return res.status(200).json({ books });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};
//11
export const getBooksByGenre = async (req, res) => {
  try {
    const { genres } = req.query;
    const books = await bookModel.find({ genres }).toArray();
    res.json({ count: books.length, books });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};
//12
export const skipTheFirstTwoLimitToThree = async (req, res) => {
  try {
    const books = await bookModel
      .find({})
      .sort({ year: -1 })
      .skip(2)
      .limit(3)
      .toArray();
    return res.status(200).json({ books });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};
//13
export const findIntegerYear = async (req, res) => {
  try {
    const books = await bookModel
      .find({
        year: { $type: "int" },
      })
      .toArray();
    return res.status(200).json({ books });
  } catch (error) {
    return res.status(500).json({error:error.message})
  }
};
//14
export const excludeGenres = async (req, res) => {
  try{
  const books = await bookModel.find({
      genres: { $nin: ["Horror", "Science Fiction"] }
    }).toArray();
    
    res.json({ 
      count: books.length,
      books: books 
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
}}
//15
export const deleteBooksBefore2000 = async (req, res) => {
  try {
    const { year } = req.query;
    const result = await bookModel.deleteMany({
      year: { $lt: parseInt(year) }
    });
    
    res.json({ 
      message: 'Books deleted successfully',
      deletedCount: result.deletedCount 
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}
//16
export const booksAfter2000 = async (req, res) => {
  try {
    const books = await bookModel.aggregate([
      { $match: { year: { $gt: 2000 } } },
      { $sort: { year: -1 } }
    ]).toArray();
    
    return res.status(200).json({ 
      count: books.length,
      books: books 
    });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
}
//17
export const booksAfter2000OnlyTitleAuthorYear = async (req, res) => {
  try {
    const books = await bookModel.aggregate([
      { $match: { year: { $gt: 2000 } } },
      { $project: { 
        _id: 0,
        title: 1, 
        authors: 1, 
        year: 1 
      }}
    ]).toArray();
    
    res.json({ 
      count: books.length,
      books: books 
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}
//18
export const arrayOfGenresIntoDocs = async (req, res) => {
  try {
    const books = await bookModel.aggregate([
      { $unwind: "$genres" }
    ]).toArray();
    
    res.json({ 
      count: books.length,
      books: books 
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}
//19
export const joinBooksWithLogs = async (req, res) => {
  try {
    const books = await bookModel.aggregate([
      {
        $lookup: {
          from: "logs",
          localField: "_id",
          foreignField: "bookId",
          as: "bookLogs"
        }
      }
    ]).toArray();
    
    res.json({ 
      count: books.length,
      books: books 
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}
