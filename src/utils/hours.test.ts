import test from 'node:test';
import assert from 'node:assert/strict';
import { getBusinessStatus } from './hours';

// Helper: America/Sao_Paulo is UTC-3 (no DST since 2019).
// Passing explicit -03:00 ISO strings creates exact moments in Sao Paulo time.

test('weekday open during 09:00–18:59 in America/Sao_Paulo', () => {
  // Monday 2026-12-14 09:00 BRT
  const openStart = getBusinessStatus(new Date('2026-12-14T09:00:00-03:00'));
  assert.equal(openStart.isOpen, true);
  assert.equal(openStart.activeGroup, 'weekdays');
  assert.equal(openStart.shortLabel, 'Aberto');
  assert.match(openStart.detailLabel, /Fecha às 19h/);

  // Friday 2026-12-18 18:59 BRT
  const beforeClose = getBusinessStatus(new Date('2026-12-18T18:59:00-03:00'));
  assert.equal(beforeClose.isOpen, true);
  assert.equal(beforeClose.activeGroup, 'weekdays');
});

test('weekday closed before 09:00 and at/after 19:00', () => {
  // Monday 08:59 BRT
  const beforeOpen = getBusinessStatus(new Date('2026-12-14T08:59:00-03:00'));
  assert.equal(beforeOpen.isOpen, false);
  assert.equal(beforeOpen.shortLabel, 'Fechado');
  assert.match(beforeOpen.detailLabel, /Abre hoje às 09h/);

  // Friday 19:00 BRT -> next is Saturday 08h
  const fridayNight = getBusinessStatus(new Date('2026-12-18T19:00:00-03:00'));
  assert.equal(fridayNight.isOpen, false);
  assert.match(fridayNight.detailLabel, /Abre sábado às 08h/);
});

test('Saturday opens at 08:00 and closes at 19:00', () => {
  // Saturday 2026-12-19 08:00 BRT
  const satOpen = getBusinessStatus(new Date('2026-12-19T08:00:00-03:00'));
  assert.equal(satOpen.isOpen, true);
  assert.equal(satOpen.activeGroup, 'saturday');
  assert.match(satOpen.detailLabel, /Fecha às 19h/);

  // Saturday 19:05 BRT -> next is Sunday 09h
  const satClosed = getBusinessStatus(new Date('2026-12-19T19:05:00-03:00'));
  assert.equal(satClosed.isOpen, false);
  assert.match(satClosed.detailLabel, /Abre domingo às 09h/);
});

test('Sunday opens at 09:00 and closes at 12:00', () => {
  // Sunday 2026-12-20 11:59 BRT
  const sunOpen = getBusinessStatus(new Date('2026-12-20T11:59:00-03:00'));
  assert.equal(sunOpen.isOpen, true);
  assert.equal(sunOpen.activeGroup, 'sunday');
  assert.match(sunOpen.detailLabel, /Fecha às 12h/);

  // Sunday 12:00 BRT -> closed, opens Monday 09h
  const sunClosed = getBusinessStatus(new Date('2026-12-20T12:00:00-03:00'));
  assert.equal(sunClosed.isOpen, false);
  assert.match(sunClosed.detailLabel, /Abre segunda-feira às 09h/);
});
