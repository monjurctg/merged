export const COLORS = {
  black: '#000000',
  white: '#FFFFFF',
  teal: '#0d9488',
  softGrey: '#F5F5F5',
  darkGrey: '#333333',
  mediumGrey: '#888888',
}

export const THEME = {
  light: {
    background: COLORS.white,
    foreground: COLORS.black,
    primary: COLORS.teal,
    secondary: COLORS.softGrey,
    accent: COLORS.darkGrey,
  },
  dark: {
    background: COLORS.black,
    foreground: COLORS.white,
    primary: COLORS.teal,
    secondary: COLORS.darkGrey,
    accent: COLORS.mediumGrey,
  }
}