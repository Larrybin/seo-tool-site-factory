#!/usr/bin/env tsx
import { compareUiFingerprints, findWorkspaceRoot, getUiFingerprint, listSiteIds, loadSiteContext } from '@factory/site-core';

const workspaceRoot = findWorkspaceRoot();
const target = process.argv[2] ?? '--all';
const warnAt = Number(process.env.UI_SIMILARITY_WARN_AT ?? 58);

function printFingerprint(siteId: string): ReturnType<typeof getUiFingerprint> {
  const ctx = loadSiteContext(siteId, workspaceRoot);
  const fp = getUiFingerprint(ctx);
  console.log(`\n${fp.siteId}`);
  console.log(`  recipe: ${fp.recipe}`);
  console.log(`  zone model: ${fp.zoneModel}`);
  console.log(`  nav/footer: ${fp.navVariant}/${fp.footerVariant}`);
  console.log(`  theme: ${fp.themeName}`);
  console.log(`  personality: ${fp.personality}`);
  console.log(`  density/surface: ${fp.density}/${fp.surface}`);
  console.log(`  tool shell: ${fp.toolShellVariant}`);
  console.log(`  tool position: ${fp.interactionPosition + 1}`);
  console.log(`  sequence: ${fp.blockSequence}`);
  console.log(`  blocks: ${fp.blocks.join(' > ')}`);
  return fp;
}

const siteIds = target === '--all' ? listSiteIds(workspaceRoot) : [target];
const fingerprints = siteIds.map(printFingerprint);

if (fingerprints.length > 1) {
  console.log('\nStructural similarity warnings');
  let warnings = 0;
  for (let i = 0; i < fingerprints.length; i++) {
    for (let j = i + 1; j < fingerprints.length; j++) {
      const sim = compareUiFingerprints(fingerprints[i], fingerprints[j]);
      if (sim.score >= warnAt) {
        warnings++;
        console.log(`  [P2] ${sim.siteA} vs ${sim.siteB}: ${sim.score}% shared structure (${sim.shared.slice(0, 10).join(', ')})`);
      }
    }
  }
  if (!warnings) console.log('  none');
}
