import { useEffect, useState } from "react";
import {
  Container,
  Typography,
  CircularProgress,
  Box
} from "@mui/material";

import { fetchCoins } from "../api/cryptoApi";
import CryptoTable from "../components/CryptoTable";
import SearchBar from "../components/SearchBar";
import ThemeToggle from "../components/ThemeToggle";
import Filters from "../components/Filters";

export default function Home({ darkMode, setDarkMode }) {
  // DATA
  const [coins, setCoins] = useState([]);
  const [loading, setLoading] = useState(true);

  // SEARCH & FILTER STATES
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("marketCap");
  const [priceRange, setPriceRange] = useState("all");

  // FETCH COINS
  useEffect(() => {
    fetchCoins()
      .then((data) => {
        setCoins(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  // SEARCH → FILTER → SORT PIPELINE
  const processedCoins = coins
    // SEARCH
    .filter((coin) =>
      coin.name.toLowerCase().includes(search.toLowerCase())
    )

    // PRICE RANGE FILTER
    .filter((coin) => {
      if (priceRange === "under1") return coin.current_price < 1;
      if (priceRange === "1to100")
        return coin.current_price >= 1 && coin.current_price <= 100;
      if (priceRange === "100to10k")
        return coin.current_price > 100 && coin.current_price <= 10000;
      if (priceRange === "above10k")
        return coin.current_price > 10000;
      return true;
    })

    // SORTING
    .sort((a, b) => {
      if (sort === "priceHigh") return b.current_price - a.current_price;
      if (sort === "priceLow") return a.current_price - b.current_price;
      if (sort === "gainers")
        return b.price_change_percentage_24h - a.price_change_percentage_24h;
      if (sort === "losers")
        return a.price_change_percentage_24h - b.price_change_percentage_24h;
      return b.market_cap - a.market_cap;
    });

  return (
    <Container sx={{ mt: 4 }}>
      {/* HEADER */}
      <Box display="flex" justifyContent="space-between" alignItems="center">
        <Typography variant="h4" fontWeight="bold">
          📊 CryptoTrack
        </Typography>
        <ThemeToggle darkMode={darkMode} setDarkMode={setDarkMode} />
      </Box>

      {/* SEARCH */}
      <SearchBar setSearch={setSearch} />

      {/* FILTERS */}
      <Filters
        sort={sort}
        setSort={setSort}
        priceRange={priceRange}
        setPriceRange={setPriceRange}
      />

      {/* DATA */}
      {loading ? (
        <CircularProgress />
      ) : (
        <CryptoTable coins={processedCoins} />
      )}
    </Container>
  );
}
