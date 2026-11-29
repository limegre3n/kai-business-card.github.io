# Marketing run log

Newest first. Every run appends: Done / Waiting for the owner / Could not do / Next run.

## 2026-11-29 — First run: brand pack, pitch book and channel plan, all ready for review

**Done:**
- Backlog 1, brand identity pack: `studio/marketing/brand/brand-pack.html` with six names (Ten Frames, Guest Roll, Kept Frames, Safelight, Kaki Cam, Filmwind), each with the MC line, logo direction, palette, type, voice and an A6 table-card mock; eight more names checked and left out; manual checks and costs. Raised **D-001**, recommending Ten Frames with Guest Roll as fallback. Brief: `studio/decisions/D-001.md`. Artifact: https://claude.ai/artifact/RxPSy2wGNqjMDqzg8PRCj1
- Backlog 2, pitch book: `studio/marketing/pitch-book/pitch-book.html` and `pitch-book.pdf` (12 pages), `leave-behind.html` and `leave-behind.pdf` (1 page), and `build-pdf.mjs` to reprint them. Placeholder wordmark, proposed packages with each line tagged today / done by us / planned, claims held to the PRD and README. Artifacts: https://claude.ai/artifact/JCNiGziGkJhTWBeCdRhFMw and https://claude.ai/artifact/6nr2d7bqd3NExR4d2YjTG9
- Backlog 3, channel plan: `studio/marketing/channels/PLAN.md`, December 2026 to November 2027, eleven channels with cost, time, lead estimate, first action and kill criteria. Raised **D-002**, recommending the proof-first order (about SGD 100 to 150 one-off, nothing monthly). Brief: `studio/decisions/D-002.md`.
- Filed five engineering requests in the backlog (privacy pack, prompts, participation report, 12-month retention, demo event).
- No approved decisions existed at the start of the run, so none were acted on.

**Waiting for the owner:**
- **D-001** brand name. Before approving, about 40 minutes of checks only you can do: IPOS similar-mark search, ACRA name search, Instagram and TikTok usernames, say it aloud to two people.
- **D-002** channel order.
- Pitch book images: 12 slots are empty. File names wanted are listed in `studio/marketing/pitch-book/assets/README.md`.
- Questions: (1) Has the first event taken place? If so, how many photos were taken and how many were delivered, and may the couple's frames be shown? The pitch book's delivery-record slot stays empty until there is a real number. (2) Do you already have a registered business to trade under, or would the brand need an ACRA business name (SGD 115)? (3) Who are three hosts you know with dates between February and May for founding events?
- The work is **not on GitHub**. The push was refused (see below). The Artifact links above and the files sent with this run are the only copies until the repository is added to the Routine's sources and the run is repeated, or the patch is applied on the PC.

**Could not do:**
- Check the IPOS trade mark register, ACRA names, Instagram and TikTok handles: no access from a cloud run. Address status came from the registries' public look-up only.
- Use real screenshots or photos: `assets/` is empty, so every image is a marked placeholder.
- Find directory rates (except Blissful Brides), fair booth prices (except one 2025 range), the Carousell services listing fee, Singapore referral norms, or any survey of where Singapore couples find vendors. Listed in PLAN.md.
- Push the branch or open a pull request. The push of `studio/marketing` was refused: "limegre3n/limegre3n.github.io is not in this session's authorized repository set". The commit exists only inside this cloud session, which is deleted afterwards. Fix: add the repository to the "Marketing Agent run" Routine's sources (the session had to clone it anonymously). To keep this run's work, apply the patch file sent with the run on the PC: `git checkout -b studio/marketing claude/wedding-camera-discovery-nw1ze1` then `git am studio-marketing-2026-11-29.patch`.

**Next run:**
- First, if this run's commit is not on the branch: redo nothing by hand; ask the owner for the patch or rebuild from the Artifacts.
- If D-001 is approved: put the name into the pitch book and leave-behind, reprint the PDFs, and raise the address and handles row.
- Backlog 4, pitch video: 90-second script, storyboard, shot list, 15-second cut, production options with costs (D-003).
- Backlog 5, premium feature brainstorm, ranked.
