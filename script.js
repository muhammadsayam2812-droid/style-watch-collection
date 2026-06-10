document.addEventListener('DOMContentLoaded', () => {
    
    // --- FEATURE A: RESPONSIVE NAV MENU KEY SYNC ---
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');
    const navItems = document.querySelectorAll('.nav-item');

    // Toggle Mobile Drawer View State
    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('show');
    });

    // Auto-Collapse Mobile Menu when active option is clicked
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            navLinks.classList.remove('show');
        });
    });

    // Advanced Scroll Observer: Automatically highlights the current section in the navbar
    const trackingSections = document.querySelectorAll('header, section');
    const scrollObserverOptions = { threshold: 0.4 };

    const sectionSpyObserver = new IntersectionObserver((observedEntries) => {
        observedEntries.forEach(entry => {
            if (entry.isIntersecting) {
                const targetedID = entry.target.getAttribute('id');
                navItems.forEach(linkElement => {
                    linkElement.classList.remove('active');
                    if (linkElement.getAttribute('href') === `#${targetedID}`) {
                        linkElement.classList.add('active');
                    }
                });
            }
        });
    }, scrollObserverOptions);

    trackingSections.forEach(sectionBlock => sectionSpyObserver.observe(sectionBlock));


    // --- FEATURE B: CUSTOM IMAGE SLIDER ---
    const slides = document.querySelectorAll('.slide');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    let currentSlideIndex = 0;

    function displaySlide(index) {
        slides.forEach(slide => slide.classList.remove('active-slide'));
        if (index >= slides.length) currentSlideIndex = 0;
        else if (index < 0) currentSlideIndex = slides.length - 1;
        else currentSlideIndex = index;
        slides[currentSlideIndex].classList.add('active-slide');
    }

    nextBtn.addEventListener('click', () => displaySlide(currentSlideIndex + 1));
    prevBtn.addEventListener('click', () => displaySlide(currentSlideIndex - 1));


    // --- FEATURE C: POP-UP OVERLAY MODAL ---
    const modal = document.getElementById('productModal');
    const closeModalBtn = document.getElementById('closeModalBtn');
    const modalTitle = document.getElementById('modalTitle');
    const modalBody = document.getElementById('modalBody');

    document.querySelectorAll('.open-modal-btn').forEach(button => {
        button.addEventListener('click', (e) => {
            const productName = e.target.getAttribute('data-product');
            const productSpecs = e.target.getAttribute('data-specs');
            
            modalTitle.textContent = productName;
            modalBody.innerHTML = productSpecs.split('|').join('<br><br>'); // Clean formatting breakdown
            modal.classList.add('active-modal');
        });
    });

    closeModalBtn.addEventListener('click', () => modal.classList.remove('active-modal'));
    window.addEventListener('click', (e) => {
        if (e.target === modal) modal.classList.remove('active-modal');
    });


    // --- FEATURE D: REGEX FORM APPLICATION FEEDBACK ---
    const form = document.getElementById('registrationForm');
    const nameInput = document.getElementById('fullName');
    const emailInput = document.getElementById('email');
    const phoneInput = document.getElementById('phone');

    const regexRules = {
        name: /^[a-zA-Z\s]{3,50}$/,
        email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        phone: /^[0-9]{10}$/
    };

    form.addEventListener('submit', (event) => {
        event.preventDefault();
        let checkIsValid = true;

        if (!regexRules.name.test(nameInput.value.trim())) {
            document.getElementById('nameError').style.display = 'block';
            checkIsValid = false;
        } else {
            document.getElementById('nameError').style.display = 'none';
        }

        if (!regexRules.email.test(emailInput.value.trim())) {
            document.getElementById('emailError').style.display = 'block';
            checkIsValid = false;
        } else {
            document.getElementById('emailError').style.display = 'none';
        }

        if (!regexRules.phone.test(phoneInput.value.trim())) {
            document.getElementById('phoneError').style.display = 'block';
            checkIsValid = false;
        } else {
            document.getElementById('phoneError').style.display = 'none';
        }

        if (checkIsValid) {
            alert('Aesthetic Validation Passed Successfully!');
            form.reset();
        }
    });


    // --- FEATURE E: AI CHATBOT IMPLEMENTATION (FETCH API) ---
    const chatbot = document.getElementById('chatbot');
    const chatHeader = document.getElementById('chatHeader');
    const chatBody = document.getElementById('chatBody');
    const chatInput = document.getElementById('chatInput');
    const sendChatBtn = document.getElementById('sendChatBtn');

    chatHeader.addEventListener('click', () => {
        chatbot.classList.toggle('minimized');
    });

    async function handleIncomingMessage() {
        const textPayload = chatInput.value.trim();
        if (!textPayload) return;

        appendMessageBubble(textPayload, 'user-msg');
        chatInput.value = '';

        const temporaryIndicator = appendMessageBubble('Querying Vanguard Mainframe...', 'bot-msg');

        try {
            const responseStream = await fetch('https://jsonplaceholder.typicode.com/posts', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ query: textPayload })
            });

            if (!responseStream.ok) throw new Error('Data transmission error');
            const jsonResponseData = await responseStream.json();
            
            temporaryIndicator.remove();
            appendMessageBubble(`Vanguard Security Response Core: Received query securely under tracking ID #${jsonResponseData.id}. All mechanical tourbillons match strict certified quality testing specifications.`, 'bot-msg');

        } catch (apiError) {
            temporaryIndicator.textContent = "Unable to process message. Please check connection link settings.";
            console.error(apiError);
        }
    }

    function appendMessageBubble(messageText, styleClassName) {
        const structuralBubble = document.createElement('div');
        structuralBubble.classList.add('chat-message', styleClassName);
        structuralBubble.textContent = messageText;
        chatBody.appendChild(structuralBubble);
        chatBody.scrollTop = chatBody.scrollHeight;
        return structuralBubble;
    }

    sendChatBtn.addEventListener('click', handleIncomingMessage);
    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleIncomingMessage();
    });
});
