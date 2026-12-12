---
title: "Designing a Runtime for Autonomous Voice Agents"
description: "A reference architecture for session ownership, real-time media, model composition, and recovery."
pubDate: 2026-12-12
draft: false
---

A voice agent participates in a live communication session with deadlines, interruptions, external dependencies, and a lifecycle independent of any individual model request. The runtime needs to own those constraints. The following is a design proposal, not a report of measured production performance.

## Separate control from media

The control plane admits sessions, resolves approved agent configurations, assigns runtime instances, and records lifecycle transitions. The media plane handles audio transport, decoding, buffering, and playback. A database transaction can establish session ownership, but should not be required for every audio frame.

A useful boundary is a session identifier plus an ownership generation. When ownership changes, the generation increases and stale operations are rejected at the component committing the affected state.

## Treat audio as a bounded stream

RTP sequence numbers help detect loss and reordering; timestamps describe media sampling time rather than wall-clock arrival time. A jitter buffer trades delay for resilience to variable arrival times. Unbounded buffering converts temporary congestion into persistent conversational delay.

Decode negotiated audio into a canonical internal representation and adapt it to each model provider at the boundary. Resampling, channel conversion, and frame sizing should be explicit. When synthesis outpaces playback, the queue needs a limit. When a caller interrupts, discard queued audio belonging to the superseded response and propagate cancellation.

## Pin configuration to the session

Resolve an immutable agent version before admission and record it with the session. Editing an agent should not silently change an existing call. Provider adapters can expose capabilities such as streaming input, cancellation, and supported audio formats. Reject incompatible configurations at admission.

## Recover ownership, not just processes

A heartbeat indicates recent communication, not permanent ownership. A replacement instance must acquire ownership atomically and use a new generation. Downstream state changes must enforce that generation; merely attaching it to a message does not provide fencing.

Recovery of control state differs from recovery of live media. A restarted runtime may lack decoder state, buffered audio, or provider conversation context. Define when a session can be reattached and when it must terminate cleanly.

## Validate the complete conversation

An integration test should establish a call, negotiate media, send audio through the configured pipeline, and observe returned audio. Additional tests should interrupt playback, duplicate lifecycle events, expire ownership, and disconnect a provider. Measure end-to-end latency distributions and queue occupancy before choosing optimization targets.

## References

- [RFC 3550: RTP](https://www.rfc-editor.org/rfc/rfc3550.html)
- [RFC 3261: SIP](https://www.rfc-editor.org/rfc/rfc3261.html)
- [RFC 8866: SDP](https://www.rfc-editor.org/rfc/rfc8866.html)
