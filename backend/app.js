const express = require('express');
const stationRouter = require('./routers/Stations.routes.js');

const app = express();
const PORT = 3000;

app.use(express.static('public'))

app.use('/api/stations', stationRouter)

app.listen(PORT,()=>{
    console.log(`Server is running on http://localhost:${PORT}`)
})