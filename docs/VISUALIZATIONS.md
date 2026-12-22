# Interactive 3D walkthroughs

Search the [public course outline](https://dsamentor-ai.vercel.app/topics) or open Learn in the member workspace. Each lesson includes a presentation. The former gallery redirects to Learn, and old links such as `/visualizations/bubble-sort` lead to the corresponding lesson.

The six course parts contain 27 chapters and 138 lessons. Each lesson has a main walkthrough and a second scenario, with 938 steps across both sets of examples. Use the chapter overview for a scored quiz and a retry of missed questions. Older lesson routes are mapped to active topics in `content/lesson-redirects.json`.

## Using the player

Choose English, বাংলা or हिन्दी above the scene for a short description of the concept. The browser remembers that choice across lessons. Slide titles and step explanations are in English.

The two example buttons jump to each case. Playback continues across the boundary. The camera fits each input independently. On 19 topics, **Try your input** builds slides locally for a short, validated input. **Lesson example** returns to the authored steps. Python snippets always refer to the lesson example.

Drag across the scene to change the view. Use the zoom and reset controls to examine a detail. The timeline and **All steps** jump to any state. Play advances at the chosen speed and pauses on the final step. Expand opens a larger view and Escape closes it.

With focus on the player, use Left and Right to step, Home and End to jump, and Space to play or pause. The scene also has a text description. Reduced motion skips movement between states. The printed lesson includes the numbered explanations.

## Authoring a lesson

Edit the lesson in `content/<chapter>/<lesson>.md` and update its chapter metadata. Keep the chapter and lesson slugs consistent with `content/roadmap.json`. Put each explanation and its scene on one line under the worked example heading.

```markdown
## Worked example

1. Search for 7 in a sorted array. <!--3d row *2 *5 *7-->
2. Index 1 contains 5. Discard everything through that index. <!--3d row ~2 ~5 *7-->
3. The only remaining value is 7. Return index 2. <!--3d row ~2 ~5 +7-->

## Second example

### Missing target

4. Search for 6 in the same array. <!--3d row *2 *5 *7-->
5. The midpoint holds 5. Only index 2 can still match. <!--3d row ~2 ~5 *7-->
6. Seven is too large. The interval is empty, so return −1. <!--3d row ~2 ~5 ~7-->
```

- Use at least three steps in each example. Number them consecutively across both examples and use one layout for the lesson.
- Choose `row` for zero-based positions, `row1` for one-based positions, `bars` for numeric heights, `stack` for bottom-to-top items or `grid` for row-major boards.
- Use `chain` for pointers, `tree` for level-order nodes, `graph` for undirected edges and `directed` for arrows. A middle dot `·` marks a vacant slot.
- Separate labels with spaces. Each frame accepts up to 16 nodes. Prefix a label with `*` to focus it, `+` to confirm it or `~` to exclude it.
- Chains and trees connect automatically. An explicit edge list overrides automatic links. In `directed A B C@01:4,12:-2`, A points to B with weight 4 and B points to C with weight −2. Edge endpoints are zero-based hexadecimal indices. Use a bare `@` for no links.
- Keep any fenced Python examples identical to the chapter metadata. Run the example and check its answer before publishing.

Each topic in `content/lesson-briefs.json` supplies a Bengali and Hindi description and one English title for every frame. Required `readouts` show the working values or calculation at each step. The English description comes from the topic summary in chapter metadata. Set `variation.start` to the number of steps in the first example and `variation.title` to the subheading in the second example. Write the lesson’s `Reasoning` section into `aiSummary` and put its exercise in both `Practice` and `practiceProblems`. Add a question, three choices, a zero-based correct answer index and a worked explanation to `content/lesson-checks.json`.

Run `npm run content:generate` from the repository root to refresh the AI map, animation map and search index. This leaves the authored lessons, roadmap and chapter metadata intact. Run `npm run validate:content` to verify the generated files and exercise the parser and algorithm examples. CI runs the same checks.

## Rendering and retrieval

Three.js renders rounded blocks and spheres on a WebGL canvas. SVG overlays draw the labels, links and weights using the same orthographic projection. A vector fallback draws the solids on devices without WebGL and while the renderer loads. The player interpolates position and color between steps and respects reduced motion. Only signed-in lessons report usage. Search and the AI document loader receive the explanations without the scene comments.
