import {
  AppBar,
  Box,
  Container,
  Tab,
  Tabs,
  Toolbar,
  Typography,
} from "@mui/material";
import CatchingPokemonIcon from "@mui/icons-material/CatchingPokemon";
import { useRouter } from "next/router";
import Link from "next/link";

const TABS = [
  { label: "Part 1 — Single", href: "/" },
  { label: "Part 2 — Multiple", href: "/part2" },
  { label: "Part 3 — Filter", href: "/part3" },
];

export function Navigation() {
  const router = useRouter();
  const currentTab = TABS.findIndex((t) => t.href === router.pathname);

  return (
    <AppBar position="sticky" elevation={0} sx={{ borderBottom: "1px solid", borderColor: "divider" }}>
      <Container maxWidth="md">
        <Toolbar disableGutters>
          <CatchingPokemonIcon sx={{ mr: 1.5, color: "#EF5350" }} />
          <Typography variant="h6" sx={{ fontWeight: 700, flexGrow: 1, letterSpacing: -0.5 }}>
            Pokédex
          </Typography>
          <Box>
            <Tabs
              value={currentTab === -1 ? 0 : currentTab}
              textColor="inherit"
              TabIndicatorProps={{ style: { backgroundColor: "#EF5350", height: 3 } }}
            >
              {TABS.map((tab) => (
                <Tab
                  key={tab.href}
                  label={tab.label}
                  component={Link}
                  href={tab.href}
                  sx={{ textTransform: "none", fontWeight: 600, fontSize: "0.82rem" }}
                />
              ))}
            </Tabs>
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
}
