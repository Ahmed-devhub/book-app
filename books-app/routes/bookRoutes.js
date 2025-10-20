

import express from 'express'
import {createBook, getAllBook, getOneBook, updateBook, deleteBook} from '../controllers/bookControllers.js'

const router = express.Router()

router.post('/',createBook)

router.get('/',getAllBook)

router.get('/:id',getOneBook)

router.put('/:id',updateBook)

router.delete('/:id',deleteBook)

export default router;