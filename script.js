document.addEventListener('DOMContentLoaded', () => {
    // 1. Cœurs animés
    const container = document.querySelector('.background-container');
    const styleSheet = document.createElement("style");
    document.head.appendChild(styleSheet);
    const heartCount = 30;

    for (let i = 0; i < heartCount; i++) {
        createHeart(i, styleSheet);
    }

    function createHeart(index, styleSheet) {
        const heart = document.createElement('div');
        heart.classList.add('heart');
        
        const left = Math.random() * 100;
        const size = Math.random() * (25 - 10) + 10;
        const duration = Math.random() * (15 - 5) + 5;
        const delay = Math.random() * 10;

        heart.style.left = `${left}vw`;
        heart.style.width = `${size}px`;
        heart.style.height = `${size}px`;
        heart.style.animationDuration = `${duration}s`;
        heart.style.animationDelay = `${delay}s`;

        const heartClass = `heart-${index}-${Date.now()}`;
        heart.classList.add(heartClass);

        const rule1 = `.${heartClass}::before { left: -${size/2}px; top: 0; width: ${size}px; height: ${size}px; }`;
        const rule2 = `.${heartClass}::after { left: 0; top: -${size/2}px; width: ${size}px; height: ${size}px; }`;
        
        styleSheet.sheet.insertRule(rule1, styleSheet.sheet.cssRules.length);
        styleSheet.sheet.insertRule(rule2, styleSheet.sheet.cssRules.length);

        container.appendChild(heart);
        setTimeout(() => { heart.remove(); createHeart(index, styleSheet); }, (duration + delay) * 1000);
    }

    // Initialisation du Tilt 3D pour la photo de profil (Scène 1)
    VanillaTilt.init(document.querySelectorAll(".profile-pic"), {
        max: 20,
        speed: 400,
        glare: true,
        "max-glare": 0.5,
    });

    // 2. Éléments des scènes
    const btnNext1 = document.getElementById('btnNext1');
    const btnYes = document.getElementById('btnYes');
    const btnNo = document.getElementById('btnNo');
    const btnSendText = document.getElementById('btnSendText');
    const userMessage = document.getElementById('userMessage');
    
    const scene1 = document.getElementById('scene1');
    const scene2 = document.getElementById('scene2');
    const scene3 = document.getElementById('scene3');
    const scene4 = document.getElementById('scene4');
    
    const bgMusic = document.getElementById('bgMusic');

    // Passage Scène 1 -> Scène 2
    btnNext1.addEventListener('click', () => {
        // Optionnel : on peut essayer de lancer la musique dès le premier clic, si le navigateur le permet.
        bgMusic.play().catch(e => console.log("La musique attendra l'étape suivante."));
        
        scene1.style.animation = "fadeOut 0.5s forwards";
        setTimeout(() => {
            scene1.style.display = 'none';
            scene2.style.display = 'block';
            scene2.style.animation = "fadeUp 1s ease forwards";
        }, 500);
    });

    // Bouton NON qui fuit
    btnNo.addEventListener('mouseover', () => {
        const x = Math.random() * (window.innerWidth - btnNo.offsetWidth - 100) - (window.innerWidth/2 - 100);
        const y = Math.random() * (window.innerHeight - btnNo.offsetHeight - 100) - (window.innerHeight/2 - 100);
        
        btnNo.style.position = 'absolute';
        btnNo.style.transform = `translate(${x}px, ${y}px)`;
        
        let currentScale = parseFloat(btnYes.style.transform.replace('scale(', '').replace(')', '')) || 1;
        btnYes.style.transform = `scale(${currentScale + 0.1})`;
    });

    // Passage Scène 2 -> Scène 3 (Interaction OUI)
    btnYes.addEventListener('click', () => {
        bgMusic.play().catch(e => console.log("Musique bloquée."));
        
        fireConfetti(['#ff4b82', '#ff9a9e', '#ffffff']); // Confettis roses

        scene2.style.animation = "fadeOut 0.5s forwards";
        setTimeout(() => {
            scene2.style.display = 'none';
            scene3.style.display = 'block';
            scene3.style.animation = "fadeUp 1s ease forwards";
        }, 500);
    });

    // Passage Scène 3 -> Scène 4 (Envoi texte et Couleur Océan)
    btnSendText.addEventListener('click', () => {
        const msg = userMessage.value.trim();
        
        if (msg === "") {
            userMessage.style.borderColor = "red";
            userMessage.placeholder = "Allons, écris au moins un petit mot... 🥺";
            return;
        }

        // Changement vers Bleu Océan
        document.documentElement.style.setProperty('--bg-gradient-1', '#0f2027');
        document.documentElement.style.setProperty('--bg-gradient-2', '#2c5364');
        document.documentElement.style.setProperty('--primary-color', '#00d2ff');
        
        fireConfetti(['#00d2ff', '#3a7bd5', '#ffffff', '#ffd700']); // Confettis bleus/dorés

        scene3.style.animation = "fadeOut 0.5s forwards";
        setTimeout(() => {
            scene3.style.display = 'none';
            scene4.style.display = 'block';
            scene4.style.animation = "fadeUp 1s ease forwards";
            
            // Tilt pour la galerie
            VanillaTilt.init(document.querySelectorAll(".tilt-box"), {
                max: 15,
                speed: 400,
                glare: true,
                "max-glare": 0.5,
            });

        }, 500);
    });

    function fireConfetti(colorsArray) {
        var duration = 3000;
        var animationEnd = Date.now() + duration;
        var defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 100 };
        function randomInRange(min, max) { return Math.random() * (max - min) + min; }
        
        var interval = setInterval(function() {
            var timeLeft = animationEnd - Date.now();
            if (timeLeft <= 0) { return clearInterval(interval); }
            var particleCount = 50 * (timeLeft / duration);
            confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 }, colors: colorsArray }));
            confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 }, colors: colorsArray }));
        }, 250);
    }

    // Gestion intelligente des vidéos et de la musique
    const videos = document.querySelectorAll('video');
    
    videos.forEach(video => {
        video.addEventListener('play', () => {
            // Met en pause la musique de fond
            if (!bgMusic.paused) {
                bgMusic.pause();
            }
            // Met en pause toutes les autres vidéos
            videos.forEach(otherVideo => {
                if (otherVideo !== video && !otherVideo.paused) {
                    otherVideo.pause();
                }
            });
        });

        const resumeMusicIfAllPaused = () => {
            // Vérifie si TOUTES les vidéos sont en pause
            const anyPlaying = Array.from(videos).some(v => !v.paused);
            if (!anyPlaying && bgMusic.paused) {
                bgMusic.play().catch(e => console.log("Musique bloquée en reprise."));
            }
        };

        video.addEventListener('pause', resumeMusicIfAllPaused);
        video.addEventListener('ended', resumeMusicIfAllPaused);
    });
});

const style = document.createElement('style');
style.innerHTML = `
    @keyframes fadeOut {
        from { opacity: 1; transform: scale(1); }
        to { opacity: 0; transform: scale(0.9); }
    }
`;
document.head.appendChild(style);
