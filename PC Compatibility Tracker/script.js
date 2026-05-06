window.onload = function() {
    populateSelect('cpu', partsData.cpu);
    populateSelect('motherboard', partsData.motherboard);
    populateSelect('ram', partsData.ram);
    populateSelect('gpu', partsData.gpu);
    populateSelect('storage', partsData.storage);
    populateSelect('psu', partsData.psu);
    populateSelect('case', partsData.case);
};

function populateSelect(elementId, items) {
    const select = document.getElementById(elementId);
    items.forEach(item => {
        const option = document.createElement('option');
        option.value = item.id;
        option.textContent = item.name + ` ($${item.price})`;
        select.appendChild(option);
    });
}

function getSelectedPart(type, id) {
    return partsData[type].find(p => p.id === id);
}

function checkCompatibility() {
    const resultsDiv = document.getElementById('results');
    const summaryDiv = document.getElementById('buildSummary');
    const summaryContent = document.getElementById('summaryContent');
    const powerDrawSpan = document.getElementById('powerDraw');
    
    const cpu = getSelectedPart('cpu', document.getElementById('cpu').value);
    const motherboard = getSelectedPart('motherboard', document.getElementById('motherboard').value);
    const ram = getSelectedPart('ram', document.getElementById('ram').value);
    const gpu = getSelectedPart('gpu', document.getElementById('gpu').value);
    const storage = getSelectedPart('storage', document.getElementById('storage').value);
    const psu = getSelectedPart('psu', document.getElementById('psu').value);
    const case_ = getSelectedPart('case', document.getElementById('case').value);
    
    let results = [];
    let totalPower = 0;
    let hasParts = cpu || motherboard || ram || gpu || storage || psu || case_;
    
    if (!hasParts) {
        resultsDiv.innerHTML = '<p class="placeholder">Select parts to check compatibility...</p>';
        summaryDiv.style.display = 'none';
        return;
    }
    
    if (cpu && motherboard) {
        if (cpu.socket === motherboard.socket) {
            results.push({ status: 'compatible', icon: '✓', message: `CPU (${cpu.socket}) and Motherboard (${motherboard.socket}) socket compatible` });
        } else {
            results.push({ status: 'incompatible', icon: '✗', message: `CPU socket (${cpu.socket}) does not match Motherboard socket (${motherboard.socket})` });
        }
    }
    
    if (cpu && motherboard) {
        if (cpu.power <= motherboard.maxTdp) {
            results.push({ status: 'compatible', icon: '✓', message: `CPU power (${cpu.power}W) within Motherboard TDP support (${motherboard.maxTdp}W)` });
        } else {
            results.push({ status: 'warning', icon: '⚠', message: `CPU power (${cpu.power}W) exceeds Motherboard rated TDP (${motherboard.maxTdp}W)` });
        }
    }
    
    if (ram && motherboard) {
        if (ram.type === motherboard.ramType) {
            results.push({ status: 'compatible', icon: '✓', message: `RAM (${ram.type}) compatible with Motherboard (${motherboard.ramType})` });
        } else {
            results.push({ status: 'incompatible', icon: '✗', message: `RAM type (${ram.type}) not compatible with Motherboard (${motherboard.ramType})` });
        }
    }
    
    if (gpu && case_) {
        if (gpu.length <= case_.maxGpuLength) {
            results.push({ status: 'compatible', icon: '✓', message: `GPU length (${gpu.length}mm) fits in Case (max ${case_.maxGpuLength}mm)` });
        } else {
            results.push({ status: 'incompatible', icon: '✗', message: `GPU length (${gpu.length}mm) too long for Case (max ${case_.maxGpuLength}mm)` });
        }
    }
    
    if (motherboard && case_) {
        if (case_.formFactor.includes(motherboard.formFactor)) {
            results.push({ status: 'compatible', icon: '✓', message: `Motherboard (${motherboard.formFactor}) fits in Case` });
        } else {
            results.push({ status: 'incompatible', icon: '✗', message: `Motherboard form factor (${motherboard.formFactor}) not supported by Case` });
        }
    }
    
    if (cpu) totalPower += cpu.power;
    if (gpu) totalPower += gpu.power;
    totalPower += 50;
    
    if (psu) {
        if (totalPower <= psu.wattage * 0.8) {
            results.push({ status: 'compatible', icon: '✓', message: `PSU (${psu.wattage}W) has adequate headroom for estimated ${totalPower}W draw` });
        } else if (totalPower <= psu.wattage) {
            results.push({ status: 'warning', icon: '⚠', message: `PSU (${psu.wattage}W) sufficient but near limit for ${totalPower}W draw` });
        } else {
            results.push({ status: 'incompatible', icon: '✗', message: `PSU (${psu.wattage}W) insufficient for estimated ${totalPower}W draw` });
        }
    }
    
    results.push({ status: 'info', icon: 'ℹ', message: `Total estimated power draw: ${totalPower}W` });
    
    let html = '';
    results.forEach(r => {
        html += `<div class="result-item ${r.status}"><span class="icon">${r.icon}</span><span>${r.message}</span></div>`;
    });
    resultsDiv.innerHTML = html;
    
    let summaryHtml = '';
    let totalPrice = 0;
    if (cpu) { summaryHtml += `<div class="summary-item"><span>CPU:</span><span>${cpu.name}</span></div>`; totalPrice += cpu.price; }
    if (motherboard) { summaryHtml += `<div class="summary-item"><span>Motherboard:</span><span>${motherboard.name}</span></div>`; totalPrice += motherboard.price; }
    if (ram) { summaryHtml += `<div class="summary-item"><span>RAM:</span><span>${ram.name}</span></div>`; totalPrice += ram.price; }
    if (gpu) { summaryHtml += `<div class="summary-item"><span>GPU:</span><span>${gpu.name}</span></div>`; totalPrice += gpu.price; }
    if (storage) { summaryHtml += `<div class="summary-item"><span>Storage:</span><span>${storage.name}</span></div>`; totalPrice += storage.price; }
    if (psu) { summaryHtml += `<div class="summary-item"><span>PSU:</span><span>${psu.name}</span></div>`; totalPrice += psu.price; }
    if (case_) { summaryHtml += `<div class="summary-item"><span>Case:</span><span>${case_.name}</span></div>`; totalPrice += case_.price; }
    summaryHtml += `<div class="summary-item" style="font-weight: bold; border-top: 2px solid #333; padding-top: 10px;"><span>Total Price:</span><span>$${totalPrice}</span></div>`;
    
    summaryContent.innerHTML = summaryHtml;
    powerDrawSpan.textContent = totalPower;
    summaryDiv.style.display = 'block';
}

function clearAll() {
    document.getElementById('cpu').value = '';
    document.getElementById('motherboard').value = '';
    document.getElementById('ram').value = '';
    document.getElementById('gpu').value = '';
    document.getElementById('storage').value = '';
    document.getElementById('psu').value = '';
    document.getElementById('case').value = '';
    checkCompatibility();
}
