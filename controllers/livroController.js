import { Livro } from '../models/Livro.js'

export async function cadastrarLivro(req, res) {
    const livro = {
        titulo: req.body.titulo,
        autor: req.body.autor,
        anoPublicacao: req.body.anoPublicacao
    }

    try {
        const livroCadastrado = await Livro.create(livro)

        return res.status(201).json(livroCadastrado)
    } catch (erro) {
        return res.status(500).json({ mensagem: 'Erro ao cadastrar livro.' })
    }
}

export async function listarLivros(req, res) {
    try {
        const livros = await Livro.findAll()

        return res.status(200).json(livros)
    } catch (erro) {
        return res.status(500).json({ mensagem: 'Erro ao listar livros' })
    }
}

export async function buscarLivro(req, res) {
    const id = Number(req.params.id)

    try {
        const livro = await Livro.findByPk(id)

        if (!livro) {
            return res.status(404).json({ mensagem: 'Livro não encontrado' })
        }

        return res.status(200).json(livro)
    } catch (erro) {
        return res.status(500).json({ mensagem: 'Erro ao buscar livro' })
    }
}

export async function atualizarLivro(req, res) {
    const id = Number(req.params.id)

    const livro = {
        titulo: req.body.titulo,
        autor: req.body.autor,
        anoPublicacao: req.body.anoPublicacao
    }

    try {
        const livroEncontrado = await Livro.findByPk(id)

        if (!livroEncontrado) {
            return res.status(404).json({ mensagem: 'Livro não encontrado' })
        }

        await livroEncontrado.update(livro)

        return res.status(201).json(livroEncontrado)
    } catch (erro) {
        return res.status(500).json({ mensagem: 'Erro ao atualizar livro.' })
    }
}

export async function excluirLivro(req, res) {
    const id = Number(req.params.id)

    try {
        const livroEncontrado = await Livro.findByPk(id)

        if (!livroEncontrado) {
            return res.status(404).json({ mensagem: 'Livro não encontrado' })
        }

        await livroEncontrado.destroy({
            where: {
                id: id
            }
        })

        return res.status(204).end()
    } catch (erro) {
        return res.status(500).json({ mensagem: 'Erro ao excluir livro.' })
    }
}