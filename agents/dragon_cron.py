import os
import time
import subprocess

STATE_FILE = os.path.expanduser("~/unified-studio/agents/.last_run")
INTERVAL_MINUTES = 1600  # 26.66 hours = 1,600 minutes

def check_and_run():
    current_time = time.time()
    run_needed = True
    
    if os.path.exists(STATE_FILE):
        with open(STATE_FILE, "r") as f:
            try:
                last_run = float(f.read().strip())
                elapsed_minutes = (current_time - last_run) / 60
                if elapsed_minutes < INTERVAL_MINUTES:
                    run_needed = False
            except ValueError:
                pass

    if run_needed:
        print("[Dragon 9 Clock]: 26.66-hour cycle interval reached. Triggering agent suite...")
        subprocess.run(["python3", os.path.expanduser("~/unified-studio/agents/agent_runner.py")], check=True)
        with open(STATE_FILE, "w") as f:
            f.write(str(current_time))
    else:
        print(f"[Dragon 9 Clock]: Cycle in progress. Next run in {INTERVAL_MINUTES - elapsed_minutes:.1f} minutes.")

if __name__ == "__main__":
    check_and_run()
