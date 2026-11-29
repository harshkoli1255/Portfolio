# GitHub Contribution Audit — Tiny Tech Town V8.2

## Author & Query Source
- **GitHub Author**: `harshkoli1255`
- **Backend Service**: `backend/src/services/githubContributionService.js` (15-minute TTL cache, pagination up to 300 PRs, deduplication by `repo#pr_number`, excludes self-fork PRs, stale-cache fallback on GitHub rate-limit/network errors).
- **API Endpoint**: `GET /api/open-source` (`backend/src/routes/openSource.js`).

## Verified Counts (Live GitHub API)
- **`open-telemetry/opentelemetry-collector-contrib`**:
  - **Merged**: `7` (`#51932`, `#52869`, `#52619`, `#51970`, `#52143`, `#51959`, `#51936`)
  - **Open**: `3` (`#53433`, `#53133`, `#52902`)
  - **Closed (unmerged)**: `2` (`#52293`, `#52132`)
  - **Total Collector Contrib**: `12`
- **All Upstream Repositories (`19` total)**:
  - `open-telemetry/opentelemetry-collector-contrib` (`12`)
  - `open-telemetry/opentelemetry-js` (`2` open: `#7265`, `#7228`)
  - `open-telemetry/opentelemetry-python` (`1` open: `#5815`)
  - `duranta-project/openairinterface5g` (`2` open: `#812`, `#798`)
  - `ChirayuPoddar/Car-rental-web-mirai` (`1` merged: `#1`)
  - `harshfi/Form` (`1` open: `#8`)
