const express = require('express')
const cors = require('cors')
const { db, initDB } = require('./database')

const app = express()
const PORT = process.env.PORT || 3000

// ROUTES
const studentRoutes = require('./routes/studentRoutes')

// MIDDLEWARE
app.use(express.json())
app.use(cors())
app.use(express.static('./public'))

app.use('/api/students', studentRoutes)

initDB()

// INITIAL ROUTES
app.get('/', (req, res) => {
    res.status(200).json({success:true,data:'Welcome'})
})

app.listen(PORT, () => {
    console.log(`The port is listening at http://localhost:${PORT}`)
})