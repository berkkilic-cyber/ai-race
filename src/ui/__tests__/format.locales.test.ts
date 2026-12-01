/**
 * Number text in the registered locales without their own test file (English: format.test.ts,
 * Turkish: format.tr.test.ts). Their rules: src/ui/locale/registry.ts, docs/LOCALES.md.
 */
import { fmtAmount, fmtCash, fmtCompact, fmtDuration, fmtFixed, fmtHours, fmtInt, fmtNum, fmtPct, fmtUsers, pctText } from '../format';
import { setCurrentLocale } from '../locale/current';

/** No-break space, as format.ts writes it between a number and its unit. */
const _ = ' ';

afterEach(() => setCurrentLocale('en'));

describe('format in pt', () => {
  beforeEach(() => setCurrentLocale('pt'));

  it('cash: decimal comma, dollar sign first, mil / mi / bi / tri after a no-break space', () => {
    expect(fmtCash(850)).toBe(`$850${_}mi`);
    expect(fmtCash(1200)).toBe(`$1,2${_}bi`);
    expect(fmtCash(2.5e6)).toBe(`$2,5${_}tri`);
    expect(fmtCash(0.04)).toBe(`$0,04${_}mi`);
    expect(fmtCash(-40)).toBe(`-$40${_}mi`);
  });

  it('compact numbers and users', () => {
    expect(fmtCompact(950)).toBe('950');
    expect(fmtCompact(1234)).toBe(`1,2${_}mil`);
    expect(fmtCompact(3.4e6)).toBe(`3,4${_}mi`);
    expect(fmtCompact(3.45)).toBe('3,5');
    expect(fmtUsers(1400)).toBe(`1,4${_}bi`);
  });

  it('thousands with a dot, percent after the number with no space', () => {
    expect(fmtInt(1234567)).toBe('1.234.567');
    expect(fmtPct(0.43)).toBe('43%');
    expect(fmtPct(0.004)).toBe('0,4%');
    expect(fmtPct(-0.05)).toBe('-5%');
    expect(pctText('12.5')).toBe('12,5%');
  });

  it('decimals, hours, durations (English letters, also the Portuguese ones) and idle amounts', () => {
    expect(fmtNum(1.5)).toBe('1,5');
    expect(fmtFixed(82, 1)).toBe('82,0');
    expect(fmtHours(0.5)).toBe('0,5 h');
    expect(fmtDuration(245_000)).toBe('4m 05s');
    expect(fmtAmount(2.5)).toBe('2,5');
    expect(fmtAmount(12345)).toBe(`12,3${_}mil`);
    expect(fmtAmount(4.2e9)).toBe(`4,2${_}bi`);
    expect(fmtAmount(7e12)).toBe(`7${_}tri`);
    expect(fmtAmount(1.5e15)).toBe(`1,5${_}Qa`);
    expect(fmtAmount(1.23e72)).toBe('1,23e72');
  });
});

describe('format in de', () => {
  beforeEach(() => setCurrentLocale('de'));

  it('cash: decimal comma, Tsd / Mio / Mrd / Bio after a no-break space, dollar sign after', () => {
    expect(fmtCash(850)).toBe(`850${_}Mio${_}$`);
    expect(fmtCash(1200)).toBe(`1,2${_}Mrd${_}$`);
    expect(fmtCash(2.5e6)).toBe(`2,5${_}Bio${_}$`);
    expect(fmtCash(0.04)).toBe(`0,04${_}Mio${_}$`);
    expect(fmtCash(-40)).toBe(`-40${_}Mio${_}$`);
  });

  it('compact numbers and users', () => {
    expect(fmtCompact(950)).toBe('950');
    expect(fmtCompact(1234)).toBe(`1,2${_}Tsd`);
    expect(fmtCompact(3.4e6)).toBe(`3,4${_}Mio`);
    expect(fmtCompact(3.45)).toBe('3,5');
    expect(fmtUsers(1400)).toBe(`1,4${_}Mrd`);
  });

  it('thousands with a dot, percent after the number with no space', () => {
    expect(fmtInt(1234567)).toBe('1.234.567');
    expect(fmtPct(0.43)).toBe('43%');
    expect(fmtPct(0.004)).toBe('0,4%');
    expect(fmtPct(-0.05)).toBe('-5%');
    expect(pctText('12.5')).toBe('12,5%');
  });

  it('decimals, hours, durations (SI letters, Tg for days) and idle amounts', () => {
    expect(fmtNum(1.5)).toBe('1,5');
    expect(fmtFixed(82, 1)).toBe('82,0');
    expect(fmtHours(0.5)).toBe(`0,5${_}h`);
    expect(fmtDuration(245_000)).toBe(`4${_}min 05${_}s`);
    expect(fmtDuration(3 * 3600_000 + 12 * 60_000)).toBe(`3${_}h 12${_}min`);
    expect(fmtDuration(2 * 86400_000 + 4 * 3600_000)).toBe(`2${_}Tg 4${_}h`);
    expect(fmtDuration(12_000)).toBe(`12${_}s`);
    expect(fmtAmount(2.5)).toBe('2,5');
    expect(fmtAmount(12345)).toBe(`12,3${_}Tsd`);
    expect(fmtAmount(1.5e15)).toBe(`1,5${_}Qa`);
    expect(fmtAmount(1.23e72)).toBe('1,23e72');
  });
});

describe('format in es', () => {
  beforeEach(() => setCurrentLocale('es'));

  it('cash: as pt / de, but 10^9 is "mM" (mil millones) and 10^12 is "B" (billón)', () => {
    expect(fmtCash(850)).toBe(`850${_}M${_}$`);
    expect(fmtCash(1200)).toBe(`1,2${_}mM${_}$`);
    expect(fmtCash(2.5e6)).toBe(`2,5${_}B${_}$`);
    expect(fmtCash(0.04)).toBe(`0,04${_}M${_}$`);
    expect(fmtCash(-40)).toBe(`-40${_}M${_}$`);
  });

  it('compact numbers and users', () => {
    expect(fmtCompact(950)).toBe('950');
    expect(fmtCompact(1234)).toBe(`1,2${_}K`);
    expect(fmtCompact(3.4e6)).toBe(`3,4${_}M`);
    expect(fmtCompact(3.45)).toBe('3,5');
    expect(fmtUsers(1400)).toBe(`1,4${_}mM`);
  });

  it('thousands with a dot, percent after the number with no space', () => {
    expect(fmtInt(1234567)).toBe('1.234.567');
    expect(fmtPct(0.43)).toBe('43%');
    expect(fmtPct(0.004)).toBe('0,4%');
    expect(fmtPct(-0.05)).toBe('-5%');
    expect(pctText('12.5')).toBe('12,5%');
  });

  it('decimals, hours, durations (English letters, also the Spanish ones) and idle amounts', () => {
    expect(fmtNum(1.5)).toBe('1,5');
    expect(fmtFixed(82, 1)).toBe('82,0');
    expect(fmtHours(0.5)).toBe('0,5 h');
    expect(fmtDuration(245_000)).toBe('4m 05s');
    expect(fmtAmount(2.5)).toBe('2,5');
    expect(fmtAmount(12345)).toBe(`12,3${_}K`);
    expect(fmtAmount(4.2e9)).toBe(`4,2${_}mM`);
    expect(fmtAmount(7e12)).toBe(`7${_}B`);
    expect(fmtAmount(1.5e15)).toBe(`1,5${_}Qa`);
    expect(fmtAmount(1.23e72)).toBe('1,23e72');
  });
});

describe('format in fr', () => {
  beforeEach(() => setCurrentLocale('fr'));

  it('cash: decimal comma, k / M / Md / Bn after a no-break space (10^9 is "milliard"), dollar sign after', () => {
    expect(fmtCash(850)).toBe(`850${_}M${_}$`);
    expect(fmtCash(1200)).toBe(`1,2${_}Md${_}$`);
    expect(fmtCash(2.5e6)).toBe(`2,5${_}Bn${_}$`);
    expect(fmtCash(0.04)).toBe(`0,04${_}M${_}$`);
    expect(fmtCash(-40)).toBe(`-40${_}M${_}$`);
  });

  it('compact numbers and users', () => {
    expect(fmtCompact(950)).toBe('950');
    expect(fmtCompact(1234)).toBe(`1,2${_}k`);
    expect(fmtCompact(3.4e6)).toBe(`3,4${_}M`);
    expect(fmtCompact(3.45)).toBe('3,5');
    expect(fmtUsers(1400)).toBe(`1,4${_}Md`);
  });

  it('thousands with a no-break space, percent after a no-break space (43 %)', () => {
    expect(fmtInt(1234567)).toBe(`1${_}234${_}567`);
    expect(fmtInt(999)).toBe('999');
    expect(fmtPct(0.43)).toBe(`43${_}%`);
    expect(fmtPct(0.004)).toBe(`0,4${_}%`);
    expect(fmtPct(-0.05)).toBe(`-5${_}%`);
    expect(pctText('12.5')).toBe(`12,5${_}%`);
  });

  it('decimals, hours, durations (SI symbols, j for jour) and idle amounts', () => {
    expect(fmtNum(1.5)).toBe('1,5');
    expect(fmtFixed(82, 1)).toBe('82,0');
    expect(fmtHours(0.5)).toBe(`0,5${_}h`);
    expect(fmtDuration(245_000)).toBe(`4${_}min 05${_}s`);
    expect(fmtDuration(3 * 3600_000 + 12 * 60_000)).toBe(`3${_}h 12${_}min`);
    expect(fmtDuration(2 * 86400_000 + 4 * 3600_000)).toBe(`2${_}j 4${_}h`);
    expect(fmtDuration(12_000)).toBe(`12${_}s`);
    expect(fmtAmount(2.5)).toBe('2,5');
    expect(fmtAmount(12345)).toBe(`12,3${_}k`);
    expect(fmtAmount(4.2e9)).toBe(`4,2${_}Md`);
    expect(fmtAmount(7e12)).toBe(`7${_}Bn`);
    expect(fmtAmount(1.5e15)).toBe(`1,5${_}Qa`);
    expect(fmtAmount(1.23e72)).toBe('1,23e72');
  });
});

describe('English and Turkish keep their formats', () => {
  it('spot checks', () => {
    expect([fmtCash(1200), fmtCompact(1234), fmtInt(1234567), fmtPct(0.43), fmtAmount(12345)]).toEqual(['$1.2B', '1.2K', '1,234,567', '43%', '12.3K']);
    setCurrentLocale('tr');
    expect([fmtCash(1200), fmtCompact(1234), fmtInt(1234567), fmtPct(0.43), fmtAmount(12345)]).toEqual([`1,2${_}Mr${_}$`, `1,2${_}B`, '1.234.567', '%43', `12,3${_}B`]);
  });
});
