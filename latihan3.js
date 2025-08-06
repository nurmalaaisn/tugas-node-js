const express = require("express") // memanggil library express js
const bodyParser = require("body-parser") // memanggil library body-parser
const cors = require("cors") // memanggil library cors
const app = express() //implementasi express

// penggunaan body-parser untuk ekstrak data request berformat JSON
app.use(bodyParser.json())

// penggunaan body-parser untuk ekstrak data request dari body
app.use(bodyParser.urlencoded({extended: true}))

// penggunaan cors agar end point dapat diakses oleh cross platform
app.use(cors())

app.post("/konversi/desimal", (req, res) => {
    let desimal = Number(req.body.desimal)

    let response = {
        bilangan: "Desimal",
        desimal: desimal,
        biner: desimal.toString(2),
        oktal: desimal.toString(8),
        heksadesimal: desimal.toString(16).toUpperCase()
    }
    res.json(response)
})

app.post("/konversi/biner", (req, res) => {
    let biner = (req.body.biner)

    let desimal= parseInt(biner,2)

    let response = {
        bilangan: "Biner",
        biner: biner,
        desimal: desimal,
        oktal: desimal.toString(8),
        heksadesimal: desimal.toString(16).toUpperCase()
    }
    res.json(response)
})

app.post("/konversi/oktal", (req, res) => {
    let oktal = (req.body.oktal)

    let desimal = parseInt(oktal, 8)

    let response = {
        bilangan: "Oktal",
        oktal: oktal,
        desimal: desimal,
        biner: desimal.toString(2),
        heksadesimal: desimal.toString(16).toUpperCase()
    }
    res.json(response)
})

app.post("/konversi/\heksadesimal", (req, res) => {
    let heksadesimal = (req.body.heksadesimal)

    let desimal = parseInt(heksadesimal, 16)

    let response = {
        bilangan: "Heksadesimal",
        heksadesimal: heksadesimal.toUpperCase(),
        desimal: desimal,
        biner: desimal.toString(2),
        oktal: desimal.toString(8)
    }
    res.json(response)
})

app.listen(8000, () => {
    console.log("Server run on port 8000");
})