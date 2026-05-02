import type { LayoutBlock, SiteContext } from './types';

export type UiFingerprint = {
  siteId: string;
  recipe: string;
  navVariant: string;
  footerVariant: string;
  themeName: string;
  personality: string;
  density: string;
  surface: string;
  blocks: string[];
  structuralTokens: string[];
  toolShellVariant: string;
  interactionPosition: number;
  blockSequence: string;
  zoneModel: string;
  key: string;
};

export type UiSimilarity = {
  siteA: string;
  siteB: string;
  score: number;
  shared: string[];
};

function blockKey(block: LayoutBlock): string {
  return `${block.type}:${block.variant}`;
}

function toolShellVariant(blocks: LayoutBlock[]): string {
  return blocks.find((block) => block.type === 'tool')?.variant ?? 'missing';
}

function sequenceKey(blocks: LayoutBlock[]): string {
  return blocks.map((block) => block.type).join('>');
}

function zoneModelForRecipe(recipe: string): string {
  const zoneModels: Record<string, string> = {
    'performance-dashboard': 'split-above-fold+support-grid+bottom-stack',
    'file-drop-studio': 'upload-first+trust-strip+education-grid',
    'elegant-generator': 'center-hero+workbench+gallery+reading-grid',
    'glitch-playground': 'dark-hero+lab+secondary-grid+content-triptych',
    'word-solver': 'search-header+solver-panel+sidebar-results',
    'worksheet-learning': 'chart-first+practice-grid+worksheet-bottom',
    'course-practice': 'lesson-sidebar+practice-main+course-content',
    'editorial-practice': 'library-header+paragraph-main+editorial-sidebar',
    'formal-assessment': 'setup-stack+certificate+three-column-body',
    'writing-assistant': 'editor-main+suggestion-sidebar+trust-copy'
  };

  return zoneModels[recipe] ?? 'linear-block-stack';
}

function firstBlockType(blocks: LayoutBlock[]): string {
  return blocks[0]?.type ?? 'none';
}

function blocksBeforeTool(blocks: LayoutBlock[]): number {
  const index = blocks.findIndex((block) => block.type === 'tool');
  return index < 0 ? 999 : index;
}

function structuralTokens(ctx: SiteContext): string[] {
  const blocks = ctx.layoutConfig.home.blocks;
  const recipe = ctx.layoutConfig.recipe;
  const toolVariant = toolShellVariant(blocks);
  return [
    `recipe:${recipe}`,
    `zone:${zoneModelForRecipe(recipe)}`,
    `nav:${ctx.layoutConfig.chrome.navVariant}`,
    `footer:${ctx.layoutConfig.chrome.footerVariant}`,
    `theme:${ctx.themeConfig.name}`,
    `personality:${ctx.themeConfig.personality ?? recipe}`,
    `density:${ctx.themeConfig.density}`,
    `surface:${ctx.themeConfig.surface}`,
    `tool-shell:${toolVariant}`,
    `first:${firstBlockType(blocks)}`,
    `tool-position:${blocksBeforeTool(blocks)}`,
    `sequence:${sequenceKey(blocks)}`,
    ...blocks.map((block, index) => `block-${index + 1}:${blockKey(block)}`)
  ];
}

export function getUiFingerprint(ctx: SiteContext): UiFingerprint {
  const blocks = ctx.layoutConfig.home.blocks.map(blockKey);
  const navVariant = ctx.layoutConfig.chrome.navVariant;
  const footerVariant = ctx.layoutConfig.chrome.footerVariant;
  const themeName = ctx.themeConfig.name;
  const personality = ctx.themeConfig.personality ?? ctx.layoutConfig.recipe;
  const density = ctx.themeConfig.density;
  const surface = ctx.themeConfig.surface;
  const tokens = structuralTokens(ctx);
  const keyParts = [ctx.layoutConfig.recipe, navVariant, footerVariant, themeName, personality, density, surface, ...tokens];
  return {
    siteId: ctx.siteId,
    recipe: ctx.layoutConfig.recipe,
    navVariant,
    footerVariant,
    themeName,
    personality,
    density,
    surface,
    blocks,
    structuralTokens: tokens,
    toolShellVariant: toolShellVariant(ctx.layoutConfig.home.blocks),
    interactionPosition: blocksBeforeTool(ctx.layoutConfig.home.blocks),
    blockSequence: sequenceKey(ctx.layoutConfig.home.blocks),
    zoneModel: zoneModelForRecipe(ctx.layoutConfig.recipe),
    key: keyParts.join('|')
  };
}

export function compareUiFingerprints(a: UiFingerprint, b: UiFingerprint): UiSimilarity {
  const aSet = new Set(a.structuralTokens);
  const bSet = new Set(b.structuralTokens);
  const shared = [...aSet].filter((value) => bSet.has(value));
  const union = new Set([...aSet, ...bSet]);
  const score = union.size === 0 ? 0 : Math.round((shared.length / union.size) * 100);
  return { siteA: a.siteId, siteB: b.siteId, score, shared };
}
