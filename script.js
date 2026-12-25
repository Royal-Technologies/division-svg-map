(function () {
    const divisions = {
        Dhaka: {
            en: 'Dhaka',
            bn: 'ঢাকা বিভাগ',
            color: '#4f46e5',
            hq: 'Dhaka',
            est: '1829',
            area: '20,594',
            pop: '44.2M',
            desc: 'The administrative, economic, and cultural heart of Bangladesh, home to the capital city.',
            districts: ['Dhaka', 'Faridpur', 'Gazipur', 'Gopalganj', 'Kishoreganj', 'Madaripur', 'Manikganj', 'Munshiganj', 'Narayanganj', 'Narsingdi', 'Rajbari', 'Shariatpur', 'Tangail']
        },
        Chittagong: {
            en: 'Chattogram',
            bn: 'চট্টগ্রাম বিভাগ',
            color: '#db2777',
            hq: 'Chattogram',
            est: '1829',
            area: '33,771',
            pop: '33.2M',
            desc: 'The largest division by area, featuring the country\'s main seaport, hills, and Cox\'s Bazar beach.',
            districts: ['Bandarban', 'Brahmanbaria', 'Chandpur', 'Chattogram', 'Cumilla', 'Cox\'s Bazar', 'Feni', 'Khagrachhari', 'Lakshmipur', 'Noakhali', 'Rangamati']
        },
        Rajshahi: {
            en: 'Rajshahi',
            bn: 'রাজশাহী বিভাগ',
            color: '#e11d48',
            hq: 'Rajshahi',
            est: '1829',
            area: '18,153',
            pop: '20.4M',
            desc: 'Famous for its silk, mangoes, historical heritage, and vibrant educational institutions.',
            districts: ['Bogura', 'Joypurhat', 'Naogaon', 'Natore', 'Chapai Nawabganj', 'Pabna', 'Rajshahi', 'Sirajganj']
        },
        Khulna: {
            en: 'Khulna',
            bn: 'খুলনা বিভাগ',
            color: '#475569',
            hq: 'Khulna',
            est: '1960',
            area: '22,284',
            pop: '17.4M',
            desc: 'Gateway to the Sundarbans mangrove forest and home to the Mongla port and historic mosques.',
            districts: ['Bagerhat', 'Chuadanga', 'Jashore', 'Jhenaidah', 'Khulna', 'Kushtia', 'Magura', 'Meherpur', 'Narail', 'Satkhira']
        },
        Rangpur: {
            en: 'Rangpur',
            bn: 'রংপুর বিভাগ',
            color: '#0d9488',
            hq: 'Rangpur',
            est: '2010',
            area: '16,185',
            pop: '17.6M',
            desc: 'Northernmost division known for agriculture, tea gardens of Panchagarh, and rich cultural heritage.',
            districts: ['Dinajpur', 'Gaibandha', 'Kurigram', 'Lalmonirhat', 'Nilphamari', 'Panchagarh', 'Rangpur', 'Thakurgaon']
        },
        Sylhet: {
            en: 'Sylhet',
            bn: 'সিলেট বিভাগ',
            color: '#0891b2',
            hq: 'Sylhet',
            est: '1995',
            area: '12,635',
            pop: '11.0M',
            desc: 'Renowned for lush rolling tea gardens, haor wetlands, waterfalls, and natural gas reserves.',
            districts: ['Habiganj', 'Moulvibazar', 'Sunamganj', 'Sylhet']
        },
        Mymensingh: {
            en: 'Mymensingh',
            bn: 'ময়মনসিংহ বিভাগ',
            color: '#d97706',
            hq: 'Mymensingh',
            est: '2015',
            area: '10,584',
            pop: '12.2M',
            desc: 'The newest division of Bangladesh, bordered by the Garo Hills and nourished by the Brahmaputra River.',
            districts: ['Jamalpur', 'Mymensingh', 'Netrokona', 'Sherpur']
        },
        Barisal: {
            en: 'Barishal',
            bn: 'বরিশাল বিভাগ',
            color: '#16a34a',
            hq: 'Barishal',
            est: '1993',
            area: '13,225',
            pop: '9.1M',
            desc: 'Known as the Venice of the East for its scenic river networks, floating markets, and Kuakata sea beach.',
            districts: ['Barguna', 'Barishal', 'Bhola', 'Jhalokati', 'Patuakhali', 'Pirojpur']
        }
    };

    const svg = document.getElementById('bd-map-svg');
    const tooltip = document.getElementById('map-tooltip');
    const ttDot = document.getElementById('tt-dot');
    const ttEn = document.getElementById('tt-en');
    const ttSub = document.getElementById('tt-sub');
    const pillsContainer = document.getElementById('division-pills');

    const detailSwatch = document.getElementById('detail-swatch');
    const detailEn = document.getElementById('detail-en');
    const detailBn = document.getElementById('detail-bn');
    const statDistricts = document.getElementById('stat-districts');
    const statArea = document.getElementById('stat-area');
    const statPop = document.getElementById('stat-pop');
    const detailDesc = document.getElementById('detail-desc');
    const districtChips = document.getElementById('district-chips');
    const detailHq = document.getElementById('detail-hq');
    const detailEst = document.getElementById('detail-est');

    let activeId = 'Dhaka';

    function renderDetail(id) {
        const d = divisions[id];
        if (!d) return;
        activeId = id;

        detailSwatch.style.background = d.color;
        detailEn.textContent = d.en;
        detailBn.textContent = d.bn;
        statDistricts.textContent = d.districts.length;
        statArea.textContent = d.area;
        statPop.textContent = d.pop;
        detailDesc.textContent = d.desc;
        detailHq.textContent = d.hq;
        detailEst.textContent = d.est;

        districtChips.innerHTML = '';
        d.districts.forEach(name => {
            const chip = document.createElement('span');
            chip.className = 'chip';
            chip.textContent = name;
            districtChips.appendChild(chip);
        });

        document.querySelectorAll('.division').forEach(el => {
            el.classList.toggle('is-active', el.id === id);
        });
        document.querySelectorAll('.div-pill').forEach(btn => {
            btn.classList.toggle('is-active', btn.dataset.id === id);
        });
        svg.classList.add('has-focus');
    }

    Object.keys(divisions).forEach(id => {
        const d = divisions[id];
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'div-pill';
        btn.dataset.id = id;
        btn.style.setProperty('--pill-color', d.color);
        btn.innerHTML = `<span class="pill-dot"></span><span>${d.en}</span>`;
        btn.addEventListener('click', () => renderDetail(id));
        btn.addEventListener('mouseenter', () => {
            const el = document.getElementById(id);
            if (el) el.classList.add('is-active');
        });
        btn.addEventListener('mouseleave', () => {
            const el = document.getElementById(id);
            if (el && id !== activeId) el.classList.remove('is-active');
        });
        pillsContainer.appendChild(btn);
    });

    document.querySelectorAll('.division').forEach(el => {
        const id = el.id;
        const d = divisions[id];
        if (!d) return;

        el.setAttribute('tabindex', '0');
        el.setAttribute('role', 'button');
        el.setAttribute('aria-label', `${d.en} Division`);

        el.addEventListener('click', e => {
            e.preventDefault();
            renderDetail(id);
        });

        el.addEventListener('keydown', e => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                renderDetail(id);
            }
        });

        el.addEventListener('mouseenter', () => {
            ttDot.style.background = d.color;
            ttEn.textContent = `${d.en} (${d.bn})`;
            ttSub.textContent = `${d.districts.length} districts • ${d.pop} pop.`;
            tooltip.classList.add('visible');
        });

        el.addEventListener('mousemove', e => {
            tooltip.style.left = `${e.clientX}px`;
            tooltip.style.top = `${e.clientY}px`;
        });

        el.addEventListener('mouseleave', () => {
            tooltip.classList.remove('visible');
        });
    });

    document.getElementById('reset-selection').addEventListener('click', () => {
        svg.classList.remove('has-focus');
        document.querySelectorAll('.division').forEach(el => el.classList.remove('is-active'));
        document.querySelectorAll('.div-pill').forEach(btn => btn.classList.remove('is-active'));
        activeId = '';
    });

    const themeBtn = document.getElementById('theme-toggle');
    const themeIcon = document.getElementById('theme-icon');
    const themeText = document.getElementById('theme-text');
    themeBtn.addEventListener('click', () => {
        const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
        if (isDark) {
            document.documentElement.removeAttribute('data-theme');
            themeIcon.textContent = '🌙';
            themeText.textContent = 'Dark';
        } else {
            document.documentElement.setAttribute('data-theme', 'dark');
            themeIcon.textContent = '☀️';
            themeText.textContent = 'Light';
        }
    });

    document.getElementById('download-svg').addEventListener('click', () => {
        const clone = svg.cloneNode(true);
        clone.classList.remove('has-focus');
        const serialized = new XMLSerializer().serializeToString(clone);
        const blob = new Blob([serialized], { type: 'image/svg+xml;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'bangladesh-divisions-map.svg';
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(url);
    });

    document.querySelectorAll('.copy-code-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const code = btn.previousElementSibling.textContent;
            if (!navigator.clipboard) return;
            navigator.clipboard.writeText(code).then(() => {
                const orig = btn.textContent;
                btn.textContent = 'Copied!';
                btn.classList.add('copied');
                setTimeout(() => {
                    btn.textContent = orig;
                    btn.classList.remove('copied');
                }, 1600);
            });
        });
    });

    renderDetail('Dhaka');
})();
