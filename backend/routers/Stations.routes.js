import { Router } from "express";
import {getStations} from '../controllers/Station.controller.js';
const stationRouter= Router();

stationRouter.get('/',getStations)

export default stationRouter;