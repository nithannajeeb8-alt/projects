# FolioHome V14

Serve this folder with a static web server or upload its contents to Cloudflare Pages. A local test server can be started with `python -m http.server 8000`. Open http://localhost:8000/ in a browser. No build step is required.

## Lettering collection

All eighteen designs use live text. Studio, Paper and Brief open the gallery in burgundy, ivory and navy. Change the two lines under Cover lettering or leave them blank for the preset defaults. Short phrases work best. The original Folio Signature and Folio Brush fonts cover English letters. Other characters use browser fallback fonts.

Projects take one entry per line. Separate the title, role, process, outcome and project URL with a vertical bar. Services use title and description. Optional sections disappear when empty. Old photo and cover URL fields are ignored when rendering these designs. Existing draft IDs and browser storage keys are unchanged. Uploaded custom code remains separate.

Press the arrows in a preview to change presets. Escape closes the preview. Section transitions play on entry and respect reduced motion. Editing text does not replay the entrance animations. Standalone HTML exports include the required typefaces and license notices. Keep the fonts folder and both CSS files beside the original app files on the server.

## Storage

Drafts and locally published snapshots use browser localStorage. Save a backup before clearing browser data. Public routing, authentication, billing and remote storage are not connected. Gallery prices are illustrative. Uploaded code runs in a sandbox with restricted network access. Never upload secrets.

## Design research

- https://www.awwwards.com/websites/typography/
- https://bestportfolio.in/
- https://www.wallofportfolios.in/
- https://www.killerportfolio.com/by/mat-voyce
- https://tympanus.net/codrops/2021/01/20/on-scroll-letter-animations/
