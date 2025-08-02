import express from 'express'
import path from 'path'
import morgan from 'morgan'
import { fileURLToPath } from 'url'
import { dirname } from 'path'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

const app = express()
const port = 3000

app.use(express.json())

//! middleware for static files
app.use(express.static(path.join(__dirname, 'public')))

app.use(morgan('dev'))

//! routes for home , about and contact
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'views', 'index.html'))
})
app.get('/about', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'views', 'about.html'))
})
app.get('/contact', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'views', 'contact.html'))
})

//! calling server
app.listen(port, () => {
    console.log(`app is running on port ${port}`)
})