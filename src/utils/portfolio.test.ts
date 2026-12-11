import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CODE_PALETTE,
  HEADLINE_WORDS,
  clamp,
  computeScrollProgress,
  computeWordProgress,
  easeOutCubic,
  generateCodeTokens,
  generateHeadlineScatterSpecs,
} from './heroMath';
import {
  buildContactWhatsAppMessage,
  buildWhatsAppUrl,
  validateContactForm,
} from './whatsapp';

test('clamp constrains numbers within bounds', () => {
  assert.equal(clamp(-0.5, 0, 1), 0);
  assert.equal(clamp(0.42, 0, 1), 0.42);
  assert.equal(clamp(1.8, 0, 1), 1);
});

test('easeOutCubic starts at 0, ends at 1, and decelerates monotonically', () => {
  assert.equal(easeOutCubic(0), 0);
  assert.equal(easeOutCubic(1), 1);
  assert.ok(easeOutCubic(0.5) > 0.5);
  assert.ok(easeOutCubic(0.25) < easeOutCubic(0.5));
});

test('computeScrollProgress maps scroll position across tall sticky stage', () => {
  assert.equal(computeScrollProgress(0, 0, 2700, 900), 0);
  assert.equal(computeScrollProgress(900, 0, 2700, 900), 0.5);
  assert.equal(computeScrollProgress(1800, 0, 2700, 900), 1);
  assert.equal(computeScrollProgress(2400, 0, 2700, 900), 1);
});

test('computeWordProgress applies stagger and reaches 1 before end of hero', () => {
  const total = HEADLINE_WORDS.length;
  assert.equal(computeWordProgress(0, 0, total), 0);
  assert.equal(computeWordProgress(0, total - 1, total), 0);

  const midFirst = computeWordProgress(0.35, 0, total);
  const midLast = computeWordProgress(0.35, total - 1, total);
  assert.ok(midFirst > midLast, 'first word should lead last word due to stagger');

  for (let i = 0; i < total; i++) {
    assert.equal(computeWordProgress(0.8, i, total), 1);
  }
});

test('generateCodeTokens returns ~25 tokens on mobile and 50-60 tokens on desktop', () => {
  const mobileTokens = generateCodeTokens(true);
  const desktopTokens = generateCodeTokens(false);

  assert.equal(mobileTokens.length, 25);
  assert.ok(desktopTokens.length >= 50 && desktopTokens.length <= 60);

  const allowedColors = new Set<string>(CODE_PALETTE);
  for (const token of [...mobileTokens, ...desktopTokens]) {
    assert.ok(allowedColors.has(token.color));
    assert.ok(token.xPercent >= 0 && token.xPercent <= 100);
    assert.ok(token.yPercent >= 0 && token.yPercent <= 100);
    assert.equal(
      token.xPercent > 36 && token.xPercent < 64 && token.yPercent > 79,
      false,
      'code token should not overlap bottom-center scroll hint'
    );
  }
});

test('generateHeadlineScatterSpecs keeps all 8 headline words inside viewport bounds', () => {
  const specs = generateHeadlineScatterSpecs(HEADLINE_WORDS.length, 1440, 900);
  assert.equal(specs.length, 8);
  for (const spec of specs) {
    assert.ok(spec.startX > 0 && spec.startX < 1440);
    assert.ok(spec.startY > 0 && spec.startY < 900);
    assert.ok(spec.startScale > 0.4 && spec.startScale < 1);
  }
});

test('WhatsApp URL and contact form validation work properly', () => {
  const invalid = validateContactForm({ name: ' ', message: 'hi' });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.message);

  const valid = validateContactForm({
    name: 'Thabo',
    business: 'Thabo Plumbing',
    message: 'I need a website for my business.',
  });
  assert.equal(valid.valid, true);

  const msg = buildContactWhatsAppMessage({
    name: 'Thabo',
    business: 'Thabo Plumbing',
    message: 'I need a website for my business.',
  });
  assert.equal(
    msg,
    'Hi Teboho, my name is Thabo (Thabo Plumbing). I need a website for my business.'
  );

  const url = buildWhatsAppUrl('27638600133', 'Hi Teboho, I saw your portfolio.');
  assert.equal(
    url,
    'https://wa.me/27638600133?text=Hi%20Teboho%2C%20I%20saw%20your%20portfolio.'
  );
});

import {
  computeActiveServiceCount,
  computeFirstCardSettleProgress,
  computeServiceCardUnfold,
  computeServiceListShiftY,
} from './servicesStackMath';
import { PRICING_PLANS, PROJECTS, SERVICES } from '../data/portfolio';

test('SERVICES includes 6 cards ending with AI Agents for Your Business', () => {
  assert.equal(SERVICES.length, 6);
  assert.equal(SERVICES[5].title, 'AI Agents for Your Business');
});

test('PROJECTS includes all 6 live websites including TKM Building & Renovation', () => {
  assert.equal(PROJECTS.length, 6);
  assert.equal(PROJECTS[2].name, 'Moments Away Guest House');
  assert.equal(PROJECTS[2].url, 'https://moments-away-guest-house.vercel.app/');
  assert.equal(PROJECTS[3].name, 'Lebakeng Guesthouse');
  assert.equal(PROJECTS[3].url, 'https://lebakeng-guesthouse.vercel.app/');
  assert.equal(PROJECTS[4].name, 'Oupa Motors Auto Repair');
  assert.equal(PROJECTS[4].url, 'https://oupa-motors-auto-repair.vercel.app/');
  assert.equal(PROJECTS[5].name, 'TKM Building & Renovation');
  assert.equal(PROJECTS[5].url, 'https://tkm-building-renovation.vercel.app/');
  for (const project of PROJECTS) {
    assert.ok(project.name.length > 0);
    assert.ok(project.type.length > 0);
    assert.ok(project.url.startsWith('https://'));
    assert.ok(project.description.length > 0);
  }
});

test('PRICING_PLANS defines two once-off packages and two optional monthly plans', () => {
  assert.equal(PRICING_PLANS.length, 4);
  const onceOff = PRICING_PLANS.filter((p) => p.group === 'once-off');
  const monthly = PRICING_PLANS.filter((p) => p.group === 'monthly');

  assert.equal(onceOff.length, 2);
  assert.equal(monthly.length, 2);

  assert.equal(onceOff[0].name, 'Website Package');
  assert.equal(onceOff[0].price, 'R1,500');
  assert.equal(onceOff[1].name, 'Website + AI Agent Package');
  assert.equal(onceOff[1].price, 'R2,500');
  assert.equal(onceOff[1].badge, 'Most powerful');

  assert.equal(monthly[0].name, 'All-Inclusive Monthly Plan');
  assert.equal(monthly[0].price, 'R297');
  assert.equal(monthly[1].name, 'AI Agent Plan');
  assert.equal(monthly[1].price, 'R397');
  assert.equal(monthly[1].badge, 'Most powerful');
  assert.equal(monthly[1].featured, true);
});

test('servicesStackMath unfolds cards sequentially and keeps newest card in view', () => {
  assert.equal(computeFirstCardSettleProgress(0), 0);
  assert.equal(computeFirstCardSettleProgress(0.2), 1);

  assert.equal(computeServiceCardUnfold(0, 0, 6), 1);
  assert.equal(computeServiceCardUnfold(0, 1, 6), 0);
  assert.equal(computeServiceCardUnfold(0, 5, 6), 0);

  // Mid-scroll: earlier cards unfold ahead of later cards
  const mid1 = computeServiceCardUnfold(0.45, 1, 6);
  const mid4 = computeServiceCardUnfold(0.45, 4, 6);
  assert.ok(mid1 > mid4);

  // End of scroll: all 6 cards settled
  for (let i = 0; i < 6; i++) {
    assert.equal(computeServiceCardUnfold(0.95, i, 6), 1);
  }

  assert.equal(computeActiveServiceCount(0, 6), 1);
  assert.equal(computeActiveServiceCount(0.95, 6), 6);

  const mockTargets = Array.from({ length: 6 }, (_, i) => ({
    restTop: i * 200,
    restBottom: (i + 1) * 200 - 16,
    restCenterX: 180,
    restCenterY: i * 200 + 92,
    width: 340,
    height: 184,
  }));

  const shiftAtStart = computeServiceListShiftY(mockTargets, 600, 0);
  const shiftAtEnd = computeServiceListShiftY(mockTargets, 600, 1);
  assert.equal(shiftAtStart, 0);
  assert.ok(shiftAtEnd < -500, 'list should shift upward on tall 1-col mobile stack');
});
