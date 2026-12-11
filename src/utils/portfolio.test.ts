import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildContactWhatsAppMessage,
  buildWhatsAppUrl,
  validateContactForm,
} from './whatsapp';
import { BRAND, PRICING_PLANS, PROJECTS, SERVICES, WHY_CHOOSE_ME } from '../data/portfolio';

test('BRAND location includes Mpumalanga Witbank and Free State Qwa-Qwa', () => {
  assert.ok(BRAND.location.includes('Witbank'));
  assert.ok(BRAND.location.includes('Mpumalanga'));
  assert.ok(BRAND.location.includes('Qwa-Qwa'));
  assert.ok(BRAND.location.includes('Free State'));
  const localItem = WHY_CHOOSE_ME.find((item) => item.title === 'Local');
  assert.ok(localItem?.description.includes('Witbank'));
  assert.ok(localItem?.description.includes('Mpumalanga'));
  assert.ok(localItem?.description.includes('Qwa-Qwa'));
  assert.ok(localItem?.description.includes('Free State'));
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
