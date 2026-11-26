# Branch Notes

Generate Markdown release notes from a Git revision range.

    node bin/notes.js v0.1.0..HEAD

## Development

Use Node.js 22 or newer and Git. Run the suite with node --test. The CLI has no package dependencies.

## JSON output

    node bin/notes.js --json v0.1.1..HEAD

The array follows Git log order. Each entry has a section and a display title. An empty release produces an empty array.
