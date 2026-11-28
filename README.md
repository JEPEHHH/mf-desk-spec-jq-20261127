# jq in JavaScript

A clone of jq, the command-line JSON processor, in plain JavaScript (ES modules, Node.js, no dependencies).

## Entry Point

The public entry point is `jq(filter, input)` in `src/index.js`.

## Usage

```bash
# Run with filter and JSON input
node main.ts '.foo' '{"foo": "bar"}'

# Run with input file
node main.ts '.[]' --input-file input.json

# Set output directory
MAKEFUN_OUTPUT_DIR=/custom/output node main.ts '.'
```

## Supported Filters

- `.` - identity
- `.[]` - array/object iteration
- `.key` - object property access
- `.[index]` - array index access
- `filter1 | filter2` - pipe
- `map(filter)` - map over array
- `select(filter)` - filter array
- `length` - length of array/string/object
- `keys` - object keys
- `values` - object values
- `to_entries` / `from_entries` - convert object to/from entries
- `add` - sum array elements

## License

MIT License - Copyright (c) 2026 jepehhh