import { useState } from "react";
import { Box, Divider, Pagination, Typography } from "@mui/material";
import { api } from "@/utils/trpc";
import { PokemonTypeSelection } from "./PokemonTypeSelection";
import { PokedexTable } from "./PokedexTable";

export function FilterablePokedexTable() {
  const [selectedType, setSelectedType] = useState<string | undefined>(undefined);
  const [page, setPage] = useState(1);

  // Reset to page 1 when type changes
  const selectType = (type: string | undefined) => {
    setSelectedType(type);
    setPage(1);
  };

  const { data: types, isLoading: typesLoading } = api.pokemon.getAllTypes.useQuery(
    undefined,
    { staleTime: 60_000 }
  );

  const { data, isLoading: pokemonLoading } = api.pokemon.getAll.useQuery(
    { type: selectedType, page, pageSize: 12 },
    { staleTime: 30_000, keepPreviousData: true }
  );

  return (
    <Box>
      <PokemonTypeSelection
        selectedType={selectedType}
        selectType={selectType}
        availableTypes={types ?? []}
        loading={typesLoading}
      />

      <Divider sx={{ my: 2.5 }} />

      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 1.5 }}>
        <Typography variant="body2" color="text.secondary">
          {data ? `${data.total} Pokémon found` : ""}
        </Typography>
        {data && data.totalPages > 1 && (
          <Typography variant="body2" color="text.secondary">
            Page {page} of {data.totalPages}
          </Typography>
        )}
      </Box>

      <PokedexTable pokemon={data?.pokemon ?? []} loading={pokemonLoading} />

      {data && data.totalPages > 1 && (
        <Box sx={{ display: "flex", justifyContent: "center", mt: 3 }}>
          <Pagination
            count={data.totalPages}
            page={page}
            onChange={(_, val) => setPage(val)}
            color="primary"
            shape="rounded"
          />
        </Box>
      )}
    </Box>
  );
}
