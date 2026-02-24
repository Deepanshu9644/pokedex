import { useState } from "react";
import {
  Alert,
  Box,
  Button,
  Container,
  Divider,
  Paper,
  TextField,
  Typography,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import { api } from "@/utils/trpc";
import { PokemonRow } from "@/components/PokemonRow";
import { Navigation } from "@/components/Navigation";

export default function Part1Page() {
  const [input, setInput] = useState("");
  const [searchName, setSearchName] = useState("");

  const { data, isLoading, error } = api.pokemon.getOne.useQuery(
    { name: searchName },
    {
      enabled: !!searchName,
      retry: false,
      staleTime: 60_000,
    }
  );

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;
    // Capitalize first letter to match DB (e.g. "bulbasaur" → "Bulbasaur")
    setSearchName(trimmed.charAt(0).toUpperCase() + trimmed.slice(1).toLowerCase());
  };

  return (
    <>
      <Navigation />
      <Container maxWidth="md" sx={{ py: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 800, mb: 0.5 }}>
          Part 1 — Single Pokémon
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
          Look up a Pokémon by name using a tRPC query.
        </Typography>

        <Paper
          component="form"
          onSubmit={handleSearch}
          elevation={2}
          sx={{ p: 3, borderRadius: 3, mb: 3 }}
        >
          <Typography variant="subtitle2" sx={{ mb: 1.5, fontWeight: 600 }}>
            Enter a Pokémon name
          </Typography>
          <Box sx={{ display: "flex", gap: 1.5 }}>
            <TextField
              fullWidth
              size="small"
              placeholder="e.g. Pikachu, Bulbasaur, Mewtwo..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              variant="outlined"
            />
            <Button
              type="submit"
              variant="contained"
              startIcon={<SearchIcon />}
              //disabled={/*isLoading}*/
              disabled={isLoading && searchName === input}
              sx={{ whiteSpace: "nowrap", px: 3 }}
            >
              Search
            </Button>
          </Box>

          {/* Quick suggestions */}
          <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap", mt: 1.5 }}>
            <Typography variant="caption" color="text.secondary" sx={{ alignSelf: "center" }}>
              Try:
            </Typography>
            {["Pikachu", "Charizard", "Mewtwo", "Gengar", "Eevee"].map((name) => (
              <Typography
                key={name}
                variant="caption"
                sx={{
                  cursor: "pointer",
                  color: "primary.main",
                  "&:hover": { textDecoration: "underline" },
                }}
                onClick={() => {
                  setInput(name);
                  setSearchName(name);
                }}
              >
                {name}
              </Typography>
            ))}
          </Box>
        </Paper>

        {error && (
          <Alert severity="error" sx={{ mb: 2, borderRadius: 2 }}>
            {error.message}
          </Alert>
        )}

        {isLoading && (
          <Typography color="text.secondary" sx={{ textAlign: "center", py: 4 }}>
            Searching...
          </Typography>
        )}

        {data && (
          <Box>
            <Divider sx={{ mb: 2 }}>
              <Typography variant="caption" color="text.secondary">
                Result
              </Typography>
            </Divider>
            <PokemonRow pokemon={data} />

            <Paper
              elevation={0}
              sx={{ mt: 2, p: 2, borderRadius: 2, bgcolor: "grey.50", fontFamily: "monospace", fontSize: "0.8rem" }}
            >
              <Typography variant="caption" display="block" sx={{ fontWeight: 700, mb: 0.5, color: "text.secondary" }}>
                API Response:
              </Typography>
              <pre style={{ margin: 0, overflow: "auto" }}>
                {JSON.stringify(data, null, 2)}
              </pre>
            </Paper>
          </Box>
        )}
      </Container>
    </>
  );
}
