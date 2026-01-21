import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { 
  Container, 
  Typography, 
  Avatar, 
  Box, 
  Paper, 
  Grid, 
  Chip,
  CircularProgress,
  Alert,
  Button
} from "@mui/material";
import { Line } from "react-chartjs-2";
import "chart.js/auto";

import ThemeToggle from "../components/ThemeToggle";

import {
  fetchCoinDetails,
  fetchCoinChart
} from "../api/cryptoApi";

export default function CoinDetails({ darkMode, setDarkMode }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [coin, setCoin] = useState(null);
  const [chart, setChart] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        setError(null);
        const [coinData, chartData] = await Promise.all([
          fetchCoinDetails(id),
          fetchCoinChart(id)
        ]);
        setCoin(coinData);
        setChart(chartData);
      } catch (err) {
        setError(err.message || "Failed to load coin data");
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [id]);

  if (loading) {
    return (
      <Container sx={{ mt: 4, textAlign: "center" }}>
        <CircularProgress size={60} />
        <Typography sx={{ mt: 2 }}>
          Loading coin details...
        </Typography>
      </Container>
    );
  }

  if (error) {
    return (
      <Container sx={{ mt: 4 }}>
        <Alert severity="error">{error}</Alert>
      </Container>
    );
  }

  if (!coin) return null;

  const priceChange24h =
    coin.market_data.price_change_percentage_24h || 0;
  const isPositive = priceChange24h >= 0;

  const data = {
    labels: chart.map((item) =>
      new Date(item[0]).toLocaleDateString()
    ),
    datasets: [
      {
        label: "Price (USD)",
        data: chart.map((item) => item[1]),
        borderColor: isPositive ? "#4caf50" : "#f44336",
        backgroundColor: isPositive
          ? "rgba(76, 175, 80, 0.1)"
          : "rgba(244, 67, 54, 0.1)",
        borderWidth: 2,
        fill: true,
        tension: 0.4,
        pointRadius: 0,
        pointHoverRadius: 6
      }
    ]
  };

  const options = {
    responsive: true,
    maintainAspectRatio: true,
    plugins: {
      legend: { display: false },
      tooltip: {
        mode: "index",
        intersect: false,
        callbacks: {
          label: (context) =>
            `$${context.parsed.y.toLocaleString(undefined, {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2
            })}`
        }
      }
    },
    scales: {
      y: {
        ticks: {
          callback: (value) =>
            `$${value.toLocaleString()}`
        }
      }
    }
  };

  const StatCard = ({ label, value, subtitle }) => (
    <Paper elevation={2} sx={{ p: 2, height: "100%" }}>
      <Typography variant="body2" color="text.secondary" gutterBottom>
        {label}
      </Typography>
      <Typography variant="h6" sx={{ fontWeight: 600, mb: 0.5 }}>
        {value}
      </Typography>
      {subtitle && (
        <Typography variant="caption" color="text.secondary">
          {subtitle}
        </Typography>
      )}
    </Paper>
  );

  return (
    <Container sx={{ mt: 4, mb: 4 }}>
      {/* TOP BAR */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 3
        }}
      >
        <Button
          variant="outlined"
          onClick={() => navigate("/")}
        >
          ← Back to Home
        </Button>

        <ThemeToggle
          darkMode={darkMode}
          setDarkMode={setDarkMode}
        />
      </Box>

      {/* COIN INFO */}
      <Paper elevation={3} sx={{ p: 3, mb: 3 }}>
        <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
          <Avatar
            src={coin.image.large}
            sx={{ width: 80, height: 80, mr: 2 }}
          />
          <Box>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 0.5 }}>
              <Typography variant="h4" sx={{ fontWeight: 700 }}>
                {coin.name}
              </Typography>
              <Chip
                label={coin.symbol.toUpperCase()}
                size="small"
                sx={{ fontWeight: 600 }}
              />
            </Box>
            <Typography variant="body2" color="text.secondary">
              Rank #{coin.market_cap_rank || "N/A"}
            </Typography>
          </Box>
        </Box>

        <Box sx={{ mb: 2 }}>
          <Typography variant="h3" sx={{ fontWeight: 700, mb: 0.5 }}>
            $
            {coin.market_data.current_price.usd.toLocaleString(undefined, {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2
            })}
          </Typography>
          <Chip
            label={`${isPositive ? "+" : ""}${priceChange24h.toFixed(2)}%`}
            color={isPositive ? "success" : "error"}
            size="small"
            sx={{ fontWeight: 600 }}
          />
        </Box>

        <Grid container spacing={2} sx={{ mb: 3 }}>
          <Grid item xs={12} sm={6} md={3}>
            <StatCard
              label="Market Cap"
              value={`$${(coin.market_data.market_cap.usd / 1e9).toFixed(2)}B`}
              subtitle="Total value"
            />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <StatCard
              label="24h Volume"
              value={`$${(coin.market_data.total_volume.usd / 1e9).toFixed(2)}B`}
              subtitle="Trading volume"
            />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <StatCard
              label="24h High"
              value={`$${coin.market_data.high_24h.usd.toLocaleString()}`}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <StatCard
              label="24h Low"
              value={`$${coin.market_data.low_24h.usd.toLocaleString()}`}
            />
          </Grid>
        </Grid>

        {coin.market_data.ath && (
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <StatCard
                label="All-Time High"
                value={`$${coin.market_data.ath.usd.toLocaleString()}`}
                subtitle={new Date(
                  coin.market_data.ath_date.usd
                ).toLocaleDateString()}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <StatCard
                label="All-Time Low"
                value={`$${coin.market_data.atl.usd.toLocaleString()}`}
                subtitle={new Date(
                  coin.market_data.atl_date.usd
                ).toLocaleDateString()}
              />
            </Grid>
          </Grid>
        )}
      </Paper>

      {/* CHART */}
      <Paper elevation={3} sx={{ p: 3 }}>
        <Typography variant="h5" sx={{ fontWeight: 600, mb: 2 }}>
          Price Chart (Last 7 Days)
        </Typography>
        <Box sx={{ height: 400 }}>
          <Line data={data} options={options} />
        </Box>
      </Paper>

      {/* DESCRIPTION */}
      {coin.description?.en && (
        <Paper elevation={3} sx={{ p: 3, mt: 3 }}>
          <Typography variant="h5" sx={{ fontWeight: 600, mb: 2 }}>
            About {coin.name}
          </Typography>
          <Typography
            variant="body1"
            sx={{ lineHeight: 1.7 }}
            dangerouslySetInnerHTML={{
              __html:
                coin.description.en
                  .split(". ")
                  .slice(0, 3)
                  .join(". ") + "."
            }}
          />
        </Paper>
      )}
    </Container>
  );
}
