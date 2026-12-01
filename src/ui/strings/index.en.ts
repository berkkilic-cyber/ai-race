/**
 * English UI strings (the base locale: complete): the shared captions plus one file per
 * feature, so feature tasks never edit the same file. A new feature file is one import and
 * one spread here, and the same in every other `index.<locale>.ts` (docs/LOCALES.md).
 */
import ui from './en.json';
import trees from './trees.en.json';
import events from './events.en.json';
import start from './start.en.json';
import tutorial from './tutorial.en.json';
import moments from './moments.en.json';
import race from './race.en.json';
import garage from './garage.en.json';
import difficulty from './difficulty.en.json';
import feel from './feel.en.json';
import analytics from './analytics.en.json';
import sprint from './sprint.en.json';
import meta from './meta.en.json';
import demo from './demo.en.json';
import daily from './daily.en.json';
import missions from './missions.en.json';
import locale from './locale.en.json';

const strings: Record<string, string> = { ...ui, ...trees, ...events, ...start, ...tutorial, ...moments, ...race, ...garage, ...difficulty, ...feel, ...analytics, ...sprint, ...meta, ...demo, ...daily, ...missions, ...locale };

export default strings;
