import test from 'node:test';
import assert from 'node:assert/strict';
import { MENU_ITEMS } from '../data/cafeData';
import {
  calculateItemUnitPrice,
  calculateOrderTotals,
  clampComparisonPercent,
  filterAndSortMenu,
  formatVND,
  generateReferenceCode,
  normalizeVietnamese,
  stepGalleryIndex,
  validateBookingForm,
  validateOrderForm,
  validateVietnamesePhone,
} from './cafeLogic';

test('normalizeVietnamese strips Vietnamese diacritics and đ/Đ accurately', () => {
  assert.equal(normalizeVietnamese('Cà phê Sữa Đá 1%'), 'ca phe sua da 1%');
  assert.equal(normalizeVietnamese('Đường Lý Thái Tổ'), 'duong ly thai to');
});

test('filterAndSortMenu supports category filter, diacritic-free search, and price sorting', () => {
  const coffeeOnly = filterAndSortMenu(MENU_ITEMS, {
    category: 'coffee',
    query: '',
    sortBy: 'price_asc',
  });
  assert.ok(coffeeOnly.length > 0);
  assert.ok(coffeeOnly.every((item) => item.category === 'coffee'));
  for (let i = 1; i < coffeeOnly.length; i += 1) {
    assert.ok(coffeeOnly[i].price >= coffeeOnly[i - 1].price);
  }

  const searchMuoi = filterAndSortMenu(MENU_ITEMS, {
    category: 'all',
    query: 'muoi',
    sortBy: 'featured',
  });
  assert.equal(searchMuoi.length, 1);
  assert.equal(searchMuoi[0].id, 'cf-muoi');
});

test('calculateItemUnitPrice applies size L upcharge only when supported', () => {
  const coffee = MENU_ITEMS.find((i) => i.id === 'cf-muoi')!;
  assert.equal(calculateItemUnitPrice(coffee, 'M'), 35000);
  assert.equal(calculateItemUnitPrice(coffee, 'L'), 42000);

  const croissant = MENU_ITEMS.find((i) => i.id === 'croissant-bo')!;
  assert.equal(calculateItemUnitPrice(croissant, 'L'), 32000);
});

test('calculateOrderTotals computes pickup vs delivery fee threshold correctly', () => {
  const pickupTotals = calculateOrderTotals([{ unitPrice: 35000, quantity: 2 }], 'pickup');
  assert.deepEqual(pickupTotals, {
    itemCount: 2,
    subtotal: 70000,
    deliveryFee: 0,
    total: 70000,
  });

  const paidDelivery = calculateOrderTotals([{ unitPrice: 35000, quantity: 2 }], 'delivery');
  assert.equal(paidDelivery.deliveryFee, 15000);
  assert.equal(paidDelivery.total, 85000);

  const freeDelivery = calculateOrderTotals([{ unitPrice: 55000, quantity: 2 }], 'delivery');
  assert.equal(freeDelivery.deliveryFee, 0);
  assert.equal(freeDelivery.total, 110000);
});

test('validateVietnamesePhone and form validators reject empty/invalid values', () => {
  assert.equal(validateVietnamesePhone('0974 443 778'), true);
  assert.equal(validateVietnamesePhone('+84974443778'), true);
  assert.equal(validateVietnamesePhone('12345'), false);

  const orderErrors = validateOrderForm({
    customerName: '',
    phone: '09123',
    fulfillmentMode: 'delivery',
    deliveryAddress: '',
  });
  assert.ok(orderErrors.customerName);
  assert.ok(orderErrors.phone);
  assert.ok(orderErrors.deliveryAddress);

  const validOrder = validateOrderForm({
    customerName: 'Minh Khang',
    phone: '0974 443 778',
    fulfillmentMode: 'pickup',
    deliveryAddress: '',
  });
  assert.deepEqual(validOrder, {});

  const bookingErrors = validateBookingForm({
    type: 'event',
    customerName: '',
    phone: '',
    date: '',
    timeSlot: '',
    guests: 0,
    zone: 'Sân vườn',
  });
  assert.ok(bookingErrors.customerName);
  assert.ok(bookingErrors.phone);
  assert.ok(bookingErrors.date);
  assert.ok(bookingErrors.guests);
});

test('formatVND and generateReferenceCode format cleanly', () => {
  assert.equal(formatVND(35000), '35.000đ');
  assert.equal(formatVND(1250000), '1.250.000đ');
  assert.equal(generateReferenceCode('1P', 1730001234), '1P-1234');
});

test('clampComparisonPercent and stepGalleryIndex enforce bounds and circular wrap', () => {
  assert.equal(clampComparisonPercent(-10), 5);
  assert.equal(clampComparisonPercent(120), 95);
  assert.equal(clampComparisonPercent(48.6), 49);
  assert.equal(clampComparisonPercent(Number.NaN), 50);

  assert.equal(stepGalleryIndex(0, -1, 6), 5);
  assert.equal(stepGalleryIndex(5, 1, 6), 0);
  assert.equal(stepGalleryIndex(2, 1, 6), 3);
  assert.equal(stepGalleryIndex(0, 1, 0), 0);
});
