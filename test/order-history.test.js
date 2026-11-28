'use strict';

var test = require('node:test');
var assert = require('node:assert/strict');
var orders = require('../lib/orders');

function makeDb(orderDates) {
  return {
    orders: orderDates.map(function (date, index) {
      return { id: index + 1, date: date, status: 'completed' };
    })
  };
}

test('order history sorts dates chronologically, newest first', function () {
  var db = makeDb(['15/01/2024', '01/02/2024']);

  var result = orders.list(db, {});

  assert.deepEqual(result.map(function (order) { return order.date; }), [
    '01/02/2024',
    '15/01/2024'
  ]);
});

test('from date filter excludes dates before the selected day', function () {
  var db = makeDb(['15/01/2024', '01/02/2024']);

  var result = orders.list(db, { from: '2024-02-01' });

  assert.deepEqual(result.map(function (order) { return order.date; }), [
    '01/02/2024'
  ]);
});

test('to date filter includes dates before the selected day', function () {
  var db = makeDb(['15/01/2024', '01/02/2024']);

  var result = orders.list(db, { to: '2024-02-01' });

  assert.deepEqual(result.map(function (order) { return order.date; }), [
    '01/02/2024',
    '15/01/2024'
  ]);
});
