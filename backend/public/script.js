async function loadStation() {
    try {
        const res = await fetch('/api/stations')
        const station = await res.json()
        

        document.getElementById('stationName').textContent = station.name


        const player = document.getElementById("player")
        player.src = station.url;
        player.play();
    } catch (error) {
        alert('failed to load');
    }
}
loadStation()