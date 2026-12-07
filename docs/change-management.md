# Change management

1. Identify the issue and affected workflow.
2. Collect scoped evidence.
3. Classify severity and confidence.
4. Propose a single action.
5. Map dependencies and side effects.
6. Verify backup requirements.
7. Document how to restore the prior state.
8. Obtain explicit owner approval for the ID.
9. Implement the authorized scope.
10. Verify effective state and user workflow.
11. Record the outcome, residual risk and rollback result if needed.

**Fictional example.** APP-DEMO-001 would change a preview helper to manual launch. Owner approval covers only that helper. If preview fails, restore its previous startup state and test again. HW-DEMO-001 remains pending. Deletion can destroy data, a registry or service edit can affect dependents, security policy changes affect exposure, and a restart interrupts sessions. Each requires explicit scope and approval.
