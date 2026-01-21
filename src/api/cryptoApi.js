import axios from "axios";

export const fetchCoins = async () => {
  const res = await axios.get(
    "https://api.coingecko.com/api/v3/coins/markets",
    {
      params: {
        vs_currency: "usd",
        order: "market_cap_desc",
        per_page: 50,
        page: 1
      }
    }
  );
  return res.data;
};

export const fetchCoinDetails = async (id) => {
  const res = await axios.get(
    `https://api.coingecko.com/api/v3/coins/${id}`
  );
  return res.data;
};

export const fetchCoinChart = async (id) => {
  const res = await axios.get(
    `https://api.coingecko.com/api/v3/coins/${id}/market_chart`,
    {
      params: {
        vs_currency: "usd",
        days: 7
      }
    }
  );
  return res.data.prices;
};
