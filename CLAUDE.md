# Ratfish handoff from Gabriel Aguilar

Prepare this existing game for my GitHub Pages repository. Start by reading README.md and DESIGN_NOTES.md. The working website is in docs/. Preserve the static structure and use the supplied files as the source of truth.

1. Inspect the project and run node verify.mjs. Serve the repository locally and open /docs/. Confirm that a nested project path works. Fix any actual deployment or mobile issues you find.
2. Keep “A game by Gabriel Aguilar” on the cover, the credit on all five endings, and Gabriel Aguilar in the title and author metadata. I created the game, wrote the script and drew the original reference sketches. Preserve the existing illustrations, ink lettering and complete script, including profanity and the (MATCH) and (UNMATCH) labels.
3. Preserve right at the top, up in the middle when present, left at the bottom. Keep swipes, full-row buttons, keyboard controls, reduced motion, local progress, sound and restart behavior. Let long story pages scroll vertically without choosing a reply.
4. Check 360 × 640, 390 × 844 and desktop. Try a short drag, a match, an unmatch, a three-way chat, a reload and all five endings. Confirm the names and drawings load with case-sensitive paths. Record anything you could not test.
5. Keep all runtime assets under docs/ with relative paths. Avoid framework migrations, external services, tracking and secrets. Keep docs/.nojekyll. Preserve the font license.
6. Return the complete repository as a ZIP with docs/ at the root, a short change summary, verification results and the exact GitHub Pages setup steps. If the project passes unchanged, say so. Leave publication to me unless I explicitly ask you to publish.

This handoff contains only the game and its supporting files. It needs no access to a previous hosting account.
