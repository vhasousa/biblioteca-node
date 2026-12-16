import { Router } from 'express'
import { 
    cadastrarLivro, 
    listarLivros, 
    buscarLivro, 
    atualizarLivro, 
    excluirLivro } from '../controllers/livroController.js'

export const livroRoutes = Router()

livroRoutes.post('/', cadastrarLivro)
livroRoutes.get('/', listarLivros)
livroRoutes.get('/:id', buscarLivro)
livroRoutes.put('/:id', atualizarLivro)
livroRoutes.delete('/:id', excluirLivro)