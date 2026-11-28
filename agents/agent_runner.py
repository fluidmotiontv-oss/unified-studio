import json
import os
import subprocess

manifest_path = os.path.expanduser("~/unified-studio/agents/agents.json")
with open(manifest_path, "r") as f:
    data = json.load(f)

print(f"=== {data['ecosystem']} Agent Ecosystem Initialized ===")
print(f"Workspace: {data['workspace']}")
print(f"Total Agents Active: {data['total_agents']}")
print(f"Clock Framework: {data['clock_framework']}\n")

print("--- Leadership Suite ---_\n")
for agent in data['leadership']:
    print(f" [{agent['id']}] {agent['name']} — {agent['role']} ({agent['status']})")

print("\n--- Family Roster (Specialist Agents) ---")
for agent in data['family_members']:
    print(f" [{agent['id']}] {agent['name']} — {agent['role']}")

print("\n--- RepoMan Git Status Audit & Auto-Commit ---")
workspace_dir = os.path.expanduser("~/unified-studio")

root_git = os.path.join(workspace_dir, ".git")
if not os.path.exists(root_git):
    print("[RepoMan]: Initializing git repository at unified-studio root...")
    subprocess.run(["git", "-C", workspace_dir, "init"], check=True, capture_output=True)

result = subprocess.run(["git", "-C", workspace_dir, "status", "-s"], capture_output=True, text=True)
if result.stdout.strip():
    print("Changes detected:")
    print(result.stdout)
    print("[RepoMan]: Automatically staging and committing workspace changes...")
    subprocess.run(["git", "-C", workspace_dir, "add", "-A"], check=True)
    subprocess.run(["git", "-C", workspace_dir, "commit", "-m", "RepoMan automated checkpoint: updating workspace state"], check=True)
    print("[RepoMan]: Successfully committed workspace updates!")
else:
    print("  Working tree clean. No changes to commit.")

print("\n=== RepoMan & Core Framework Ready ===")
