import { TextField } from "@mui/material";

export default function SearchBar({ setSearch }) {
  return (
    <TextField
      fullWidth
      label="Search Cryptocurrency"
      onChange={(e) => setSearch(e.target.value)}
      sx={{ my: 3 }}
    />
  );
}
