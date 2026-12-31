// ============================================================
//  levels/index.js —— 关卡总表（新增一关：在 levels/ 下新建目录，
//  在这里 import 三样东西：level 数据 / story 文案 / art 美术）
// ============================================================
import { LEVEL as L1 } from './l1/level.js';
import { LEVEL as L2 } from './l2/level.js';
import { LEVEL as L3 } from './l3/level.js';
import { INTRO as L1_INTRO, OUTRO as L1_OUTRO } from './l1/story.js';
import { INTRO as L2_INTRO, OUTRO as L2_OUTRO } from './l2/story.js';
import { INTRO as L3_INTRO, OUTRO as L3_OUTRO } from './l3/story.js';
import { art as L1_ART } from './l1/art.js';
import { art as L2_ART } from './l2/art.js';
import { art as L3_ART } from './l3/art.js';

export const LEVELS = [L1, L2, L3];
export const INTROS = [L1_INTRO, L2_INTRO, L3_INTRO];
export const OUTROS = [L1_OUTRO, L2_OUTRO, L3_OUTRO];
export const THEMES = { mountain: L1_ART, sea: L2_ART, underwater: L3_ART };
