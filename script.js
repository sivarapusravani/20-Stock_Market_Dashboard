let chart, interval;
const apiKey = "d6aaljpr01qqjvbpnfa0d6aaljpr01qqjvbpnfag";
function startTracking() {
    const symbol = document.getElementById("symbol").value.toUpperCase();
    if (!symbol) return alert("Enter stock symbol");
    document.getElementById("stockName").innerText = symbol;
    if (interval) clearInterval(interval);
    fetchStock(symbol);
    interval = setInterval(() => fetchStock(symbol), 5000);
}
async function fetchStock(symbol) {
    const res = await fetch(
        `https://finnhub.io/api/v1/quote?symbol=${symbol}&token=${apiKey}`
    );
    const data = await res.json();
    if (!data.c) return alert("Invalid Symbol");
    const price = data.c;
    const change = data.d;
    const percent = data.dp;
    const time = new Date().toLocaleTimeString();
    document.getElementById("price").innerText = price;
    document.getElementById("change").innerText =
        change >= 0
            ? `▲ +${change} (${percent}%)`
            : `▼ ${change} (${percent}%)`;
    document.getElementById("change").style.color =
        change >= 0 ? "green" : "red";
    updateChart(time, price);
}
function updateChart(label, price) {
    const ctx = document.getElementById("chart");
    if (!chart) {
        chart = new Chart(ctx, {
            type: "line",
            data: {
                labels: [],
                datasets: [{
                    data: [],
                    borderColor: "#4e73df",
                    backgroundColor: "rgba(78,115,223,0.2)",
                    tension: 0.4,
                    fill: true
                }]
            },
            options: {
                plugins: { legend: { display: false } }
            }
        });
    }
    chart.data.labels.push(label);
    chart.data.datasets[0].data.push(price);
    if (chart.data.labels.length > 10) {
        chart.data.labels.shift();
        chart.data.datasets[0].data.shift();
    }
    chart.update();
}