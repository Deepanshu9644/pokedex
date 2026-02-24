import { Container, Paper, Typography } from "@mui/material";
import { Navigation } from "@/components/Navigation";
import { FilterablePokedexTable } from "@/components/FilterablePokedexTable";

export default function Part3Page() {
  return (
    <>
      <Navigation />
      <Container maxWidth="md" sx={{ py: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 800, mb: 0.5 }}>
          Part 3 — Filterable Pokédex
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
          Browse all Pokémon and filter by type. Includes pagination and caching.
        </Typography>

        <Paper elevation={2} sx={{ p: 3, borderRadius: 3 }}>
          <FilterablePokedexTable />
        </Paper>
      </Container>
    </>
  );
}
