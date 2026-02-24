import { useState } from "react";
import {
  Alert,
  Box,
  Button,
  Chip,
  Container,
  Divider,
  Paper,
  TextField,
  Typography,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import AddIcon from "@mui/icons-material/Add";
import { api } from "@/utils/trpc";
import { PokedexTable } from "@/components/PokedexTable";
import { Navigation } from "@/components/Navigation";

const capitalize = (s: string) =>
  s.charAt(0).toUpperCase() + s.slice(1).toLowerCase();

export default function Part2Page() {
  const [input, setInput] = useState("");
  const [names, setNames] = useState<string[]>([]);
  const [searchNames, setSearchNames] = useState<string[]>([]);

  const addName = () => {
    const trimmed = input.trim();
    if (!trimmed) return;
    const formatted = capitalize(trimmed);
    if (!names.includes(formatted)) {
      setNames((prev) => [...prev, formatted]);
    }
    setInput("");
  };

  const removeName = (name: string) => {
    setNames((prev) => prev.filter((n) => n !== name));
  };

  const handleSearch = () => {
    if (names.length === 0) return;
    setSearchNames([...names]);
  };

  const { data, isFetching, error } = api.pokemon.getMany.useQuery(
  { names: searchNames },
  {
    enabled: searchNames.length > 0,
    retry: false,
    staleTime: 60_000,
  }
);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addName();
    }
  };

  const PRESETS = ["Bulbasaur", "Charmander", "Squirtle", "Pikachu", "Mewtwo"];

  return (
    <>
      <Navigation />
      <Container maxWidth="md" sx={{ py: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 800, mb: 0.5 }}>
          Part 2 — Multiple Pokémon
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
          Fetch an array of Pokémon at once using a tRPC query.
        </Typography>

        <Paper elevation={2} sx={{ p: 3, borderRadius: 3, mb: 3 }}>
          <Typography variant="subtitle2" sx={{ mb: 1.5, fontWeight: 600 }}>
            Add Pokémon to your list
          </Typography>

          <Box sx={{ display: "flex", gap: 1.5 }}>
            <TextField
              fullWidth
              size="small"
              placeholder="e.g. Charizard..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
            />
            <Button
              variant="outlined"
              startIcon={<AddIcon />}
              onClick={addName}
              disabled={!input.trim()}
              sx={{ whiteSpace: "nowrap" }}
            >
              Add
            </Button>
          </Box>

          <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap", mt: 1.5 }}>
            <Typography variant="caption" color="text.secondary" sx={{ alignSelf: "center" }}>
              Preset:
            </Typography>
            <Button
              size="small"
              variant="text"
              sx={{ fontSize: "0.75rem", py: 0 }}
              onClick={() => {
                setNames(PRESETS);
                setSearchNames(PRESETS);
              }}
            >
              Load Gen 1 Starters + Pikachu + Mewtwo
            </Button>
          </Box>

          {names.length > 0 && (
            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.75, mt: 2 }}>
              {names.map((name) => (
                <Chip
                  key={name}
                  label={name}
                  onDelete={() => removeName(name)}
                  size="small"
                  color="primary"
                  variant="outlined"
                />
              ))}
            </Box>
          )}

          <Button
            variant="contained"
            startIcon={<SearchIcon />}
            onClick={handleSearch}
            disabled={names.length === 0}
            sx={{ mt: 2 }}
          >
            Fetch {names.length > 0 ? `${names.length} Pokémon` : "Pokémon"}
          </Button>
        </Paper>

        {error && (
          <Alert severity="error" sx={{ mb: 2, borderRadius: 2 }}>
            {error.message}
          </Alert>
        )}

        {(data || isFetching) && (
  <Box>
    <Divider sx={{ mb: 2 }}>
      <Typography variant="caption" color="text.secondary">
        {data ? `${data.length} Results` : "Loading..."}
      </Typography>
    </Divider>
    <PokedexTable pokemon={data ?? []} loading={isFetching} />
  </Box>
)}
      </Container>
    </>
  );
}
