export const GRADUATION_THEME_EVENT = "graduation-theme-change";

export type GraduationThemeDetail = {
  playing: boolean;
  player: HTMLElement | null;
};

// Lets something outside the player (the record sticker in the hero) start
// or stop the song. `origin` is where the colour wash should grow from.
export const MUSIC_TOGGLE_EVENT = "music-toggle";

export type MusicToggleDetail = {
  origin: HTMLElement | null;
};
