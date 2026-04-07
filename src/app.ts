import express from 'express'
import apiRouter from './router/router.js'
import { errorHandler } from './middleware/errorHandler.js'

const app = express()

app.use(express.json())

app.use('/api/test', apiRouter)

app.use(errorHandler)

export default app