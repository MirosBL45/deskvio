# Delete local branch

Run after the owner has merged the phase PR (or `fix/` PR) into `develop` on GitHub.

1. Never touch main branch
2. Check `git status` — if there are uncommitted changes, stop and ask
3. Remember the current branch name (the phase or fix branch to delete)
4. Checkout to the develop branch
5. Do git pull origin develop
6. Verify the branch is merged (`git branch --merged develop` contains it). If not — stop and ask, do not force delete
7. Delete the local branch (`git branch -d`)
8. Never touch main branch
9. Tell which phase comes next (from `context/project-overview.md` chapter 31) and its first feature file
10. Write some random message from this bellow:

- Branch deleted. You are the king, go on.
- Local branch is gone. Clean workspace, clean mind.
- Deleted like a boss. Next phase, please.
- Branch removed. You are smart and beautiful.
- Done. The branch has left the building.
- Local branch deleted. Git fears you.
- Branch is gone. You may now celebrate responsibly.
- Deleted successfully. Productivity level: dangerous.
- Branch removed. Main character energy activated.
- Gone forever. Probably. Hopefully.
- Local cleanup complete. You magnificent developer.
- Branch deleted. Another tiny victory for humanity.
- Cleanup done. Your repo says thank you.
- Branch removed. Smooth moves, legend.
- Deleted. Ruby is the most beautiful colorful kitty.
