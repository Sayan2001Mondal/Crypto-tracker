import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Avatar,
  Typography
} from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function CryptoTable({ coins }) {
  const navigate = useNavigate();

  return (
    <TableContainer component={Paper}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Coin</TableCell>
            <TableCell>Price</TableCell>
            <TableCell>24h</TableCell>
            <TableCell>Market Cap</TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {coins.map((coin) => (
            <TableRow
              key={coin.id}
              hover
              sx={{ cursor: "pointer" }}
              onClick={() => navigate(`/coin/${coin.id}`)}
            >
              <TableCell>
                <Avatar src={coin.image} sx={{ mr: 1 }} />
                <Typography variant="body2">
                  {coin.name} ({coin.symbol.toUpperCase()})
                </Typography>
              </TableCell>

              <TableCell>${coin.current_price}</TableCell>

              <TableCell
                sx={{
                  color:
                    coin.price_change_percentage_24h > 0
                      ? "green"
                      : "red"
                }}
              >
                {coin.price_change_percentage_24h.toFixed(2)}%
              </TableCell>

              <TableCell>
                ${coin.market_cap.toLocaleString()}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
