---
title: "Pairing Ed25519 and ML-DSA-65 for Post-Quantum Security"
description: "Designing hybrid digital signatures with Ed25519 and ML-DSA-65, including verification policy, domain separation, key rotation, and operational trade-offs."
pubDate: 2026-12-12
draft: false
---

Migrating a cryptographic system is not simply a matter of replacing one algorithm with another. Signatures are embedded in trust relationships, credential formats, verification policies, and operational workflows. A migration must preserve those relationships while changing the assumptions on which they depend.

Ed25519 and ML-DSA-65 offer an interesting pairing: an established elliptic-curve signature algorithm and a standardized lattice-based signature algorithm designed to resist quantum attacks.

## Two different security assumptions

Ed25519 is an EdDSA signature scheme based on Edwards25519. Its compact signatures and established implementations make it attractive for distributed systems. Its security, however, depends on a discrete logarithm problem that a sufficiently capable fault-tolerant quantum computer could solve using Shor's algorithm.

ML-DSA is the module-lattice-based digital signature algorithm standardized in NIST FIPS 204. Its security relies on different mathematical assumptions, including module lattice problems. ML-DSA-65 is the parameter set associated with NIST security category 3.

The pairing does not add their security strengths together. It aims to preserve authenticity if one component remains secure, subject to the construction, key management, and verification assumptions.

## The cost of hybrid signatures

| Component | Public key | Private key | Signature |
| --- | ---: | ---: | ---: |
| Ed25519 | 32 bytes | 32-byte seed | 64 bytes |
| ML-DSA-65 | 1,952 bytes | 4,032 bytes | 3,309 bytes |
| Combined | 1,984 bytes | 4,064 bytes | 3,373 bytes |

These are raw sizes, excluding framing, identifiers, certificates, and transport encoding. The Ed25519 private key figure refers to the seed rather than a library-specific expanded representation.

The signature pair alone occupies 3,373 bytes. For an authorization token transmitted repeatedly across service boundaries, that cost matters. Base64url encoding the concatenated signatures would require 4,498 characters without padding, before adding claims or envelope metadata.

## Define the verification contract

A hybrid design needs an unambiguous policy. For a strict dual-signature construction, acceptance requires both signatures to verify against the expected keys and the same canonical, domain-separated transcript.

```text
accept = verify_ed25519(public_key_1, transcript, signature_1)
     AND verify_ml_dsa_65(public_key_2, transcript, signature_2)
```

This is an illustrative verification policy, not a standardized wire format or a complete cryptographic construction.

An OR policy has a different security objective: an attacker who breaks either component may be able to forge an accepted message. Missing signatures, unknown algorithm identifiers, and malformed encodings must not silently trigger classical-only verification.

The expected algorithm suite must come from trusted verifier policy, not from an unauthenticated choice made by the sender.

## Bind the signatures to the protocol

Signing an arbitrary JSON string leaves room for disagreement about serialization and interpretation. Define a deterministic transcript that binds the protocol version, signature suite, purpose, key-pair identifier, and application message. Use unambiguous framing and a protocol-specific domain separator.

For an authorization credential, the application message might include the issuer, audience, expiration, invocation identifier, and digest of the validated operation. The verifier must check those claims independently of the signatures.

Both public keys must be authenticated as belonging to the same issuer and intended suite. Independent key generation does not remove the need to establish this binding. Otherwise, key substitution or inconsistent trust configuration can undermine the intended security property.

Use vetted implementations of the specified algorithms. Do not substitute an ad hoc prehash for the standardized signing modes or assume that a library's context parameter has identical semantics across algorithms.

## Applying the design to autonomous agents

Consider a runtime that issues short-lived authorization credentials for tool invocations. A trusted issuer evaluates policy and live session state before signing a credential. An execution gateway verifies the credential before allowing the operation.

Hybrid signatures can protect the authenticity of that authorization decision under the two cryptographic assumptions. They cannot establish whether the underlying policy decision was correct, prevent replay on their own, or prove that a session is still active.

Expiration, argument binding, current session validation, and atomic single-use redemption remain separate requirements. The model should not possess the signing keys.

## Plan the migration around trust

A deployment can first distribute authenticated hybrid verification keys, then introduce hybrid issuance, and finally enforce the new suite at every relevant verifier. Any temporary classical-only compatibility policy needs an explicit scope and retirement date.

Rotate the keys with versioned identifiers and clearly defined validity windows. Protect both private keys and account for compromise of the signing service itself: an attacker who controls the issuer may be able to obtain both signatures without breaking either algorithm.

Benchmark signing and verification latency, throughput, credential size, and key storage on the actual deployment platform. Test malformed signatures, missing components, mismatched key pairs, modified transcripts, and downgrade attempts. No performance claim follows from the algorithm selection alone.

## Signatures are not encryption

This pairing addresses authenticity and integrity. It does not provide confidentiality or post-quantum key establishment. A system that also needs quantum-resistant protection of confidential communications must separately address its key establishment and encryption protocols, including the risk of collecting encrypted traffic today for future decryption.

The objective is not to attach a post-quantum label to a system. It is to make its trust assumptions explicit and migrate them without weakening the authorization boundary.

## References

- [RFC 8032: Edwards-Curve Digital Signature Algorithm (EdDSA)](https://www.rfc-editor.org/rfc/rfc8032.html)
- [NIST FIPS 204: Module-Lattice-Based Digital Signature Standard](https://doi.org/10.6028/NIST.FIPS.204)
- [NIST FIPS 203: Module-Lattice-Based Key-Encapsulation Mechanism Standard](https://doi.org/10.6028/NIST.FIPS.203)
