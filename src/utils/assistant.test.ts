import test from 'node:test';
import assert from 'node:assert/strict';
import { getAssistantReply, normalizeText } from './assistant';
import { BUSINESS } from '../data/business';

test('normalizeText removes accents, punctuation, and extra spaces', () => {
  assert.equal(normalizeText('  Qual é o HORÁRIO de Sábado?! '), 'qual e o horario de sabado');
  assert.equal(normalizeText('Localização — Jardim Jordão'), 'localizacao jardim jordao');
});

test('hours intent returns live Sao Paulo status and exact real schedule', () => {
  const mondayAfternoon = new Date('2026-12-14T15:00:00-03:00');
  const reply = getAssistantReply('Horários', mondayAfternoon);
  assert.match(reply.text, /Aberto agora • Fecha às 19h/);
  assert.match(reply.text, /Segunda a sexta: 09h às 19h/);
  assert.match(reply.text, /Sábado: 08h às 19h/);
  assert.match(reply.text, /Domingo: 09h às 12h/);
  assert.ok(reply.actions?.[0]?.href.startsWith('https://wa.me/5581985939566?text='));
});

test('price inquiry never invents prices and redirects to WhatsApp', () => {
  const reply = getAssistantReply('Quanto custa o corte e barba?');
  assert.doesNotMatch(reply.text, /R\$/);
  assert.match(reply.text, /WhatsApp/i);
  assert.ok(reply.actions?.[0]?.href.includes('wa.me/5581985939566'));
});

test('location intent includes exact address, Street View URL, and Google Maps URL', () => {
  const reply = getAssistantReply('Onde fica a barbearia?');
  assert.ok(reply.text.includes('Rua São Bento, 106'));
  assert.ok(reply.actions?.some((a) => a.href === BUSINESS.streetViewUrl));
  assert.ok(reply.actions?.some((a) => a.href === BUSINESS.mapsDirectionsUrl));
});

test('kids service intent handles accented variations and builds encoded WhatsApp link', () => {
  const reply = getAssistantReply('Vocês fazem corte para criança?');
  assert.match(reply.text, /Corte Kids/);
  assert.ok(reply.actions?.[0]?.href.includes(encodeURIComponent('Corte Kids')));
});

test('instagram intent links to official @sr._sena_ account', () => {
  const reply = getAssistantReply('Qual o Instagram de vocês?');
  assert.ok(reply.text.includes('@sr._sena_'));
  assert.equal(reply.actions?.[0]?.href, BUSINESS.instagramUrl);
});
