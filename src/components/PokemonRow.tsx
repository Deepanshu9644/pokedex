import {
  Avatar,
  Box,
  Chip,
  Paper,
  Typography,
} from "@mui/material";
import { getTypeColor } from "@/utils/typeColors";

export type PokemonData = {
  id: number;
  name: string;
  types: string[];
  sprite: string;
};

type PokemonRowProps = {
  pokemon: PokemonData;
};

export function PokemonRow({ pokemon }: PokemonRowProps) {
  return (
    <Paper
      elevation={1}
      sx={{
        display: "flex",
        alignItems: "center",
        gap: 2,
        px: 2,
        py: 1.5,
        borderRadius: 2,
        transition: "box-shadow 0.2s",
        "&:hover": { boxShadow: 4 },
      }}
    >
      {/* Pokédex Number */}
      <Typography
        variant="caption"
        sx={{
          color: "text.secondary",
          fontWeight: "bold",
          minWidth: 36,
          fontFamily: "monospace",
        }}
      >
        #{String(pokemon.id).padStart(3, "0")}
      </Typography>

      {/* Sprite */}
      <Avatar
        src={pokemon.sprite}
        alt={pokemon.name}
        variant="square"
        sx={{ width: 56, height: 56, imageRendering: "pixelated" }}
      />

      {/* Name */}
      <Typography
        variant="subtitle1"
        sx={{ fontWeight: 600, flex: 1, textTransform: "capitalize" }}
      >
        {pokemon.name}
      </Typography>

      {/* Types */}
      <Box sx={{ display: "flex", gap: 0.75, flexWrap: "wrap", justifyContent: "flex-end" }}>
        {pokemon.types.map((type) => (
          <Chip
            key={type}
            label={type}
            size="small"
            sx={{
              backgroundColor: getTypeColor(type),
              color: "#fff",
              fontWeight: 600,
              fontSize: "0.7rem",
              textTransform: "capitalize",
              letterSpacing: 0.5,
            }}
          />
        ))}
      </Box>
    </Paper>
  );
}
