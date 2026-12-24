# UFA CPNS Portal — Agent Instructions

Scope: entire repository. Follow these rules for new learning content and portal changes.

## File naming
Use lowercase, hyphens, one extension, and two-digit sequence numbers. No spaces, underscores, final/new/fix/copy suffixes.
| Category | Pattern |
|---|---|
| Materi | materi-{topic}.pdf |
| Bank Soal | soal-{topic}.pdf |
| Multiple practice packs | soal-{topic}-{nn}.pdf |
| Pretest | pretest-{nn}-{topic}.html |
| Posttest | posttest-{nn}-{topic}.html |
| Evaluasi | evaluasi-{nn}-{topic}.html |
| Tryout | tryout-{nn}.html |

Materi and Bank Soal do not need category sequence prefixes. Numbers indicating question counts are allowed (e.g. soal-100-analogi.pdf). Pretest and Posttest for the same topic must share the same number and topic slug. Evaluasi and Tryout have independent sequences. Check existing files before assigning numbers; if unavailable, ask for the number. Never overwrite existing content without approval.

## Integration
- Preserve automatic catalog detection and current root-relative navigation. Inspect actual paths before adding files; do not migrate existing content or folders without approval.
- Preserve Posttest unlock contract: password sudahbelajar followed by numeric order; sessionStorage keys must match the current portal and exam implementation. Inspect existing paired exams before creating a new one. This is a client-side learning gate, not secure authentication.
- Existing tryout-01.html and tryout-02.html are routed by assets/js/student-hub.js to integrated copies in preview/tryout/. Preserve that mapping and existing result storage unless explicitly changing it.
- Assignment configuration currently lives at preview/data/assignments.json. Preserve assignment IDs and valid file paths.
- New interactive exams should be responsive, readable, have working scoring and navigation, and follow the requested question count and duration. Do not invent source questions or answer keys when source fidelity is requested.
- Keep student data local; do not add backend, paid dependencies, secrets, or external data collection without approval.
- Preserve the production design and existing content. Validate syntax, paths, scoring and relevant interactions; report untested behavior honestly.
- Do not push, deploy, rename existing files, or alter production unless the user explicitly requests it. For generation-only requests, deliver the final correctly named file.
- Prefer small scoped changes, inspect repository state first, and report changed files and validation results.
