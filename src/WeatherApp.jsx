import { useEffect, useState } from "react";
import sunsvg from "./assets/weather-svgrepo-com.svg";
import windsvg from "./assets/wind-svgrepo-com (1).svg";
import humiditysvg from "./assets/humidity-svgrepo-com.svg";
import pressuresvg from "./assets/thermometer-02-svgrepo-com.svg";
import { easeInOut, motion } from "motion/react";
import StatCard from "./componenets/StatCard";
import Header from "./componenets/header";
import SearchBar from "./componenets/SearchBar";
import Weathercard from "./componenets/WeatherCard";
import cloudsvg from "./assets/cloud.svg";
import thundersvg from "./assets/rain-thunder-svgrepo-com.svg";
import rainsvg from "./assets/rain.svg";
import fog from "./assets/fog.svg";
import snow from "./assets/snow.svg";

function WeatherApp() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const SUNNY = [0];
  const CLOUDY = [1, 2, 3];
  const FOGGY = [45, 48];
  const RAINY = [51, 53, 55, 61, 63, 65];
  const SNOWY = [71, 73, 75];
  const STORMY = [95, 96, 99];

  function handleSearch(cityname) {
    const geocodeUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${cityname}&count=1`;

    if (cityname.trim() === "") {
      setWeather({});
      return setError("City is required");
    }

    setLoading(true);
    fetch(geocodeUrl)
      .then((res) => res.json())
      .then((data) => {
        if (data.results == undefined) {
          setWeather({});
          setLoading(false);
          return setError("Enter a correct city");
        }
        const lat = data.results[0].latitude;
        const long = data.results[0].longitude;
        const weatherurl = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${long}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,pressure_msl,weather_code`;
        fetch(weatherurl)
          .then((res) => res.json())
          .then((data) => {
            setWeather({
              city: cityname,
              temp: data.current.temperature_2m,
              humidity: data.current.relative_humidity_2m,
              wind: data.current.wind_speed_10m,
              pressure: data.current.pressure_msl,
              code: data.current.weather_code,
            });
            setError("");
            setLoading(false);
          })
          .catch(() => {
            setWeather({});
            setError("Failed To Get Data");
            setLoading(false);
          });
      })
      .catch(() => {
        setWeather({});
        setError("Failed To Load Data");
        setLoading(false);
      });
  }

  function getWeatherSvg(code) {

    if (SUNNY.includes(code)) {
      return (
        <motion.img
          key={code}
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          src={sunsvg}
          alt="logo"
          className="w-30 h-30"
        />
      );
    }
    if (CLOUDY.includes(code)) {
      return (
        <motion.img
          key={code}
          animate={{ x: [-15, 15, -15] }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: easeInOut,
            repeatType: "reverse",
          }}
          src={cloudsvg}
          alt="logo"
          className="w-30 h-30"
        />
      );
    }
    if (RAINY.includes(code)) {
      return (
        <motion.img
          key={code}
          animate={{ y: [-5, 5, -5] }}
          transition={{ duration: 1.2, repeat: Infinity }}
          src={rainsvg}
          alt="logo"
          className="w-30 h-30"
        />
      );
    }
    if (FOGGY.includes(code)) {
      return (
        <motion.img
          key={code}
          animate={{ opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 3, repeat: Infinity }}
          src={fog}
          alt="logo"
          className="w-30 h-30"
        />
      );
    }
    if (SNOWY.includes(code)) {
      return (
        <motion.img
          animate={{ y: [-5, 5, -5], rotate: [-5, 5, -5] }}
          transition={{ duration: 4, repeat: Infinity, ease: easeInOut }}
          src={snow}
          alt="logo"
          className="w-30 h-30"
        />
      );
    }
    if (STORMY.includes(code)) {
      return (
        <motion.img
          animate={{ scale: [1, 1.08, 1] }}
          transition={{ duration: 0.8, repeat: Infinity }}
          src={thundersvg}
          alt="logo"
          className="h-30 w-30"
        />
      );
    }
    return (
      <motion.img
        key={code}
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        src={sunsvg}
        alt="logo"
        className="w-30 h-30"
      />
    );
  }

  function getWeatherDes(code) {
    if (SUNNY.includes(code)) {
      return <h1>Sunny</h1>;
    }

    if (FOGGY.includes(code)) {
      return <h1>Foggy</h1>;
    }

    if (RAINY.includes(code)) {
      return <h1>Rainy</h1>;
    }
    if (CLOUDY.includes(code)) {
      return <h1>Cloudy</h1>;
    }
    if (SNOWY.includes(code)) {
      return <h1>Snowy</h1>;
    }
    if (STORMY.includes(code)) {
      return <h1>Stormy</h1>;
    }
  }

  function changebackground(code) {
    if (SUNNY.includes(code))
      return "from-yellow-300 via-orange-200 to-sky-300";
    if (CLOUDY.includes(code)) return "from-gray-300 via-slate-200 to-gray-400";
    if (RAINY.includes(code)) return "from-blue-600 via-blue-400 to-gray-500";
    if (STORMY.includes(code))
      return "from-slate-900 via-purple-700 to-slate-700";
    if (FOGGY.includes(code)) return "from-gray-200 via-gray-300 to-gray-400";
    if (SNOWY.includes(code)) return "from-cyan-100 via-blue-100 to-slate-200";
    return "from-blue-300 via-blue-200 to-purple-400";
  }

  useEffect(() => {
    return handleSearch("Kolkata");
  }, []);

  return (
    <>
      <motion.div
        animate={{backgroundColor:"#fff"}}
        className={`PAGE bg-gradient-to-br ${changebackground(weather.code)} flex h-screen items-center justify-center flex-col gap-1.5`}
      >
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="CARD bg-white/60 backdrop-blur-3xl border border-white/20 text-black/80 gap-2 md:gap-6 p-9 w-[95%] max-w-md 
           rounded-3xl flex justify-center items-center flex-col"
        >
          <Header />

          <SearchBar
            city={city}
            setCity={setCity}
            handleSearch={handleSearch}
          />

          <motion.button
            disabled={loading}
            className={`p-2 flex items-center rounded-lg ${
              loading ? "bg-gray-400 cursor-not-allowed" : "bg-blue-700"
            }`}
          ></motion.button>

          <div className="flex justify-center flex-row min-h-0.5">
            {loading && (
              <div className="max-h-0.5">
                <svg
                  width={50}
                  height={40}
                  viewBox="0 0 50 50"
                  xmlns="http://www.w3.org/2000/svg"
                  role="status"
                  aria-label="Loading..."
                >
                  <motion.circle
                    initial={{ rotate: 0 }}
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity }}
                    cx="25"
                    cy="25"
                    r="20"
                    fill="none"
                    stroke={"blue"}
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeDasharray="31.4 31.4"
                  ></motion.circle>
                </svg>
              </div>
            )}
          </div>

          <Weathercard
            weather={weather}
            svg={getWeatherSvg(weather.code)}
            des={getWeatherDes(weather.code)}
          />

          {weather.city && (
            <div className="BOTTOM flex justify-center-safe flex-wrap gap-4 flex-row">
              <StatCard
                icon={humiditysvg}
                title={"Humidity"}
                data={`${weather.humidity}%`}
              />
              <StatCard
                icon={windsvg}
                title={"Wind"}
                data={`${weather.wind}km/h`}
              />
              <StatCard
                icon={pressuresvg}
                title={"Pressure"}
                data={`${weather.pressure}hPa`}
              />
            </div>
          )}

          {error && (
            <>
              <motion.div
                initial={{ y: -50, opacity: 0 }}
                animate={{ y: -25, opacity: 1 }}
                transition={{ duration: 1 }}
                className="ERROR flex flex-wrap p-2 rounded-md bg-red-200 text-red-700 font-bold"
              >
                <h2>{error}</h2>
              </motion.div>
            </>
          )}
        </motion.div>
      </motion.div>
    </>
  );
}
export default WeatherApp;
