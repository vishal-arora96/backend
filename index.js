require('dotenv').config()
const express = require('express')
const app = express()

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get("/hello",(req,res)=>{
    res.send("<h1>Hello Express</h1>")
})

app.listen(process.env.port, () => {
  console.log(`Example app listening on port ${port}`)
})