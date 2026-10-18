#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
IOS_ROOT="$(cd "${SCRIPT_DIR}/.." && pwd)"
PROJECT_SPEC="${IOS_ROOT}/FinanceAgentPhone/project.yml"
PROJECT_DIR="${IOS_ROOT}/FinanceAgentPhone"
XCODEPROJ="${PROJECT_DIR}/FinanceAgentPhone.xcodeproj"

if ! command -v xcodegen >/dev/null 2>&1; then
  echo "error: xcodegen is required. Install with: brew install xcodegen" >&2
  exit 1
fi

if [[ ! -f "${PROJECT_SPEC}" ]]; then
  echo "error: missing ${PROJECT_SPEC}" >&2
  exit 1
fi

(
  cd "${PROJECT_DIR}"
  xcodegen generate --spec "${PROJECT_SPEC}"
)

echo "Generated ${XCODEPROJ}"
echo "Next:"
echo "1) Open project: open ${XCODEPROJ}"
echo "2) In Xcode set Signing Team + unique bundle id"
echo "3) Connect iPhone and press Run"
