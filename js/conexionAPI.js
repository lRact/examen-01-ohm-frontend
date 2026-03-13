let url = 'https://examen-01-ohm-backend.onrender.com/ciudades';

function sendGetAll() {
    fetch(url)
        .then(response => response.json())
        .then(ciudades => console.log(ciudades))
        .catch(error => console.log('Error: ', error))
}

function sendGetOne() {
    fetch(url + '/' + parseFloat(document.getElementById('id').value))
        .then(response => response.json())
        .then(ciudad => console.log(ciudad))
        .catch(error => console.log('Error: ', error))
}

function sendPost() {
    fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            nombre: 'Tokio',
            pais: 'Japon',
            poblacion: 10000000
        })
    })
        .then(response => response.json())
        .then(ciudad => console.log('Se anadio la ciudad ', ciudad))
        .catch(error => console.log('Error: ', error))
}