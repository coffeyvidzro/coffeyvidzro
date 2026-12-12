---
title: "Why AI Agents Should Not Have Standing Credentials"
description: "Task-scoped authorization, argument binding, and replay resistance."
pubDate: 2026-12-12
draft: false
---

An autonomous agent can propose an action, but its ability to propose an action should not imply authority to execute it. A model may misunderstand a request, receive untrusted input, or operate on stale context. A reusable service credential makes the consequences depend on its entire permission set.

## Establish the execution boundary

Consider a voice agent requesting a change to a customer record. The model emits a structured tool request. A trusted gateway resolves the tool definition and validates arguments. An authorization service evaluates the authenticated workload, session ownership, policy, and required customer confirmation.

An active call is only one prerequisite. It does not establish caller identity or consent. If permitted, the authorization service issues a short-lived capability intended for the execution gateway. The provider credential remains outside the model context.

## Bind authority to the operation

A capability should identify its issuer, audience, subject, session, ownership generation, tool version, expiration, and unique invocation identifier. Bind the validated arguments through a digest of a deterministic representation.

The gateway independently verifies the signature, audience, expiration, and argument binding. Canonicalization must be shared by issuer and verifier. Short expiration reduces the time a stolen capability is useful, but does not prevent replay within that interval.

## Enforce single use

A durable invocation record with a uniqueness constraint can prevent concurrent requests from independently claiming the same authorization. The claim must be atomic, and the gateway must check current ownership and relevant session state at execution time.

Single-use authorization is not exactly-once external execution. A provider may complete an operation before the gateway loses its response. If the provider supports idempotency keys, use the stable invocation identifier for retries. Otherwise record an uncertain outcome and reconcile rather than automatically repeating an irreversible operation.

A session can end between authorization and execution. Revalidation reduces that window, but an external side effect cannot generally be made atomic with local call state. Define the allowed race semantics explicitly.

## Keep the audit trail useful

Record the policy decision, invocation identifier, session generation, tool version, and outcome. Avoid logging credentials or unnecessary customer data. Restrict audit access and define retention.

Test concurrent redemption, expiration, modified arguments, stale ownership, terminated sessions, and uncertain provider responses. Also test legitimate requests: a boundary that routinely rejects valid operations creates pressure to bypass it.

The objective is to make execution authority independent of model judgment, limited to a verified operation, and accountable to the system granting it.

## References

- [RFC 9700: OAuth 2.0 security best current practice](https://www.rfc-editor.org/rfc/rfc9700.html)
- [RFC 8785: JSON canonicalization](https://www.rfc-editor.org/rfc/rfc8785.html)
- [RFC 8725: JWT best current practices](https://www.rfc-editor.org/rfc/rfc8725.html)
