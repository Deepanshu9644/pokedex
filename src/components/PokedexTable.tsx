import { Box, Stack, Typography } from "@mui/material";
import CatchingPokemonIcon from "@mui/icons-material/CatchingPokemon";
import { PokemonRow, type PokemonData } from "./PokemonRow";

type PokedexTableProps = {
  pokemon: PokemonData[];
  loading?: boolean;
};

export function PokedexTable({ pokemon, loading }: PokedexTableProps) {
  if (loading) {
    return (
      <Box sx={{ textAlign: "center", py: 6, color: "text.secondary" }}>
        <CatchingPokemonIcon
          sx={{ fontSize: 48, animation: "spin 1s linear infinite", "@keyframes spin": { "0%": { transform: "rotate(0deg)" }, "100%": { transform: "rotate(360deg)" } } }}
        />
        <Typography variant="body2" sx={{ mt: 1 }}>Loading Pokémon...</Typography>
      </Box>
    );
  }

  if (pokemon.length === 0) {
    return (
      <Box sx={{ textAlign: "center", py: 6, color: "text.secondary" }}>
        <CatchingPokemonIcon sx={{ fontSize: 48, opacity: 0.3 }} />
        <Typography variant="body1" sx={{ mt: 1 }}>No Pokémon found</Typography>
      </Box>
    );
  }

  return (
    <Stack spacing={1.5}>
      {pokemon.map((p) => (
        <PokemonRow key={p.id} pokemon={p} />
      ))}
    </Stack>
  );
}
