
export const getStations = async (req , res, next)=>{
    try {
        const response = await fetch('https://de1.api.radio-browser.info/json/stations/bytag/lofi')
        const stations = await response.json()

        //pick one random station
        let currentIndex = 0; // store this somewhere accessible

        function getNextStation(stations) {
        // move to the next station
        currentIndex = (currentIndex + 1) % stations.length;
        return stations[currentIndex];
        }

        const station = getNextStation(stations);
       // console.log(stations)
        res.status(200).json({
            name:station.name,
            url:station.url  
        })
    } catch (error) {
        next(error)
    }
}