/**
 * UI strings in `pt`: one file per feature, as in index.en.ts. Every key is optional and falls
 * back to English (`npm run i18n:check -- --locale pt` lists the missing ones). A new feature
 * file is one import and one spread here (docs/LOCALES.md).
 */
import ui from './pt.json';
import trees from './trees.pt.json';
import events from './events.pt.json';
import start from './start.pt.json';
import tutorial from './tutorial.pt.json';
import moments from './moments.pt.json';
import race from './race.pt.json';
import garage from './garage.pt.json';
import difficulty from './difficulty.pt.json';
import feel from './feel.pt.json';
import analytics from './analytics.pt.json';
import sprint from './sprint.pt.json';
import meta from './meta.pt.json';
import demo from './demo.pt.json';
import daily from './daily.pt.json';
import missions from './missions.pt.json';
import locale from './locale.pt.json';

const strings: Record<string, string> = { ...ui, ...trees, ...events, ...start, ...tutorial, ...moments, ...race, ...garage, ...difficulty, ...feel, ...analytics, ...sprint, ...meta, ...demo, ...daily, ...missions, ...locale };

export default strings;
