const test = require('node:test');
const assert = require('node:assert');

const inventory = require('../lib/inventory');
const orders = require('../lib/orders');

function makeProduct(stock, reserved) {
  return { id: 1, name: 'Rice', stock, reserved };
}

test('CURRENT BEHAVIOUR: check allows buying the only sellable unit', function () {
  const product = makeProduct(1, 0);

  assert.deepStrictEqual(inventory.check([product], [{ id: 1, qty: 1 }]), { ok: true });
});

test('CURRENT BEHAVIOUR: check rejects quantity 2 when sellable stock is 1', function () {
  const product = makeProduct(1, 0);

  assert.deepStrictEqual(inventory.check([product], [{ id: 1, qty: 2 }]), {
    ok: false,
    msg: 'Rice is out of stock (1 sellable available)'
  });
});

test('CURRENT BEHAVIOUR: check allows quantity 0 when sellable stock is 1', function () {
  const product = makeProduct(1, 0);

  assert.deepStrictEqual(inventory.check([product], [{ id: 1, qty: 0 }]), { ok: true });
});

test('CURRENT BEHAVIOUR: stock 4 reserved 3 allows the 1 remaining sellable unit', function () {
  const product = makeProduct(4, 3);

  assert.strictEqual(inventory.getSellableStock(product), 1);
  assert.deepStrictEqual(inventory.check([product], [{ id: 1, qty: 1 }]), { ok: true });
});

test('CURRENT BEHAVIOUR: cancelling a pending order restores stock exactly once', function () {
  const product = {
    id: 7,
    sku: 'SKU-7',
    name: 'Rice',
    hsn: '1006',
    price: 20,
    stock: 4,
    reserved: 3
  };
  const order = {
    id: 1001,
    status: 'pending',
    paymentMode: 'cash',
    total: 20,
    items: [{
      id: product.id,
      sku: product.sku,
      name: product.name,
      hsn: product.hsn,
      price: product.price,
      qty: 1
    }]
  };
  const db = { products: [product], orders: [order] };
  const state = function () {
    return { stock: product.stock, reserved: product.reserved };
  };

  const beforeOrder = state();
  inventory.reserve(db.products, order.items);
  const afterReserve = state();
  const result = orders.cancel(db, order.id, 'Characterization test');
  const afterCancel = state();

  assert.deepStrictEqual(beforeOrder, { stock: 4, reserved: 3 });
  assert.deepStrictEqual(afterReserve, { stock: 3, reserved: 3 });
  assert.deepStrictEqual(afterCancel, { stock: 4, reserved: 3 });
  assert.strictEqual(result.ok, true);
  assert.strictEqual(result.order.status, 'cancelled');
});

test('CORRECT BEHAVIOUR: sellable limits and cancellation restore stock exactly once', async function (t) {
  await t.test('allows exactly the remaining sellable quantity', function () {
    const product = makeProduct(4, 3);

    assert.deepStrictEqual(inventory.check([product], [{ id: 1, qty: 1 }]), { ok: true });
  });

  await t.test('rejects more than the remaining sellable quantity', function () {
    const product = makeProduct(4, 3);

    assert.deepStrictEqual(inventory.check([product], [{ id: 1, qty: 2 }]), {
      ok: false,
      msg: 'Rice is out of stock (1 sellable available)'
    });
  });

  await t.test('restores a cancelled order to stock exactly once', function () {
    const product = { id: 7, sku: 'SKU-7', name: 'Rice', hsn: '1006', price: 20, stock: 4, reserved: 3 };
    const order = {
      id: 1001,
      status: 'pending',
      paymentMode: 'cash',
      total: 20,
      items: [{
        id: product.id,
        sku: product.sku,
        name: product.name,
        hsn: product.hsn,
        price: product.price,
        qty: 1
      }]
    };
    const db = { products: [product], orders: [order] };
    const state = function () {
      return { stock: product.stock, reserved: product.reserved };
    };

    const beforeOrder = state();
    inventory.reserve(db.products, order.items);
    const afterReserve = state();
    const firstCancel = orders.cancel(db, order.id, 'Characterization test');
    const afterFirstCancel = state();
    const secondCancel = orders.cancel(db, order.id, 'Characterization test');
    const afterSecondCancel = state();

    assert.deepStrictEqual(beforeOrder, { stock: 4, reserved: 3 });
    assert.deepStrictEqual(afterReserve, { stock: 3, reserved: 3 });
    assert.deepStrictEqual(afterFirstCancel, { stock: 4, reserved: 3 });
    assert.deepStrictEqual(afterSecondCancel, { stock: 4, reserved: 3 });
    assert.strictEqual(firstCancel.ok, true);
    assert.strictEqual(secondCancel.ok, false);
  });
});
