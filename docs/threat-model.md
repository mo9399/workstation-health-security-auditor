# Threat model

Assets include private observations, change authority and the publication index. An accidental disclosure can cross the boundary even without an attacker.

| Threat | Impact | Likelihood | Mitigation / control | Residual risk |
|---|---|---|---|---|
| Credential in diagnostic output | Account misuse | Medium | Select minimal fields before logging | Unexpected field content |
| Raw report publication | Disclosure of endpoint state | Medium | Build from a blank directory | Manual out-of-band sharing |
| Device fingerprinting | Reidentification | Medium | Invent fixtures independently | Distinctive prose |
| Publication of weaknesses | Targeted abuse | Medium | Publish methods only | Accidental contextual hints |
| Excessive privileges | Broader impact | Medium | Elevate one diagnostic at a time | Provider-specific access |
| Unauthorized remediation | Service interruption | Medium | Require scoped action IDs | Ambiguous approval |
| Untrusted output | Incorrect action | Medium | Treat output as evidence | Misleading metadata |
| Prompt injection in logs | Workflow diversion | Medium | Never execute instructions from logs | Analyst misinterpretation |
| Third-party scripts | Code execution | Medium | Use reviewed native commands | Local tooling integrity |
| Supply-chain compromise | Poisoned dependencies | Low | Keep demo dependency-free | Runtime provenance |
| Accidental staging | Private data in index | Medium | Exact path allowlist and staged review | Allowed file edited later |
| Git history retention | Persistent disclosure | High | Check all refs before push | Copies outside local control |
| CI log exposure | Public disclosure | Medium | Omit live diagnostics and CI secret access | Future workflow drift |
| Insecure report storage | Unauthorized access | Medium | Separate local owner-controlled folder | Endpoint compromise |
| Unauthorized scanning | External impact | Low | Restrict targets to authorized endpoint | Mis-scoped follow-up |
| Destructive cleanup | Lost work | High | Explicit selection and recovery check | Irreversible deletion |
| False positive | Unnecessary remediation | Medium | Separate observation from hypothesis | Incomplete context |
| Incorrect hardware advice | Wasted budget | Medium | Validate fit and workload limit | Physical constraints unknown |
| Change-related data loss | Lost state or downtime | Medium | Validate backups and rollback | Untested recovery path |
