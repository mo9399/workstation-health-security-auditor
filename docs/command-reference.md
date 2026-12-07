# Windows diagnostic reference

Use a narrow property projection before output. Keep all host observations local. These commands illustrate diagnostic operations, with no real output attached.

| Windows operation | Purpose and fields to retain | Access and cost | Sensitive data and limitations |
|---|---|---|---|
| Get-CimInstance | Select core count or capacity from the specific class | Usually standard, provider dependent; low | Exclude identifiers. Firmware fields may be empty. |
| Get-PhysicalDisk / Get-Volume | Media type, size, free space and summary health | Provider dependent; low | Drop serials, labels and paths. Summary status omits wear. |
| Get-StorageReliabilityCounter | Per-device wear, errors, temperature if exposed | Often elevated; low | Select numeric fields. Unsupported sensors remain unknown. |
| Get-Process / Get-Service | Working sets, state and declared dependencies | Standard for most metadata; low | Avoid command lines. Service relationships omit application dependencies. |
| Get-WinEvent | Count recent events by provider and ID | Security log often requires elevation; volume dependent | Restrict time and events. Message bodies can contain identities or content. |
| Get-NetTCPConnection / Get-NetFirewallProfile | Inspect local bindings and effective profile settings | Policy dependent; low | Classify address scope locally. A listener alone cannot establish remote access. |
| Get-MpComputerStatus | Read enabled flags and signature age | Defender module required; low | Select status fields. Another provider can change interpretation. |
| Get-Tpm / Get-BitLockerVolume | Read readiness or protection status | Often elevated; low | Exclude ownership and key protector information. Missing fields remain unknown. |
| Get-Counter | Sample CPU, memory or disk over bounded intervals | Counter permissions vary; low at short duration | Remove process instance identifiers where unnecessary. Counters may be localized. |
| Get-ScheduledTask | Classify triggers and state | Protected tasks may be unavailable; low | Omit task arguments, authors and user paths. |
| SFC /verifyonly | Verify protected system files | Elevated; can cause sustained I/O | Diagnostic logs can include paths. No repair requested. |
| DISM /Online /Cleanup-Image /CheckHealth | Read previously recorded component-store corruption status | Elevated; usually brief | Servicing tools may write diagnostic logs. This is not a fresh deep scan. |

The PowerShell queries read configuration or counters. SFC and DISM are documented options and were not executed in the original assessment.
