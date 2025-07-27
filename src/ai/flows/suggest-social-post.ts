'use server';

/**
 * @fileOverview A social post suggestion AI agent.
 *
 * - suggestSocialPost - A function that suggests trending hashtags and descriptions for Instagram posts.
 * - SuggestSocialPostInput - The input type for the suggestSocialPost function.
 * - SuggestSocialPostOutput - The return type for the suggestSocialPost function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestSocialPostInputSchema = z.object({
  shoeName: z.string().describe('The name of the shoe.'),
  releaseDate: z.string().describe('The release date of the shoe.'),
  photoDataUri: z
    .string()
    .describe(
      "A photo of the shoe, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type SuggestSocialPostInput = z.infer<typeof SuggestSocialPostInputSchema>;

const SuggestSocialPostOutputSchema = z.object({
  description: z.string().describe('A suggested description for the Instagram post.'),
  hashtags: z.string().describe('A list of trending hashtags for the Instagram post.'),
});
export type SuggestSocialPostOutput = z.infer<typeof SuggestSocialPostOutputSchema>;

export async function suggestSocialPost(input: SuggestSocialPostInput): Promise<SuggestSocialPostOutput> {
  return suggestSocialPostFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestSocialPostPrompt',
  input: {schema: SuggestSocialPostInputSchema},
  output: {schema: SuggestSocialPostOutputSchema},
  prompt: `You are a social media marketing expert specializing in promoting shoes on Instagram.

You will use this information to create an engaging Instagram post description and suggest trending hashtags for the post.

Shoe Name: {{{shoeName}}}
Release Date: {{{releaseDate}}}
Photo: {{media url=photoDataUri}}

Description:
Hashtags:`, // The LLM will complete this string.
});

const suggestSocialPostFlow = ai.defineFlow(
  {
    name: 'suggestSocialPostFlow',
    inputSchema: SuggestSocialPostInputSchema,
    outputSchema: SuggestSocialPostOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
