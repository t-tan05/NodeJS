// import express from 'express'

const express = require('express');
const app = express();

const host = 'localhost';
const port = '3000';

app.get('/', (req, res)=>{
    res.send("<h1>Hello Trần Thanh Tân</h1>")
})

app.listen(port, host, ()=>{
    console.log(`This is http://${host}:${port}`);
})