import { defineCollection, z } from "astro:content";

// Pages CMS can save dates as strings in Markdown frontmatter.
const postDate = z.union([
	z.date(),
	z.string().date().transform((date) => new Date(`${date}T00:00:00Z`)),
]);

const postsCollection = defineCollection({
	schema: z.object({
		title: z.string(),
		published: postDate,
		path: z.string().regex(/^\/(?:[^/?#]+\/)+$/).optional(),
		updated: postDate.optional(),
		draft: z.boolean().optional().default(false),
		description: z.string().optional().default(""),
		image: z.string().optional().default(""),
		tags: z.array(z.string()).optional().default([]),
		category: z.string().optional().nullable().default(""),
		lang: z.string().optional().default(""),

		/* For internal use */
		prevTitle: z.string().default(""),
		prevUrl: z.string().default(""),
		nextTitle: z.string().default(""),
		nextUrl: z.string().default(""),
	}),
});
const specCollection = defineCollection({
	schema: z.object({}),
});
export const collections = {
	posts: postsCollection,
	spec: specCollection,
};
