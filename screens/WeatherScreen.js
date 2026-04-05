import { Ionicons } from "@expo/vector-icons";
import React, { useEffect, useState } from "react";
import {
  Button,
  FlatList,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { API_KEY } from "../enums";
import clearImg from "../assets/sun.png";
import cloudImg from "../assets/clouds.png";
import rainImg from "../assets/rain.png";
import thunderstormImg from "../assets/thunderstorm.png";
import drizzleImg from "../assets/drizzle.png";
import snowImg from "../assets/snow.png";
import mistImg from "../assets/mist.png";
import smokeImg from "../assets/smoke.png";
import hazeImg from "../assets/haze.png";
import dustImg from "../assets/dust.png";
import fogImg from "../assets/fog.png";
import sandImg from "../assets/sand.png";
import tornadoImg from "../assets/tornado.png";
import weatherGif from "../assets/weather.gif";
import notFoundGif from "../assets/notFound.gif";
import Svg from "react-native-svg";

const WeatherScreen = ({ navigation, route }) => {
  const { city } = route.params;
  const [weather, setWeather] = useState(null);
  const [fiveDayData, setFiveDayData] = useState(null);
  const [error, setError] = useState("");
  const date = new Date();
  console.log("date", date);

  const dailyData = fiveDayData?.list?.filter((item) =>
    item.dt_txt.includes("12:00:00"),
  );
  console.log("dailyData", dailyData);

  const formatDate = (date) => {
    const days = [
      "Sunday",
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
    ];
    const months = [
      "January",
      "February",
      "March",
      "April",
      "May",
      "June",
      "July",
      "August",
      "September",
      "October",
      "November",
      "December",
    ];

    const dayName = days[date.getDay()];
    const day = date.getDate();
    const month = months[date.getMonth()];
    const year = date.getFullYear();

    const getSuffix = (d) => {
      if (d > 3 && d < 21) return "th";
      switch (d % 10) {
        case 1:
          return "st";
        case 2:
          return "nd";
        case 3:
          return "rd";
        default:
          return "th";
      }
    };

    return `${dayName}, ${day}${getSuffix(day)} ${month} ${year}`;
  };

  const getDay = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString("en-US", { weekday: "long" });
  };

  let ImgSrc;
  switch (weather?.weather?.[0]?.main?.toLowerCase()) {
    case "clear":
      ImgSrc = clearImg;
      break;
    case "clouds":
      ImgSrc = cloudImg;
      break;
    case "rain":
      ImgSrc = rainImg;
      break;
    case "thunderstorm":
      ImgSrc = thunderstormImg;
      break;
    case "drizzle":
      ImgSrc = drizzleImg;
      break;
    case "snow":
      ImgSrc = snowImg;
      break;
    case "mist":
      ImgSrc = mistImg;
      break;
    case "smoke":
      ImgSrc = smokeImg;
      break;
    case "haze":
      ImgSrc = hazeImg;
      break;
    case "dust":
      ImgSrc = dustImg;
      break;
    case "fog":
      ImgSrc = fogImg;
      break;
    case "sand":
      ImgSrc = sandImg;
      break;
    case "tornado":
      ImgSrc = tornadoImg;
      break;

    default:
      break;
  }

  const weatherImages = {
    clear: clearImg,
    clouds: cloudImg,
    rain: rainImg,
    thunderstorm: thunderstormImg,
    drizzle: drizzleImg,
    snow: snowImg,
    mist: mistImg,
    smoke: smokeImg,
    haze: hazeImg,
    dust: dustImg,
    fog: fogImg,
    sand: sandImg,
    tornado: tornadoImg,
  };

  const fetchWeather = async () => {
    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`,
      );
      const data = await res.json();
      if (data.cod === 200) {
        setWeather(data);
      } else {
        setError(data?.message);
      }
    } catch (error) {
      console.log("error", error);
    }
  };

  const fetch5DayForecast = async () => {
    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}&units=metric`,
      );
      const data = await res.json();
      if (data.cod === "200") {
        setFiveDayData(data);
      } else {
        setError(data?.message);
      }
    } catch (error) {}
  };

  useEffect(() => {
    fetchWeather();
    fetch5DayForecast();
  }, []);

  return (
    <ScrollView style={styles.weatherContainer}>
      {error ? (
        <View style={styles.errorWrapper}>
          <Image source={notFoundGif} style={{ width: 150, height: 150 }} />
          <Text style={styles.error}>{error}</Text>
        </View>
      ) : weather || fiveDayData ? (
        <>
          <View style={styles.cityWrapper}>
            <Ionicons name="location-outline" size={20} color="#ddb130" />
            <Text style={styles.city}>{weather?.name}</Text>
          </View>
          <Text style={styles.date}>{formatDate(date)}</Text>

          <View style={styles.imgWrapper}>
            <Image source={ImgSrc} style={{ width: 130, height: 130 }} />
          </View>

          <View style={styles.tempWrapper}>
            <Text style={styles.temp}>{Math.ceil(weather?.main?.temp)}°C</Text>
            <Text style={styles.description}>
              {weather?.weather?.[0]?.main}
            </Text>
          </View>

          {/* ==== More Info ==== */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={[styles.moreInfoWrapper, { flexGrow: 0 }]}
            contentContainerStyle={styles.scrollContent}
          >
            <View style={styles.weatherInfo}>
              <View style={styles.titleWrapper}>
                <Ionicons
                  name="thermometer-outline"
                  size={20}
                  color={"#a6a6a6"}
                />
                {/* <Text style={styles.title}>Feels Like</Text> */}
              </View>
              <Text style={styles.desc}>
                {weather?.main?.feels_like ?? "-"}°C
              </Text>
            </View>
            <View style={styles.weatherInfo}>
              <View style={styles.titleWrapper}>
                <Svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 20"
                  fill="none"
                  stroke="#a6a6a6"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <path d="M3 8h13a3 3 0 1 0-3-3" />
                  <path d="M2 12h15a3 3 0 1 1-3 3" />
                  <path d="M4 16h9a3 3 0 1 0-3 3" />
                </Svg>
                {/* <Text style={styles.title}>Wind Speed</Text> */}
              </View>
              <Text style={styles.desc}>
                {weather?.wind?.speed ?? "-"} Km/hr
              </Text>
            </View>
            <View style={styles.weatherInfo}>
              <View style={styles.titleWrapper}>
                <Svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#a6a6a6"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <path d="M12 2C12 2 6 10 6 14a6 6 0 0 0 12 0c0-4-6-12-6-12z" />
                </Svg>
                {/* <Text style={styles.title}>Humidity</Text> */}
              </View>
              <Text style={styles.desc}>{weather?.main?.humidity ?? "-"}%</Text>
            </View>
            <View style={styles.weatherInfo}>
              <View style={styles.titleWrapper}>
                <Ionicons name="eye-outline" size={20} color={"#a6a6a6"} />
                {/* <Text style={styles.title}>Visibility</Text> */}
              </View>
              <Text style={styles.desc}>{weather?.visibility ?? "-"} m</Text>
            </View>
          </ScrollView>

          {/* ===== 10 days forecast ===== */}
          <Text style={{ color: "#a8a8a8", marginTop: 30, fontSize: 18 }}>
            5 Days Forecast
          </Text>
          {dailyData ? (
            <FlatList
              data={dailyData || []}
              horizontal
              showsHorizontalScrollIndicator={false}
              style={styles.fiveDayWrapper}
              keyExtractor={(item, index) => index.toString()}
              renderItem={({ item }) => {
                const condition = item?.weather?.[0]?.main?.toLowerCase();
                const ImgSrc = weatherImages[condition] || clearImg;
                const day = item?.dt_txt?.split(" ")?.[0];
                return (
                  <View style={styles.fiveDayInfo}>
                    <Text style={{ color: "#9a9af7" }}>
                      {getDay(day)?.split("")?.splice(0, 3)}
                    </Text>
                    <Image
                      source={ImgSrc}
                      style={{ width: 30, height: 30, marginVertical: 10 }}
                    />
                    <Text style={styles.desc}>
                      {item?.main?.temp ? Math.round(item.main.temp) : "-"}°C
                    </Text>
                  </View>
                );
              }}
            />
          ) : (
            <Text style={{ color: "#fff" }}>Loading...</Text>
          )}
        </>
      ) : (
        <View style={styles.loading}>
          <Image source={weatherGif} style={{ width: 150, height: 150 }} />
          <Text style={{ color: "#fff" }}>Loading...</Text>
        </View>
      )}
    </ScrollView>
  );
};

export default WeatherScreen;

const styles = StyleSheet.create({
  weatherContainer: {
    // flex: 1,
    padding: 20,
    backgroundColor: "#191934",
    height: "100%",
    // justifyContent: "space-between",
  },

  cityWrapper: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 5,
    width: "100%",
    marginTop: 20,
  },
  city: { fontSize: 20, color: "#ffffff" },

  date: { textAlign: "center", color: "#8888d4", marginTop: 10, fontSize: 12 },

  imgWrapper: {
    justifyContent: "center",
    alignItems: "center",
    gap: 5,
    width: "100%",
    marginTop: 50,
  },

  tempWrapper: {
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    gap: 5,
    width: "100%",
    marginTop: 10,
  },
  temp: { fontSize: 50, color: "#ddb130" },
  description: { color: "#ffffff", fontSize: 16, textTransform: "capitalize" },

  feels_like: { color: "#7a7abf" },
  loading: {
    color: "#cdcdcd",
    flex: 1,
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
  },
  errorWrapper: {
    flex: 1,
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
  },
  error: {
    color: "#ffffff",
    textTransform: "capitalize",
  },

  moreInfoWrapper: {
    width: "100%",
    marginTop: 50,
    backgroundColor: "#7a7abf55",
    borderRadius: 20,
    paddingVertical: 15,
  },
  scrollContent: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    gap: 30,
    justifyContent: "space-between",
    paddingHorizontal: 15,
  },
  weatherInfo: {
    alignItems: "center",
    flexDirection: "column",
    gap: 10,
  },
  fiveDayWrapper: {
    width: "100%",
    flexGrow: 0,
    marginTop: 10,
    borderRadius: 20,
    padding: 10,
  },
  fiveDayInfo: {
    backgroundColor: "#12121255",
    flexDirection: "column",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 5,
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 20,
    height: "fit-content",
    marginRight: 15,
    boxShadow: "0px 5px 10px #4a1ec5d2",
    borderColor: "#b4a6dbd2",
    borderWidth: 1,
  },
  titleWrapper: {
    flexDirection: "row",
    justifyContent: "flex-start",
    alignItems: "center",
    gap: 5,
  },
  title: {
    color: "#a6a6a6",
    textTransform: "capitalize",
    fontWeight: 500,
  },
  desc: {
    color: "#fff",
  },
});
