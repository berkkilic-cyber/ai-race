/**
 * UI strings in `de`: one file per feature, as in index.en.ts. Every key is optional and falls
 * back to English (`npm run i18n:check -- --locale de` lists the missing ones). A new feature
 * file is one import and one spread here (docs/LOCALES.md).
 */
import ui from './de.json';
import trees from './trees.de.json';
import events from './events.de.json';
import start from './start.de.json';
import tutorial from './tutorial.de.json';
import moments from './moments.de.json';
import race from './race.de.json';
import garage from './garage.de.json';
import difficulty from './difficulty.de.json';
import feel from './feel.de.json';
import analytics from './analytics.de.json';
import sprint from './sprint.de.json';
import meta from './meta.de.json';
import demo from './demo.de.json';
import daily from './daily.de.json';
import missions from './missions.de.json';
import locale from './locale.de.json';

const strings: Record<string, string> = { ...ui, ...trees, ...events, ...start, ...tutorial, ...moments, ...race, ...garage, ...difficulty, ...feel, ...analytics, ...sprint, ...meta, ...demo, ...daily, ...missions, ...locale };

export default strings;
