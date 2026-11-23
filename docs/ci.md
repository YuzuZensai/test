# Collect release notes in CI

Fetch both tags and their history before running the generator. Save notes as a release artifact:

    node bin/notes.js v0.1.0..v0.1.1 > release-notes.md

The range excludes the starting tag and includes the ending tag.
