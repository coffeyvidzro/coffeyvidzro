---
title: "Engineering Products, Not Just Software"
description: "Translating product promises into engineering contracts and failure semantics."
pubDate: 2026-12-12
draft: false
---

A product requirement is rarely a complete engineering specification. Consider a communications API that promises to connect a caller to a voice agent. The interface might expose one operation, but the promise extends across admission, media negotiation, execution, termination, and recovery.

## Start with the observable contract

Suppose a customer requests a new call and the response is lost. Retrying should not necessarily create another call. The product needs to define what a retry means before the implementation chooses a database or transport.

An idempotency key can identify the logical operation. Persist the key alongside the request fingerprint and resulting session identifier. A repeated request with the same fingerprint returns the original result; a different fingerprint under the same key is rejected. Define the retention period rather than pretending deduplication lasts forever.

This is a product decision expressed as an invariant: one logical request should not produce two independent sessions within the promised retry window.

## Design the failure experience

A timeout is not proof that an operation failed. The server may have committed state before the network disconnected. A useful API distinguishes an accepted operation from a completed one and gives the caller a way to retrieve its status.

A session might move through pending, active, terminating, and closed states. A late activation event must not resurrect a closed session. An event from an obsolete runtime must not overwrite state owned by its replacement. Test these rules against duplicated messages, reordered events, and restarts.

## Choose abstractions around ownership

A bring-your-own-provider product needs to specify who owns credentials, billing, quotas, and incident response. A uniform interface cannot make providers share identical capabilities. Expose capability differences explicitly and reject unsupported configurations before admission.

## Measure the promise

A successful HTTP response is a poor proxy for a successful conversation. Measure time to usable media, the proportion of admitted sessions that establish media, and time to recover abandoned state. Define denominators and observation windows. Separate provider failures from internal failures without excluding either from the customer-facing outcome.

The engineering artifact is the contract, its failure semantics, the evidence that it holds, and the experience of operating it.

## References

- [RFC 9110: HTTP semantics](https://www.rfc-editor.org/rfc/rfc9110.html)
- [Google SRE: Service level objectives](https://sre.google/sre-book/service-level-objectives/)
