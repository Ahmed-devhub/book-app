
import Book from '../models/bookModel.js'


export async function createBook(req,res){
    try{
        const {title, author, publishedYear} = req.body

        if(!title || !author){
            res.status(400).json({message: "Title and author are required."})
        }

        const newBook = new Book({
            title,
            author,
            publishedYear
        })

        await newBook.save()
        res.status(201).json({message: "Book created successfully!", book: newBook})
    }
    catch(e){
        console.error(e)
        res.status(500).json({message: "Server error while creating book."})
    }
}

export async function getAllBook(req,res){
    try{
        const books = await Book.find()
        res.status(200).json({message: "Successfully retrieve all the books", books: books})
    }
    catch(e){
        console.error(e)
        res.status(500).json({message: "Server error while retrieving books."})
    }
}

export async function getOneBook(req,res){
    try{
        const book = await Book.findById(req.params.id)
        if(!book){
            return res.status(404).json({message: "Book not found."})
        }
        res.status(200).json({message: "Successfully found the book", book: book})
    }
    catch(e){
        console.error(e)
        res.status(500).json({message: "Server error while retrieving book."})
    }
}

export async function updateBook(req,res){
    try{
        const book = await Book.findByIdAndUpdate(req.params.id, req.body, {new: true})
        if(!book){
            return res.status(404).json({message: "Book not found"})
        }
        res.status(200).json({message: "Successfully found and update the book", book: book})
    }
    catch(e){
        console.error(e)
        res.status(500).json({message: "Server error while updating book."})
    }
}

export async function deleteBook(req,res){
    try{
        const book = await Book.findByIdAndDelete(req.params.id)
        if(!book){
            return res.status(404).json({message: "Book not found"})
        }
        res.status(200).json({message: "Successfully found and delete the book", book: book})     
    }
    catch(e){
        console.error(e)
        res.status(500).json({message: "Server error while deleting book."})
    }
}