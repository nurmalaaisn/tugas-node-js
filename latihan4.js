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

app.post("/bmi", (req, res) => {
    let tinggiBadan = Number(req.body.tinggiBadan)
    let beratBadan = Number(req.body.beratBadan)

    let bmi = beratBadan / (tinggiBadan * tinggiBadan)
    bmi = Math.round (bmi * 10) / 10

    let status = ""

    if ( bmi < 18.5) {
        status = "Kekurangan berat badan"
        }
        else if ( bmi <= 24.9) {
            status = "Normal (ideal)"
            }
            else if ( bmi <= 29.9) {
                status = "Kelebihan berat badan"
            }
            else {
                status = "Kegemukan (obesitas)"
            }

    let response = {
        tinggiBadan: tinggiBadan,
        beratBadan: beratBadan,
        bmi: bmi,
        status: status
    }
    res.json(response)
})

app.listen(8000, () => {
    console.log("Server run on port 8000");
})