# Workstation Health & Security Auditor

**All demonstration data is fictional.** The underlying assessment took place on an authorized local Windows endpoint. Original diagnostic results remain confidential.

This AI-assisted endpoint assessment case study shows how to turn a workstation symptom into a defensible decision. The owner defined the workload and safety constraints, reviewed findings and authorized individual changes. The portfolio includes a field guide, reusable worksheets, an offline dashboard and a publication validator.

![Synthetic workstation dashboard](assets/dashboard-preview.png)

## Problem and objectives

Installed software, changing workloads and inherited policies can affect reliability, security and development capacity. An owner deciding whether to purchase hardware or remove a utility needs workload evidence, dependency checks and a recovery plan. The assessment asks which limit matters, how strong the evidence is and what would verify an improvement.

## Review the demonstration

Open [demo/dashboard.html](demo/dashboard.html) locally in a browser. No installation, server or network connection is required. The fictional renderer and build queue peak at 22 GiB of a 24 GiB budget. The proposed trial moves preview work outside the build window. Storage health stays unscored because the fictional provider returned insufficient evidence.

## Architecture and methodology

![Assessment architecture](assets/architecture-diagram.svg)

The [23-phase field guide](docs/audit-methodology.md) covers hardware, Windows servicing, endpoint protection, exposure, software inventory, startup, network, privacy, backups and development capacity. Diagnose read-only, capture uncertainty, estimate impact and present one scoped change at a time. Verify effective state and record which user workflows still need testing.

## Skills and diagnostic technologies

PowerShell, CIM/WMI, Windows performance counters, event grouping and local network policy review supported the private work. The portfolio uses structured JSON and CSV, static HTML, SVG and Git staging controls. Technical decisions include separating demand from capacity, recognizing ambiguous provider results and defining acceptance criteria. [Command reference](docs/command-reference.md) · [Case study](docs/case-study.md)

## Security, privacy and approval

Filter data at collection, keep reports local and treat command output as untrusted. Publish independently authored fixtures. Risk records track evidence, likelihood, impact, approval, rollback and verification. Each change requires an owner decision. [Threat model](docs/threat-model.md) · [Privacy design](docs/privacy-by-design.md) · [Change control](docs/change-management.md)

## Hardware and scoring decisions

Match upgrades to sustained workload limits. Check memory slots, firmware, PSU, clearances and opportunity cost. Record unverified dimensions before purchase. Score only categories with evidence and report coverage alongside the subtotal. [Hardware guide](docs/hardware-assessment.md) · [Scoring rubric](docs/scoring.md)

## Usage and validation

Read the [case study](docs/case-study.md), inspect the [fictional risk register](demo/synthetic-risk-register.csv) and adapt a [blank approval worksheet](templates/remediation-approval-template.md) for a separately authorized engagement. Run `node tests/publication.mjs` in the repository root after staging the intended files. The test reads repository data only. [Validation notes](docs/testing-and-validation.md)

## Limitations, lessons and roadmap

Short samples cannot establish sustained performance. Missing telemetry must remain visible. Verifying a setting and validating a user workflow answer different questions. The public project is a documented assessment with a synthetic report. Reusable collectors, benchmarking, fleet analytics and a remediation engine are future concepts. [Limitations](docs/limitations.md) · [Lessons](docs/lessons-learned.md) · [Roadmap](docs/future-roadmap.md)

## AI-assisted development disclosure

The owner defined requirements, directed the workflow, established privacy constraints and approved selected changes. AI assisted with diagnostic commands, interpretation, documentation, synthetic fixtures and portfolio implementation. The public code and visuals were newly authored with AI assistance. Original project materials are available under the [MIT License](LICENSE).
