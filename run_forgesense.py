import subprocess
import sys
import time
import os
import webbrowser

def main():
    root_dir = os.path.dirname(os.path.abspath(__file__))
    backend_dir = os.path.join(root_dir, "backend")
    frontend_dir = os.path.join(root_dir, "frontend")

    print("==================================================================")
    print(" ForgeSense: Automated LCA & Compliance Engine (Metallurgy & Mining)")
    print("==================================================================")
    print(" Starting FastAPI Backend on http://127.0.0.1:8000 ...")

    # Start FastAPI Backend
    backend_proc = subprocess.Popen(
        [sys.executable, "-m", "uvicorn", "main:app", "--host", "127.0.0.1", "--port", "8000", "--reload"],
        cwd=backend_dir
    )

    time.sleep(2)

    print(" Starting Vite React Frontend on http://localhost:5173 ...")
    # Start Frontend Dev Server
    frontend_cmd = "npm run dev"
    frontend_proc = subprocess.Popen(
        frontend_cmd,
        cwd=frontend_dir,
        shell=True
    )

    time.sleep(3)
    target_url = "http://localhost:5173"
    print(f" Platform operational! Launching browser at: {target_url}")
    try:
        webbrowser.open(target_url)
    except Exception:
        pass

    print(" Press Ctrl+C at any time to shut down both servers.")
    try:
        while True:
            time.sleep(1)
    except KeyboardInterrupt:
        print("\n Shutting down ForgeSense...")
        backend_proc.terminate()
        frontend_proc.terminate()
        sys.exit(0)

if __name__ == "__main__":
    main()
