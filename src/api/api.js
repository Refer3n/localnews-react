import axios from "axios";

export const getNews = async (cityName = null, page = 0, limit = 10) => {
  try {
    const baseUrl = import.meta.env.VITE_API_URL;

    const res = await axios.get(`${baseUrl}/api/news`, {
      params: { page, limit, cityName },
    });

    return res.data;
  } catch (error) {
    console.error("Error fetching news:", error);
    return null;
  }
};
