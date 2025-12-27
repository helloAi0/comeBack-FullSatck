const express = require('express')
const path = require('path')
const app = express()
const port = 3001

// Set up static file serving
app.use(express.static(path.join(__dirname, 'templates')))

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'templates', 'index.html'))
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
