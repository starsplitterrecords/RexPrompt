#!/usr/bin/env bash
# Delete the merged branches listed in a prune record, only if each branch
# still points at the recorded commit.
#
# Run from a clone of the matching repository, with your own push access:
#   cd RexPrompt            && bash operations/branch-prune/prune.sh operations/branch-prune/2026-11-28-rexprompt.tsv
#   cd StarSplitterVisions  && bash /path/to/RexPrompt/operations/branch-prune/prune.sh /path/to/RexPrompt/operations/branch-prune/2026-11-28-starsplittervisions.tsv
#
# Add --dry-run after the file name to see what would be deleted.
# Restore any branch later with: git push origin <sha>:refs/heads/<branch>
set -euo pipefail

list="${1:?usage: prune.sh <record.tsv> [--dry-run]}"
dry="${2:-}"
remote="${REMOTE:-origin}"

refs=() leases=() deleted=0 skipped=0

flush() {
  ((${#refs[@]})) || return 0
  if [[ "$dry" == --dry-run ]]; then
    printf '  would delete %s\n' "${refs[@]#:refs/heads/}"
  else
    # --force-with-lease refuses each deletion if the branch has moved.
    git push --quiet "$remote" "${leases[@]}" "${refs[@]}"
  fi
  deleted=$((deleted + ${#refs[@]}))
  refs=() leases=()
}

current="$(git ls-remote --heads "$remote")"
while IFS='|' read -r branch sha _date _reason; do
  [[ -z "$branch" || "$branch" == branch ]] && continue
  if ! grep -q "^$sha	refs/heads/$branch\$" <<<"$current"; then
    echo "  keep $branch (missing or moved since the record was made)"
    skipped=$((skipped + 1))
    continue
  fi
  refs+=(":refs/heads/$branch")
  leases+=("--force-with-lease=refs/heads/$branch:$sha")
  ((${#refs[@]} >= 40)) && flush
done < "$list"
flush

if [[ "$dry" == --dry-run ]]; then echo "Dry run: would delete $deleted, keep $skipped"; else echo "Deleted $deleted, kept $skipped"; fi
