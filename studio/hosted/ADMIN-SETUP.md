# Optional private Studio service

The standalone editor already supports device uploads, pasteable ImageKit links, drafts, previews and GitHub operations. This separate Worker adds the ImageKit account browser, immediate uploads to year folders and a comparison of the live content record with the connected GitHub version. It does not hold a GitHub token. Students still connect with their own token or work from a draft.

## Before deployment

1. Use a separate private workspace. Keep this kit outside the public website repository. Confirm the desired admin hostname is unused. The example uses studio.asperanza.in. Never assign this Worker to the apex, www or a public site route.
2. Configure a Cloudflare Access self-hosted application for that entire host and an identity policy restricted to named staff or a department group. Require MFA where available. Do not enable bypass. Use a dedicated audience for this application. Record the team issuer and application audience.
3. In wrangler.jsonc edit both hostname entries if needed. Enter ACCESS_ISSUER as the exact team issuer, for example https://team-name.cloudflareaccess.com without a trailing slash. Set ACCESS_AUD to the application's audience tag. Access gates the entire editor. MEDIA_USERS is a comma-separated list of staff allowed to see public images. UPLOAD_USERS must be a subset of MEDIA_USERS. Use full email addresses. Empty lists deny remote media operations.
4. Use a dedicated ImageKit account or scoped key for Asperanza. This service expects the existing ik.imagekit.io/asperanza delivery endpoint. It lists public raster image records and permits approved uploads only. It does not delete or overwrite assets. Device images become WebP before submission. A batch may partly succeed. Inspect the year folder before retrying. Uploads are public immediately. Apply suitable rate and quota limits for the account.
5. Use an administrator workstation with a current Node.js LTS and npm. Inspect the code and install dependencies in this folder. Retain the generated lockfile privately for future builds. Verify the editor digest against a previously trusted copy before preparing it.

~~~sh
node prepare.mjs
npm install
npm run check
npx wrangler login
npx wrangler whoami
npm run deploy
npx wrangler secret put IMAGEKIT_PRIVATE_KEY
~~~

The deployment command creates or updates a Worker and custom domain. Confirm the correct account and route before running it. Enter the ImageKit private key only at the Wrangler secret prompt. The first deployment denies media access until the secret is set. Do not put the secret in the HTML, configuration, student drafts, chat, or Git. Keep workers.dev and preview URLs disabled. Keep run_worker_first enabled so static files pass through authentication.

## Verify before inviting students

- In a signed-out private window, confirm an Access sign-in or denial appears instead of the editor. Check an unauthorised account is denied and the correct staff account can sign in.
- Verify a reader can open the editor but cannot upload. The worker checks the authenticated email for each operation. Review access and remove departed users each year.
- In Photo library, choose Browse ImageKit. Results load in batches of up to 50 account records. Non-public records and unsupported formats are excluded. Upload one approved test photo only with permission. Check the folder and preview. Direct account uploads are independent of GitHub releases.
- Use Activity & reviews to compare the live content record. The check reads only https://asperanza.in/studio-content.json. A match verifies that file, not the entire deployment. If the public site is behind a challenge or caching, check Cloudflare directly.
- After an editor update, repeat the preparation and dry run. Keep the prior working editor and Worker deployment available until verification succeeds.

## GitHub review configuration

Use separate GitHub identities and individual fine-grained tokens restricted to the single repository. Start with a test copy of the WebP site in the repository root. Never use a production write token for rehearsal. The selected production branch must be a simple name such as main. Studio checks the supplied templates against the visible branch. A mismatch can restrict editing to read-only. Legacy Studio content records and draft JSON use the same v1 data schema.

- Student draft mode needs no write access. With GitHub Contents read, students can load compatible site data and send a private file to staff.
- For proposals, eligible contributors need Contents write and Pull requests write. Account permissions, organisation approval and branch protection still apply. Do not give students write tokens unless strict repository protections are in place. GitHub write access can be used outside Studio.
- Require review from someone other than the author. Set up required CODEOWNERS review by named faculty for all paths where available. Dismiss stale approvals and disallow bypass, deletion and force pushes. Verify a contributor cannot push directly. If the plan or repository does not support these protections, use private draft handover and keep write access with staff.
- For faculty, inspect the complete GitHub diff before approval. Review queue lists the first 100 open pull requests targeting the selected branch filtered to Studio branches. Studio expects a single proposal commit based on the current branch tip. If production changed, prepare a fresh draft, compare changes and submit a new request. Close obsolete requests and remove their branches after verifying the new one. Enable squash merging to use the in-app merge action. Review comments and branches can be public.
- Checks read may be required for build results. Enable non-production Cloudflare builds separately if you want preview URLs. Check preview access before using unpublished data. Verify production after a merge. For protected branches, propose a corrective release through review instead of forcing a direct rollback.
- A full restore uses the previous tree. Review the parent version first. A privacy takedown can require separate work in Git history, ImageKit, caches and search results.

## Official setup references

- [Cloudflare Access token validation](https://developers.cloudflare.com/cloudflare-one/access-controls/applications/http-apps/authorization-cookie/validating-json/)
- [Static asset bindings](https://developers.cloudflare.com/workers/static-assets/binding/)
- [Cloudflare build branches](https://developers.cloudflare.com/workers/ci-cd/builds/build-branches/)
- [GitHub pull request reviews](https://docs.github.com/en/rest/pulls/reviews)
- [GitHub protected branches](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches)
- [ImageKit uploads](https://imagekit.io/docs/api-reference/upload-file/upload-file)
