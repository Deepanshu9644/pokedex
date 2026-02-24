# Pokédex Assignment

A full-stack Pokédex app built with **Next.js**, **tRPC**, **Prisma + SQLite**, and **Material UI**.

## Tech Stack

- **TypeScript** — end-to-end type safety
- **Next.js 14** — React framework with pages router
- **Prisma + SQLite** — ORM with local SQL database (swap for PostgreSQL/PlanetScale for production)
- **tRPC + React Query** — type-safe API calls with caching
- **Material UI v5** — component library

---

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Set up the database

```bash
# Push schema to SQLite
npx prisma db push

# Seed with 44 Pokémon
npm run db:seed
```

### 3. Start dev server

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000)

---

## Routes

| Route | Part | Description |
|-------|------|-------------|
| `/` | Part 1 | Search a single Pokémon by name |
| `/part2` | Part 2 | Fetch an array of Pokémon by name |
| `/part3` | Part 3 | Browse all Pokémon with type filtering & pagination |

---

## tRPC API Routes

All routes are under `api.pokemon.*`:

### `getOne({ name: string })`
Returns a single Pokémon by name.
```ts
{ id: 1, name: "Bulbasaur", types: ["grass", "poison"], sprite: "..." }
```

### `getMany({ names: string[] })`
Returns an array of Pokémon by their names.
```ts
[{ id: 1, name: "Bulbasaur", ... }, { id: 4, name: "Charmander", ... }]
```

### `getAll({ type?: string, page?: number, pageSize?: number })`
Returns paginated Pokémon, optionally filtered by type.
```ts
{ pokemon: [...], total: 44, page: 1, pageSize: 12, totalPages: 4 }
```

### `getAllTypes()`
Returns all unique Pokémon types in the database.

### `search({ query: string })`
Returns up to 10 Pokémon names matching the query (for autocomplete).

---

## DB Schema

```prisma
model Pokemon {
  id     Int           @id
  name   String        @unique
  sprite String
  types  PokemonType[]
}

model PokemonType {
  id        Int     @id @default(autoincrement())
  type      String
  pokemon   Pokemon @relation(...)
  pokemonId Int
}
```

---

## Components

| Component | Props | Description |
|-----------|-------|-------------|
| `<PokemonRow />` | `pokemon: PokemonData` | Single row with sprite, id, name, type chips |
| `<PokedexTable />` | `pokemon: PokemonData[]` | List of PokemonRows with empty/loading states |
| `<PokemonTypeSelection />` | `selectedType`, `selectType`, `availableTypes` | Type filter chips |
| `<FilterablePokedexTable />` | — | Combines type filter + table + pagination |

---

## Bonus Features

- ✅ **Pagination** — `getAll` supports page/pageSize with `keepPreviousData`
- ✅ **Caching** — tRPC queries use `staleTime` (React Query cache)
- ✅ **Responsive UI** — MUI Container + flexible layouts
- ✅ **DB Indexes** — on `type` and `pokemonId` in PokemonType
- ✅ **Type safety** — end-to-end TypeScript via tRPC + Zod validation

---

## Deployment

For Vercel + PlanetScale:

1. Change `datasource db` in `prisma/schema.prisma` to `mysql` and update `DATABASE_URL`
2. Push to GitHub → import to Vercel
3. Add `DATABASE_URL` as environment variable in Vercel

```prisma
datasource db {
  provider     = "mysql"
  url          = env("DATABASE_URL")
  relationMode = "prisma"
}
```
