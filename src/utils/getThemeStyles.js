export function getThemeStyles(theme) {
  return {
    '--quest-bg': theme.background,
    '--quest-surface': theme.surface,
    '--quest-primary': theme.primary,
    '--quest-secondary': theme.secondary,
    '--quest-accent': theme.accent,
    '--quest-text': theme.text,
    '--quest-muted': theme.muted,
    '--quest-border': theme.border,
    '--quest-button-text': theme.buttonText,
    '--quest-glow': theme.glow,
    '--quest-paper': theme.paper ?? theme.service,
    '--quest-ink': theme.ink ?? theme.text,
  }
}