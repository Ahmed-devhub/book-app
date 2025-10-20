
import express from "express";
import {createAuthor, getAllAuthor, getAuthorById, deleteAuthor} from "../controllers/authorControllers.js";


const router = express.Router();

router.post('/', createAuthor)

router.get('/', getAllAuthor)

router.get('/:id', getAuthorById)

router.delete('/:id', deleteAuthor)


export default router
