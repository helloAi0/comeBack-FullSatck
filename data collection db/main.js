console.log("MAIN.JS IS RUNNING!");

const express = require('express')
const app = express()
const path = require('path');
const mongoose = require('mongoose');
const Employee = require("./models/Employee")

mongoose.connect('mongodb://127.0.0.1:27017/company');
const port = 3001

app.set('views', path.join(__dirname, 'views'));

app.set('view engine', 'ejs');

const getRandom = (arr)=>{
    let rno= Math.floor(Math.random()*(arr.length - 1))
    return arr[rno]
}

app.get('/', (req, res) => {
    res.render('index', { foo: 'Foo' });
})

app.get('/generate', async (req, res) => {
    console.log("Generate route loaded");
    // clear the collection Employee
    await Employee.deleteMany({})
    //Generate random data

    let randomNames = ["Rohan", "Tina", "Akshay", "Trisha", "Farha", "Farhan" ]
    let randomLang = ["Python", "C#", "C++", "Java", "C"]
    let randomCities = ["Mumbai", "Benglore", "Chennai","Heydrabad","Kolkata"]
    for (let index = 0; index < 10; index++) {
        let e = await Employee.create({
            name: getRandom(randomNames) ,
            salary: Math.floor(Math.random()*  25000) ,
            language: getRandom(randomLang) ,
            city: getRandom(randomCities) ,
            isManager: (Math.random() >0.5)? true:false
        })
        console.log(e)

        // await e.save()
    }


    res.json({ message: "Data generated successfully!" });
})

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})
