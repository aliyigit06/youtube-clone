import axios from "axios";

const api = axios.create({
  baseURL: "https://yt-api.p.rapidapi.com",
     headers: {
    "x-rapidapi-key": "495e1d699fmshde1c47836a418bcp104d4fjsnfb5adb65e69c",
    "x-rapidapi-host": "yt-api.p.rapidapi.com",
  },
  params: {
    geo: "TR",
    lang: "tr",
  },
});

export default api;