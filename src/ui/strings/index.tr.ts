/**
 * UI strings in `tr`: one file per feature, as in index.en.ts. Every key is optional and falls
 * back to English (`npm run i18n:check -- --locale tr` lists the missing ones). A new feature
 * file is one import and one spread here (docs/LOCALES.md).
 */
import ui from './tr.json';
import trees from './trees.tr.json';
import events from './events.tr.json';
import start from './start.tr.json';
import tutorial from './tutorial.tr.json';
import moments from './moments.tr.json';
import race from './race.tr.json';
import garage from './garage.tr.json';
import difficulty from './difficulty.tr.json';
import locale from './locale.tr.json';
import feel from './feel.tr.json';
import analytics from './analytics.tr.json';
import sprint from './sprint.tr.json';
import meta from './meta.tr.json';
import demo from './demo.tr.json';
import daily from './daily.tr.json';
import missions from './missions.tr.json';

const strings: Record<string, string> = { ...ui, ...trees, ...events, ...start, ...tutorial, ...moments, ...race, ...garage, ...difficulty, ...locale, ...feel, ...analytics, ...sprint, ...meta, ...demo, ...daily, ...missions };

export default strings;
