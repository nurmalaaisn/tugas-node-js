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

app.post("/kubus", (req, res) => {
    let sisi = Number(req.body.rusuk)

    let luasKubus = 6 * sisi * sisi
    let volumeKubus = sisi * sisi * sisi

    let response = {
        bangun: "Kubus",
        sisi: sisi,
        luasKubus: luasKubus,
        volume: volumeKubus
    }

    res.json(response)
})

app.post("/balok", (req, res) => {
    let panjangBalok = Number(req.body.panjangBalok)
    let lebarBalok = Number(req.body.lebarBalok)
    let tinggiBalok = Number(req.body.tinggiBalok)

    let luasBalok = 2 * (panjangBalok * lebarBalok + panjangBalok * tinggiBalok + lebarBalok * tinggiBalok)
    let volumeBalok = panjangBalok * lebarBalok * tinggiBalok

    let response = {
        bangun: "Balok",
        panjangBalok: panjangBalok,
        lebarBalok: lebarBalok,
        tinggiBalok: tinggiBalok,
        luasBalok: luasBalok,
        volumeBalok: volumeBalok

    }
    res.json(response)
})

app.post("/kerucut", (req,res) => {
    let jarijariKerucut = Number(req.body.jarijariKerucut)
    let tinggiKerucut = Number(req.body.tinggiKerucutKerucut)
    let sisimiringKerucut = Number(req.body.sisimiringKerucutKerucut)

    let luasKerucut = Math.PI * jarijariKerucut * (jarijariKerucut + sisimiringKerucut)
    let volumeKerucut = 1/3 * Math.PI * jarijariKerucut * jarijariKerucut * tinggiKerucut
   
    let response = { 
        bangun: "Kerucut",
        jarijariKerucut: jarijariKerucut,
        tinggiKerucut: tinggiKerucut,
        sisimiringKerucut: sisimiringKerucut,
        luasKerucut: luasKerucut,
        volumeKerucut: volumeKerucut
    }
    res.json(response)
})

app.post("/bola", (req,res) => {
    let jarijariBola = Number(req.body,jarijariBola)

    let luasBola = 4 * Math.PI * jarijariBola **2
    let volumeBola = (4/3) * Math.PI **3

    let response = {
        bangun: "Bola",
        jarijariBola: jarijariBola,
        luasBola: luasBola,
        volumeBola: volumeBola
    }
    res.json(response)
})

app.listen(8000, () => {
    console.log("Server run on port 8000");
})