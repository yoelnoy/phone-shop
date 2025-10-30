import { useState } from "react";
import { TextField } from "@mui/material";

interface Props {
  onSearch?: (value: string) => void;
}

const SearchBar = ({ onSearch }: Props) => {
  const [term, setTerm] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setTerm(value);
    onSearch?.(value);
  };

  return (
    <TextField
      fullWidth
      size="small"
      placeholder="Search phones..."
      variant="outlined"
      value={term}
      onChange={handleChange}
    />
  );
};

export default SearchBar;
