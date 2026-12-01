/**
 * UI strings in `fr`: one file per feature, as in index.en.ts. Every key is optional and falls
 * back to English (`npm run i18n:check -- --locale fr` lists the missing ones). A new feature
 * file is one import and one spread here (docs/LOCALES.md).
 */
import ui from './fr.json';
import trees from './trees.fr.json';
import events from './events.fr.json';
import start from './start.fr.json';
import tutorial from './tutorial.fr.json';
import moments from './moments.fr.json';
import race from './race.fr.json';
import garage from './garage.fr.json';
import difficulty from './difficulty.fr.json';
import feel from './feel.fr.json';
import analytics from './analytics.fr.json';
import sprint from './sprint.fr.json';
import meta from './meta.fr.json';
import demo from './demo.fr.json';
import daily from './daily.fr.json';
import missions from './missions.fr.json';
import locale from './locale.fr.json';

const strings: Record<string, string> = { ...ui, ...trees, ...events, ...start, ...tutorial, ...moments, ...race, ...garage, ...difficulty, ...feel, ...analytics, ...sprint, ...meta, ...demo, ...daily, ...missions, ...locale };

export default strings;
