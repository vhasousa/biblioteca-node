import express from 'express'
import { sequelize } from './database.js'
import { livroRoutes } from './routes/livroRoutes.js'

const app = express()

app.use(express.json())

app.use('/livros', livroRoutes)

async function iniciar() {
    try {
        await sequelize.sync()

        app.listen(3000, () => {
            console.log("Servidor rodando em http://localhost:3000")
        })
    } catch (erro) {
        console.error('Falha ao iniciar a API', erro.message)
    }
}

iniciar()
