// 主题配色（对应关卡数据里的 theme 字段）
export interface Palette {
  skyTop: string;
  skyMid: string;
  skyBottom: string;
  sun: string;
  sunGlow: string;
  ridges: [string, string, string, string];
  earth: string;
  earthDark: string;
  grass: string;
  grassLight: string;
  plank: string;
  water: string;
  fog: string;
  cloud: string;
  hill: string;
}

export const PALETTES: Record<string, Palette> = {
  mountain: {
    skyTop: '#3f8fd6',
    skyMid: '#8ecdf0',
    skyBottom: '#ffe3bc',
    sun: '#fff6d6',
    sunGlow: '#ffe9a8',
    ridges: ['#bcdAeb', '#93c2c4', '#69a585', '#4b8165'],
    earth: '#8b5e3c',
    earthDark: '#6b4529',
    grass: '#4fa83c',
    grassLight: '#7ed159',
    plank: '#b07c46',
    water: '#4fa8d8',
    fog: '#d7f0ff',
    cloud: '#ffffff',
    hill: '#4e8a62',
  },
  sea: {
    skyTop: '#2f82c9',
    skyMid: '#84c6e8',
    skyBottom: '#ffdbb0',
    sun: '#fff2cc',
    sunGlow: '#ffdf9a',
    ridges: ['#a9d4e8', '#78b6c9', '#4f97a8', '#2f7a86'],
    earth: '#c8a35f',
    earthDark: '#9c7a3f',
    grass: '#63b95a',
    grassLight: '#8fdc78',
    plank: '#a97845',
    water: '#2e9fd6',
    fog: '#d9f2ff',
    cloud: '#ffffff',
    hill: '#3f8574',
  },
  town: {
    skyTop: '#3b3070',
    skyMid: '#b06a8a',
    skyBottom: '#ffb877',
    sun: '#ffe4b0',
    sunGlow: '#ffb469',
    ridges: ['#8d7fa8', '#6f6588', '#4c4666', '#332f48'],
    earth: '#7d7468',
    earthDark: '#5b5349',
    grass: '#6f9a54',
    grassLight: '#9bc46f',
    plank: '#b3854e',
    water: '#5b8fc4',
    fog: '#f0d6e0',
    cloud: '#f6dcc8',
    hill: '#4a5b63',
  },
  underwater: {
    skyTop: '#082d4f',
    skyMid: '#0f5273',
    skyBottom: '#1a7c97',
    sun: '#bfeaff',
    sunGlow: '#69d4ff',
    ridges: ['#1b6e8f', '#165b78', '#104860', '#0b3446'],
    earth: '#2f5d70',
    earthDark: '#234550',
    grass: '#3aa69b',
    grassLight: '#6fd7c6',
    plank: '#7f8f7a',
    water: '#2bb4d8',
    fog: '#a8e6ff',
    cloud: '#d5f4ff',
    hill: '#19607a',
  },
};

export function paletteOf(theme: string): Palette {
  return PALETTES[theme] || PALETTES.mountain;
}
