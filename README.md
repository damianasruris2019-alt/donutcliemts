# Donut Clients — Wasmer static site

This is a root-level static project for Wasmer Anybuild (`index.html`, `styles.css`, `app.js`).

- `downloads/` has seven downloadable JAR archives.
- `assets/logos/` has five compact client logos copied from the referenced DonutSMP client catalog. LarpClient and VapeV4 use letter marks because matching logos were not available in that catalog.
- The feature summaries reflect public client listings. Inspection found all seven supplied JARs use the same embedded Fabric ID (`clienttweaks`), the same `Optimization Library` name, and an identical nested `core.jar`; the site calls that out rather than claiming the descriptions are verified against each binary.

For a GitHub deployment, extract the project and place its contents at the root of the deployed branch. Do not store only this ZIP inside the repository.
