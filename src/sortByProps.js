function sortByProps(obj, order) {
  const result = [];
  const otherKeys = [];

  for (const key in obj) {
    if (Object.prototype.hasOwnProperty.call(obj, key)) {
      if (order.includes(key)) {
        result.push({ key, value: obj[key] });
      } else {
        otherKeys.push(key);
      }
    }
  }

  result.sort((a, b) => order.indexOf(a.key) - order.indexOf(b.key));

  otherKeys.sort();
  for (const key of otherKeys) {
    result.push({ key, value: obj[key] });
  }

  return result;
}

module.exports = sortByProps;