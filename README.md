# sigil-hook

Small TypeScript helpers for **constant-time webhook comparisons** using Node's `crypto` module—useful when wiring agent callbacks, custodial alerts, or blockchain indexer hooks.

## Usage

```ts
import { verifyHexWebhook } from "./verify.js";

verifyHexWebhook(secret, rawBody, signatureHex);
```

## Threat model

Assume secrets live outside revision control and callers never log raw bodies alongside signatures.
