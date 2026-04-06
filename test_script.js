
    // ─── AUTH LOGIC ───
    let currentAuthTab = 'staff';

    function logoutSystem() {
      document.querySelectorAll('.panel').forEach(p => p.classList.remove('active'));
      document.getElementById('panel-dashboard').classList.add('active');
      localStorage.removeItem('hospital_session');
      document.getElementById('auth-gateway').style.display = 'flex';
      alert('Securely logged out from MedCore AI Gateway.');
    }

    function setAuthTab(tab) {
      currentAuthTab = tab;
      document.getElementById('tab-staff').classList.toggle('active', tab === 'staff');
      document.getElementById('tab-patient').classList.toggle('active', tab === 'patient');
      document.getElementById('form-staff').style.display = tab === 'staff' ? 'block' : 'none';
      document.getElementById('form-patient').style.display = tab === 'patient' ? 'block' : 'none';
    }

    function runBiometricScan() {
      const id = currentAuthTab === 'staff' ? document.getElementById('staff-id').value : document.getElementById('admit-card').value;
      if (!id) return alert("Please enter identification first.");

      const overlay = document.getElementById('bio-scanner-overlay');
      const status = document.getElementById('bio-status');
      overlay.style.display = 'flex';
      
      const steps = ['Initializing Scan...', 'Reading Patterns...', 'Matching Biometrics...', 'Access Granted'];
      let i = 0;
      const interval = setInterval(() => {
        status.innerText = steps[i];
        i++;
        if (i >= steps.length) {
          clearInterval(interval);
          setTimeout(() => {
            overlay.style.display = 'none';
            performLogin(id);
          }, 600);
        }
      }, 700);
    }

    function performLogin(id) {
       // Success Sequence
       document.getElementById('auth-gateway').style.display = 'none';
       document.getElementById('dashboard-wrapper').style.display = 'block';
       localStorage.setItem('hospital_session', 'active');
       localStorage.setItem('user_id', id);
       
       if (typeof ecosystem !== 'undefined') ecosystem.render();
    }

    function logout() {
      if(confirm("Terminate clinical session?")) {
        localStorage.removeItem('hospital_session');
        window.location.reload();
      }
    }

    // ─── ID GENERATOR ───
    function openGenerator() { document.getElementById('id-modal').style.display = 'flex'; }
    function closeGenerator() { 
      document.getElementById('id-modal').style.display = 'none'; 
      document.getElementById('generator-form').style.display = 'block';
      document.getElementById('generator-result').style.display = 'none';
    }

    function generateAdmitCard() {
      const name = document.getElementById('gen-name').value;
      const symptom = document.getElementById('gen-symptom').value;
      if (!name || !symptom) return alert("Please fill all clinical fields.");

      const newId = 'ADM-2026-' + Math.floor(Math.random() * 9000 + 1000);
      document.getElementById('res-id').innerText = newId;
      document.getElementById('res-name').innerText = name;
      
      document.getElementById('generator-form').style.display = 'none';
      document.getElementById('generator-result').style.display = 'block';
    }

    function useGeneratedCard() {
      const newId = document.getElementById('res-id').innerText;
      document.getElementById('admit-card').value = newId;
      closeGenerator();
      runBiometricScan();
    }

    // Check session on load
    window.addEventListener('load', () => {
      if (localStorage.getItem('hospital_session')) {
        document.getElementById('auth-gateway').style.display = 'none';
        document.getElementById('dashboard-wrapper').style.display = 'block';
      }
    });

    // ─── CLOCK ───
    function updateClock() {
      const n = new Date();
      if (document.getElementById('clock')) {
        document.getElementById('clock').textContent = n.toLocaleTimeString('en-IN', { hour12: false });
      }
      if (document.getElementById('last-sync')) {
        document.getElementById('last-sync').textContent = Math.floor(Math.random() * 3 + 1) + 's ago';
      }
    }
    setInterval(updateClock, 1000);
    updateClock();

    // ─── NAV ───
    function showPanel(id) {
      document.querySelectorAll('.panel').forEach(p => p.classList.remove('active'));
      document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
      document.getElementById('panel-' + id).classList.add('active');
      event.currentTarget.classList.add('active');
      if (id === 'network') ecosystem.render(); // Force network redraw
    }

    function showDecisionReport(id, reason, conf) {
      const reportId = 'DE-' + Math.random().toString(36).substr(2, 9).toUpperCase();
      alert(`DEEP INTELLIGENCE REPORT\n\nDecision ID: ${reportId}\nPatient/Unit: ${id}\nPrimary Factor: ${reason}\nConfidence: ${conf}%\n\nEthical Governance: Bias-Free Optimized Check Passed.\nResource Allocation Stability: NOMINAL`);
    }

    // ─── ECOSYSTEM MANAGER ───
    class EcosystemManager {
      constructor() {
        this.isCrisis = false;
        this.tick = 0;
        this.wards = [
          { id: 'icu', name: 'ICU — Critical Care', total: 46, occupied: 42, critical: 18, maint: 2, color: 'var(--critical)' },
          { id: 'er', name: 'Emergency', total: 30, occupied: 24, critical: 8, maint: 1, color: 'var(--warn)' },
          { id: 'gen-a', name: 'General — Wing A', total: 80, occupied: 68, critical: 4, maint: 3, color: 'var(--accent)' },
          { id: 'gen-b', name: 'General — Wing B', total: 80, occupied: 72, critical: 6, maint: 2, color: 'var(--accent)' },
          { id: 'surg', name: 'Surgical', total: 50, occupied: 38, critical: 5, maint: 2, color: 'var(--purple)' },
          { id: 'peds', name: 'Pediatric', total: 34, occupied: 22, critical: 2, maint: 1, color: 'var(--teal)' },
        ];
        this.patients = [];
        this.decisions = [];
        this.blockchain = [];
        this.familyComms = [];
        this.network = [
          { id: 1, name: 'Metro North', dist: '4.2 km', icu: 8, gen: 22, x: 200, y: 150 },
          { id: 2, name: 'KEM Hospital', dist: '7.1 km', icu: 3, gen: 41, x: 500, y: 100 },
          { id: 3, name: 'Lilavati', dist: '9.3 km', icu: 0, gen: 12, x: 350, y: 300 },
          { id: 4, name: 'Hinduja', dist: '6.8 km', icu: 5, gen: 28, x: 100, y: 250 },
          { id: 5, name: 'Breach Candy', dist: '11.5 km', icu: 12, gen: 15, x: 600, y: 280 },
        ];
        this.bedRegistry = {};
        this.rlReward = 847;
        this.rlEpisodes = 12441;
        this.init();
      }

      init() {
        // Seed initial patients
        const conditions = ['Cardiac Arrest', 'Stroke', 'Pneumonia', 'Trauma', 'Fracture', 'Appendicitis', 'Hypertension'];
        for (let i = 0; i < 8; i++) {
          this.generatePatient(conditions[Math.floor(Math.random() * conditions.length)]);
        }
        this.runSimulation();
      }

      generatePatient(condition) {
        const id = 'P-' + (Math.floor(Math.random() * 9000) + 1000);
        const score = Math.floor(Math.random() * 60) + 30; // 30-90
        const priority = score > 80 ? 'CRITICAL' : score > 60 ? 'MODERATE' : 'MILD';
        const p = {
          id,
          arrival: new Date().toLocaleTimeString('en-IN', { hour12: false, hour: '2-digit', minute: '2-digit' }),
          condition,
          score,
          priority,
          status: 'Waiting',
          bed: 'Pending',
          logs: []
        };
        this.patients.unshift(p);
        if (this.patients.length > 20) this.patients.pop();
        return p;
      }

      calculateTriage(p) {
        // Advanced formula simulation
        const base = p.score;
        const loadFactor = (this.getTotalOccupancy() / this.getTotalCapacity()) * 10;
        const finalScore = Math.min(100, Math.round(base + loadFactor));
        return finalScore;
      }

      autonomousAllocate() {
        const waiting = this.patients.filter(p => p.status === 'Waiting');
        if (waiting.length === 0) return;

        waiting.sort((a, b) => b.score - a.score);
        const p = waiting[0];

        // Decision logic
        let targetWard = null;
        if (p.score > 75) targetWard = this.wards.find(w => w.id === 'icu' || w.id === 'er');
        else targetWard = this.wards.find(w => w.occupied < w.total && w.id.startsWith('gen'));

        if (targetWard && targetWard.occupied < targetWard.total) {
          targetWard.occupied++;
          p.status = 'Allocated';
          p.bed = targetWard.id.toUpperCase().split('-')[0] + '-' + (Math.floor(Math.random() * 20) + 1);
          this.logDecision('alloc', `Patient ${p.id} → ${p.bed}`, `Severity ${p.score}%. High vitals priority. Resource available in ${targetWard.name}.`, 94 + Math.random() * 5);
          this.logBlockchain(p.id, 'BED_ALLOCATION', targetWard.id, p.bed);
          this.sendFamilyUpdate(p.id, `Patient successfully allocated to ${targetWard.name}. Treatment starting.`);
          this.rlReward += 25;
        } else {
          this.logDecision('alert', `Overflow in ${p.condition} queue`, `No beds available for ${p.id}. Suggesting regional transfer.`, 88);
          this.rlReward -= 10;
        }
      }

      logDecision(type, text, reason, conf) {
        const d = {
          type,
          label: type.toUpperCase(),
          text,
          reason,
          conf: Math.round(conf),
          time: new Date().toLocaleTimeString('en-IN', { hour12: false })
        };
        this.decisions.unshift(d);
        if (this.decisions.length > 10) this.decisions.pop();
      }

      logBlockchain(patientId, action, ward, detail) {
        const hash = Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
        this.blockchain.unshift({
          patientId,
          action,
          ward,
          detail,
          hash: '0x' + hash.toUpperCase(),
          time: new Date().toLocaleTimeString('en-IN', { hour12: false })
        });
        if (this.blockchain.length > 15) this.blockchain.pop();
      }

      sendFamilyUpdate(patientId, message) {
        this.familyComms.unshift({
          patientId,
          message,
          time: 'Just now',
          status: 'SENT'
        });
        if (this.familyComms.length > 8) this.familyComms.pop();
      }

      getTotalOccupancy() { return this.wards.reduce((a, b) => a + b.occupied, 0); }
      getTotalCapacity() { return this.wards.reduce((a, b) => a + b.total, 0); }

      toggleCrisis() {
        this.isCrisis = !this.isCrisis;
        document.body.classList.toggle('crisis-mode', this.isCrisis);
        const btn = document.getElementById('btn-crisis');
        btn.textContent = this.isCrisis ? 'CRISIS MODE: ACTIVE' : '3 ALERTS / STABLE';
        this.logDecision(this.isCrisis ? 'alert' : 'alloc', this.isCrisis ? 'CRISIS PROTOCOL ALPHA' : 'STABLE MODE RESTORED', this.isCrisis ? 'Mass casualty simulation triggered. ICU reconfiguration initiated.' : 'Normal operations resumed.', 100);
        
        if (this.isCrisis) {
          this.wards.forEach(w => { if (w.id.startsWith('gen')) w.total -= 5; if (w.id === 'icu') w.total += 5; });
        } else {
          this.wards.forEach(w => { if (w.id.startsWith('gen')) w.total += 5; if (w.id === 'icu') w.total -= 5; });
        }
      }

      runSimulation() {
        setInterval(() => {
          this.tick++;
          // Random patient arrival
          if (Math.random() > (this.isCrisis ? 0.3 : 0.8)) {
            const conds = ['Cardiac', 'Fracture', 'Respiratory', 'Trauma', 'Chest Pain'];
            this.generatePatient(conds[Math.floor(Math.random() * conds.length)]);
          }
          // Allocation cycle
          if (this.tick % 2 === 0) this.autonomousAllocate();

          // Random Voice Command Simulation
          if (Math.random() > 0.92) this.simulateVoice();

          this.rlEpisodes += Math.floor(Math.random() * 5);
          this.rlReward += (Math.random() > 0.5 ? 2 : -1);

          this.render();
        }, 3000);
      }

      simulateVoice() {
        const overlay = document.getElementById('voice-overlay');
        const text = document.getElementById('voice-text');
        const commands = [
          "Searching for nearest ICU bed with ventilators...",
          "Analyzing regional network for emergency transfer...",
          "Recalculating survival probability for P-2844...",
          "Checking staff fatigue levels in Wing B...",
          "Simulating epidemic surge for Zone 4..."
        ];
        text.textContent = commands[Math.floor(Math.random() * commands.length)];
        overlay.style.display = 'flex';
        setTimeout(() => { overlay.style.display = 'none'; }, 2500);
      }

      render() {
        renderWards(this.wards);
        renderBedMap(this.wards);
        renderTriage(this.patients);
        renderDecisions('dash-decisions', 3, this.decisions);
        renderDecisions('decisions-list', null, this.decisions);
        renderBlockchain(this.blockchain);
        renderFamily(this.familyComms);
        renderNetwork(this.network);
        
        document.getElementById('stat-occ').textContent = this.getTotalOccupancy();
        document.getElementById('stat-total').textContent = this.getTotalCapacity();
        document.getElementById('stat-occ-pct').textContent = Math.round(this.getTotalOccupancy() / this.getTotalCapacity() * 100) + '%';
        document.getElementById('rl-reward').textContent = '+' + this.rlReward;
        document.getElementById('rl-eps').textContent = this.rlEpisodes.toLocaleString();
      }
    }

    const ecosystem = new EcosystemManager();

    function toggleCrisis() { ecosystem.toggleCrisis(); }

    const alerts = [
      { level: 'critical', icon: '⚠', title: 'ICU capacity approaching critical threshold (91%)', desc: 'Predicted to hit 95% within 2.3 hours. Crisis protocol Alpha-2 recommended. 6 beds being converted.', time: '2 min ago' },
      { level: 'warn', icon: '◎', title: 'Heavy rainfall detected — accident risk elevated', desc: 'Weather API indicates heavy rain in catchment area. Historical correlation: +23% ER admissions. Staff on standby.', time: '8 min ago' },
      { level: 'warn', icon: '◉', title: 'Flu season cluster detected in Zone 4', desc: 'Public health API reports 34% rise in ILI cases. Predicted 12 additional admissions in next 6 hours.', time: '14 min ago' },
      { level: 'info', icon: '▷', title: '2 ambulances en route — ETA 8 and 14 minutes', desc: 'Ambulance AMB-04 (cardiac, critical) ETA 8 min. AMB-07 (trauma, critical) ETA 14 min. Beds pre-reserved.', time: '3 min ago' },
      { level: 'info', icon: '◆', title: 'RL agent updated policy — efficiency +4.3%', desc: 'Model episode 12,441 complete. Allocation accuracy improved. New policy deployed automatically.', time: '22 min ago' },
    ];

    const feeds = [
      { icon: '🦠', name: 'Public Health API — ICMR', value: 'Flu cluster Z4: +34% ILI cases', status: 'ACTIVE', statusColor: 'var(--ok)', bg: 'rgba(0,232,151,0.1)' },
      { icon: '🌧', name: 'Weather API — IMD', value: 'Heavy rain alert: Mumbai. Risk: HIGH', status: 'ACTIVE', statusColor: 'var(--warn)', bg: 'rgba(255,170,0,0.1)' },
      { icon: '🚑', name: 'Ambulance Dispatch — 108', value: '2 units en route. AMB-04 ETA 8m', status: 'LIVE', statusColor: 'var(--critical)', bg: 'rgba(255,64,96,0.1)' },
      { icon: '🏥', name: 'Regional Hospital Network', value: 'Metro North: 8 ICU free. KEM: 3 ICU', status: 'ACTIVE', statusColor: 'var(--ok)', bg: 'rgba(0,200,255,0.08)' },
      { icon: '👥', name: 'Staff Management System', value: 'On duty: 42 nurses, 18 doctors, 6 ICU spec.', status: 'SYNCED', statusColor: 'var(--purple)', bg: 'rgba(167,139,250,0.1)' },
    ];

    const hospitals = [
      { name: 'Metro North Hospital', dist: '4.2 km', icu: 8, gen: 22, status: 'ACCEPTING', rating: 4.8 },
      { name: 'KEM Hospital', dist: '7.1 km', icu: 3, gen: 41, status: 'ACCEPTING', rating: 4.5 },
      { name: 'Lilavati Hospital', dist: '9.3 km', icu: 0, gen: 12, status: 'ICU FULL', rating: 4.9 },
      { name: 'Hinduja Hospital', dist: '6.8 km', icu: 5, gen: 28, status: 'ACCEPTING', rating: 4.7 },
    ];

    // ─── RENDER WARD UTILIZATION ───
    function renderWards(wards) {
      const el = document.getElementById('ward-sections');
      if (!el) return;
      el.innerHTML = wards.map(w => {
        const pct = Math.round(w.occupied / w.total * 100);
        const fill = pct > 90 ? 'var(--critical)' : pct > 75 ? 'var(--warn)' : 'var(--ok)';
        return `<div class="ward-section">
      <div class="ward-label">
        <span>${w.name}</span>
        <span style="color:${fill};font-family:var(--font-mono);font-size:11px;">${w.occupied}/${w.total} (${pct}%)</span>
      </div>
      <div class="ward-bar"><div class="ward-fill" style="width:${pct}%;background:${fill};"></div></div>
    </div>`;
      }).join('');
    }

    // ─── RENDER BED MAP ───
    let isTransferMode = false;

    function renderBedMap(wards) {
      const el = document.getElementById('bed-map-content');
      if (!el) return;
      el.innerHTML = wards.map(w => {
        const avail = w.total - w.occupied - w.maint;
        const cells = Array.from({ length: w.total }, (_, i) => {
          let cls, label;
          if (i < w.critical) { cls = 'critical'; label = '⚠'; }
          else if (i < w.occupied) { cls = 'occupied'; label = '●'; }
          else if (i < w.total - w.maint) { cls = 'available'; label = '○'; }
          else { cls = 'maintenance'; label = 'M'; }
          
          let action = `openBedInspector('${w.id}', ${i}, '${cls}')`;
          let cellCls = cls;
          if (isTransferMode && cls === 'available') {
             cellCls += ' transfer-target';
             action = `executeTransfer('${w.id}', ${i})`;
          }

          return `<div class="bed-cell ${cellCls}" title="${w.name} Bed ${i + 1}" onclick="${action}">${label}</div>`;
        }).join('');
        return `<div class="card" style="margin-bottom:12px;">
      <div class="card-head"><div class="card-title">${w.name}</div><div style="font-family:var(--font-mono);font-size:11px;color:var(--muted);">${avail} available / ${w.total} total</div></div>
      <div class="bed-grid">${cells}</div>
    </div>`;
      }).join('');
    }

    // ─── BED INSPECTOR LOGIC ───
    let selectedBed = null;

    function openBedInspector(wardId, index, status) {
      if (isTransferMode) return; // Prevent normal inspection during transfer

      selectedBed = { wardId, index };
      const overlay = document.getElementById('bed-inspector-overlay');
      const bid = document.getElementById('insp-bed-id');
      const ward = ecosystem.wards.find(w => w.id === wardId);
      
      bid.innerText = wardId.toUpperCase() + '-' + (index + 1);
      overlay.style.display = 'flex';

      if (status === 'occupied' || status === 'critical') {
        document.getElementById('insp-occupied-view').style.display = 'block';
        document.getElementById('insp-available-view').style.display = 'none';
        
        const p = ecosystem.bedRegistry[`${wardId}-${index}`] || {
            name: "Patient " + (Math.floor(Math.random() * 900) + 100),
            id: "P-" + (Math.floor(Math.random() * 9000) + 1000),
            condition: "General Observation",
            score: Math.floor(Math.random() * 40) + 30,
            time: "08:45:12"
        };
        
        document.getElementById('insp-patient-name').innerText = `${p.name} (${p.id})`;
        document.getElementById('insp-condition').innerText = p.condition;
        const color = p.score > 75 ? 'var(--critical)' : 'var(--accent)';
        document.getElementById('insp-score').innerText = `${p.score}% (${p.score > 75 ? 'CRITICAL' : 'STABLE'})`;
        document.getElementById('insp-score').style.color = color;
        document.getElementById('insp-time').innerText = p.time;
      } else if (status === 'available') {
        document.getElementById('insp-occupied-view').style.display = 'none';
        document.getElementById('insp-available-view').style.display = 'block';
        
        const nextP = ecosystem.patients.find(p => p.status === 'Waiting');
        document.getElementById('insp-next-patient').innerText = nextP ? `${nextP.id} (${nextP.condition})` : "No pending cases";
      } else {
        alert("Maintenance session in progress. Bed locked.");
        closeBedInspector();
      }
    }

    function closeBedInspector() {
      document.getElementById('bed-inspector-overlay').style.display = 'none';
    }

    function dischargePatient() {
       if (!confirm("Confirm patient discharge? Clinical records will be finalized.")) return;
       
       const ward = ecosystem.wards.find(w => w.id === selectedBed.wardId);
       const p = ecosystem.bedRegistry[`${selectedBed.wardId}-${selectedBed.index}`] || { id: "P-XXXX" };
       
       ward.occupied--;
       delete ecosystem.bedRegistry[`${selectedBed.wardId}-${selectedBed.index}`];
       
       ecosystem.logDecision('alloc', `Discharge: ${p.id}`, `Patient clinically cleared from ${ward.name}. Bed sanitized.`, 100);
       ecosystem.rlReward += 10;
       
       closeBedInspector();
       ecosystem.render();
    }

    function initiateTransfer() {
       isTransferMode = true;
       closeBedInspector();
       document.getElementById('transfer-banner').style.display = 'flex';
       ecosystem.render();
    }

    function cancelTransfer() {
       isTransferMode = false;
       document.getElementById('transfer-banner').style.display = 'none';
       ecosystem.render();
    }

    function executeTransfer(toWardId, toIndex) {
       const fromWard = ecosystem.wards.find(w => w.id === selectedBed.wardId);
       const toWard = ecosystem.wards.find(w => w.id === toWardId);
       const pData = ecosystem.bedRegistry[`${selectedBed.wardId}-${selectedBed.index}`] || { id: "P-XXXX", name: "Transfer Patient" };
       
       // Migration
       fromWard.occupied--;
       toWard.occupied++;
       
       ecosystem.bedRegistry[`${toWardId}-${toIndex}`] = pData;
       delete ecosystem.bedRegistry[`${selectedBed.wardId}-${selectedBed.index}`];
       
       ecosystem.logDecision('alloc', `Transfer: ${pData.id} → ${toWardId.toUpperCase()}-${toIndex + 1}`, `Internal relocation from ${fromWard.name} to ${toWard.name}.`, 100);
       
       isTransferMode = false;
       document.getElementById('transfer-banner').style.display = 'none';
       ecosystem.render();
       alert("Patient successfully transferred to " + toWardId.toUpperCase() + "-" + (toIndex + 1));
    }

    function admitPriorityPatient() {
       const ward = ecosystem.wards.find(w => w.id === selectedBed.wardId);
       const p = ecosystem.patients.find(p => p.status === 'Waiting');
       
       if (!p) return alert("Queue empty.");
       
       ward.occupied++;
       p.status = 'Allocated';
       p.bed = ward.id.toUpperCase() + '-' + (selectedBed.index + 1);
       
       ecosystem.bedRegistry[`${selectedBed.wardId}-${selectedBed.index}`] = {
           name: "Patient " + p.id.split('-')[1],
           id: p.id,
           condition: p.condition,
           score: p.score,
           time: new Date().toLocaleTimeString('en-IN', { hour12: false })
       };

       ecosystem.logDecision('alloc', `Manual Intake: ${p.id} → ${p.bed}`, `Point-of-care override by staff.`, 100);
       ecosystem.rlReward += 15;
       
       closeBedInspector();
       ecosystem.render();
    }

    // ─── RENDER TRIAGE ───
    function renderTriage(patients) {
      const el = document.getElementById('triage-body');
      if (!el) return;
      el.innerHTML = patients.map(p => {
        const sc = p.score;
        const cls = sc >= 75 ? 'sev-critical' : sc >= 50 ? 'sev-moderate' : 'sev-mild';
        const fill = sc >= 75 ? 'var(--critical)' : sc >= 50 ? 'var(--warn)' : 'var(--ok)';
        return `<tr>
      <td style="font-family:var(--font-mono);color:var(--accent);">${p.id}</td>
      <td style="font-family:var(--font-mono);color:var(--muted);">${p.arrival}</td>
      <td>${p.condition}</td>
      <td>
        <div style="display:flex;align-items:center;gap:8px;">
          <span style="font-family:var(--font-mono);font-weight:500;color:${fill};">${p.score}</span>
          <div class="score-bar" style="width:60px;"><div class="score-fill" style="width:${p.score}%;background:${fill};"></div></div>
        </div>
      </td>
      <td><span class="sev-pill ${cls}">${p.priority}</span></td>
      <td style="color:var(--muted);font-size:11px;">${p.status}</td>
      <td style="font-family:var(--font-mono);font-size:11px;color:${p.bed === 'Pending' ? 'var(--muted)' : 'var(--accent)'};">${p.bed}</td>
    </tr>`;
      }).join('');
    }

    // ─── RENDER DECISIONS ───
    function renderDecisions(containerId, limit, decisions) {
      const el = document.getElementById(containerId);
      if (!el || !decisions) return;
      const list = limit ? decisions.slice(0, limit) : decisions;
      el.innerHTML = list.map(d => {
        const safeReason = d.reason.replace(/'/g, "\\'");
        return `<div class="decision-item ${d.type}" onclick="showDecisionReport('${d.text.split(' ')[1]}', '${safeReason}', ${d.conf})" style="cursor:help;">
          <div class="decision-row">
            <span class="decision-type dt-${d.type}">${d.label}</span>
            <span style="font-family:var(--font-mono);font-size:10px;color:var(--muted);">${d.time}</span>
          </div>
          <div class="decision-text">${d.text}</div>
          <div class="decision-reason" style="margin-top:4px;">${d.reason} <span style="color:var(--accent); font-size:9px;">[Details]</span></div>
          <div class="confidence">
            <span class="conf-label">Confidence</span>
            <div class="conf-bar"><div class="conf-fill" style="width:${d.conf}%;"></div></div>
            <span class="conf-pct">${d.conf}%</span>
          </div>
        </div>`;
      }).join('');
    }

    // ─── RENDER BLOCKCHAIN ───
    function renderBlockchain(logs) {
      const el = document.getElementById('blockchain-list');
      if (!el) return;
      el.innerHTML = logs.map(l => `
        <div class="bc-item">
          <div>
            <div style="font-family:var(--font-mono); font-size:10px; font-weight:600; color:var(--text);">${l.action}: ${l.patientId}</div>
            <div style="font-size:10px; color:var(--muted); margin-top:2px;">Target: ${l.ward} (${l.detail})</div>
            <div class="bc-hash">${l.hash}</div>
          </div>
          <div style="margin-left:auto; font-family:var(--font-mono); font-size:10px; color:var(--muted);">${l.time}</div>
        </div>
      `).join('');
    }

    // ─── RENDER FAMILY ───
    function renderFamily(comms) {
      const fu = document.getElementById('family-updates');
      if (fu) {
        fu.innerHTML = comms.map(c => `
          <div style="margin-bottom:10px;">
            <div style="display:flex; justify-content:space-between; margin-bottom:2px;">
              <span style="color:var(--accent); font-family:var(--font-mono); font-size:10px;">To: ${c.patientId} (Next of Kin)</span>
              <span style="color:var(--ok); font-family:var(--font-mono); font-size:9px;">${c.status}</span>
            </div>
            <div style="font-size:11px; color:var(--text); line-height:1.4;">${c.message}</div>
          </div>
        `).join('');
      }
    }

    // ─── RENDER NETWORK ───
    function renderNetwork(nodes) {
      const el = document.getElementById('network-map');
      if (!el) return;
      // Clear if redrawing or first time
      el.innerHTML = ''; 

      const svgNS = "http://www.w3.org/2000/svg";
      const svg = document.createElementNS(svgNS, "svg");
      svg.setAttribute("width", "100%");
      svg.setAttribute("height", "100%");
      svg.setAttribute("viewBox", "0 0 800 400");

      const mainX = 400, mainY = 200;

      // Draw connections
      nodes.forEach(n => {
        const line = document.createElementNS(svgNS, "line");
        line.setAttribute("x1", mainX);
        line.setAttribute("y1", mainY);
        line.setAttribute("x2", n.x);
        line.setAttribute("y2", n.y);
        line.setAttribute("class", "flow-line");
        svg.appendChild(line);
      });

      // Draw nodes
      nodes.forEach(n => {
        const circle = document.createElementNS(svgNS, "circle");
        circle.setAttribute("cx", n.x);
        circle.setAttribute("cy", n.y);
        circle.setAttribute("r", "8");
        circle.setAttribute("class", "node-hospital");
        svg.appendChild(circle);

        const text = document.createElementNS(svgNS, "text");
        text.setAttribute("x", n.x + 12);
        text.setAttribute("y", n.y + 4);
        text.setAttribute("class", "node-label");
        text.textContent = n.name;
        svg.appendChild(text);
      });

      // Main Center
      const hub = document.createElementNS(svgNS, "rect");
      hub.setAttribute("x", mainX - 15);
      hub.setAttribute("y", mainY - 15);
      hub.setAttribute("width", "30");
      hub.setAttribute("height", "30");
      hub.setAttribute("fill", "var(--accent)");
      hub.setAttribute("rx", "2");
      hub.style.opacity = "0.8";
      svg.appendChild(hub);

      const hubText = document.createElementNS(svgNS, "text");
      hubText.setAttribute("x", mainX - 45);
      hubText.setAttribute("y", mainY + 30);
      hubText.setAttribute("class", "node-label");
      hubText.setAttribute("style", "fill:var(--text); font-weight:700;");
      hubText.textContent = "CITY GENERAL (HUB)";
      svg.appendChild(hubText);

      el.appendChild(svg);
    }

    // ─── RENDER ALERTS ───
    function renderAlerts(containerId, limit, customAlerts) {
      const el = document.getElementById(containerId);
      if (!el) return;
      const list = customAlerts || alerts;
      const displayList = limit ? list.slice(0, limit) : list;
      el.innerHTML = displayList.map(a => `
    <div class="alert-item alert-${a.level}">
      <span class="alert-icon">${a.icon}</span>
      <div>
        <div class="alert-title">${a.title}</div>
        <div class="alert-desc">${a.desc}</div>
      </div>
      <div class="alert-time">${a.time}</div>
    </div>`).join('');
    }

    // ─── RENDER EXTERNAL FEEDS ───
    function renderExternal() {
      const el = document.getElementById('external-feeds');
      if (!el) return;
      el.innerHTML = feeds.map(f => `
    <div class="feed-item">
      <div class="feed-icon" style="background:${f.bg};font-size:16px;">${f.icon}</div>
      <div>
        <div class="feed-name">${f.name}</div>
        <div class="feed-value">${f.value}</div>
      </div>
      <div class="feed-status" style="color:${f.statusColor};">${f.status}</div>
    </div>`).join('');

      const hn = document.getElementById('hospital-network');
      if (hn) hn.innerHTML = hospitals.map(h => {
        const ok = h.status === 'ACCEPTING';
        return `<div class="feed-item" style="position:relative; overflow:hidden;">
      <div style="position:absolute; top:0; right:0; background:rgba(245, 158, 11, 0.15); color:#f59e0b; padding:2px 8px; font-size:10px; font-weight:bold; border-bottom-left-radius:6px; border-left:1px solid rgba(245, 158, 11, 0.2); border-bottom:1px solid rgba(245, 158, 11, 0.2);">
        ★ ${h.rating}
      </div>
      <div style="flex:1; padding-top:2px;">
        <div class="feed-name">${h.name} <span style="color:var(--muted);font-size:11px;">(${h.dist})</span></div>
        <div style="font-family:var(--font-mono);font-size:11px;color:var(--muted);">ICU: <span style="color:${h.icu > 0 ? 'var(--ok)' : 'var(--critical)'};">${h.icu} free</span> &nbsp;|&nbsp; Gen: ${h.gen} free</div>
      </div>
      <div style="font-family:var(--font-mono);font-size:10px;color:${ok ? 'var(--ok)' : 'var(--critical)'}; align-self:flex-start; margin-top:20px;">${h.status}</div>
    </div>`;
      }).join('');

      const amb = document.getElementById('ambulance-alerts');
      if (amb) amb.innerHTML = `
    <div class="alert-item alert-critical" style="margin-bottom:8px;">
      <span class="alert-icon">🚑</span>
      <div><div class="alert-title">AMB-04 — Cardiac Arrest (Critical)</div><div class="alert-desc">ETA: 8 minutes. Pre-allocated: ICU-09. Cath lab notified.</div></div>
      <div class="alert-time">EN ROUTE</div>
    </div>`;
    }

    // ─── RENDER FORECAST EXTRAS ───
    function renderForecast() {
      const rf = document.getElementById('risk-factors');
      if (rf) rf.innerHTML = [
        { label: 'Monsoon rainfall', val: 82, color: 'var(--accent)' },
        { label: 'Flu season intensity', val: 67, color: 'var(--warn)' },
        { label: 'Weekend traffic risk', val: 45, color: 'var(--muted)' },
      ].map(r => `<div style="margin-bottom:12px;">
    <div style="display:flex;justify-content:space-between;font-family:var(--font-mono);font-size:11px;margin-bottom:4px;">
      <span style="color:var(--muted);">${r.label}</span>
      <span style="color:${r.color};">${r.val}%</span>
    </div>
    <div class="ward-bar"><div class="ward-fill" style="width:${r.val}%;background:${r.color};"></div></div>
  </div>`).join('');
    }

    // ─── REWARD LOG ───
    function renderRL() {
      const el = document.getElementById('reward-log');
      if (!el) return;
      el.innerHTML = [
        '▲ +25 &nbsp;<span style="color:var(--text);">P-2841 allocated efficiently</span>',
        '▲ +20 &nbsp;<span style="color:var(--text);">Critical priority correct</span>',
        '▼ −5 &nbsp;&nbsp;<span style="color:var(--text);">Minor delay in triaging</span>',
      ].map((r, i) => {
        const pos = r.startsWith('▲');
        return `<div class="${pos ? 'reward-pos' : 'reward-neg'}">${r}</div>`;
      }).join('');
    }

    // ─── DIGITAL TWIN ───
    function renderTwin() {
      const el = document.getElementById('twin-grid');
      if (!el) return;
      const rooms = Array.from({ length: 30 }, (_, i) => {
        const occupied = Math.random() > 0.28;
        const critical = occupied && Math.random() > 0.65;
        return { n: `ICU-${String(i + 1).padStart(2, '0')}`, occupied, critical };
      });
      el.innerHTML = rooms.map(r => `
    <div class="twin-room ${r.critical ? 'sim-critical' : r.occupied ? 'sim-active' : ''}">
      <div style="font-size:10px;color:var(--muted);margin-bottom:2px;">${r.n}</div>
      <div style="font-size:11px;color:${r.critical ? 'var(--critical)' : r.occupied ? 'var(--accent)' : 'var(--ok)'};">${r.critical ? 'CRIT' : r.occupied ? 'OCC' : 'FREE'}</div>
    </div>`).join('');
    }

    let simInterval = null;
    function runSim(mode) {
      clearInterval(simInterval);
      const log = document.getElementById('sim-log');
      const badge = document.getElementById('sim-status-badge');
      badge.textContent = 'RUNNING';
      badge.style.background = 'rgba(0,232,151,0.1)'; badge.style.color = 'var(--ok)'; badge.style.borderColor = 'rgba(0,232,151,0.2)';
      const msgs = {
        normal: ['Simulating normal patient inflow...', 'Avg occupancy: 72%. All systems nominal.'],
        peak: ['Peak load activated...', 'ICU reaching 88%. Triggering load balance.'],
        disaster: ['MASS CASUALTY EVENT SIMULATED', 'All protocol OMEGA engaged. Staff recalled.'],
        outbreak: ['Outbreak scenario: ILI cluster Z4', 'Isolation protocols enforced. Projecting surges.'],
      };
      let i = 0;
      log.innerHTML = '';
      simInterval = setInterval(() => {
        if (i < msgs[mode].length) { log.innerHTML += `<span style="color:${mode === 'disaster' ? 'var(--critical)' : mode === 'peak' ? 'var(--warn)' : 'var(--ok)'};">› </span>${msgs[mode][i]}<br>`; i++; }
        else { clearInterval(simInterval); badge.textContent = 'COMPLETE'; }
      }, 900);
    }
    function resetSim() {
      clearInterval(simInterval);
      document.getElementById('sim-log').innerHTML = '<span style="color:var(--muted);">Simulation reset. Ready.</span>';
      const badge = document.getElementById('sim-status-badge');
      badge.textContent = 'IDLE'; badge.style.background = 'rgba(167,139,250,0.1)'; badge.style.color = 'var(--purple)'; badge.style.borderColor = 'rgba(167,139,250,0.2)';
    }

    // ─── CHARTS ───
    Chart.defaults.color = '#6b8fa8';
    Chart.defaults.font.family = 'DM Mono, monospace';
    Chart.defaults.font.size = 10;

    function makeChart(id, type, labels, datasets, opts = {}) {
      const canvas = document.getElementById(id);
      if (!canvas) return;
      new Chart(canvas, {
        type, data: { labels, datasets }, options: {
          responsive: true, maintainAspectRatio: false,
          plugins: { legend: { display: !!opts.legend, position: 'bottom', labels: { boxWidth: 10, padding: 12 } } },
          scales: type !== 'doughnut' ? {
            x: { grid: { color: 'rgba(100,180,255,0.05)' }, ticks: { maxTicksLimit: 8 } },
            y: { grid: { color: 'rgba(100,180,255,0.06)' }, ticks: { maxTicksLimit: 5 }, beginAtZero: true, ...opts.y }
          } : {},
          ...opts.extra
        }
      });
    }

    const hours = ['00', '02', '04', '06', '08', '10', '12', '14', '16', '18', '20', '22'];
    const inflow = [8, 5, 4, 7, 18, 24, 22, 26, 28, 42, 38, 30];
    const forecast = [null, null, null, null, null, null, null, null, null, 44, 40, 32];

    makeChart('chart-forecast', 'line', hours, [
      { label: 'Actual', data: inflow.slice(0, 9), borderColor: 'var(--accent)', backgroundColor: 'rgba(0,200,255,0.05)', tension: 0.4, fill: true, pointRadius: 2 },
      { label: 'Forecast', data: [...Array(8).fill(null), ...inflow.slice(8, 9), ...forecast.slice(9)], borderColor: 'var(--warn)', borderDash: [4, 4], tension: 0.4, pointRadius: 2 },
    ], { legend: true });

    makeChart('chart-48h', 'line', ['08', '10', '12', '14', '16', '18', '20', '22', '00', '02', '04', '06', '08', '10', '12', '14'], [
      { label: 'Actual', data: [24, 28, 26, 30, 34, 42, 38, 28, 18, 12, 10, 14, 22, 28, null, null], borderColor: 'var(--accent)', backgroundColor: 'rgba(0,200,255,0.05)', tension: 0.4, fill: true, pointRadius: 2 },
      { label: 'Forecast', data: [...Array(13).fill(null), 28, 32, 38], borderColor: 'var(--warn)', borderDash: [4, 4], tension: 0.4, pointRadius: 2 },
    ], { legend: true });

    makeChart('chart-demand', 'bar', ['08', '10', '12', '14', '16', '18', '20'], [
      { label: 'Demand', data: [280, 290, 286, 292, 298, 316, 310], backgroundColor: 'rgba(0,200,255,0.2)', borderColor: 'var(--accent)', borderWidth: 1 },
      { label: 'Capacity', data: [320, 320, 320, 320, 320, 320, 320], type: 'line', borderColor: 'rgba(255,64,96,0.6)', borderDash: [4, 4], pointRadius: 0, borderWidth: 1 },
    ], { legend: true });

    makeChart('chart-rl', 'line', Array.from({ length: 20 }, (_, i) => String((i + 1) * 620)), [
      { data: [120, 180, 240, 320, 390, 420, 480, 520, 560, 600, 630, 660, 690, 710, 730, 760, 790, 810, 835, 847], borderColor: 'var(--ok)', backgroundColor: 'rgba(0,232,151,0.08)', tension: 0.4, fill: true, pointRadius: 0 },
    ], {});

    // ─── INIT ───
    ecosystem.render();
    renderExternal();
    renderForecast();
    renderRL();
    renderTwin();
  
