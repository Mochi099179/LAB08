import { kMaxLength } from "buffer";
import fs, { readFileSync } from "fs";
import path from "path";

export type Book = {
  bookNo: number;
  bookName: string;
};
console.log("hello world")
type DbShape = { books: Book[] };

const dbPath = path.join(process.cwd(), "data", "books.json");

// TODO 1: Implement readDb(): DbShape
// - If file not found: create data folder + books.json with { books: [] }
// - Read file text (utf-8) and JSON.parse
function readDb(): DbShape {
  // TODO 1:
  try {
    console.log("Reading DB...");
    if (!fs.existsSync(dbPath)) {
      console.log("Creating data folder...");
      fs.mkdirSync(dbPath);
    }
    const readBooks = fs.readFileSync(dbPath, "utf-8");
    console.log("Raw data:", readBooks);

    const parsedreadBooks = JSON.parse(readBooks);
    console.log("Parsed data:", parsedreadBooks);

    return parsedreadBooks as DbShape;
  } catch (error) {
    console.log("Error reading DB:", error);
    return { books: [] };
  }
}

// TODO 2: Implement writeDb(db: DbShape)
// - JSON.stringify(db, null, 2) and writeFileSync utf-8
function writeDb(db: DbShape) {
  // TODO 2
  fs.writeFileSync(dbPath, JSON.stringify(db, null, 2), "utf-8");
}

export function readBooks(): Book[] {
  // TODO 3: return readDb().books

  return readDb().books; // TODO 3
}

export function addBook(bookName: string): Book {
  // 1️ Read DB
  const db = readDb();

  // 2️ Find max bookNo
  let maxBookNo = 0;

  for (const book of db.books) {
    if (book.bookNo > maxBookNo) {
      maxBookNo = book.bookNo;
    }
  }

  // 3️ Create new book
  const newBook: Book = {
    bookNo: maxBookNo + 1,
    bookName
  };

  // 4️ Push to DB
  db.books.push(newBook);

  // 5️ Write DB
  writeDb(db);

  // 6️ Return newBook
  return newBook;
}


export function deleteBook(bookNo: number): boolean {
  const db = readDb();

  const index = db.books.findIndex(b => b.bookNo === bookNo);

  if (index === -1) return false;

  db.books.splice(index, 1);

  writeDb(db);

  return true;
}