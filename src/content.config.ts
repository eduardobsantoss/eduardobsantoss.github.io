import { defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';

// Pratos: um arquivo .md por prato, com página de "modo de preparo".
const pratos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pratos' }),
  schema: ({ image }) =>
    z.object({
      num: z.number(),
      titulo: z.string(),
      coluna: z.string(), // ano ou "sob consulta"
      resumo: z.string(),
      acompanha: z.array(z.string()),
      serve: z.string(),
      link: z.string().url().optional(),
      repo: z.string().url().optional(),
      telas: z.array(z.object({ src: image(), alt: z.string() })).default([]),
    }),
});

// Lanches e porções: itens menores, sem página própria.
const lanches = defineCollection({
  loader: file('./src/data/lanches.json'),
  schema: z.object({
    num: z.number(),
    titulo: z.string(),
    ano: z.string(),
    resumo: z.string(),
    link: z.string().url().optional(),
  }),
});

const porcoes = defineCollection({
  loader: file('./src/data/porcoes.json'),
  schema: z.object({
    titulo: z.string(),
    resumo: z.string(),
  }),
});

export const collections = { pratos, lanches, porcoes };
