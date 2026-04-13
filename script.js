const translations = {
    cs: {
        navHome: 'Home',
        navContainers: 'Kontajnery',
        navServices: 'Služby',
        navAbout: 'O nás',
        navContact: 'Kontakt',
        heroEyebrow: 'Prémiový prodej kontejnerů',
        heroTitle: 'Modulární kontejnery pro každé podnikání',
        heroSubtitle: 'Flexibilní řešení pro skladování, kanceláře a obytné prostory.',
        heroCta: 'Kontaktujte nás',
        containersTitle: 'Naše kontejnery',
        containersSubtitle: 'Vyberte si vhodný kontejner pro váš projekt.',
        filterLabel: 'Filtrovat podle typu:',
        filterAll: 'Všechny typy',
        service1Title: 'Návrh a plánování',
        service1Text: 'Pomůžeme vybrat nejlepší kontejnerové řešení podle vašich potřeb.',
        service2Title: 'Doručení',
        service2Text: 'Spolehlivá logistika a doprava po celé Evropě.',
        service3Title: 'Přizpůsobení',
        service3Text: 'Interiérové a exteriérové úpravy na míru.',
        aboutTitle: 'O nás',
        aboutSubtitle: 'Dodáváme průmyslová kontejnerová řešení s profesionálním přístupem.',
        aboutText1: 'Firma s letitými zkušenostmi v modulární výstavbě nabízí kontejnery pro skladování, kanceláře i obytné účely.',
        aboutText2: 'Náš tým se stará o skladování, přizpůsobení, dopravu a servis.',
        aboutStat1: 'Kontejnerů dodáno',
        aboutStat2: 'Let na trhu',
        contactTitle: 'Kontakt',
        contactSubtitle: 'Pošlete zprávu a my se vám brzy ozveme.',
        labelName: 'Jméno',
        labelPhone: 'Telefon',
        labelEmail: 'Email',
        labelMessage: 'Zpráva',
        contactSubmit: 'Odeslat',
        contactInfoTitle: 'Spojte se s námi',
        contactInfoText: 'Pro rychlou nabídku uveďte preferovaný kontejner a my odpovíme ještě tentýž pracovní den.',
        contactPhoneLabel: 'Telefon:',
        contactEmailLabel: 'Email:',
        modalContactBtn: 'Kontaktujte nás',
        modalSpecsLabel: 'Specifikace',
        viewDetails: 'Zobrazit detaily',
        noResults: 'Žádné kontejnery k zobrazení.',
        formError: 'Vyplňte prosím všechna pole.',
        formSuccess: 'Děkujeme! Vaše zpráva byla odeslána.',
    },
    en: {
        navHome: 'Home',
        navContainers: 'Containers',
        navServices: 'Services',
        navAbout: 'About',
        navContact: 'Contact',
        heroEyebrow: 'Premium container sales',
        heroTitle: 'Modular containers for any business',
        heroSubtitle: 'Flexible solutions for storage, offices and residential spaces.',
        heroCta: 'Contact us',
        containersTitle: 'Our containers',
        containersSubtitle: 'Choose the right container for your project.',
        filterLabel: 'Filter by type:',
        filterAll: 'All types',
        service1Title: 'Design & Planning',
        service1Text: 'We help you choose the best container solution for your needs.',
        service2Title: 'Delivery',
        service2Text: 'Reliable logistics and on-site delivery across Europe.',
        service3Title: 'Customization',
        service3Text: 'Interior and exterior upgrades to fit your brand and function.',
        aboutTitle: 'About us',
        aboutSubtitle: 'We deliver industrial container solutions with experience and care.',
        aboutText1: 'Established in modular construction, we provide container sales for storage, office and residential use.',
        aboutText2: 'Our team manages stock, customization, transport and support.',
        aboutStat1: 'Containers delivered',
        aboutStat2: 'Years in business',
        contactTitle: 'Contact',
        contactSubtitle: 'Send a message and we will get back to you shortly.',
        labelName: 'Name',
        labelPhone: 'Phone',
        labelEmail: 'Email',
        labelMessage: 'Message',
        contactSubmit: 'Send request',
        contactInfoTitle: 'Get in touch',
        contactInfoText: 'For fast quotes, request your preferred container and we will respond the same business day.',
        contactPhoneLabel: 'Phone:',
        contactEmailLabel: 'Email:',
        modalContactBtn: 'Contact us',
        modalSpecsLabel: 'Specifications',
        viewDetails: 'View details',
        noResults: 'No containers to display.',
        formError: 'Please fill in all required fields.',
        formSuccess: 'Thank you! Your message has been sent.',
    },
};

const containerData = [
    {
        id: 'c01',
        name: 'Storage Container 20ft',
        type: 'storage',
        shortDescription: 'Robust storage container for dry goods and equipment.',
        description: 'A durable 20ft storage solution with weather-resistant steel construction and easy access doors.',
        price: 'CZK 135,000',
        specs: {
            size: '20ft x 8ft x 8.5ft',
            capacity: '34 m³',
            doors: 'Double door',
            insulation: 'Optional',
        },
    },
    {
        id: 'c02',
        name: 'Office Container 10ft',
        type: 'office',
        shortDescription: 'Compact office container with window and lighting.',
        description: 'A 10ft office container ideal for site offices, temporary workspaces and receptions.',
        price: 'CZK 165,000',
        specs: {
            size: '10ft x 8ft x 8.5ft',
            capacity: '18 m³',
            doors: 'Single door',
            insulation: 'Standard',
        },
    },
    {
        id: 'c03',
        name: 'Residential Container 40ft',
        type: 'residential',
        shortDescription: 'Large residential container with full interior layout.',
        description: 'Spacious 40ft container prepared for living spaces, including window openings and interior partitioning.',
        price: 'CZK 335,000',
        specs: {
            size: '40ft x 8ft x 8.5ft',
            capacity: '68 m³',
            doors: 'Sliding doors',
            insulation: 'High performance',
        },
    },
    {
        id: 'c04',
        name: 'Workshop Container 30ft',
        type: 'storage',
        shortDescription: 'Functional workshop container with ergonomic layout.',
        description: 'A 30ft workshop container that can be fitted with shelving, power outlets, and lighting.',
        price: 'CZK 245,000',
        specs: {
            size: '30ft x 8ft x 8.5ft',
            capacity: '51 m³',
            doors: 'Roll-up door',
            insulation: 'Optional',
        },
    },
    {
        id: 'c05',
        name: 'Executive Office 20ft',
        type: 'office',
        shortDescription: 'Modern office container with glass panel windows.',
        description: 'This container is designed for executive office use with a focus on comfort and client presentation.',
        price: 'CZK 275,000',
        specs: {
            size: '20ft x 8ft x 8.5ft',
            capacity: '34 m³',
            doors: 'Glass door',
            insulation: 'Premium',
        },
    },
];

const state = {
    language: 'cs',
    selectedType: 'all',
};

const selectors = {
    languageToggle: document.getElementById('languageToggle'),
    typeFilter: document.getElementById('typeFilter'),
    containerGrid: document.getElementById('containerGrid'),
    detailModal: document.getElementById('detailModal'),
    modalClose: document.getElementById('modalClose'),
    modalTitle: document.getElementById('modalTitle'),
    modalType: document.getElementById('modalType'),
    modalDescription: document.getElementById('modalDescription'),
    modalSpecs: document.getElementById('modalSpecs'),
    modalContact: document.getElementById('modalContact'),
    contactForm: document.getElementById('contactForm'),
    formStatus: document.getElementById('formStatus'),
};

function readStorage() {
    const savedLang = localStorage.getItem('siteLanguage');
    const savedFilter = localStorage.getItem('selectedContainerType');
    if (savedLang && Object.keys(translations).includes(savedLang)) {
        state.language = savedLang;
    }
    if (savedFilter) {
        state.selectedType = savedFilter;
    }
}

function writeStorage() {
    localStorage.setItem('siteLanguage', state.language);
    localStorage.setItem('selectedContainerType', state.selectedType);
}

function translatePage() {
    const nodes = document.querySelectorAll('[data-key]');
    nodes.forEach((node) => {
        const key = node.dataset.key;
        if (!key) return;
        const value = translations[state.language][key];
        if (value) {
            if (node.tagName === 'INPUT' || node.tagName === 'TEXTAREA' || node.tagName === 'SELECT') {
                node.placeholder = value;
            } else {
                node.textContent = value;
            }
        }
    });
    selectors.languageToggle.textContent = state.language.toUpperCase();
}

function getVisibleContainers() {
    return containerData.filter((item) => {
        return state.selectedType === 'all' || item.type === state.selectedType;
    });
}

function buildFilterOptions() {
    const types = ['all', ...new Set(containerData.map((item) => item.type))];
    selectors.typeFilter.innerHTML = types
        .map((type) => {
            const label = type === 'all'
                ? translations[state.language].filterAll
                : type.charAt(0).toUpperCase() + type.slice(1);
            return `<option value="${type}">${label}</option>`;
        })
        .join('');
    selectors.typeFilter.value = state.selectedType;
}

function renderContainers() {
    const cards = getVisibleContainers()
        .map((item) => {
            return `
            <article class="card">
                <div class="card-image"></div>
                <div class="card-content">
                    <h3 class="card-title">${item.name}</h3>
                    <p class="card-description">${item.shortDescription}</p>
                    <div class="card-footer">
                        <span class="card-price">${item.price}</span>
                        <button class="button" data-action="view-details" data-id="${item.id}">${translations[state.language].viewDetails}</button>
                    </div>
                </div>
            </article>`;
        })
        .join('');
    selectors.containerGrid.innerHTML = cards || `<p class="section-description" style="text-align:center;">${translations[state.language].noResults}</p>`;
}

function openModal(containerId) {
    const item = containerData.find((entry) => entry.id === containerId);
    if (!item) return;
    selectors.modalTitle.textContent = item.name;
    selectors.modalType.textContent = item.type.charAt(0).toUpperCase() + item.type.slice(1);
    selectors.modalDescription.textContent = item.description;
    selectors.modalSpecs.innerHTML = Object.entries(item.specs)
        .map(([key, value]) => `<p><strong>${key}:</strong> ${value}</p>`)
        .join('');
    selectors.detailModal.classList.remove('hidden');
    selectors.detailModal.setAttribute('aria-hidden', 'false');
}

function closeModal() {
    selectors.detailModal.classList.add('hidden');
    selectors.detailModal.setAttribute('aria-hidden', 'true');
}

function updateLanguage() {
    state.language = state.language === 'cs' ? 'en' : 'cs';
    writeStorage();
    translatePage();
    buildFilterOptions();
    renderContainers();
}

function attachEvents() {
    selectors.languageToggle.addEventListener('click', () => updateLanguage());

    selectors.typeFilter.addEventListener('change', (event) => {
        state.selectedType = event.target.value;
        writeStorage();
        renderContainers();
    });

    selectors.containerGrid.addEventListener('click', (event) => {
        const button = event.target.closest('[data-action="view-details"]');
        if (!button) return;
        openModal(button.dataset.id);
    });

    selectors.modalClose.addEventListener('click', closeModal);
    selectors.detailModal.addEventListener('click', (event) => {
        if (event.target === selectors.detailModal) {
            closeModal();
        }
    });

    selectors.modalContact.addEventListener('click', () => {
        document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
        closeModal();
    });

    selectors.contactForm.addEventListener('submit', (event) => {
        event.preventDefault();
        const name = selectors.contactForm.name.value.trim();
        const phone = selectors.contactForm.phone.value.trim();
        const email = selectors.contactForm.email.value.trim();
        const message = selectors.contactForm.message.value.trim();

        if (!name || !phone || !email || !message) {
            selectors.formStatus.textContent = translations[state.language].formError;
            selectors.formStatus.style.color = '#ffb400';
            return;
        }

        selectors.formStatus.textContent = translations[state.language].formSuccess;
        selectors.formStatus.style.color = '#f5b301';
        selectors.contactForm.reset();
    });

    document.querySelectorAll('.main-nav a').forEach((link) => {
        link.addEventListener('click', (event) => {
            event.preventDefault();
            const target = document.querySelector(link.getAttribute('href'));
            if (target) target.scrollIntoView({ behavior: 'smooth' });
        });
    });
}

function observeSections() {
    const sections = document.querySelectorAll('main section');
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('in-view');
                }
            });
        },
        {
            threshold: 0.18,
        }
    );

    sections.forEach((section) => {
        section.classList.add('fade-section');
        observer.observe(section);
    });
}

function initialize() {
    readStorage();
    translatePage();
    buildFilterOptions();
    renderContainers();
    attachEvents();
    observeSections();
}

initialize();
