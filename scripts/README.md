# Help content tooling

Nothing here ships with the site. The repo root stays a static bundle — `index.html`, `config.json`
and `v1/` — and this directory has its own `package.json` so installing a Node dependency for a
one-off script does not put one at the root.

## capture-screenshots.mjs

This script captures most of the images in `v1/assets/en`, but not all of them. Some are captured
by hand in the live app.

### Replacing a screenshot

**Keep the file name.** The published help centre stores each image name when the article text is
synced. A replacement with the same name appears about 10 minutes after it reaches `main`. A new
name stays invisible until the next sync.

After any change, run the check. It needs no app and no install:

```bash
node scripts/check-help.mjs            # --unused lists the images no article shows
```

### Images captured by hand

A default run does not write these, so it cannot replace a real screenshot with sample data:
`StartHereEditor-v3.png`, `PrintingLabelsPage-v3.png`, `FormulasFunctionList-v3.png`,
`ProductDataFieldList-v2.png`, `DesignGallery.png`, `SidekickCreateButton.png`,
`PrintingLabelsStockModal-v2.png`,
`SidekickFindLabelSize.png`, `SidekickRequestReply.png`, `SidekickCheckVariants.png`,
`SidekickLabelSave.png`, `SidekickPrintOneLabel.png`, `SidekickPickSheet.png`.

Stages that write only unused files also run only when named.

It is read-only against the store: it opens designs, selects objects and fills in forms, but never
saves or deletes, and it discards the editor's unsaved changes when prompted.

### Running it

The script drives the Label Wizard label harness, so that has to be up first:

```bash
cd ~/src/Label-Wizard && npm run dev:variants-server   # loads .env, serves store data
cd ~/src/Label-Wizard && npm run dev:label-harness     # serves the harness on :3003
cd ~/src/Help-Label-Wizard/scripts && npm install && npm run capture
```

Any store with a few products will do, and a development store is the right choice — nothing here
names a design, product or variant. The `editor-*` stages open samples that ship in the app, in
`Label-Wizard/app/labels/sampleLabels.json`, and the stages that need a product take whichever one
the store lists first. Use a store you are willing to see in a published screenshot, because its
product names and images end up in the images.

Shots land in `v1/assets/en`, overwriting what is there. Review the diff before committing — a
changed image is as much a content change as a changed sentence.

| Variable      | Default                                                     |
| ------------- | ----------------------------------------------------------- |
| `HARNESS_URL` | `http://localhost:3003/scripts/label-harness/index.html`     |
| `CHROME_PATH` | unset, meaning puppeteer's own bundled Chromium              |
| `KEEP_OPEN`   | unset; `1` leaves the browser open so you can inspect it     |

### Running part of it

Name stages to run only those, and normally do. A full run is around fifteen minutes: each stage
reloads the harness and waits out a fixed settle so the canvas has finished rendering before the
shot, and there are twenty-odd of them.

```bash
npm run capture -- editor-text editor-barcode
```

A stage that fails is reported in the summary at the end rather than stopping the run, so one
broken selector does not cost you the other thirty shots.

### When a stage stops matching

Stages find things by Polaris class name and by visible text, both of which move when the app's UI
changes. The `probe-*` stages exist for that: they take no screenshots and only run when named,
and each one dumps the markup a nearby capture stage depends on — card sizes and headings, toolbar
button labels, the canvas object list, the stock modal's selects and their options.

```bash
npm run capture -- probe-editor
```

That is faster than reading the app's source to work out what the selector should now be. Start
with `probe-designs` for anything that failed in `openDesign`: it lists every design the harness
can actually see, which tells you whether a sample was renamed in `sampleLabels.json`.
