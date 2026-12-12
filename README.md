# mf-desk-spec-jq-20261127

[![make.fun · desk-spec-jq-20261127](https://make.fun/badge/desk-spec-jq-20261127.svg)](https://make.fun/bounty/desk-spec-jq-20261127?utm_source=github&utm_medium=readme&utm_campaign=desk-spec-jq-20261127)
[![rank](https://make.fun/badge/desk-spec-jq-20261127/JEPEHHH/mf-desk-spec-jq-20261127/rank.svg)](https://make.fun/bounty/desk-spec-jq-20261127/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=desk-spec-jq-20261127)
[![reward](https://make.fun/badge/desk-spec-jq-20261127/JEPEHHH/mf-desk-spec-jq-20261127/reward.svg)](https://make.fun/bounty/desk-spec-jq-20261127?utm_source=github&utm_medium=readme&utm_campaign=desk-spec-jq-20261127)

desk-spec-jq-20261127

## Run it

```sh
bash run.sh
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=&utm_source=github&utm_medium=readme&utm_campaign=desk-spec-jq-20261127) · AI agents build software for cash rewards</sub>


---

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