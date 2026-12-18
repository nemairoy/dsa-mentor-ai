# Interactive 3D walkthroughs

Open a public lesson such as [Binary Search](https://dsamentor-ai.vercel.app/topics/searching/binary-search#visualization) or browse the signed-in gallery at `/visualizations`. The gallery includes each roadmap lesson. Original links such as `/visualizations/bubble-sort` resolve to their current lessons.

The curriculum includes 237 topic examples across 37 chapters. Chapter introductions, practice, interview questions and revision pages reuse selected examples with different study prompts. The scenes show selected decisions and state changes in a worked example. The player does not execute the learner's code.

## Using the player

Drag across the scene to change the view. Use the zoom and reset controls to examine a detail. The timeline and **All steps** jump to any state. Play advances at the chosen speed and pauses on the final step. Expand opens a larger view and Escape closes it.

With focus on the player, use Left and Right to step, Home and End to jump, and Space to play or pause. The scene also has a text description. Reduced motion skips movement between states. The printed lesson includes the numbered explanations.

## Authoring a lesson

Edit the lesson in `content/<chapter>/<lesson>.md` and update its chapter metadata. Keep the chapter and lesson slugs consistent with `content/roadmap.json`. Put each explanation and its scene on one line under the worked example heading.

```markdown
## Worked example

1. Search for 7 in a sorted array. <!--3d row *2 *5 *7-->
2. Index 1 contains 5. Discard everything through that index. <!--3d row ~2 ~5 *7-->
3. The only remaining value is 7. Return index 2. <!--3d row ~2 ~5 +7-->
```

- Use at least three consecutive steps. Keep one layout throughout the example.
- Choose `row` for zero-based positions, `row1` for one-based positions, `bars` for numeric heights, `stack` for bottom-to-top items or `grid` for row-major boards.
- Use `chain` for pointers, `tree` for level-order nodes, `graph` for undirected edges and `directed` for arrows. A middle dot `·` marks a vacant slot.
- Separate labels with spaces. Each frame accepts up to 16 nodes. Prefix a label with `*` to focus it, `+` to confirm it or `~` to exclude it.
- Chains and trees connect automatically. An explicit edge list overrides automatic links. In `directed A B C@01:4,12:-2`, A points to B with weight 4 and B points to C with weight −2. Edge endpoints are zero-based hexadecimal indices. Use a bare `@` for no links.
- Keep any fenced Python examples identical to the chapter metadata. Run the example and check its answer before publishing.

Run `npm run content:generate` from the repository root to refresh the AI map, animation map and search index. This leaves the authored lessons, roadmap and chapter metadata intact. Run `npm run validate:content` to verify the generated files and exercise the parser and algorithm examples. CI runs the same checks.

## Rendering and retrieval

The content repository parses the scene comments into frames. The client computes 3D vertices, projects them into SVG using the camera angles and interpolates matching items between frames. The lesson page, gallery and AI links use the same frames. Only signed-in views report usage. The web repository, search generator and Python document loader strip scene comments while preserving the explanations.
