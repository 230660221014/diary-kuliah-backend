const express = require('express')
const cors = require('cors')

const authRoutes = require('./routes/auth.routes')
const userRoutes = require('./routes/user.routes')
const diaryRoutes = require('./routes/diary.routes')

const app = express()

app.use(cors({
  origin: "https://diary-kuliah.netlify.app"
}));


app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true })) // 
app.use('/api/auth', authRoutes)
app.use('/api/users', userRoutes)
app.use('/api/diaries', diaryRoutes)

module.exports = app
