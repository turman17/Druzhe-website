export const SITE_NAME = 'Druzhe';
export const SITE_URL = 'https://turman17.github.io/Druzhe-website/';
export const BASE_PATH = '/Druzhe-website';
export const REPO_URL = 'https://github.com/turman17/druzhe';
/** Chrome Web Store listing; empty while it is pending, so install buttons go to the install guide. */
export const CHROME_STORE_URL = '';
export const RELEASES_URL = `${REPO_URL}/releases/latest`;
export const AUTHOR_URL = 'https://github.com/turman17';
export const SITE_UPDATED = '2026-12-04';

/** In the order of `installTabs` in the home copy: brew, curl, npx. Commands are never translated. */
export const INSTALL_COMMANDS = [
  'brew trust turman17/tap; brew install turman17/tap/druzhe',
  'curl -fsSL https://raw.githubusercontent.com/turman17/druzhe/main/install.sh | sh',
  'npx -y druzhe',
];

/** Brand colours from the app's design/tokens.css (teal 600 light, teal 900 dark). */
export const THEME_COLOR_LIGHT = '#0F766E';
export const THEME_COLOR_DARK = '#0B2F2C';
