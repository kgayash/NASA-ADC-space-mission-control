// Updating data into each chart

let chartCtx1 = document.getElementById('speed_chart').getContext('2d'); // Getting chart using id
let telemetryChart1 = new Chart(chartCtx1, {
    type: 'line',
    data: { // Formatting chart
        labels: [],
        datasets: [{
            label: 'Speed (kmph)',
            data: [],
            borderColor: 'lime',
            borderWidth: 2
        }]
    },
    options: { responsive: true }
});

let chartCtx2 = document.getElementById('altitude_chart').getContext('2d');
let telemetryChart2 = new Chart(chartCtx2, {
    type: 'line',
    data: {
        labels: [],
        datasets: [{
            label: 'Altitude (km)',
            data: [],
            borderColor: 'lime',
            borderWidth: 2
        }]
    },
    options: { responsive: true }
});

let chartCtx3 = document.getElementById('fuel_chart').getContext('2d');
let telemetryChart3 = new Chart(chartCtx3, {
    type: 'line',
    data: {
        labels: [],
        datasets: [{
            label: 'Fuel (%)',
            data: [],
            borderColor: 'lime',
            borderWidth: 2
        }]
    },
    options: { responsive: true }
});

let chartCtx4 = document.getElementById('temperature_chart').getContext('2d');
let telemetryChart4 = new Chart(chartCtx4, {
    type: 'line',
    data: {
        labels: [],
        datasets: [{
            label: 'Temperature (%)',
            data: [],
            borderColor: 'lime',
            borderWidth: 2
        }]
    },
    options: { responsive: true }
});




// Using fetch to send data to app.py
function fetchData() {
    fetch('/data')
        .then(res => res.json())
        .then(data => {
            // Getting and updating Telemetry Board by using id
            document.getElementById('speed').textContent = data.speed;
            document.getElementById('altitude').textContent = data.altitude;
            document.getElementById('fuel').textContent = data.fuel;
            document.getElementById('temperature').textContent = data.temperature;

            // Updating charts with app.py data values
            let now1 = new Date().toLocaleTimeString();
            telemetryChart1.data.labels.push(now1);
            telemetryChart1.data.datasets[0].data.push(data.speed); // Pushing data into chart
            if (telemetryChart1.data.labels.length > 15) { // If length of chart is greater than 15, the chart should start to slide or shift
                telemetryChart1.data.labels.shift()
                telemetryChart1.data.datasets[0].data.shift()
            }
            telemetryChart1.update(); // Updating chart

            let now2 = new Date().toLocaleTimeString();
            telemetryChart2.data.labels.push(now2);
            telemetryChart2.data.datasets[0].data.push(data.altitude);
            if (telemetryChart2.data.labels.length > 15) {
                telemetryChart2.data.labels.shift()
                telemetryChart2.data.datasets[0].data.shift()
            }
            telemetryChart2.update();

            let now3 = new Date().toLocaleTimeString();
            telemetryChart3.data.labels.push(now3);
            telemetryChart3.data.datasets[0].data.push(data.fuel);
            if (telemetryChart3.data.labels.length > 15) {
                telemetryChart3.data.labels.shift()
                telemetryChart3.data.datasets[0].data.shift()
            }
            telemetryChart3.update();

            let now4 = new Date().toLocaleTimeString();
            telemetryChart4.data.labels.push(now4);
            telemetryChart4.data.datasets[0].data.push(data.temperature);
            if (telemetryChart4.data.labels.length > 15) {
                telemetryChart4.data.labels.shift()
                telemetryChart4.data.datasets[0].data.shift()
            }
            telemetryChart4.update();
        });
    }

setInterval(fetchData, 2000); 