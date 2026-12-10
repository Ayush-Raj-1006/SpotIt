



document.addEventListener("DOMContentLoaded", function () {

    const splash = document.getElementById("splash-screen");

    // Always show the opening screen
    if (splash) {
        splash.classList.remove("hide");

        // Keep it visible for 3 seconds
        setTimeout(function () {
            splash.classList.add("hide");
        }, 3000);
    }


    // Smooth scrolling
    document.querySelectorAll('a[href^="#"]').forEach(function (link) {
        link.addEventListener("click", function (event) {
            const target = document.querySelector(
                this.getAttribute("href")
            );

            if (target) {
                event.preventDefault();
                target.scrollIntoView({
                    behavior: "smooth"
                });
            }
        });
    });

});








/* ==========================================
   SPOTIT - WEBSITE ANIMATION CONTROLS
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    // 1. PAGE CONTENT ENTRANCE ANIMATION

    const animatedElements = document.querySelectorAll(
        ".stat-card, .item-card, .form-card, " +
        ".booking-card, .search-card, .hero"
    );

    animatedElements.forEach(function (element, index) {
        element.classList.add("page-animate");

        setTimeout(function () {
            element.classList.add("visible");
        }, 100 + index * 100);
    });


    // 2. SEARCH BAR FOCUS ANIMATION

    const searchInputs = document.querySelectorAll(
        'input[type="search"], input[placeholder*="Search" i]'
    );

    searchInputs.forEach(function (input) {
        input.addEventListener("focus", function () {
            input.classList.add("search-active");
        });

        input.addEventListener("blur", function () {
            input.classList.remove("search-active");
        });
    });


    // 3. SMART MATCH SUCCESS ANIMATION

    // Detect newly displayed match results.
    const matchContainers = document.querySelectorAll(
        ".match-results, #matchResults, .matches-container"
    );

    matchContainers.forEach(function (container) {
        const observer = new MutationObserver(function () {
            const results = container.querySelectorAll(
                ".match-card, .match-item, .match-result"
            );

            results.forEach(function (result, index) {
                result.classList.remove("match-success");

                setTimeout(function () {
                    result.classList.add("match-success");
                }, index * 120);
            });
        });

        observer.observe(container, {
            childList: true,
            subtree: true
        });
    });

});


/* ======================================
   SPOTIT SIX-LANGUAGE TRANSLATION
====================================== */

document.addEventListener("DOMContentLoaded", function () {

    const translations = {

        en: {
            home: "Dashboard",
            reportNav: "Report Item",
            itemsNav: "All Items",
            dashboardTag: "CAMPUS DASHBOARD",
            welcome: "Welcome to SpotIt!",
            dashboardDesc: "Your campus lost and found dashboard.",
            lostCard: "Report Lost Item",
            lostDesc: "Report something missing.",
            foundCard: "Report Found Item",
            foundDesc: "Report something you found.",
            matchesCard: "Smart Matches",
            matchesDesc: "View possible item matches.",
            allCard: "All Reports",
            allDesc: "Browse campus reports.",
            reportTitle: "Report an Item",
            reportDesc: "Tell us what happened. We'll help find the right match.",
            lostTitle: "I Lost Something",
            foundTitle: "I Found Something",
            itemName: "Item Name",
            category: "Category",
            color: "Color",
            lostLocation: "Last Seen Location",
            foundLocation: "Found At Location",
            findButton: "Find My Item",
            submitButton: "Submit Found Item",
            searchTitle: "Search for Items",
            itemsTitle: "Recently Reported Items"
        },

        hi: {
            home: "डैशबोर्ड",
            reportNav: "वस्तु रिपोर्ट करें",
            itemsNav: "सभी वस्तुएँ",
            dashboardTag: "कैंपस डैशबोर्ड",
            welcome: "SpotIt में आपका स्वागत है!",
            dashboardDesc: "आपका कैंपस खोया-पाया डैशबोर्ड।",
            lostCard: "खोई वस्तु रिपोर्ट करें",
            lostDesc: "गुम हुई वस्तु की जानकारी दें।",
            foundCard: "मिली वस्तु रिपोर्ट करें",
            foundDesc: "मिली हुई वस्तु की जानकारी दें।",
            matchesCard: "स्मार्ट मिलान",
            matchesDesc: "संभावित मिलान देखें।",
            allCard: "सभी रिपोर्ट",
            allDesc: "कैंपस की सभी रिपोर्ट देखें।",
            reportTitle: "वस्तु की रिपोर्ट करें",
            reportDesc: "जानकारी दें, हम सही मिलान खोजने में मदद करेंगे।",
            lostTitle: "मेरी वस्तु खो गई",
            foundTitle: "मुझे एक वस्तु मिली",
            itemName: "वस्तु का नाम",
            category: "श्रेणी",
            color: "रंग",
            lostLocation: "अंतिम बार कहाँ देखी",
            foundLocation: "कहाँ मिली",
            findButton: "मेरी वस्तु खोजें",
            submitButton: "मिली वस्तु जमा करें",
            searchTitle: "वस्तुएँ खोजें",
            itemsTitle: "हाल की रिपोर्ट"
        },

        kn: {
            home: "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",
            reportNav: "ವಸ್ತು ವರದಿ",
            itemsNav: "ಎಲ್ಲಾ ವಸ್ತುಗಳು",
            dashboardTag: "ಕ್ಯಾಂಪಸ್ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",
            welcome: "SpotIt ಗೆ ಸ್ವಾಗತ!",
            dashboardDesc: "ನಿಮ್ಮ ಕ್ಯಾಂಪಸ್ ಕಳೆದುಹೋದ ಮತ್ತು ಪತ್ತೆಯಾದ ವಸ್ತುಗಳ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್.",
            lostCard: "ಕಳೆದುಹೋದ ವಸ್ತು ವರದಿ",
            lostDesc: "ಕಳೆದುಹೋದ ವಸ್ತುವನ್ನು ವರದಿ ಮಾಡಿ.",
            foundCard: "ಸಿಕ್ಕಿದ ವಸ್ತು ವರದಿ",
            foundDesc: "ನಿಮಗೆ ಸಿಕ್ಕಿದ ವಸ್ತುವನ್ನು ವರದಿ ಮಾಡಿ.",
            matchesCard: "ಸ್ಮಾರ್ಟ್ ಹೊಂದಾಣಿಕೆಗಳು",
            matchesDesc: "ಸಂಭವನೀಯ ಹೊಂದಾಣಿಕೆಗಳನ್ನು ನೋಡಿ.",
            allCard: "ಎಲ್ಲಾ ವರದಿಗಳು",
            allDesc: "ಕ್ಯಾಂಪಸ್ ವರದಿಗಳನ್ನು ನೋಡಿ.",
            reportTitle: "ವಸ್ತುವನ್ನು ವರದಿ ಮಾಡಿ",
            reportDesc: "ವಿವರಗಳನ್ನು ನೀಡಿ. ಸರಿಯಾದ ಹೊಂದಾಣಿಕೆಯನ್ನು ಹುಡುಕಲು ಸಹಾಯ ಮಾಡುತ್ತೇವೆ.",
            lostTitle: "ನನ್ನ ವಸ್ತು ಕಳೆದುಹೋಗಿದೆ",
            foundTitle: "ನನಗೆ ಒಂದು ವಸ್ತು ಸಿಕ್ಕಿದೆ",
            itemName: "ವಸ್ತುವಿನ ಹೆಸರು",
            category: "ವರ್ಗ",
            color: "ಬಣ್ಣ",
            lostLocation: "ಕೊನೆಯದಾಗಿ ಕಂಡ ಸ್ಥಳ",
            foundLocation: "ಸಿಕ್ಕಿದ ಸ್ಥಳ",
            findButton: "ನನ್ನ ವಸ್ತುವನ್ನು ಹುಡುಕಿ",
            submitButton: "ಸಿಕ್ಕಿದ ವಸ್ತುವನ್ನು ಸಲ್ಲಿಸಿ",
            searchTitle: "ವಸ್ತುಗಳನ್ನು ಹುಡುಕಿ",
            itemsTitle: "ಇತ್ತೀಚಿನ ವರದಿಗಳು"
        },

        bn: {
            home: "ড্যাশবোর্ড",
            reportNav: "বস্তু রিপোর্ট করুন",
            itemsNav: "সব রিপোর্ট",
            dashboardTag: "ক্যাম্পাস ড্যাশবোর্ড",
            welcome: "SpotIt-এ স্বাগতম!",
            dashboardDesc: "আপনার ক্যাম্পাসের হারানো ও পাওয়া জিনিসের ড্যাশবোর্ড।",
            lostCard: "হারানো জিনিস রিপোর্ট",
            lostDesc: "হারানো জিনিসের তথ্য দিন।",
            foundCard: "পাওয়া জিনিস রিপোর্ট",
            foundDesc: "পাওয়া জিনিসের তথ্য দিন।",
            matchesCard: "স্মার্ট মিল",
            matchesDesc: "সম্ভাব্য মিল দেখুন।",
            allCard: "সব রিপোর্ট",
            allDesc: "ক্যাম্পাসের রিপোর্ট দেখুন।",
            reportTitle: "একটি জিনিস রিপোর্ট করুন",
            reportDesc: "বিস্তারিত জানান, আমরা মিল খুঁজতে সাহায্য করব।",
            lostTitle: "আমার কিছু হারিয়েছে",
            foundTitle: "আমি কিছু পেয়েছি",
            itemName: "জিনিসের নাম",
            category: "বিভাগ",
            color: "রং",
            lostLocation: "শেষ কোথায় দেখা গেছে",
            foundLocation: "কোথায় পাওয়া গেছে",
            findButton: "আমার জিনিস খুঁজুন",
            submitButton: "পাওয়া জিনিস জমা দিন",
            searchTitle: "জিনিস খুঁজুন",
            itemsTitle: "সাম্প্রতিক রিপোর্ট"
        },

        te: {
            home: "డ్యాష్‌బోర్డ్",
            reportNav: "వస్తువును నివేదించండి",
            itemsNav: "అన్ని నివేదికలు",
            dashboardTag: "క్యాంపస్ డ్యాష్‌బోర్డ్",
            welcome: "SpotIt కు స్వాగతం!",
            dashboardDesc: "మీ క్యాంపస్ పోగొట్టుకున్న మరియు దొరికిన వస్తువుల డ్యాష్‌బోర్డ్.",
            lostCard: "పోయిన వస్తువు నివేదిక",
            lostDesc: "పోయిన వస్తువు వివరాలను నమోదు చేయండి.",
            foundCard: "దొరికిన వస్తువు నివేదిక",
            foundDesc: "మీకు దొరికిన వస్తువు వివరాలను నమోదు చేయండి.",
            matchesCard: "స్మార్ట్ మ్యాచింగ్",
            matchesDesc: "సాధ్యమైన సరిపోలికలను చూడండి.",
            allCard: "అన్ని నివేదికలు",
            allDesc: "క్యాంపస్ నివేదికలను చూడండి.",
            reportTitle: "వస్తువును నివేదించండి",
            reportDesc: "వివరాలు ఇవ్వండి. సరైన సరిపోలికను కనుగొనడంలో సహాయం చేస్తాము.",
            lostTitle: "నా వస్తువు పోయింది",
            foundTitle: "నాకు ఒక వస్తువు దొరికింది",
            itemName: "వస్తువు పేరు",
            category: "వర్గం",
            color: "రంగు",
            lostLocation: "చివరిగా చూసిన ప్రదేశం",
            foundLocation: "దొరికిన ప్రదేశం",
            findButton: "నా వస్తువును కనుగొనండి",
            submitButton: "దొరికిన వస్తువును సమర్పించండి",
            searchTitle: "వస్తువులను వెతకండి",
            itemsTitle: "ఇటీవలి నివేదికలు"
        },

        ta: {
            home: "முகப்பு பலகை",
            reportNav: "பொருளைப் புகாரளிக்கவும்",
            itemsNav: "அனைத்து அறிக்கைகள்",
            dashboardTag: "வளாக முகப்பு பலகை",
            welcome: "SpotIt-க்கு வரவேற்கிறோம்!",
            dashboardDesc: "உங்கள் வளாகத்தின் தொலைந்த மற்றும் கிடைத்த பொருட்கள் பகுதி.",
            lostCard: "தொலைந்த பொருளைப் புகாரளிக்கவும்",
            lostDesc: "தொலைந்த பொருளைப் பற்றித் தெரிவிக்கவும்.",
            foundCard: "கிடைத்த பொருளைப் புகாரளிக்கவும்",
            foundDesc: "கிடைத்த பொருளைப் பற்றித் தெரிவிக்கவும்.",
            matchesCard: "ஸ்மார்ட் பொருத்தங்கள்",
            matchesDesc: "பொருந்தக்கூடிய பொருட்களைப் பார்க்கவும்.",
            allCard: "அனைத்து அறிக்கைகள்",
            allDesc: "வளாக அறிக்கைகளைப் பார்க்கவும்.",
            reportTitle: "ஒரு பொருளைப் புகாரளிக்கவும்",
            reportDesc: "விவரங்களைத் தெரிவிக்கவும். சரியான பொருத்தத்தைக் கண்டறிய உதவுகிறோம்.",
            lostTitle: "எனது பொருள் தொலைந்துவிட்டது",
            foundTitle: "எனக்கு ஒரு பொருள் கிடைத்தது",
            itemName: "பொருளின் பெயர்",
            category: "வகை",
            color: "நிறம்",
            lostLocation: "கடைசியாகப் பார்த்த இடம்",
            foundLocation: "கிடைத்த இடம்",
            findButton: "எனது பொருளைக் கண்டறியவும்",
            submitButton: "கிடைத்த பொருளைச் சமர்ப்பிக்கவும்",
            searchTitle: "பொருட்களைத் தேடவும்",
            itemsTitle: "சமீபத்திய அறிக்கைகள்"
        }
    };

    const selector = document.getElementById("language-selector");

    function changeLanguage(language) {

        const words = translations[language];

        if (!words) return;

        document.documentElement.lang = language;

        document.querySelectorAll("[data-i18n]").forEach(function (element) {
            const key = element.getAttribute("data-i18n");

            if (words[key]) {
                element.textContent = words[key];
            }
        });

        localStorage.setItem("spotitLanguage", language);
    }

    if (selector) {

        const savedLanguage = localStorage.getItem("spotitLanguage") || "en";

        selector.value = savedLanguage;
        changeLanguage(savedLanguage);

        selector.addEventListener("change", function () {
            changeLanguage(this.value);
        });
    }

});
document.addEventListener("DOMContentLoaded", function () {
    const selector = document.getElementById("language-selector");

    const translations = {
        en: {
            home: "Dashboard",
            reportNav: "Report Item",
            searchNav: "Search",
            itemsNav: "All Items",
            dashboardTag: "CAMPUS DASHBOARD",
            welcome: "Welcome to SpotIt!",
            dashboardDesc: "Your campus lost and found dashboard.",
            lostCard: "Report Lost Item",
            lostDesc: "Report something missing.",
            foundCard: "Report Found Item",
            foundDesc: "Report something you found.",
            matchesCard: "Smart Matches",
            matchesDesc: "View possible item matches.",
            allCard: "All Reports",
            allDesc: "Browse campus reports.",
            heroTag: "SMART CAMPUS RECOVERY PLATFORM",
            heroLine1: "Lost Something?",
            heroLine2: "Let's Spot It.",
            heroDescription: "Find your missing belongings with intelligent matching.",
            getStarted: "Get Started →",
            totalReports: "Total Reports",
            lostItems: "Lost Items",
            foundItems: "Found Items",
            reportTitle: "Report an Item",
            itemName: "Item Name",
            category: "Category",
            color: "Color",
            lastSeen: "Last Seen Location",
            foundAt: "Found At Location",
            findMyItem: "Find My Item",
            submitFoundItem: "Submit Found Item",
            searchTitle: "Search for Items",
            searchButton: "Search",
            matchingTitle: "Matching Results",
            recentItems: "Recently Reported Items",
            viewMatches: "View Matches"
        },

        hi: {
            home: "डैशबोर्ड",
            reportNav: "वस्तु रिपोर्ट करें",
            searchNav: "खोजें",
            itemsNav: "सभी वस्तुएँ",
            dashboardTag: "कैंपस डैशबोर्ड",
            welcome: "SpotIt में आपका स्वागत है!",
            dashboardDesc: "आपका कैंपस खोया-पाया डैशबोर्ड।",
            lostCard: "खोई वस्तु रिपोर्ट करें",
            lostDesc: "गुम हुई वस्तु की जानकारी दें।",
            foundCard: "मिली वस्तु रिपोर्ट करें",
            foundDesc: "मिली हुई वस्तु की जानकारी दें।",
            matchesCard: "स्मार्ट मिलान",
            matchesDesc: "संभावित मिलान देखें।",
            allCard: "सभी रिपोर्ट",
            allDesc: "कैंपस की सभी रिपोर्ट देखें।",
            heroTag: "स्मार्ट कैंपस रिकवरी प्लेटफ़ॉर्म",
            heroLine1: "कुछ खो गया?",
            heroLine2: "आइए उसे खोजें।",
            heroDescription: "स्मार्ट मिलान की मदद से अपनी खोई हुई वस्तु खोजें।",
            getStarted: "शुरू करें →",
            totalReports: "कुल रिपोर्ट",
            lostItems: "खोई वस्तुएँ",
            foundItems: "मिली वस्तुएँ",
            reportTitle: "वस्तु की रिपोर्ट करें",
            itemName: "वस्तु का नाम",
            category: "श्रेणी",
            color: "रंग",
            lastSeen: "अंतिम बार कहाँ देखी",
            foundAt: "कहाँ मिली",
            findMyItem: "मेरी वस्तु खोजें",
            submitFoundItem: "मिली वस्तु जमा करें",
            searchTitle: "वस्तुएँ खोजें",
            searchButton: "खोजें",
            matchingTitle: "मिलान के परिणाम",
            recentItems: "हाल ही में रिपोर्ट की गई वस्तुएँ",
            viewMatches: "मिलान देखें"
        },

        kn: {
            home: "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",
            reportNav: "ವಸ್ತು ವರದಿ",
            searchNav: "ಹುಡುಕಿ",
            itemsNav: "ಎಲ್ಲಾ ವಸ್ತುಗಳು",
            dashboardTag: "ಕ್ಯಾಂಪಸ್ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",
            welcome: "SpotIt ಗೆ ಸ್ವಾಗತ!",
            dashboardDesc: "ನಿಮ್ಮ ಕ್ಯಾಂಪಸ್ ಕಳೆದುಹೋದ ಮತ್ತು ಪತ್ತೆಯಾದ ವಸ್ತುಗಳ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್.",
            lostCard: "ಕಳೆದುಹೋದ ವಸ್ತು ವರದಿ",
            lostDesc: "ಕಳೆದುಹೋದ ವಸ್ತುವನ್ನು ವರದಿ ಮಾಡಿ.",
            foundCard: "ಸಿಕ್ಕಿದ ವಸ್ತು ವರದಿ",
            foundDesc: "ನಿಮಗೆ ಸಿಕ್ಕಿದ ವಸ್ತುವನ್ನು ವರದಿ ಮಾಡಿ.",
            matchesCard: "ಸ್ಮಾರ್ಟ್ ಹೊಂದಾಣಿಕೆಗಳು",
            matchesDesc: "ಸಂಭವನೀಯ ಹೊಂದಾಣಿಕೆಗಳನ್ನು ನೋಡಿ.",
            allCard: "ಎಲ್ಲಾ ವರದಿಗಳು",
            allDesc: "ಕ್ಯಾಂಪಸ್ ವರದಿಗಳನ್ನು ನೋಡಿ.",
            heroTag: "ಸ್ಮಾರ್ಟ್ ಕ್ಯಾಂಪಸ್ ರಿಕವರಿ ವೇದಿಕೆ",
            heroLine1: "ಏನಾದರೂ ಕಳೆದುಹೋಗಿದೆಯೇ?",
            heroLine2: "ಅದನ್ನು ಹುಡುಕೋಣ.",
            heroDescription: "ನಿಮ್ಮ ಕಳೆದುಹೋದ ವಸ್ತುಗಳನ್ನು ಹುಡುಕಲು ಸಹಾಯ ಮಾಡುತ್ತೇವೆ.",
            getStarted: "ಪ್ರಾರಂಭಿಸಿ →",
            totalReports: "ಒಟ್ಟು ವರದಿಗಳು",
            lostItems: "ಕಳೆದುಹೋದ ವಸ್ತುಗಳು",
            foundItems: "ಸಿಕ್ಕಿದ ವಸ್ತುಗಳು",
            reportTitle: "ವಸ್ತುವನ್ನು ವರದಿ ಮಾಡಿ",
            itemName: "ವಸ್ತುವಿನ ಹೆಸರು",
            category: "ವರ್ಗ",
            color: "ಬಣ್ಣ",
            lastSeen: "ಕೊನೆಯದಾಗಿ ಕಂಡ ಸ್ಥಳ",
            foundAt: "ಸಿಕ್ಕಿದ ಸ್ಥಳ",
            findMyItem: "ನನ್ನ ವಸ್ತುವನ್ನು ಹುಡುಕಿ",
            submitFoundItem: "ಸಿಕ್ಕಿದ ವಸ್ತುವನ್ನು ಸಲ್ಲಿಸಿ",
            searchTitle: "ವಸ್ತುಗಳನ್ನು ಹುಡುಕಿ",
            searchButton: "ಹುಡುಕಿ",
            matchingTitle: "ಹೊಂದಾಣಿಕೆಯ ಫಲಿತಾಂಶಗಳು",
            recentItems: "ಇತ್ತೀಚೆಗೆ ವರದಿಯಾದ ವಸ್ತುಗಳು",
            viewMatches: "ಹೊಂದಾಣಿಕೆಗಳನ್ನು ನೋಡಿ"
        },

        bn: {
            home: "ড্যাশবোর্ড",
            reportNav: "বস্তু রিপোর্ট করুন",
            searchNav: "খুঁজুন",
            itemsNav: "সব রিপোর্ট",
            dashboardTag: "ক্যাম্পাস ড্যাশবোর্ড",
            welcome: "SpotIt-এ স্বাগতম!",
            dashboardDesc: "আপনার ক্যাম্পাসের হারানো ও পাওয়া জিনিসের ড্যাশবোর্ড।",
            lostCard: "হারানো জিনিস রিপোর্ট",
            lostDesc: "হারানো জিনিসের তথ্য দিন।",
            foundCard: "পাওয়া জিনিস রিপোর্ট",
            foundDesc: "পাওয়া জিনিসের তথ্য দিন।",
            matchesCard: "স্মার্ট মিল",
            matchesDesc: "সম্ভাব্য মিল দেখুন।",
            allCard: "সব রিপোর্ট",
            allDesc: "ক্যাম্পাসের রিপোর্ট দেখুন।",
            heroTag: "স্মার্ট ক্যাম্পাস রিকভারি প্ল্যাটফর্ম",
            heroLine1: "কিছু হারিয়েছে?",
            heroLine2: "চলুন খুঁজে দেখি।",
            heroDescription: "স্মার্ট ম্যাচিংয়ের মাধ্যমে হারানো জিনিস খুঁজুন।",
            getStarted: "শুরু করুন →",
            totalReports: "মোট রিপোর্ট",
            lostItems: "হারানো জিনিস",
            foundItems: "পাওয়া জিনিস",
            reportTitle: "একটি জিনিস রিপোর্ট করুন",
            itemName: "জিনিসের নাম",
            category: "বিভাগ",
            color: "রং",
            lastSeen: "শেষ কোথায় দেখা গেছে",
            foundAt: "কোথায় পাওয়া গেছে",
            findMyItem: "আমার জিনিস খুঁজুন",
            submitFoundItem: "পাওয়া জিনিস জমা দিন",
            searchTitle: "জিনিস খুঁজুন",
            searchButton: "খুঁজুন",
            matchingTitle: "মিলের ফলাফল",
            recentItems: "সাম্প্রতিক রিপোর্ট করা জিনিস",
            viewMatches: "মিল দেখুন"
        },

        te: {
            home: "డ్యాష్‌బోర్డ్",
            reportNav: "వస్తువును నివేదించండి",
            searchNav: "వెతకండి",
            itemsNav: "అన్ని నివేదికలు",
            dashboardTag: "క్యాంపస్ డ్యాష్‌బోర్డ్",
            welcome: "SpotIt కు స్వాగతం!",
            dashboardDesc: "మీ క్యాంపస్ పోయిన మరియు దొరికిన వస్తువుల డ్యాష్‌బోర్డ్.",
            lostCard: "పోయిన వస్తువు నివేదిక",
            lostDesc: "పోయిన వస్తువు వివరాలను నమోదు చేయండి.",
            foundCard: "దొరికిన వస్తువు నివేదిక",
            foundDesc: "మీకు దొరికిన వస్తువు వివరాలను నమోదు చేయండి.",
            matchesCard: "స్మార్ట్ మ్యాచింగ్",
            matchesDesc: "సాధ్యమైన సరిపోలికలను చూడండి.",
            allCard: "అన్ని నివేదికలు",
            allDesc: "క్యాంపస్ నివేదికలను చూడండి.",
            heroTag: "స్మార్ట్ క్యాంపస్ రికవరీ ప్లాట్‌ఫారమ్",
            heroLine1: "ఏదైనా పోయిందా?",
            heroLine2: "కనుగొందాం.",
            heroDescription: "మీ పోయిన వస్తువులను కనుగొనడంలో సహాయపడతాము.",
            getStarted: "ప్రారంభించండి →",
            totalReports: "మొత్తం నివేదికలు",
            lostItems: "పోయిన వస్తువులు",
            foundItems: "దొరికిన వస్తువులు",
            reportTitle: "వస్తువును నివేదించండి",
            itemName: "వస్తువు పేరు",
            category: "వర్గం",
            color: "రంగు",
            lastSeen: "చివరిగా చూసిన ప్రదేశం",
            foundAt: "దొరికిన ప్రదేశం",
            findMyItem: "నా వస్తువును కనుగొనండి",
            submitFoundItem: "దొరికిన వస్తువును సమర్పించండి",
            searchTitle: "వస్తువులను వెతకండి",
            searchButton: "వెతకండి",
            matchingTitle: "సరిపోలిక ఫలితాలు",
            recentItems: "ఇటీవల నివేదించిన వస్తువులు",
            viewMatches: "సరిపోలికలను చూడండి"
        },

        ta: {
            home: "முகப்பு பலகை",
            reportNav: "பொருளைப் புகாரளிக்கவும்",
            searchNav: "தேடவும்",
            itemsNav: "அனைத்து அறிக்கைகள்",
            dashboardTag: "வளாக முகப்பு பலகை",
            welcome: "SpotIt-க்கு வரவேற்கிறோம்!",
            dashboardDesc: "உங்கள் வளாகத்தின் தொலைந்த மற்றும் கிடைத்த பொருட்கள் பகுதி.",
            lostCard: "தொலைந்த பொருளைப் புகாரளிக்கவும்",
            lostDesc: "தொலைந்த பொருளைப் பற்றித் தெரிவிக்கவும்.",
            foundCard: "கிடைத்த பொருளைப் புகாரளிக்கவும்",
            foundDesc: "கிடைத்த பொருளைப் பற்றித் தெரிவிக்கவும்.",
            matchesCard: "ஸ்மார்ட் பொருத்தங்கள்",
            matchesDesc: "பொருந்தக்கூடிய பொருட்களைப் பார்க்கவும்.",
            allCard: "அனைத்து அறிக்கைகள்",
            allDesc: "வளாக அறிக்கைகளைப் பார்க்கவும்.",
            heroTag: "ஸ்மார்ட் வளாக மீட்பு தளம்",
            heroLine1: "ஏதாவது தொலைந்துவிட்டதா?",
            heroLine2: "கண்டுபிடிப்போம்.",
            heroDescription: "உங்கள் தொலைந்த பொருட்களைக் கண்டறிய உதவுகிறோம்.",
            getStarted: "தொடங்குங்கள் →",
            totalReports: "மொத்த அறிக்கைகள்",
            lostItems: "தொலைந்த பொருட்கள்",
            foundItems: "கிடைத்த பொருட்கள்",
            reportTitle: "ஒரு பொருளைப் புகாரளிக்கவும்",
            itemName: "பொருளின் பெயர்",
            category: "வகை",
            color: "நிறம்",
            lastSeen: "கடைசியாகப் பார்த்த இடம்",
            foundAt: "கிடைத்த இடம்",
            findMyItem: "எனது பொருளைக் கண்டறியவும்",
            submitFoundItem: "கிடைத்த பொருளைச் சமர்ப்பிக்கவும்",
            searchTitle: "பொருட்களைத் தேடவும்",
            searchButton: "தேடவும்",
            matchingTitle: "பொருத்த முடிவுகள்",
            recentItems: "சமீபத்தில் புகாரளிக்கப்பட்ட பொருட்கள்",
            viewMatches: "பொருத்தங்களைப் பார்க்கவும்"
        }
    };

    function changeLanguage(language) {
        const words = translations[language] || translations.en;

        document.documentElement.lang = language;

        document.querySelectorAll("[data-i18n]").forEach(function (element) {
            const key = element.getAttribute("data-i18n");

            if (words[key]) {
                element.textContent = words[key];
            }
        });

        localStorage.setItem("spotitLanguage", language);
    }

    if (selector) {
        const savedLanguage =
            localStorage.getItem("spotitLanguage") || "en";

        selector.value = savedLanguage;
        changeLanguage(savedLanguage);

        selector.addEventListener("change", function () {
            changeLanguage(this.value);
        });
    }
});