const fs = require("fs");

const registrar = (nombre, edad, animal, color, enfermedad) => {
    const citas = JSON.parse(fs.readFileSync('citas.json', 'utf-8'));
    citas.push({nombre, edad, animal, color, enfermedad});
    fs.writeFileSync('citas.json', JSON.stringify(citas, null, 2));
};

const leer = () => {
     const citas = JSON.parse(fs.readFileSync('citas.json', 'utf-8'));
     console.log(citas);
};

module.exports = {registrar, leer};