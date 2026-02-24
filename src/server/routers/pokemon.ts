import { z } from "zod";
import { createTRPCRouter, publicProcedure } from "../trpc";
import { TRPCError } from "@trpc/server";

// Helper to format a pokemon from DB to API response shape
const formatPokemon = (pokemon: {
  id: number;
  name: string;
  sprite: string;
  types: { type: string }[];
}) => ({
  id: pokemon.id,
  name: pokemon.name,
  types: pokemon.types.map((t) => t.type),
  sprite: pokemon.sprite,
});

export const pokemonRouter = createTRPCRouter({
  // Part 1: Get a single pokemon by name
  getOne: publicProcedure
    .input(z.object({ name: z.string().min(1) }))
    .query(async ({ ctx, input }) => {
      const pokemon = await ctx.db.pokemon.findUnique({
        where: { name: input.name },
        include: { types: true },
      });

      if (!pokemon) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: `Pokemon "${input.name}" not found`,
        });
      }

      return formatPokemon(pokemon);
    }),

  // Part 2: Get multiple pokemon by array of names
  getMany: publicProcedure
    .input(z.object({ names: z.array(z.string().min(1)).min(1) }))
    .query(async ({ ctx, input }) => {
      const pokemonList = await ctx.db.pokemon.findMany({
        where: {
          name: { in: input.names },
        },
        include: { types: true },
        orderBy: { id: "asc" },
      });

      return pokemonList.map(formatPokemon);
    }),

  // Part 3: Get all pokemon, optionally filtered by type (with pagination)
  getAll: publicProcedure
    .input(
      z.object({
        type: z.string().optional(),
        page: z.number().int().min(1).default(1),
        pageSize: z.number().int().min(1).max(50).default(12),
      })
    )
    .query(async ({ ctx, input }) => {
      const { type, page, pageSize } = input;
      const skip = (page - 1) * pageSize;

      const where = type
        ? { types: { some: { type } } }
        : {};

      const [pokemonList, total] = await ctx.db.$transaction([
        ctx.db.pokemon.findMany({
          where,
          include: { types: true },
          orderBy: { id: "asc" },
          skip,
          take: pageSize,
        }),
        ctx.db.pokemon.count({ where }),
      ]);

      return {
        pokemon: pokemonList.map(formatPokemon),
        total,
        page,
        pageSize,
        totalPages: Math.ceil(total / pageSize),
      };
    }),

  // Get all unique types for filter dropdown
  getAllTypes: publicProcedure.query(async ({ ctx }) => {
    const types = await ctx.db.pokemonType.findMany({
      select: { type: true },
      distinct: ["type"],
      orderBy: { type: "asc" },
    });
    return types.map((t) => t.type);
  }),

  // Search all pokemon by name for autocomplete
  search: publicProcedure
    .input(z.object({ query: z.string() }))
    .query(async ({ ctx, input }) => {
      const results = await ctx.db.pokemon.findMany({
        where: {
          name: { contains: input.query },
        },
        select: { name: true },
        orderBy: { id: "asc" },
        take: 10,
      });
      return results.map((r) => r.name);
    }),
});
