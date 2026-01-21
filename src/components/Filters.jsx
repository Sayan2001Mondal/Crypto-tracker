import {
  Box,
  FormControl,
  InputLabel,
  Select,
  MenuItem
} from "@mui/material";

export default function Filters({ sort, setSort, priceRange, setPriceRange }) {
  return (
    <Box sx={{ display: "flex", gap: 2, my: 2 }}>
      
      {/* SORT FILTER */}
      <FormControl fullWidth>
        <InputLabel>Sort By</InputLabel>
        <Select
          value={sort}
          label="Sort By"
          onChange={(e) => setSort(e.target.value)}
        >
          <MenuItem value="marketCap">Market Cap</MenuItem>
          <MenuItem value="priceHigh">Price: High → Low</MenuItem>
          <MenuItem value="priceLow">Price: Low → High</MenuItem>
          <MenuItem value="gainers">Top Gainers (24h)</MenuItem>
          <MenuItem value="losers">Top Losers (24h)</MenuItem>
        </Select>
      </FormControl>

      {/* PRICE RANGE */}
      <FormControl fullWidth>
        <InputLabel>Price Range</InputLabel>
        <Select
          value={priceRange}
          label="Price Range"
          onChange={(e) => setPriceRange(e.target.value)}
        >
          <MenuItem value="all">All</MenuItem>
          <MenuItem value="under1">Under $1</MenuItem>
          <MenuItem value="1to100">$1 – $100</MenuItem>
          <MenuItem value="100to10k">$100 – $10,000</MenuItem>
          <MenuItem value="above10k">Above $10,000</MenuItem>
        </Select>
      </FormControl>
    </Box>
  );
}
