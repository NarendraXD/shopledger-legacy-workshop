'use strict';

var test = require('node:test');
var assert = require('node:assert/strict');
var ledger = require('../lib/ledger');

function makeDb() {
  return {
    nextSettlementId: 501,
    customers: [{
      id: 7,
      name: 'In-memory customer',
      openingBalance: 0,
      totalBilled: 100,
      totalSettled: 0,
      creditLimit: 5000
    }],
    settlements: []
  };
}

test('string settlement amounts are added numerically to customer totals', function () {
  var db = makeDb();

  var first = ledger.recordSettlement(db, 7, '10', 'cash', 'first payment');
  var second = ledger.recordSettlement(db, 7, '5', 'upi', 'second payment');

  assert.equal(first.ok, true);
  assert.equal(second.ok, true);
  assert.equal(db.customers[0].totalSettled, 15);
  assert.equal(db.customers[0].balance, 85);
  assert.deepEqual(db.settlements.map(function (entry) { return entry.amount; }), [5, 10]);
});
