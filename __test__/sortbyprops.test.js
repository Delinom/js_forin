const sortByProps = require('../src/sortByProps.js');

test('positive test', () => {
  const obj = { name: 'мечник', health: 10, level: 2, attack: 80, defence: 40 };
  const order = ['name', 'level'];
  const expected = [
    { key: 'name', value: 'мечник' },
    { key: 'level', value: 2 },
    { key: 'attack', value: 80 },
    { key: 'defence', value: 40 },
    { key: 'health', value: 10 },
  ];

  expect(sortByProps(obj, order)).toEqual(expected);
});

test('empty order', () => {
  const obj = { name: 'мечник', health: 10, level: 2 };
  const order = [];
  const expected = [
    { key: 'health', value: 10 },
    { key: 'level', value: 2 },
    { key: 'name', value: 'мечник' },
  ];

  expect(sortByProps(obj, order)).toEqual(expected);
});

test('order has full set of props', () => {
  const obj = { name: 'мечник', level: 2 };
  const order = ['level', 'name'];
  const expected = [
    { key: 'level', value: 2 },
    { key: 'name', value: 'мечник' },
  ];

  expect(sortByProps(obj, order)).toEqual(expected);
});

test('order has incorrect key', () => {
  const obj = { name: 'мечник' };
  const order = ['level', 'name', 'attack'];
  const expected = [{ key: 'name', value: 'мечник' }];

  expect(sortByProps(obj, order)).toEqual(expected);
});

test('empty object', () => {
  const obj = {};
  const order = ['name', 'level'];
  const expected = [];

  expect(sortByProps(obj, order)).toEqual(expected);
});

test('object with only 1 prop', () => {
  const obj = { health: 10 };
  const order = ['health'];
  const expected = [{ key: 'health', value: 10 }];

  expect(sortByProps(obj, order)).toEqual(expected);
});

test('correct sort with missing keys', () => {
  const obj = { name: 'мечник', level: 2 };
  const order = ['attack', 'defence', 'name'];
  const expected = [
    { key: 'name', value: 'мечник' },
    { key: 'level', value: 2 },
  ];

  expect(sortByProps(obj, order)).toEqual(expected);
});

test('inherited properties', () => {
  const parent = { inherited: true };
  const obj = Object.create(parent);
  obj.name = 'мечник';
  const order = ['name', 'inherited'];
  const expected = [{ key: 'name', value: 'мечник' }];

  expect(sortByProps(obj, order)).toEqual(expected);
});