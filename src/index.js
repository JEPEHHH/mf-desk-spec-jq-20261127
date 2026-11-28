export function jq(filter, input) {
  if (filter === '.') {
    return input;
  }

  if (filter === '.[]') {
    if (Array.isArray(input)) {
      return input;
    }
    return [input];
  }

  if (filter.startsWith('.[') && filter.endsWith(']')) {
    const key = filter.slice(2, -1);
    if (key.startsWith('"') && key.endsWith('"')) {
      const prop = key.slice(1, -1);
      return input?.[prop];
    }
    const idx = parseInt(key, 10);
    if (!Number.isNaN(idx) && Array.isArray(input)) {
      return input[idx];
    }
    return input?.[key];
  }

  if (filter.includes('|')) {
    const parts = filter.split('|').map(p => p.trim());
    let result = input;
    for (const part of parts) {
      result = jq(part, result);
    }
    return result;
  }

  if (filter.startsWith('map(') && filter.endsWith(')')) {
    const inner = filter.slice(4, -1);
    if (Array.isArray(input)) {
      return input.map(item => jq(inner, item));
    }
    return [];
  }

  if (filter.startsWith('select(') && filter.endsWith(')')) {
    const inner = filter.slice(7, -1);
    if (Array.isArray(input)) {
      return input.filter(item => {
        const res = jq(inner, item);
        return res !== false && res !== null && res !== undefined && res !== '';
      });
    }
    const res = jq(inner, input);
    return (res !== false && res !== null && res !== undefined && res !== '') ? input : null;
  }

  if (filter === 'length') {
    if (Array.isArray(input)) return input.length;
    if (typeof input === 'string') return input.length;
    if (input && typeof input === 'object') return Object.keys(input).length;
    return 0;
  }

  if (filter === 'keys') {
    if (input && typeof input === 'object') {
      return Object.keys(input);
    }
    return [];
  }

  if (filter === 'values') {
    if (input && typeof input === 'object') {
      return Object.values(input);
    }
    return [];
  }

  if (filter === 'to_entries') {
    if (input && typeof input === 'object') {
      return Object.entries(input).map(([k, v]) => ({ key: k, value: v }));
    }
    return [];
  }

  if (filter === 'from_entries') {
    if (Array.isArray(input)) {
      return input.reduce((acc, item) => {
        if (item && typeof item === 'object' && 'key' in item && 'value' in item) {
          acc[item.key] = item.value;
        }
        return acc;
      }, {});
    }
    return {};
  }

  if (filter === 'add') {
    if (Array.isArray(input)) {
      return input.reduce((a, b) => a + b, 0);
    }
    return 0;
  }

  if (filter.startsWith('.')) {
    const path = filter.slice(1).split('.');
    let result = input;
    for (const part of path) {
      if (result === null || result === undefined) return null;
      if (part.endsWith(']') && part.includes('[')) {
        const [key, idxStr] = part.split('[');
        const idx = parseInt(idxStr.slice(0, -1), 10);
        result = key ? result[key] : result;
        if (Array.isArray(result)) {
          result = result[idx];
        }
      } else {
        result = result[part];
      }
    }
    return result;
  }

  return null;
}

export function run(filter, inputJson) {
  let input;
  try {
    input = JSON.parse(inputJson);
  } catch {
    return { error: 'Invalid JSON input' };
  }

  try {
    const output = jq(filter, input);
    return { output: JSON.stringify(output) };
  } catch (e) {
    return { error: e.message };
  }
}