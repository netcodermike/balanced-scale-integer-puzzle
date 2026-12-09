# Balanced Scale Integer Puzzle

Use numbered weights to solve original balance puzzles and inspect the integer equations that represent each scale.

[Open the browser app](https://surfingcoder.com/apps/balanced-scale-integer-puzzle/)

![Browser capture of the working app](docs/demo.webp)

Choose a puzzle, then select numbered tokens to load or unload them. The moving arm and equation update as you work. Duplicate values are distinct physical tokens.

The hint identifies one token to add or remove on a route requiring the fewest changes from your current selection. It uses token numbers to distinguish repeated weights and leaves the choice to you.

## Run locally

From the repository root, run `python -m http.server 8000` and open [localhost:8000](http://localhost:8000/). All inputs are processed in the browser.

## Verify

Run `node --test` with Node.js 22 or newer.
