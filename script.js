// Firebase Realtime Database URL
const dbURL = "https://flame-intensity-default-rtdb.firebaseio.com/flame.json";

function fetchData() {
  fetch(dbURL)
    .then(res => res.json())
    .then(data => {
      document.getElementById('status').textContent = data.status || "Unknown";
      document.getElementById('intensity').textContent = data.intensity_percent?.toFixed(1) || "--";
      document.getElementById('raw').textContent = data.raw_analog ?? "--";
    })
    .catch(err => {
      console.error("Error fetching data:", err);
      document.getElementById('status').textContent = "Error";
    });
}

// Refresh every 3 seconds
fetchData();
setInterval(fetchData, 3000);
