# Assessment field guide

These are procedural descriptions. Counts, configurations and conclusions from the private case are excluded.

### 1. System identification

**Objective.** Confirm target and scope. **Approach and tools.** Use Windows OS and platform CIM classes. **Evidence sought.** Native OS, chassis class. **Possible finding and interpretation.** A hypervisor flag needs host context. **Limit.** Restricted shells expose partial views.

**Case status.** Procedure performed. **Controls.** Use read-only, purpose-limited fields. Keep endpoint values private. Obtain separate approval for elevated checks, workload tests or changes as applicable.

### 2. Hardware inventory

**Objective.** Size the platform. **Approach and tools.** Use CIM processor, memory and board classes. **Evidence sought.** Core count and occupied slots. **Possible finding and interpretation.** Match capacity to the workload. **Limit.** Firmware fields may be generic.

**Case status.** Procedure performed. **Controls.** Use read-only, purpose-limited fields. Keep endpoint values private. Obtain separate approval for elevated checks, workload tests or changes as applicable.

### 3. CPU health

**Objective.** Separate transient load from saturation. **Approach and tools.** Use Processor counters and grouped hardware events. **Evidence sought.** Repeated aggregate load and event counts. **Possible finding and interpretation.** Repeated queues under comparable load warrant investigation. **Limit.** No sustained thermal test.

**Case status.** Procedure performed. **Controls.** Use read-only, purpose-limited fields. Keep endpoint values private. Obtain separate approval for elevated checks, workload tests or changes as applicable.

### 4. Memory utilization

**Objective.** Assess physical and commit headroom. **Approach and tools.** Use Memory and paging counters. **Evidence sought.** Availability, commit and page traffic. **Possible finding and interpretation.** Interpret sustained paging with latency. **Limit.** Cache occupancy alone is ambiguous.

**Case status.** Procedure performed. **Controls.** Use read-only, purpose-limited fields. Keep endpoint values private. Obtain separate approval for elevated checks, workload tests or changes as applicable.

### 5. Storage reliability

**Objective.** Detect indications of media failure. **Approach and tools.** Use Physical disk and reliability counters. **Evidence sought.** Summary status and per-device error or wear data. **Possible finding and interpretation.** Missing sensor output leaves reliability open. **Limit.** Controller or access may hide detail.

**Case status.** Partial evidence or verification. **Controls.** Use read-only, purpose-limited fields. Keep endpoint values private. Obtain separate approval for elevated checks, workload tests or changes as applicable.

### 6. GPU capabilities

**Objective.** Estimate acceleration potential. **Approach and tools.** Use Video controller and vendor telemetry. **Evidence sought.** Dedicated memory and supported runtime class. **Possible finding and interpretation.** Budget weights, cache and runtime. **Limit.** No inference benchmark.

**Case status.** Procedure performed. **Controls.** Use read-only, purpose-limited fields. Keep endpoint values private. Obtain separate approval for elevated checks, workload tests or changes as applicable.

### 7. Windows health

**Objective.** Group stability and servicing incidents. **Approach and tools.** Use Event logs and cached update history. **Evidence sought.** Counts by provider and event class. **Possible finding and interpretation.** Separate repeated attempts from distinct faults. **Limit.** Retention and privileges vary.

**Case status.** Partial evidence or verification. **Controls.** Use read-only, purpose-limited fields. Keep endpoint values private. Obtain separate approval for elevated checks, workload tests or changes as applicable.

### 8. Endpoint protection

**Objective.** Check active protections. **Approach and tools.** Use Defender status and selected preferences. **Evidence sought.** Protection state and age. **Possible finding and interpretation.** Look for overlapping registered providers. **Limit.** Managed policies may hide detail.

**Case status.** Procedure performed. **Controls.** Use read-only, purpose-limited fields. Keep endpoint values private. Obtain separate approval for elevated checks, workload tests or changes as applicable.

### 9. Firewall and network exposure

**Objective.** Relate listening sockets to policy. **Approach and tools.** Use Local TCP table and effective rules. **Evidence sought.** Binding scope, owner and rule scope. **Possible finding and interpretation.** A wildcard binding requires policy context. **Limit.** No peer or public reachability test.

**Case status.** Procedure performed. **Controls.** Use read-only, purpose-limited fields. Keep endpoint values private. Obtain separate approval for elevated checks, workload tests or changes as applicable.

### 10. Installed applications

**Objective.** Identify dependencies and optional utilities. **Approach and tools.** Use Uninstall registry metadata and current-user packages. **Evidence sought.** Name, role, source, estimated size. **Possible finding and interpretation.** Ask owner about usage and shared components. **Limit.** Publisher sizes overlap.

**Case status.** Procedure performed. **Controls.** Use read-only, purpose-limited fields. Keep endpoint values private. Obtain separate approval for elevated checks, workload tests or changes as applicable.

### 11. Startup and background

**Objective.** Find optional sign-in work. **Approach and tools.** Use Startup metadata, tasks and services. **Evidence sought.** Start mechanism and purpose. **Possible finding and interpretation.** Separate helpers from required services. **Limit.** Registered entry can be disabled.

**Case status.** Procedure performed. **Controls.** Use read-only, purpose-limited fields. Keep endpoint values private. Obtain separate approval for elevated checks, workload tests or changes as applicable.

### 12. Performance bottlenecks

**Objective.** Locate repeatable pressure. **Approach and tools.** Use Repeated aggregate counters and process snapshot. **Evidence sought.** Timing, utilization, demand. **Possible finding and interpretation.** Compare resource pressure with a symptom. **Limit.** Short observation cannot represent every workload.

**Case status.** Procedure performed. **Controls.** Use read-only, purpose-limited fields. Keep endpoint values private. Obtain separate approval for elevated checks, workload tests or changes as applicable.

### 13. Storage optimization

**Objective.** Estimate reclaimable space. **Approach and tools.** Use Bounded metadata sums. **Evidence sought.** Bytes by approved category. **Possible finding and interpretation.** Candidate bytes may include active files. **Limit.** Depth and permissions limit coverage.

**Case status.** Procedure performed. **Controls.** Use read-only, purpose-limited fields. Keep endpoint values private. Obtain separate approval for elevated checks, workload tests or changes as applicable.

### 14. Development readiness

**Objective.** Check tool availability. **Approach and tools.** Use Command resolution and package metadata. **Evidence sought.** Tool class, path entry counts. **Possible finding and interpretation.** A shim may resolve without a usable runtime. **Limit.** No source or project build.

**Case status.** Procedure performed. **Controls.** Use read-only, purpose-limited fields. Keep endpoint values private. Obtain separate approval for elevated checks, workload tests or changes as applicable.

### 15. Local AI capability

**Objective.** Estimate model fit. **Approach and tools.** Use GPU memory inventory and memory headroom. **Evidence sought.** Memory budget by model class. **Possible finding and interpretation.** Long contexts increase cache cost. **Limit.** Theoretical fit gives no throughput.

**Case status.** Planning assessment completed. **Controls.** Use read-only, purpose-limited fields. Keep endpoint values private. Obtain separate approval for elevated checks, workload tests or changes as applicable.

### 16. Network configuration

**Objective.** Distinguish link and service issues. **Approach and tools.** Use Adapter stats and network profiles. **Evidence sought.** Link speed and aggregate error counts. **Possible finding and interpretation.** Compare counter deltas during symptoms. **Limit.** No internet throughput measurement.

**Case status.** Procedure performed. **Controls.** Use read-only, purpose-limited fields. Keep endpoint values private. Obtain separate approval for elevated checks, workload tests or changes as applicable.

### 17. Privacy configuration

**Objective.** Review consent and optional data use. **Approach and tools.** Use Selected policy and consent values. **Evidence sought.** Explicit settings or missing values. **Possible finding and interpretation.** Distinguish user defaults from app grants. **Limit.** Effective policies may differ.

**Case status.** Partial evidence or verification. **Controls.** Use read-only, purpose-limited fields. Keep endpoint values private. Obtain separate approval for elevated checks, workload tests or changes as applicable.

### 18. Backup and recovery

**Objective.** Assess recovery evidence. **Approach and tools.** Use Backup service metadata and recovery environment status. **Evidence sought.** Configuration indicators and available status. **Possible finding and interpretation.** A restore test is required for assurance. **Limit.** No restore performed.

**Case status.** Partial evidence or verification. **Controls.** Use read-only, purpose-limited fields. Keep endpoint values private. Obtain separate approval for elevated checks, workload tests or changes as applicable.

### 19. Hardware upgrade recommendations

**Objective.** Tie purchases to a measured limit. **Approach and tools.** Use Workload evidence and platform specifications. **Evidence sought.** Capacity constraints and compatibility gates. **Possible finding and interpretation.** Prefer a no-cost scheduling trial first. **Limit.** Clearance and power require inspection.

**Case status.** Planning assessment completed. **Controls.** Use read-only, purpose-limited fields. Keep endpoint values private. Obtain separate approval for elevated checks, workload tests or changes as applicable.

### 20. Health scoring

**Objective.** Represent incomplete evidence. **Approach and tools.** Use Category rubric and structured reports. **Evidence sought.** Subtotal and coverage. **Possible finding and interpretation.** Exclude unverified categories from denominator. **Limit.** Judgment-based rubric.

**Case status.** Procedure performed. **Controls.** Use read-only, purpose-limited fields. Keep endpoint values private. Obtain separate approval for elevated checks, workload tests or changes as applicable.

### 21. Risk prioritization

**Objective.** Order actions by impact and evidence. **Approach and tools.** Use Local risk register. **Evidence sought.** Severity, likelihood and confidence. **Possible finding and interpretation.** A suspected severe loss can justify a diagnostic first. **Limit.** Impact depends on use.

**Case status.** Procedure performed. **Controls.** Use read-only, purpose-limited fields. Keep endpoint values private. Obtain separate approval for elevated checks, workload tests or changes as applicable.

### 22. Approval-based remediation

**Objective.** Bound authorized changes. **Approach and tools.** Use Scoped plan and owner decision. **Evidence sought.** Action ID, baseline and rollback. **Possible finding and interpretation.** Authorize one setting or a small named group. **Limit.** Dependencies can stop execution.

**Case status.** Procedure performed. **Controls.** Record owner approval, baseline and stop conditions before the approved action. Verify with selected metadata only.

### 23. Post-change verification

**Objective.** Confirm effective state. **Approach and tools.** Use Targeted readback and before/after record. **Evidence sought.** Expected state and service availability. **Possible finding and interpretation.** Record exactly what was tested. **Limit.** Functional and performance evidence can remain open.

**Case status.** Partial evidence or verification. **Controls.** Record owner approval, baseline and stop conditions before the approved action. Verify with selected metadata only.
