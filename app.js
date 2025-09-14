const express =require('express')
const mongodb =require('mongodb')
const mongoose =require('mongoose')

const app =express();
const path =require('path')
const bodyParser = require('body-parser');
app.use(bodyParser.json())
app.use(bodyParser.urlencoded({extended:true}))
app.set('view engine','ejs')
app.set('views',path.join(__dirname,'views'))
app.use(express.static(path.join(__dirname,'views/public')))
app.use(express.json())
const hostRouter =require('./routes/hostRoutes')
app.use(hostRouter)

app.get('/',(req,res)=>{
    res.render('index.ejs')
})
app.post('/add',(req,res)=>{
    res.render('add.ejs')
})

app.listen(3100,()=>{
    console.log('server is running on 3100')
})