/**
 * UI strings in `es`: one file per feature, as in index.en.ts. Every key is optional and falls
 * back to English (`npm run i18n:check -- --locale es` lists the missing ones). A new feature
 * file is one import and one spread here (docs/LOCALES.md).
 */
import ui from './es.json';
import trees from './trees.es.json';
import events from './events.es.json';
import start from './start.es.json';
import tutorial from './tutorial.es.json';
import moments from './moments.es.json';
import race from './race.es.json';
import garage from './garage.es.json';
import difficulty from './difficulty.es.json';
import feel from './feel.es.json';
import analytics from './analytics.es.json';
import sprint from './sprint.es.json';
import meta from './meta.es.json';
import demo from './demo.es.json';
import daily from './daily.es.json';
import missions from './missions.es.json';
import locale from './locale.es.json';

const strings: Record<string, string> = { ...ui, ...trees, ...events, ...start, ...tutorial, ...moments, ...race, ...garage, ...difficulty, ...feel, ...analytics, ...sprint, ...meta, ...demo, ...daily, ...missions, ...locale };

export default strings;
