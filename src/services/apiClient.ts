import axios, { CanceledError } from "axios";

export default axios.create({
  baseURL: "https://api.openweathermap.org/data/2.5",
  params: {
    appid: "3a60165145e5de4d1fa29cd590d0a12c",
    units: "metric",
  },
});

export {CanceledError};