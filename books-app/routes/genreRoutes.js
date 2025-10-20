
import express from "express";
import {createGenre, getAllGenre, deleteGenre} from "../controllers/genreControllers.js";


const router = express.Router();

router.post('/', createGenre)

router.get('/', getAllGenre)

router.delete('/:id', deleteGenre)


export default router