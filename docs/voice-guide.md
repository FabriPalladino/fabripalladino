# Voice guide

One page, in two parts. The voice rules (the test, the ban list, abstraction needs a scene, the checklist) apply to every post, and the passes check them. The shape below is one example that works, not a rule: posts should not all look alike, and no pass flags shape or length.

## One shape that works

"Tied with String" (`src/blog/what-the-bouquet-garni-knows.md`) opens on a scene, states one principle and closes on an image, in about 600 words. Use it when it fits.

**A scene to open.**

> There's a small moment, in an otherwise decent bowl of soup, when your spoon catches a sprig of rosemary. Not a sprig anymore: a small green skeleton, pine-needle stiff, with the herbal flavor mostly cooked out of it. You navigate it to the edge of your bowl. You eat around it. The soup is still good. But now every spoonful comes with a quick inspection.

**One principle, said plainly.**

> The bouquet garni is a tiny piece of design. It separates the *work* from the *experience*. The herbs need to be in the pot to do their job. The eater doesn't need them in their bowl. The technique acknowledges that those are two different things, and gives each what it actually requires.

**An image to close.**

> Most days, I still try to do the small, unglamorous work close to the source, where it is cheapest and clearest, so the person at the end can simply get on with what they came to do. Good design often feels like nothing happened. Someone tied the string before the bowl reached the table.

**Other shapes.** A post can end on a line of dialogue, return to its first line, or stop on a hard truth after lighter moments (Sedaris). Choose the ending first and work backward (Gladwell). Length follows the material: a short true piece beats a padded one, and most posts land somewhere between 300 and 1,000 words.

## The test

Could I defend each sentence aloud, in my own words, without the text in front of me? If not, that sentence is not mine yet.

## Ban list

- Three or more one-sentence paragraphs in a row.
- Lists of three used for rhythm.
- The word "leverage".
- The pattern "it's not X, it's Y".
- A closing paragraph that summarises the post.

## Before publishing

Drawn from Malcolm Gladwell's and David Sedaris's MasterClass guides. Pass 3 flags the items marked *(pass 3)*; the rest are mine to check.

**Hook and framing**

- The opening detail carries the argument: an object, a scene or a moment that stands for the wider point.
- One pattern borrowed from outside software (the kitchen, sport, a workshop) lights up the technical idea.
- One piece of jargon, unpacked in plain words, so the reader feels in the know. *(pass 3: flags a technical term used with no plain explanation)*
- One piece of "candy": a small, memorable observation a reader would repeat to a colleague.

**Voice**

- I am in the pot at least once, harder on myself than on anyone else: my own shortcut or mistake, in a few honest words.
- Every "I" serves the subject. If it only serves me, it goes.
- No easy crowd-pleaser: no joke or cliché that only earns a knowing nod from developers.

**Rhythm and revision**

- Sentences simple enough that the reader never loses where one started; runs of short ones, then one longer as the payoff. *(pass 3: flags sentences over 35 words)*
- The lesson is stated once. *(pass 3: flags a restatement of the principle)*
- Read the whole draft aloud, for slow spots, awkward pauses, punctuation slips and repeated words.

**Ending and title**

- The ending moves the reader somewhere new, or leaves a real complication. It does not repeat the opening.
- The title is an ad: several drafted, the chosen one a pairing of words with some tension. The assembly step proposes five; I choose or write my own.

## Abstraction needs a scene

A general claim must have, close by, something that was seen, heard or done: a form, a meeting, a pot on the stove. A claim with no scene is flagged, not rewritten.

## The five interview questions

1. What happened?
2. What did you see?
3. What surprised you?
4. What did it cost someone?
5. What is the image?

## Streams and tags

| Stream | Tag |
|---|---|
| UX in the Kitchen | `ux-in-the-kitchen` |
| Field Notes | `field-notes` |
| Letters | `letters` |

## Markers in a draft

An assisted draft is built from my spoken answers. Two markers show what is not mine:

- `[bridge: A sentence the assistant wrote to link two of mine.]` wraps one whole sentence. To keep it, I rewrite it and remove the wrapper.
- `[missing: what is missing here]` marks a gap for me to fill.

A post cannot be merged while a marker remains: `node scripts/check-markers.mjs` lists them, and the same check runs on every pull request.
