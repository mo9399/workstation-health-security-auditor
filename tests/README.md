# Publication tests

Run `node tests/publication.mjs --worktree` before staging and `node tests/publication.mjs` after staging. Both commands inspect the exact local tree. The default additionally reads each staged Git blob and verifies file modes. Test failures identify a path or rule only. Review changes to the test and allowlist manually. No endpoint access is required.
