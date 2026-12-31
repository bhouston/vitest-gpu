# Documentation website

<p align="center">
  <a href="https://codecov.io/gh/bhouston/vitest-gpu"><img src="https://codecov.io/gh/bhouston/vitest-gpu/branch/main/graph/badge.svg" alt="coverage"></a>
  <a href="https://github.com/bhouston/vitest-gpu/actions/workflows/verify.yml"><img src="https://raw.githubusercontent.com/bhouston/vitest-gpu/verifyscript-badges/verified.svg" title="Repository verification coverage" alt="VerifyScript verified coverage in the WebGPU environment project"></a>
</p>

Docusaurus site for vitest-gpu, deployed to <https://vitest-gpu.ben3d.ca/>.

From the repository root:

```sh
pnpm install --frozen-lockfile
pnpm docs:dev
pnpm docs:build
pnpm --filter @vitest-gpu/docs serve
```

`typedoc.json` drives `pnpm generate`, which regenerates `docs/api/` from the three published packages' source and TSDoc comments before every development or production build. Edit source comments for API changes; edit `docs/*.md` for guides. Generated API pages and build outputs are ignored.

CI runs `pnpm docs:build` on one Linux leg, so pull request CI checks generated pages and broken links. The site deploys only from the Release workflow: `.github/workflows/pages.yml` builds the new release tag, uploads it with `upload-pages-artifact` and publishes it with `deploy-pages`. GitHub Pages must use **GitHub Actions** as its build source. A manual workflow dispatch redeploys the latest release; see `RELEASING.md`.
