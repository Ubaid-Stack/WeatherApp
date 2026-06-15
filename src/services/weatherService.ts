import createHttpService from "./httpService";

export interface Weather {
  name: string;
  main: {
    temp: number;
    feels_like: number;
    humidity: number;
  };
  weather: {
    id: number;
    description: string;
    icon: string;
  }[];
  wind: {
    speed: number;
  };
}
const weatherService = createHttpService("/weather");

export default weatherService;
