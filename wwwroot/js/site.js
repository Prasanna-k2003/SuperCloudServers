// SuperCloudServer Interactive Website Logic
// Powered by CELEXSA

document.addEventListener('DOMContentLoaded', () => {
    // Current state
    let currentCycle = 'yearly'; // 'monthly' or 'yearly'
    let currentPlatform = 'Linux'; // 'Linux' or 'Windows'
    let currentCurrency = 'INR'; // 'INR' or 'USD'
    let exchangeRateInrPerUsd = 92.3659;

    // Navbar scroll effect
    const navbar = document.querySelector('.scs-navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 40) {
            navbar?.classList.add('scrolled');
        } else {
            navbar?.classList.remove('scrolled');
        }
    });

    // Platform switcher (Linux / Windows)
    const platformBtns = document.querySelectorAll('.platform-btn');
    const linuxPlanView = document.getElementById('linux-plans-view');
    const windowsPlanView = document.getElementById('windows-plans-view');
    const platformInput = document.getElementById('FormModel_Platform');
    const savingsChipScale = document.getElementById('savings-chip-scale');

    // Cloud Resource Calculator Elements & OS State
    const cpuSlider = document.getElementById('slider-cpu');
    const ramSlider = document.getElementById('slider-ram');
    const diskSlider = document.getElementById('slider-disk');
    const bwSlider = document.getElementById('slider-bw');

    const cpuValEl = document.getElementById('calc-cpu-val');
    const ramValEl = document.getElementById('calc-ram-val');
    const diskValEl = document.getElementById('calc-disk-val');
    const bwValEl = document.getElementById('calc-bw-val');

    const cpuScaleEl = document.getElementById('calc-cpu-scale');
    const ramScaleEl = document.getElementById('calc-ram-scale');
    const diskScaleEl = document.getElementById('calc-disk-scale');
    const bwScaleEl = document.getElementById('calc-bw-scale');

    const calcPriceEl = document.getElementById('calc-total-price');
    const calcSymbolEl = document.getElementById('calc-currency-symbol');
    const calcPeriodLabelEl = document.getElementById('calc-period-label');
    const calcBillingNoteEl = document.getElementById('calc-billing-note');
    const calcApplyBtn = document.getElementById('calc-apply-btn');

    const calculatorSliderBounds = {
        Windows: {
            cpuSteps: [2, 4], cpuLabels: ['2 Cores', '4 Cores'],
            ramSteps: [2, 4, 6, 8, 16], ramLabels: ['2 GB', '4 GB', '6 GB', '8 GB', '16 GB'],
            diskSteps: [40, 50, 60, 70, 90], diskLabels: ['40 GB', '50 GB', '60 GB', '70 GB', '90 GB'],
            bwSteps: [1, 1.5, 2, 25, 30], bwLabels: ['1 TB', '1.5 TB', '2 TB', '25 TB', '30 TB']
        },
        Linux: {
            cpuSteps: [2, 4, 6], cpuLabels: ['2 Cores', '4 Cores', '6 Cores'],
            ramSteps: [2, 4, 8, 16, 32], ramLabels: ['2 GB', '4 GB', '8 GB', '16 GB', '32 GB'],
            diskSteps: [20, 40, 60, 160, 240], diskLabels: ['20 GB', '40 GB', '60 GB', '160 GB', '240 GB'],
            bwSteps: [2, 4, 5, 8, 10], bwLabels: ['2 TB', '4 TB', '5 TB', '8 TB', '10 TB']
        }
    };

    function getSliderActualValue(slider, steps) {
        if (!slider) return 0;
        if (Array.isArray(steps) && steps.length > 0) {
            const idx = Math.max(0, Math.min(steps.length - 1, Math.round(parseFloat(slider.value) || 0)));
            return steps[idx];
        }
        return parseFloat(slider.value) || 0;
    }

    // Merge single-source-of-truth plan prices rendered from CloudDataService
    const plansDataEl = document.getElementById('cloud-plans-data');
    let serverPlansData = null;
    if (plansDataEl) {
        try {
            serverPlansData = JSON.parse(plansDataEl.textContent || '{}');
        } catch (err) {
            console.warn('Could not parse #cloud-plans-data:', err);
        }
    }

    function getServerPlanPrice(platform, name) {
        const list = serverPlansData?.[platform];
        if (!Array.isArray(list)) return null;
        return list.find(p => p.name === name) || null;
    }

    const calculatorPackages = {
        Windows: [
            { name: 'Small Biz', cpu: 2, ram: 2, disk: 40, bw: 1, monthlyInr: 6000, annualInr: 60000, monthlyUsd: 80, annualUsd: 800 },
            { name: 'SME', cpu: 2, ram: 4, disk: 50, bw: 1.5, monthlyInr: 8000, annualInr: 80000, monthlyUsd: 107, annualUsd: 1067 },
            { name: 'Corporate', cpu: 2, ram: 6, disk: 60, bw: 2, monthlyInr: 11000, annualInr: 110000, monthlyUsd: 147, annualUsd: 1467 },
            { name: 'Package 4', cpu: 4, ram: 8, disk: 70, bw: 25, monthlyInr: 15000, annualInr: 150000, monthlyUsd: 200, annualUsd: 2000 },
            { name: 'Package 5', cpu: 4, ram: 16, disk: 90, bw: 30, monthlyInr: 22000, annualInr: 220000, monthlyUsd: 293, annualUsd: 2933 }
        ],
        Linux: [
            { name: 'Small Biz', cpu: 2, ram: 2, disk: 20, bw: 2, monthlyInr: 1500, annualInr: 15000, monthlyUsd: 20, annualUsd: 200 },
            { name: 'Package 4', cpu: 2, ram: 2, disk: 40, bw: 2, monthlyInr: 2500, annualInr: 25000, monthlyUsd: 33, annualUsd: 333 },
            { name: 'Package 5', cpu: 2, ram: 4, disk: 60, bw: 2, monthlyInr: 4000, annualInr: 40000, monthlyUsd: 53, annualUsd: 533 },
            { name: 'SME', cpu: 2, ram: 8, disk: 60, bw: 4, monthlyInr: 6000, annualInr: 60000, monthlyUsd: 80, annualUsd: 800 },
            { name: 'Package 6', cpu: 4, ram: 4, disk: 160, bw: 5, monthlyInr: 9000, annualInr: 90000, monthlyUsd: 120, annualUsd: 1200 },
            { name: 'Package 7', cpu: 4, ram: 8, disk: 160, bw: 5, monthlyInr: 11000, annualInr: 110000, monthlyUsd: 147, annualUsd: 1467 },
            { name: 'Package 8', cpu: 4, ram: 16, disk: 160, bw: 5, monthlyInr: 13000, annualInr: 130000, monthlyUsd: 173, annualUsd: 1733 },
            { name: 'Corporate', cpu: 4, ram: 32, disk: 160, bw: 5, monthlyInr: 15000, annualInr: 150000, monthlyUsd: 200, annualUsd: 2000 },
            { name: 'Package 9', cpu: 6, ram: 8, disk: 240, bw: 8, monthlyInr: 17500, annualInr: 175000, monthlyUsd: 233, annualUsd: 2333 },
            { name: 'Package 10', cpu: 6, ram: 16, disk: 240, bw: 8, monthlyInr: 20000, annualInr: 200000, monthlyUsd: 267, annualUsd: 2667 },
            { name: 'Package 11', cpu: 6, ram: 32, disk: 240, bw: 10, monthlyInr: 25000, annualInr: 250000, monthlyUsd: 333, annualUsd: 3333 }
        ]
    };

    // Hydrate calculator packages from serverPlansData when available
    ['Linux', 'Windows'].forEach(platform => {
        (calculatorPackages[platform] || []).forEach(pkg => {
            const sp = getServerPlanPrice(platform, pkg.name);
            if (sp) {
                pkg.monthlyInr = sp.monthlyInr;
                pkg.annualInr = sp.annualInr;
                pkg.monthlyUsd = sp.monthlyUsd;
                pkg.annualUsd = sp.annualUsd;
            }
        });
    });

    const calculatorExtraRates = {
        Linux: { cpu: 750, ram: 100, disk: 20, bw: 300 },
        Windows: { cpu: 750, ram: 300, disk: 40, bw: 60 }
    };

    function calculateCalculatorMonthlyInr(platform, cpu, ram, disk, bw) {
        const list = calculatorPackages[platform] || [];
        const rates = calculatorExtraRates[platform];
        if (!list.length || !rates) return 0;

        // 1. Find every plan where all four specs are equal to or below the selection.
        const eligible = list.filter(p => p.cpu <= cpu && p.ram <= ram && p.disk <= disk && p.bw <= bw);
        if (eligible.length === 0) return list[0].monthlyInr;

        // 2. For each: plan price + (extra units × rate) for all four.
        // 3. M = the highest of those results.
        let maxPrice = -Infinity;
        for (const p of eligible) {
            const candidate = p.monthlyInr
                + (cpu - p.cpu) * rates.cpu
                + (ram - p.ram) * rates.ram
                + (disk - p.disk) * rates.disk
                + (bw - p.bw) * rates.bw;
            if (candidate > maxPrice) maxPrice = candidate;
        }
        return maxPrice;
    }

    function findMatchingCalculatorPackage(platform, cpu, ram, disk, bw) {
        const list = calculatorPackages[platform] || [];
        const matches = list.filter(p => p.cpu >= cpu && p.ram >= ram && p.disk >= disk && p.bw >= bw);
        if (matches.length === 0) return list[list.length - 1];
        matches.sort((a, b) => a.monthlyInr - b.monthlyInr);
        return matches[0];
    }

    function updateSliderTrackFill(slider) {
        if (!slider) return;
        const min = parseFloat(slider.min || '0');
        const max = parseFloat(slider.max || '100');
        const val = parseFloat(slider.value || '0');
        const pct = max > min ? ((val - min) / (max - min)) * 100 : 0;
        slider.style.setProperty('--slider-progress', `${pct.toFixed(2)}%`);
    }

    function updateCalculatorPrice() {
        if (!cpuSlider || !ramSlider || !diskSlider || !bwSlider) return;

        const bounds = calculatorSliderBounds[currentPlatform] || {};
        const cpu = getSliderActualValue(cpuSlider, bounds.cpuSteps);
        const ram = getSliderActualValue(ramSlider, bounds.ramSteps);
        const disk = getSliderActualValue(diskSlider, bounds.diskSteps);
        const bw = getSliderActualValue(bwSlider, bounds.bwSteps);

        updateSliderTrackFill(cpuSlider);
        updateSliderTrackFill(ramSlider);
        updateSliderTrackFill(diskSlider);
        updateSliderTrackFill(bwSlider);

        if (cpuValEl) cpuValEl.textContent = cpu + ' vCPU' + (cpu > 1 ? 's' : '');
        if (ramValEl) ramValEl.textContent = ram + ' GB RAM';
        if (diskValEl) diskValEl.textContent = disk + ' GB';
        if (bwValEl) bwValEl.textContent = bw + ' TB';

        const monthlyInr = calculateCalculatorMonthlyInr(currentPlatform, cpu, ram, disk, bw);
        const isYearly = currentCycle === 'yearly';
        const isUsd = currentCurrency === 'USD';

        if (calcSymbolEl) calcSymbolEl.textContent = isUsd ? '$' : '₹';
        if (calcPriceEl) {
            if (isUsd) {
                const displayUsd = Math.round(isYearly ? (monthlyInr * 10) / 75 : monthlyInr / 75);
                calcPriceEl.textContent = displayUsd.toLocaleString('en-US', { maximumFractionDigits: 0 });
            } else {
                const displayInr = Math.round(isYearly ? monthlyInr * 10 : monthlyInr);
                calcPriceEl.textContent = displayInr.toLocaleString('en-IN');
            }
        }
        if (calcPeriodLabelEl) calcPeriodLabelEl.textContent = isYearly ? '/ year' : '/ month';
    }

    function setActivePlatform(platform) {
        currentPlatform = platform === 'Windows' ? 'Windows' : 'Linux';

        platformBtns.forEach(b => {
            const isMatch = b.getAttribute('data-platform') === currentPlatform;
            b.classList.toggle('active', isMatch);
            b.setAttribute('aria-pressed', isMatch ? 'true' : 'false');
        });

        if (currentPlatform === 'Linux') {
            linuxPlanView?.classList.remove('d-none');
            windowsPlanView?.classList.add('d-none');
        } else {
            linuxPlanView?.classList.add('d-none');
            windowsPlanView?.classList.remove('d-none');
        }

        const bounds = calculatorSliderBounds[currentPlatform];
        if (bounds && cpuSlider && ramSlider && diskSlider && bwSlider) {
            if (Array.isArray(bounds.cpuSteps)) {
                cpuSlider.min = '0';
                cpuSlider.max = String(bounds.cpuSteps.length - 1);
                cpuSlider.step = '1';
                cpuSlider.value = '0';

                ramSlider.min = '0';
                ramSlider.max = String(bounds.ramSteps.length - 1);
                ramSlider.step = '1';
                ramSlider.value = '0';

                diskSlider.min = '0';
                diskSlider.max = String(bounds.diskSteps.length - 1);
                diskSlider.step = '1';
                diskSlider.value = '0';

                bwSlider.min = '0';
                bwSlider.max = String(bounds.bwSteps.length - 1);
                bwSlider.step = '1';
                bwSlider.value = '0';
            } else {
                cpuSlider.min = String(bounds.cpuMin);
                cpuSlider.max = String(bounds.cpuMax);
                cpuSlider.step = String(bounds.cpuStep);
                cpuSlider.value = String(bounds.cpuMin);

                ramSlider.min = String(bounds.ramMin);
                ramSlider.max = String(bounds.ramMax);
                ramSlider.step = String(bounds.ramStep);
                ramSlider.value = String(bounds.ramMin);

                diskSlider.min = String(bounds.diskMin);
                diskSlider.max = String(bounds.diskMax);
                diskSlider.step = String(bounds.diskStep);
                diskSlider.value = String(bounds.diskMin);

                bwSlider.min = String(bounds.bwMin);
                bwSlider.max = String(bounds.bwMax);
                bwSlider.step = String(bounds.bwStep);
                bwSlider.value = String(bounds.bwMin);
            }

            if (cpuScaleEl) cpuScaleEl.innerHTML = bounds.cpuLabels.map(l => `<span>${l}</span>`).join('');
            if (ramScaleEl) ramScaleEl.innerHTML = bounds.ramLabels.map(l => `<span>${l}</span>`).join('');
            if (diskScaleEl) diskScaleEl.innerHTML = bounds.diskLabels.map(l => `<span>${l}</span>`).join('');
            if (bwScaleEl) bwScaleEl.innerHTML = bounds.bwLabels.map(l => `<span>${l}</span>`).join('');
        }

        if (savingsChipScale) {
            if (currentPlatform === 'Windows') {
                savingsChipScale.innerHTML = `<i class="bi bi-speedometer2 text-success me-2"></i> 1 Gbps port speed on every plan`;
            } else {
                savingsChipScale.innerHTML = `<i class="bi bi-server text-success me-2"></i> Choose Ubuntu, AlmaLinux or Rocky Linux`;
            }
        }

        if (platformInput) platformInput.value = currentPlatform;
        updatePlanDropdown(currentPlatform);
        updatePricingDisplay();
    }

    platformBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const platform = btn.getAttribute('data-platform') || 'Linux';
            setActivePlatform(platform);
        });
    });

    // Select platform tab trigger (from comparison table or external triggers)
    const selectPlatformTabBtns = document.querySelectorAll('.select-platform-tab-btn');
    selectPlatformTabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const platform = btn.getAttribute('data-platform');
            const targetBtn = document.querySelector(`.platform-btn[data-platform="${platform}"]`);
            targetBtn?.click();
        });
    });

    // Currency Switcher
    const currencyBtns = document.querySelectorAll('.currency-toggle-btn');
    currencyBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            currentCurrency = btn.getAttribute('data-currency');
            currencyBtns.forEach(b => b.classList.remove('active', 'btn-primary', 'btn-outline-primary'));
            btn.classList.add('active', 'btn-primary');
            currencyBtns.forEach(b => {
                if (b !== btn) b.classList.add('btn-outline-primary');
            });
            updatePricingDisplay();
        });
    });

    // Billing Cycle Switcher (Monthly or Yearly)
    const cycleRadios = document.querySelectorAll('input[name="billingCycle"]');
    cycleRadios.forEach(radio => {
        radio.addEventListener('change', () => {
            currentCycle = radio.value;
            syncBillingBtns(currentCycle);
            updatePricingDisplay();
        });
    });

    const billingCycleBtns = document.querySelectorAll('.billing-cycle-btn');
    billingCycleBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            currentCycle = btn.getAttribute('data-cycle');
            syncBillingBtns(currentCycle);
            updatePricingDisplay();
        });
    });

    function syncBillingBtns(cycle) {
        const normalizedCycle = (cycle === 'yearly' || cycle === '1year') ? 'yearly' : 'monthly';
        billingCycleBtns.forEach(b => {
            const btnCycle = b.getAttribute('data-cycle');
            const isActive = (btnCycle === normalizedCycle || (normalizedCycle === 'yearly' && (btnCycle === '1year' || btnCycle === 'yearly')));
            b.classList.toggle('active', isActive);
            b.setAttribute('aria-pressed', isActive ? 'true' : 'false');
        });
        document.querySelectorAll('.billing-slider-toggle').forEach(slider => {
            slider.setAttribute('data-cycle', normalizedCycle);
        });
        cycleRadios.forEach(r => {
            r.checked = (r.value === normalizedCycle);
        });
    }

    function updatePricingDisplay() {
        const isUsd = currentCurrency === 'USD';
        const isYearly = currentCycle === 'yearly';
        const priceBoxes = document.querySelectorAll('.plan-price-box');
        priceBoxes.forEach(box => {
            const isLinuxBox = box.getAttribute('data-platform') === 'Linux';
            const monthlyInr = parseFloat(box.getAttribute('data-inr-monthly') || '0');
            const normalMonthlyInrAttr = parseFloat(box.getAttribute('data-inr-normal-monthly') || '0');
            const annualInrAttr = parseFloat(box.getAttribute('data-inr-annual') || '0');
            const normalAnnualInrAttr = parseFloat(box.getAttribute('data-inr-normal-annual') || '0');
            const annualInr = annualInrAttr > 0 ? annualInrAttr : Math.round(monthlyInr * 12 * 0.8);

            const monthlyUsdAttr = parseFloat(box.getAttribute('data-usd-monthly') || '0');
            const annualUsdAttr = parseFloat(box.getAttribute('data-usd-annual') || '0');
            const monthlyUsd = monthlyUsdAttr > 0 ? monthlyUsdAttr : Math.round((monthlyInr / exchangeRateInrPerUsd) * 100) / 100;
            const annualUsd = annualUsdAttr > 0 ? annualUsdAttr : Math.round((annualInr / exchangeRateInrPerUsd) * 100) / 100;

            const crossedEl = box.querySelector('.plan-crossed-price');
            const symbolEl = box.querySelector('.plan-currency');
            const amountEl = box.querySelector('.plan-amount');
            const periodEl = box.querySelector('.plan-period');
            const noteEl = box.querySelector('.plan-price-note');

            if (!symbolEl || !amountEl) return;

            const periodText = isYearly ? '/ year' : '/ month';

            if (isUsd) {
                const displayUsd = isYearly ? annualUsd : monthlyUsd;
                const normalUsdAttr = parseFloat(box.getAttribute(isYearly ? 'data-usd-normal-annual' : 'data-usd-normal-monthly') || '0');
                const crossedUsd = normalUsdAttr > 0 ? normalUsdAttr : Math.round((displayUsd / 0.8) * 100) / 100;
                const fmtOpts = { maximumFractionDigits: 0 };
                if (crossedEl) crossedEl.textContent = `$${crossedUsd.toLocaleString('en-US', fmtOpts)}`;
                symbolEl.textContent = '$';
                amountEl.textContent = displayUsd.toLocaleString('en-US', fmtOpts);
            } else {
                const displayInr = isYearly ? annualInr : monthlyInr;
                const normalInrAttr = isYearly ? normalAnnualInrAttr : normalMonthlyInrAttr;
                const crossedInr = normalInrAttr > 0 ? normalInrAttr : Math.round(displayInr / 0.8);
                if (crossedEl) crossedEl.textContent = `₹${crossedInr.toLocaleString('en-IN')}`;
                symbolEl.textContent = '₹';
                amountEl.textContent = displayInr.toLocaleString('en-IN');
            }

            if (periodEl) periodEl.textContent = periodText;
            if (noteEl && !isLinuxBox) {
                noteEl.textContent = isYearly
                    ? 'Yearly billing is shown with a 20% saving. Pay monthly or yearly. Storage and bandwidth are shown on each package.'
                    : 'Pay monthly or yearly. Yearly billing is shown with a 20% saving. Storage and bandwidth are shown on each package.';
            }
        });

        if (savingsChipScale) {
            if (currentPlatform === 'Windows') {
                savingsChipScale.innerHTML = `<i class="bi bi-speedometer2 text-success me-2"></i> 1 Gbps port speed on every plan`;
            } else {
                savingsChipScale.innerHTML = `<i class="bi bi-server text-success me-2"></i> Choose Ubuntu, AlmaLinux or Rocky Linux`;
            }
        }

        updateCalculatorPrice();
    }

    // Load live exchange rate from currency.json
    fetch('/data/currency.json')
        .then(res => res.ok ? res.json() : null)
        .then(data => {
            if (data && typeof data.rateInrPerUsd === 'number' && data.rateInrPerUsd > 0) {
                exchangeRateInrPerUsd = data.rateInrPerUsd;
                updatePricingDisplay();
            }
        })
        .catch(() => { /* Keep default rate */ });

    // Initialize pricing display on page load
    syncBillingBtns(currentCycle);
    updatePricingDisplay();

    // Dynamic Plan Dropdown update based on platform
    function updatePlanDropdown(platform) {
        const planSelect = document.getElementById('FormModel_Plan');
        if (!planSelect) return;

        const currentVal = planSelect.value;
        const options = [
            { text: 'Launch — 80 GB NVMe (₹250/month)', val: 'Launch — 80 GB NVMe (₹250/month)' },
            { text: 'Grow — 160 GB NVMe (₹500/month)', val: 'Grow — 160 GB NVMe (₹500/month)' },
            { text: 'Scale — 320 GB NVMe (₹2,500/month)', val: 'Scale — 320 GB NVMe (₹2,500/month)' },
            { text: 'Custom Enterprise Setup', val: 'Custom Enterprise Setup' }
        ];

        // Maintain selection if matched
        let matchFound = false;
        Array.from(planSelect.options).forEach(opt => {
            if (opt.value === currentVal) matchFound = true;
        });

        if (!matchFound && planSelect.options.length > 1) {
            planSelect.selectedIndex = 1; // Default to Grow
        }
    }

    // Plan Selection Buttons ("Buy Now") -> Navigate to Contact page enquiry form with selected plan & displayed price
    const selectPlanBtns = document.querySelectorAll('.select-plan-trigger');
    selectPlanBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const platform = btn.getAttribute('data-platform') || 'Linux';
            const planName = btn.getAttribute('data-plan') || 'Small Biz';
            const billingLabel = currentCycle === 'yearly' ? 'Yearly' : 'Monthly';
            const cardEl = btn.closest('.pricing-card');
            const symbol = cardEl?.querySelector('.plan-currency')?.textContent?.trim() || '₹';
            const amount = cardEl?.querySelector('.plan-amount')?.textContent?.trim() || '';
            const period = cardEl?.querySelector('.plan-period')?.textContent?.trim() || (currentCycle === 'yearly' ? '/ year' : '/ month');
            const displayedPrice = amount ? `${symbol}${amount} ${period}` : '';

            const params = new URLSearchParams({
                platform: platform,
                plan: planName,
                price: displayedPrice,
                billing: billingLabel
            });
            window.location.href = `/contact?${params.toString()}#enquiry`;
        });
    });

    // Cloud Resource Calculator Slider Event Bindings
    [cpuSlider, ramSlider, diskSlider, bwSlider].forEach(slider => {
        slider?.addEventListener('input', updateCalculatorPrice);
        slider?.addEventListener('change', updateCalculatorPrice);
    });
    updateCalculatorPrice();

    if (calcApplyBtn) {
        calcApplyBtn.addEventListener('click', (e) => {
            e.preventDefault();
            const bounds = calculatorSliderBounds[currentPlatform] || {};
            const cpu = getSliderActualValue(cpuSlider, bounds.cpuSteps);
            const ram = getSliderActualValue(ramSlider, bounds.ramSteps);
            const disk = getSliderActualValue(diskSlider, bounds.diskSteps);
            const bw = getSliderActualValue(bwSlider, bounds.bwSteps);
            const matched = findMatchingCalculatorPackage(currentPlatform, cpu, ram, disk, bw);
            if (!matched) return;

            const isYearly = currentCycle === 'yearly';
            const billingLabel = isYearly ? 'Yearly' : 'Monthly';
            const displayedSymbol = calcSymbolEl?.textContent?.trim() || '₹';
            const displayedAmount = calcPriceEl?.textContent?.trim() || '';
            const displayedPeriod = calcPeriodLabelEl?.textContent?.trim() || (isYearly ? '/ year' : '/ month');
            const displayedPrice = displayedAmount ? `${displayedSymbol}${displayedAmount} ${displayedPeriod}` : '';
            const specs = `${cpu} vCPU, ${ram} GB RAM, ${disk} GB disk, ${bw} TB bandwidth`;

            const params = new URLSearchParams({
                platform: currentPlatform,
                plan: matched.name,
                price: displayedPrice,
                billing: billingLabel,
                specs: specs
            });
            window.location.href = `/contact?${params.toString()}#enquiry`;
        });
    }

    // FAQ Search & Filter
    const faqSearchInput = document.getElementById('faqSearch');
    const faqCategoryPills = document.querySelectorAll('.faq-cat-pill');
    const faqItems = document.querySelectorAll('.faq-item-entry');

    function filterFaqs() {
        const query = faqSearchInput?.value.toLowerCase().trim() || '';
        const activeCategory = document.querySelector('.faq-cat-pill.active')?.getAttribute('data-category') || 'All';

        faqItems.forEach(item => {
            const cat = item.getAttribute('data-category') || '';
            const questionText = item.querySelector('.accordion-button')?.textContent.toLowerCase() || '';
            const answerText = item.querySelector('.accordion-body')?.textContent.toLowerCase() || '';

            const matchesCategory = (activeCategory === 'All' || cat === activeCategory);
            const matchesQuery = (!query || questionText.includes(query) || answerText.includes(query));

            if (matchesCategory && matchesQuery) {
                item.style.display = '';
                // Auto-expand if searching
                const collapseEl = item.querySelector('.accordion-collapse');
                const btnEl = item.querySelector('.accordion-button');
                if (query.length > 2 && collapseEl && btnEl) {
                    collapseEl.classList.add('show');
                    btnEl.classList.remove('collapsed');
                }
            } else {
                item.style.display = 'none';
            }
        });
    }

    faqSearchInput?.addEventListener('input', filterFaqs);

    faqCategoryPills.forEach(pill => {
        pill.addEventListener('click', () => {
            faqCategoryPills.forEach(p => p.classList.remove('active'));
            pill.classList.add('active');
            filterFaqs();
        });
    });
    filterFaqs();

    // AJAX Submission Handling for Cloud Server Get Started Form
    const getStartedForm = document.getElementById('getStartedForm');
    const submitBtn = document.getElementById('submitBtn');
    const submitFeedback = document.getElementById('submitFeedback');

    if (getStartedForm) {
        getStartedForm.addEventListener('submit', async (e) => {
            if (!getStartedForm.checkValidity()) {
                return;
            }

            e.preventDefault();

            if (submitBtn) {
                submitBtn.disabled = true;
                submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span> Submitting...';
            }

            const formData = new FormData(getStartedForm);

            try {
                const response = await fetch(getStartedForm.action, {
                    method: 'POST',
                    body: formData,
                    headers: {
                        'X-Requested-With': 'XMLHttpRequest'
                    }
                });

                const data = await response.json();

                if (data.success) {
                    if (submitFeedback) {
                        submitFeedback.innerHTML = `
                            <div class="alert alert-success d-flex align-items-start gap-3 p-4 rounded-4 shadow-sm mb-4">
                                <i class="bi bi-check-circle-fill text-success fs-2 flex-shrink-0"></i>
                                <div>
                                    <h5 class="alert-heading fw-bold mb-1">Request Received</h5>
                                    <p class="mb-2">${data.message}</p>
                                    <div class="bg-white p-2 px-3 rounded-3 border d-inline-block text-dark fw-bold mb-2">
                                        <small class="text-muted text-uppercase d-block" style="font-size: 0.7rem;">Tracking Reference</small>
                                        <span class="text-primary font-monospace fs-5">${data.referenceNumber}</span>
                                    </div>
                                    <p class="small text-muted mb-0">Our team will contact you soon with your setup details.</p>
                                </div>
                            </div>
                        `;
                        submitFeedback.scrollIntoView({ behavior: 'smooth' });
                    }
                    getStartedForm.reset();
                } else {
                    if (submitFeedback) {
                        submitFeedback.innerHTML = `
                            <div class="alert alert-danger d-flex align-items-center gap-3 p-3 rounded-3 mb-4">
                                <i class="bi bi-exclamation-triangle-fill fs-3 text-danger flex-shrink-0"></i>
                                <div>
                                    <strong>Unable to send:</strong> ${data.message || 'Please check all required fields.'}
                                </div>
                            </div>
                        `;
                    }
                }
            } catch (err) {
                console.warn('AJAX submit fallback:', err);
                getStartedForm.submit();
                return;
            } finally {
                if (submitBtn) {
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = '<span>Get started</span> <i class="bi bi-arrow-right"></i>';
                }
            }
        });
    }

    // AJAX Submission Handling for Server Management Form
    const serverManagementForm = document.getElementById('serverManagementForm');
    const mgmtSubmitBtn = document.getElementById('mgmtSubmitBtn');
    const mgmtSubmitFeedback = document.getElementById('mgmtSubmitFeedback');

    if (serverManagementForm) {
        serverManagementForm.addEventListener('submit', async (e) => {
            if (!serverManagementForm.checkValidity()) {
                return;
            }

            e.preventDefault();

            if (mgmtSubmitBtn) {
                mgmtSubmitBtn.disabled = true;
                mgmtSubmitBtn.innerHTML = '<span class="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span> Submitting Request...';
            }

            const formData = new FormData(serverManagementForm);

            try {
                const response = await fetch(serverManagementForm.action, {
                    method: 'POST',
                    body: formData,
                    headers: {
                        'X-Requested-With': 'XMLHttpRequest'
                    }
                });

                const data = await response.json();

                if (data.success) {
                    if (mgmtSubmitFeedback) {
                        mgmtSubmitFeedback.innerHTML = `
                            <div class="alert alert-success d-flex align-items-start gap-3 p-4 rounded-4 shadow-sm mb-4">
                                <i class="bi bi-check-circle-fill text-success fs-2 flex-shrink-0"></i>
                                <div>
                                    <h5 class="alert-heading fw-bold mb-1">Request Received</h5>
                                    <p class="mb-2">${data.message}</p>
                                    <div class="bg-white p-2 px-3 rounded-3 border d-inline-block text-dark fw-bold mb-2">
                                        <small class="text-muted text-uppercase d-block" style="font-size: 0.7rem;">Tracking Reference</small>
                                        <span class="text-primary font-monospace fs-5">${data.referenceNumber}</span>
                                    </div>
                                    <p class="small text-muted mb-0">A server engineer has been notified and will reach out to you shortly.</p>
                                </div>
                            </div>
                        `;
                        mgmtSubmitFeedback.scrollIntoView({ behavior: 'smooth' });
                    }
                    serverManagementForm.reset();
                } else {
                    if (mgmtSubmitFeedback) {
                        mgmtSubmitFeedback.innerHTML = `
                            <div class="alert alert-danger d-flex align-items-center gap-3 p-3 rounded-3 mb-4">
                                <i class="bi bi-exclamation-triangle-fill fs-3 text-danger flex-shrink-0"></i>
                                <div>
                                    <strong>Unable to send:</strong> ${data.message || 'Please check all required fields.'}
                                </div>
                            </div>
                        `;
                    }
                }
            } catch (err) {
                console.warn('AJAX submit fallback:', err);
                serverManagementForm.submit();
                return;
            } finally {
                if (mgmtSubmitBtn) {
                    mgmtSubmitBtn.disabled = false;
                    mgmtSubmitBtn.innerHTML = '<span>Request a Callback</span> <i class="bi bi-arrow-right"></i>';
                }
            }
        });
    }

    // AJAX Submission Handling for Server Migration Form
    const serverMigrationForm = document.getElementById('serverMigrationForm');
    const migrSubmitBtn = document.getElementById('migrSubmitBtn');
    const migrSubmitFeedback = document.getElementById('migrSubmitFeedback');

    if (serverMigrationForm) {
        serverMigrationForm.addEventListener('submit', async (e) => {
            if (!serverMigrationForm.checkValidity()) {
                return;
            }

            e.preventDefault();

            if (migrSubmitBtn) {
                migrSubmitBtn.disabled = true;
                migrSubmitBtn.innerHTML = '<span class="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span> Submitting Request...';
            }

            const formData = new FormData(serverMigrationForm);

            try {
                const response = await fetch(serverMigrationForm.action, {
                    method: 'POST',
                    body: formData,
                    headers: {
                        'X-Requested-With': 'XMLHttpRequest'
                    }
                });

                const data = await response.json();

                if (data.success) {
                    if (migrSubmitFeedback) {
                        migrSubmitFeedback.innerHTML = `
                            <div class="alert alert-success d-flex align-items-start gap-3 p-4 rounded-4 shadow-sm mb-4">
                                <i class="bi bi-check-circle-fill text-success fs-2 flex-shrink-0"></i>
                                <div>
                                    <h5 class="alert-heading fw-bold mb-1">Request Received</h5>
                                    <p class="mb-2">${data.message}</p>
                                    <div class="bg-white p-2 px-3 rounded-3 border d-inline-block text-dark fw-bold mb-2">
                                        <small class="text-muted text-uppercase d-block" style="font-size: 0.7rem;">Tracking Reference</small>
                                        <span class="text-primary font-monospace fs-5">${data.referenceNumber}</span>
                                    </div>
                                    <p class="small text-muted mb-0">A migration expert will contact you shortly to review your server details.</p>
                                </div>
                            </div>
                        `;
                        migrSubmitFeedback.scrollIntoView({ behavior: 'smooth' });
                    }
                    serverMigrationForm.reset();
                } else {
                    if (migrSubmitFeedback) {
                        migrSubmitFeedback.innerHTML = `
                            <div class="alert alert-danger d-flex align-items-center gap-3 p-3 rounded-3 mb-4">
                                <i class="bi bi-exclamation-triangle-fill fs-3 text-danger flex-shrink-0"></i>
                                <div>
                                    <strong>Unable to send:</strong> ${data.message || 'Please check all required fields.'}
                                </div>
                            </div>
                        `;
                    }
                }
            } catch (err) {
                console.warn('AJAX submit fallback:', err);
                serverMigrationForm.submit();
                return;
            } finally {
                if (migrSubmitBtn) {
                    migrSubmitBtn.disabled = false;
                    migrSubmitBtn.innerHTML = '<span>Request a Migration</span> <i class="bi bi-arrow-right"></i>';
                }
            }
        });
    }

    // Migration Tier Selection Triggers
    const selectMigrTierBtns = document.querySelectorAll('.select-migr-tier');
    selectMigrTierBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const tier = btn.getAttribute('data-tier') || 'Standard';
            const msgInput = document.getElementById('Message');
            if (msgInput) {
                msgInput.value = `Selected Migration Scope: ${tier}. Please review our preparation details and provide a migration quote.`;
            }
        });
    });

    // Simulated live server activity in hero card
    const heroCpuBar = document.getElementById('hero-cpu-bar');
    const heroCpuText = document.getElementById('hero-cpu-text');
    const heroRamBar = document.getElementById('hero-ram-bar');
    const heroRamText = document.getElementById('hero-ram-text');

    // Handle #management, #migration, #support hash anchors to activate the right tab
    function checkServicesHash() {
        const hash = window.location.hash.toLowerCase();
        if (hash === '#support' || hash === '#migration') {
            const migTab = document.getElementById('server-migration-tab');
            if (migTab && typeof bootstrap !== 'undefined') {
                const tabInstance = bootstrap.Tab.getOrCreateInstance(migTab);
                tabInstance.show();
            }
        } else if (hash === '#management') {
            const mgmtTab = document.getElementById('server-management-tab');
            if (mgmtTab && typeof bootstrap !== 'undefined') {
                const tabInstance = bootstrap.Tab.getOrCreateInstance(mgmtTab);
                tabInstance.show();
            }
        } else if (hash === '#security') {
            const secTab = document.getElementById('security-tab');
            if (secTab && typeof bootstrap !== 'undefined') {
                const tabInstance = bootstrap.Tab.getOrCreateInstance(secTab);
                tabInstance.show();
            }
        } else if (hash === '#who-is-it-for') {
            const audTab = document.getElementById('audience-tab');
            if (audTab && typeof bootstrap !== 'undefined') {
                const tabInstance = bootstrap.Tab.getOrCreateInstance(audTab);
                tabInstance.show();
            }
        } else if (hash === '#why-choose-management') {
            const whyTab = document.getElementById('why-choose-tab');
            if (whyTab && typeof bootstrap !== 'undefined') {
                const tabInstance = bootstrap.Tab.getOrCreateInstance(whyTab);
                tabInstance.show();
            }
        }
    }
    window.addEventListener('hashchange', checkServicesHash);
    checkServicesHash();
});
