/**
 * Aura-Edge GCS Telemetry Simulation
 */

function updateClock() {
    const now = new Date();
    const timeString = now.toTimeString().split(' ')[0];
    document.getElementById('clock').innerText = `MISSION TIME: ${timeString}`;
}

function simulateTelemetry() {
    // Randomly fluctuate values for a "live" feel
    const velocityVal = document.querySelector('.hud-left .hud-card:nth-child(1) .value');
    const altitudeVal = document.querySelector('.hud-left .hud-card:nth-child(2) .value');
    
    setInterval(() => {
        const v = 350 + Math.random() * 5;
        const a = 1240 + (Math.random() - 0.5) * 2;
        
        velocityVal.innerHTML = `${v.toFixed(1)} <span class="unit">km/h</span>`;
        altitudeVal.innerHTML = `${a.toLocaleString(undefined, {minimumFractionDigits: 1})} <span class="unit">m</span>`;
        
        // Randomly update artificial horizon tilt
        const horizon = document.querySelector('.horizon-line');
        const tilt = (Math.random() - 0.5) * 4;
        horizon.style.transform = `rotate(${tilt}deg)`;
    }, 500);
}

function addLog() {
    const logs = document.getElementById('logs');
    const messages = [
        "FHSS Channel Hop: CH " + Math.floor(Math.random() * 1024),
        "Seeker Sync: Phase 1 OK",
        "Visual Odometry: Delta X=" + (Math.random() * 0.1).toFixed(3),
        "AES-256 Handshake Verified"
    ];
    
    setInterval(() => {
        const entry = document.createElement('div');
        const time = new Date().toLocaleTimeString();
        entry.innerText = `[${time}] ${messages[Math.floor(Math.random() * messages.length)]}`;
        logs.prepend(entry);
        if (logs.children.length > 5) logs.lastElementChild.remove();
    }, 3000);
}

// Initialize GCS
document.addEventListener('DOMContentLoaded', () => {
    console.log("AURA-EDGE GCS Booting...");
    setInterval(updateClock, 1000);
    simulateTelemetry();
    addLog();
});
