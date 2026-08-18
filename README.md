# perry-proof-qa

A small dependency-free Bun project used to exercise Perry's proof-first review
loop end to end. It stays dependency-free on purpose: the proof executor runs
candidate tests inside a sandbox with no network, so anything needing
`bun install` could not be proven there.

```sh
bun test
```

Second probe branch, never read by the extension.
