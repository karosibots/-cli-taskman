# cli-taskman

A zero-dependency command-line todo list. One file, no npm install, storage
is a local `tasks.json`.

## Usage

```bash
node task.js add "Buy milk"
node task.js list
node task.js done 1
node task.js remove 1
```

Optionally link it globally:

```bash
npm link
task add "Buy milk"
```
