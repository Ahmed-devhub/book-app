
import Genre from '../models/genreModel.js'

export async function createGenre(req,res){
    try{
        const {name, description} = req.body
        if(!name){
            return res.status(400).json({message: "Genre name is required"})
        }
        let newGenre = new Genre({
            name,
            description
        })
        await newGenre.save()
        res.status(201).json({message: "Genre created successfully", genre: newGenre})
    }
    catch(e){
        console.error(e)
        res.status(500).json({message: "Server error while creating genre."})
    }
}

export async function getAllGenre(req,res){
    try{
        const genre = await Genre.find()
        res.status(200).json({message: "Successfully retrieve all the genre", genre: genre})
    }
    catch(e){
        console.error(e)
        res.status(500).json({message: "Server error while retrieving genre."})
    }
} 

export async function deleteGenre(req,res){
    try{
        const genre = await Genre.findByIdAndDelete(req.params.id)
        if(!genre){
            return res.status(404).json({message: "Genre not found so cannot be deleted"})
        }
        res.status(200).json({message:"Successfully deleted the genre",genre: genre})
    }
    catch(e){
        console.error(e)
        res.status(500).json({message: "Server error while deleting genre."})
    }
} 