# Voice guide

One page. Every assisted draft is checked against it. The reference is "Tied with String" (`src/blog/what-the-bouquet-garni-knows.md`).

## The shape of a post

Open on a scene, state one principle, close on an image. 600 to 900 words.

**A scene to open.**

> There's a small moment, in an otherwise decent bowl of soup, when your spoon catches a sprig of rosemary. Not a sprig anymore — a small green skeleton, pine-needle stiff, with the herbal flavor mostly cooked out of it. You navigate it to the edge of your bowl. You eat around it. The soup was working; for a second the soup wasn't.

**One principle, said plainly.**

> The bouquet garni is a tiny piece of design. It separates the *work* from the *experience*. The herbs need to be in the pot to do their job. The eater doesn't need them in their bowl. The technique acknowledges that those are two different things, and gives each what it actually requires.

**An image to close.**

> To me, that's the ethic: do the small, unglamorous work close to the source, where it is cheapest and clearest, so the person at the end can simply get on with what they came to do. Good design often feels like nothing happened. Someone tied the string before the bowl reached the table.

## The test

Could I defend each sentence aloud, in my own words, without the text in front of me? If not, that sentence is not mine yet.

## Ban list

- Three or more one-sentence paragraphs in a row.
- Lists of three used for rhythm.
- The word "leverage".
- The pattern "it's not X, it's Y".
- A closing paragraph that summarises the post.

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
