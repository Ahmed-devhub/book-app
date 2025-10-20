
import Author from '../models/authorModel.js'

export async function createAuthor(req,res){
    try{
        const {name, birthYear, nationality} = req.body
        if(!name){
            return res.status(400).json({message: "Author name is required"})
        }
        let newAuthor = new Author({
            name,
            birthYear,
            nationality
        })
        await newAuthor.save()
        res.status(201).json({message: "Author created successfully", author: newAuthor})
    }
    catch(e){
        console.error(e)
        res.status(500).json({message: "Server error while creating author."})
    }
}

export async function getAllAuthor(req,res){
    try{
        const author = await Author.find()
        res.status(200).json({message: "Successfully retrieve all the authors", author: author})
    }
    catch(e){
        console.error(e)
        res.status(500).json({message: "Server error while retrieving author."})
    }
} 

export async function getAuthorById(req,res){
    try{
        const author = await Author.findById(req.params.id)
        if(!author){
            return res.status(404).json({message: "Author not found"})
        }
        res.status(200).json({message:"Successfully retrieve the author",author: author})
    }
    catch(e){
        console.error(e)
        res.status(500).json({message: "Server error while retrieving author."})
    }
} 

export async function deleteAuthor(req,res){
    try{
        const author = await Author.findByIdAndDelete(req.params.id)
        if(!author){
            return res.status(404).json({message: "Author not found so cannot be deleted"})
        }
        res.status(200).json({message:"Successfully deleted the author",author: author})
    }
    catch(e){
        console.error(e)
        res.status(500).json({message: "Server error while deleting author."})
    }
} 