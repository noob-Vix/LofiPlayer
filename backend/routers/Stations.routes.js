const {Router} = require('express');
const { getStations } = require('../controllers/Station.controller.js');

const stationRouter= Router();

stationRouter.get('/',getStations)

module.exports = stationRouter