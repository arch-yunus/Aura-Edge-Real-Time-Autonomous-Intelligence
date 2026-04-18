import sys
import os
import time

# Add parent directories to path for imports
sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), '../../')))

from ai_guidance.detector.seeker_logic import SeekerLogic
from protocols.telemetry.fhss_manager import FHSSManager

class AuraEdgeSim:
    """
    Digital Twin Simulation for Aura-Edge.
    Integrates Seeker Logic, FHSS Telemetry, and Control feedback.
    """
    
    def __init__(self):
        self.seeker = SeekerLogic()
        self.telemetry = FHSSManager()
        self.running = True
        print("[SIM] Aura-Edge Digital Twin initialized.")

    def run_mission(self, duration_sec=5):
        """
        Simulates a short mission flight.
        """
        print(f"[SIM] Starting {duration_sec}s mission simulation...")
        start_time = time.time()
        
        while time.time() - start_time < duration_sec:
            elapsed = time.time() - start_time
            
            # 1. Capture Virtual Frame
            import numpy as np
            frame = np.zeros((640, 640, 3), dtype=np.uint8)
            
            # 2. Process Seeker Logic
            feedback = self.seeker.process_frame(frame)
            
            # 3. Simulate EW Jamming Case (Between 2s and 4s)
            sim_rssi = -110
            if 2.0 < elapsed < 4.0:
                sim_rssi = -30 # Higher than -40 threshold
            
            # 4. Transmit with EH Resilience
            ch = self.telemetry.transmit(f"ST:{feedback['locked']}", rssi_feedback=sim_rssi)
            
            print(f"[SIM] T+{elapsed:.2f}s | Lock: {feedback['locked']} | FHSS-CH: {ch} | RSSI: {sim_rssi} dBm")
            
            time.sleep(0.5) 

        print("[SIM] Mission simulation complete. All systems nominal.")

if __name__ == "__main__":
    # Create the virtual hierarchy structure in simulation if needed
    sim = AuraEdgeSim()
    sim.run_mission()
