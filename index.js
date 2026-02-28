const express = require('express');
const path = require('path');
const app = express();

const convertLength = require('./convertLength')
const convertWeight = require('./convertWeight')
const convertTemprature = require('./convertTemprature')
app.use(express.json()) 
app.use(express.urlencoded({extended: true}))
app.use(express.static('./public/'));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'length.html'));
});
app.get('/length.html', (req, res) => {
    res.sendFile('/length.html');
});


app.post('/convert-length',(req,res)=>{

    const {length, from, to} = req.body
    const result = convertLength(length,from, to)
    
    res.send(`<h1>${length} ${from} = ${result} ${to}</h1>
             <a href="/length.html">go back </a> `)

})

app.get('/weight.html', (req, res) => {
    res.sendFile('/weight.html');
});

app.post('/convert-weight', (req,res)=>{
    const {weight, from, to} = req.body
    const result = convertWeight(weight, from, to)
    res.send(`<h1>${weight} ${from} = ${result} ${to}</h1>
            <a href="/length.html">go back </a> `)
})


app.get('/temprature.html', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'temprature.html'));
});

app.post('/convert-temprature',(req, res)=>{
    const {temp, from, to} = req.body
    const result = convertTemprature(temp, from, to)


    res.send(`<h1>${temp} ${from} = ${result} ${to}</h1>
        <a href="/length.html">go back </a> `)
    
})

app.listen(3000, () => {
    console.log('start server listen from port 3000 .....');
});