import { Box, Chip, Skeleton, Typography } from "@mui/material";
import { getTypeColor } from "@/utils/typeColors";

export type PokemonTypeSelectionProps = {
  selectedType: string | undefined;
  selectType: (type: string | undefined) => void;
  availableTypes: string[];
  loading?: boolean;
};

export function PokemonTypeSelection({
  selectedType,
  selectType,
  availableTypes,
  loading,
}: PokemonTypeSelectionProps) {
  return (
    <Box>
      <Typography variant="overline" sx={{ color: "text.secondary", letterSpacing: 1.5 }}>
        Filter by Type
      </Typography>
      <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, mt: 0.5 }}>
        {/* All / Reset chip */}
        <Chip
          label="All"
          onClick={() => selectType(undefined)}
          variant={selectedType === undefined ? "filled" : "outlined"}
          sx={{
            fontWeight: 600,
            ...(selectedType === undefined && {
              backgroundColor: "#37474F",
              color: "#fff",
              "&:hover": { backgroundColor: "#546E7A" },
            }),
          }}
        />

        {loading
          ? Array.from({ length: 8 }).map((_, i) => (
              <Skeleton key={i} variant="rounded" width={72} height={32} />
            ))
          : availableTypes.map((type) => {
              const isSelected = selectedType === type;
              const color = getTypeColor(type);
              return (
                <Chip
                  key={type}
                  label={type}
                  onClick={() => selectType(isSelected ? undefined : type)}
                  variant={isSelected ? "filled" : "outlined"}
                  sx={{
                    textTransform: "capitalize",
                    fontWeight: 600,
                    borderColor: color,
                    color: isSelected ? "#fff" : color,
                    ...(isSelected && { backgroundColor: color }),
                    "&:hover": {
                      backgroundColor: color,
                      color: "#fff",
                    },
                  }}
                />
              );
            })}
      </Box>
    </Box>
  );
}
