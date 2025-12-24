// Pigiama Party - JavaScript principale
// Gestione interattività, audio e effetti dinamici

document.addEventListener('DOMContentLoaded', function() {
    // Elementi del DOM
    const body = document.body;
    const partyButton = document.getElementById('partyButton');
    const partyAudio = document.getElementById('partyAudio');
    const mainTitle = document.querySelector('.main-title');
    const backgroundImage = document.getElementById('backgroundImage');
    
    // Stato dell'applicazione
    let isAudioLoaded = false;
    let isPlaying = false;
    let isUserInteracted = false;
    
    // Inizializzazione
    init();
    
    function init() {
        setupAudio();
        setupEventListeners();
        setupVisualEffects();
        console.log('🎉 Pigiama Party inizializzato!');
    }
    
    // Configurazione audio
    function setupAudio() {
        // Configurazione audio element
        partyAudio.volume = 0.7;
        partyAudio.loop = true;
        
        // Lista di possibili file audio da cercare
        const audioFiles = ['music/sleepover_intro.mp3'];
        let audioIndex = 0;
        
        // Gestione eventi audio
        partyAudio.addEventListener('loadstart', () => {
            console.log('🔊 Caricamento audio iniziato...');
            body.classList.add('audio-loading');
        });
        
        partyAudio.addEventListener('canplaythrough', () => {
            console.log('🔊 Audio pronto per la riproduzione!');
            isAudioLoaded = true;
            body.classList.remove('audio-loading');
            updateButtonState();
        });
        
        partyAudio.addEventListener('canplay', () => {
            console.log('🔊 Audio può essere riprodotto!');
            isAudioLoaded = true;
            body.classList.remove('audio-loading');
            updateButtonState();
        });
        
        partyAudio.addEventListener('ended', () => {
            isPlaying = false;
            updateButtonState();
            body.classList.remove('audio-active');
        });
        
        // Funzione per tentare il caricamento di file audio
        function tryLoadAudio() {
            if (audioIndex < audioFiles.length) {
                partyAudio.src = audioFiles[audioIndex];
                partyAudio.load();
                console.log(`🔊 Tentativo di caricamento: ${audioFiles[audioIndex]}`);
                audioIndex++;
            } else {
                console.log('🔊 Nessun file audio trovato, uso fallback');
                createFallbackAudio();
            }
        }
        
        // Gestione errori per tentare il prossimo file
        partyAudio.addEventListener('error', function() {
            if (audioIndex < audioFiles.length) {
                tryLoadAudio();
            } else {
                console.warn('⚠️ Errore caricamento audio:', e);
                createFallbackAudio();
            }
        });
        
        // Avvia il tentativo di caricamento
        tryLoadAudio();
    }
    
    // Crea audio di fallback con Web Audio API
    function createFallbackAudio() {
        try {
            // Crea un suono di festa semplice con oscillatori
            const audioContext = new (window.AudioContext || window.webkitAudioContext)();
            
            // Funzione per creare suoni di festa
            window.playPartySound = function() {
                if (audioContext.state === 'suspended') {
                    audioContext.resume();
                }
                
                // Crea una sequenza di suoni giocosi
                const frequencies = [523, 659, 784, 1047]; // Do, Mi, Sol, Do
                
                frequencies.forEach((freq, index) => {
                    setTimeout(() => {
                        createTone(audioContext, freq, 0.3);
                    }, index * 200);
                });
                
                // Effetto finale
                setTimeout(() => {
                    createNoise(audioContext);
                }, 1000);
            };
            
            isAudioLoaded = true;
            body.classList.remove('audio-loading');
            updateButtonState();
            console.log('🔊 Audio di fallback creato!');
            
        } catch (error) {
            console.error('Errore creazione audio fallback:', error);
        }
    }
    
    // Crea un tono semplice
    function createTone(audioContext, frequency, duration) {
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.setValueAtTime(frequency, audioContext.currentTime);
        oscillator.type = 'sine';
        
        gainNode.gain.setValueAtTime(0, audioContext.currentTime);
        gainNode.gain.linearRampToValueAtTime(0.1, audioContext.currentTime + 0.01);
        gainNode.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + duration);
        
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + duration);
    }
    
    // Crea rumore per effetti
    function createNoise(audioContext) {
        const bufferSize = audioContext.sampleRate * 0.1;
        const buffer = audioContext.createBuffer(1, bufferSize, audioContext.sampleRate);
        const output = buffer.getChannelData(0);
        
        for (let i = 0; i < bufferSize; i++) {
            output[i] = Math.random() * 2 - 1;
        }
        
        const whiteNoise = audioContext.createBufferSource();
        whiteNoise.buffer = buffer;
        
        const gainNode = audioContext.createGain();
        gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + 0.1);
        
        whiteNoise.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        whiteNoise.start(audioContext.currentTime);
    }
    
    // Configurazione event listeners
    function setupEventListeners() {
        // Click ovunque sul body per audio
        body.addEventListener('click', handleBodyClick);
        body.addEventListener('touchstart', handleBodyClick);
        
        // Bottone party
        if (partyButton) {
            partyButton.addEventListener('click', handlePartyButton);
        }
        
        // Prevenzione del comportamento di default su mobile
        body.addEventListener('touchend', function(e) {
            e.preventDefault();
        });
        
        // Gestione visibility change per pausa/riprendi
        document.addEventListener('visibilitychange', handleVisibilityChange);
        
        // Gestione resize per responsiveness
        window.addEventListener('resize', handleResize);
    }
    
    // Gestione click sul body
    function handleBodyClick(event) {
        if (!isUserInteracted) {
            isUserInteracted = true;
            console.log('👆 Prima interazione utente rilevata!');
            
            // Attiva l'effetto typewriter per il sottotitolo dopo il primo click
            setTimeout(() => {
                typeWriterEffect();
            }, 1000);
        }
        
        // Crea effetto ripple
        createClickEffect(event.clientX || event.touches[0].clientX, event.clientY || event.touches[0].clientY);
        
        // Avvia audio se disponibile
        if (isAudioLoaded) {
            toggleAudio();

            // Attiva l'effetto transizione dell'immagine di sfondo
            activateBackgroundTransition();

            // Mostra il pulsante per il catalogo dopo aver premuto "Clicca per la magia!"
            showCatalogButton();
        }
        
        // Effetto speciale sul titolo
        createTitleEffect();
    }
    
    // Gestione bottone party
    function handlePartyButton(event) {
        event.stopPropagation();
        
        if (isAudioLoaded) {
            toggleAudio();
            
            // Attiva l'effetto transizione dell'immagine di sfondo
            activateBackgroundTransition();
            
            // Mostra il pulsante per il catalogo dopo aver premuto "Clicca per la magia!"
            showCatalogButton();
        } else {
            // Feedback visivo per audio non disponibile
            partyButton.style.transform = 'scale(0.95)';
            setTimeout(() => {
                partyButton.style.transform = '';
            }, 150);
        }
    }
    
    // Mostra il pulsante per navigare al catalogo
    function showCatalogButton() {
        const existingCatalogButton = document.getElementById('catalogButton');
        if (existingCatalogButton) return; // Evita di creare più pulsanti
        
        const catalogButton = document.createElement('button');
        catalogButton.id = 'catalogButton';
        catalogButton.innerHTML = '<i class="fas fa-shopping-bag"></i><span> Guarda il Catalogo!</span>';
        catalogButton.className = 'catalog-button';
        
        // Stili inline per il nuovo pulsone
        catalogButton.style.cssText = `
            background: linear-gradient(45deg, #a55eea, #fd79a8);
            border: none;
            padding: 1rem 2rem;
            font-size: 1.1rem;
            font-weight: 600;
            color: white;
            border-radius: 50px;
            cursor: pointer;
            transition: all 0.3s ease;
            box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
            font-family: 'Fredoka', cursive;
            margin-top: 2rem;
            animation: fadeInUp 0.8s ease-out forwards;
            opacity: 0;
            transform: translateY(30px);
        `;
        
        // Aggiungi evento click per navigare al catalogo
        catalogButton.addEventListener('click', () => {
            window.location.href = 'pages/catalog.html';
        });
        
        // Aggiungi al contenuto principale
        const contentWrapper = document.querySelector('.content-wrapper');
        if (contentWrapper) {
            contentWrapper.appendChild(catalogButton);
        }
    }
    
    // Toggle audio play/pause
    function toggleAudio() {
        if (isPlaying) {
            pauseAudio();
        } else {
            playAudio();
        }
    }
    
    // Riproduci audio
    function playAudio() {
        try {
            if (window.playPartySound) {
                window.playPartySound();
            } else if (partyAudio.src) {
                partyAudio.play().catch(e => console.warn('Errore riproduzione audio:', e));
            }
            
            isPlaying = true;
            body.classList.add('audio-active');
            updateButtonState();
            console.log('🎵 Audio avviato!');
            
        } catch (error) {
            console.error('Errore avvio audio:', error);
        }
    }
    
    // Pausa audio
    function pauseAudio() {
        try {
            if (partyAudio.src) {
                partyAudio.pause();
            }
            
            isPlaying = false;
            body.classList.remove('audio-active');
            updateButtonState();
            console.log('⏸️ Audio in pausa');
            
        } catch (error) {
            console.error('Errore pausa audio:', error);
        }
    }
    
    // Aggiorna stato del bottone
    function updateButtonState() {
        if (!partyButton) return;
        
        const icon = partyButton.querySelector('i');
        const text = partyButton.querySelector('span');
        
        if (isAudioLoaded) {
            if (isPlaying) {
                icon.className = 'fas fa-pause';
                text.textContent = 'Pausa';
                partyButton.style.background = 'linear-gradient(45deg, #ff6b6b, #e74c3c)';
            } else {
                icon.className = 'fas fa-play';
                text.textContent = 'Clicca per la magia!';
                partyButton.style.background = 'linear-gradient(45deg, #ff6b6b, #4ecdc4)';
            }
        } else {
            icon.className = 'fas fa-music';
            text.textContent = 'Caricamento...';
            partyButton.style.background = 'linear-gradient(45deg, #888, #aaa)';
        }
    }
    
    // Crea effetto click ripple
    function createClickEffect(x, y) {
        const ripple = document.createElement('div');
        ripple.className = 'click-effect';
        ripple.style.left = (x - 25) + 'px';
        ripple.style.top = (y - 25) + 'px';
        
        body.appendChild(ripple);
        
        // Rimuovi dopo l'animazione
        setTimeout(() => {
            if (ripple.parentNode) {
                ripple.parentNode.removeChild(ripple);
            }
        }, 600);
    }
    
    // Effetto speciale sul titolo
    function createTitleEffect() {
        if (!mainTitle) return;
        
        // Aggiungi classe temporanea per effetto extra
        mainTitle.style.transform = 'scale(1.05)';
        mainTitle.style.filter = 'brightness(1.2) drop-shadow(0 0 20px rgba(255, 255, 255, 1))';
        
        setTimeout(() => {
            mainTitle.style.transform = '';
            mainTitle.style.filter = '';
        }, 200);
        
        // Crea particelle extra
        createExtraParticles();
    }
    
    // Crea particelle extra
    function createExtraParticles() {
        for (let i = 0; i < 5; i++) {
            setTimeout(() => {
                const particle = document.createElement('div');
                particle.style.position = 'absolute';
                particle.style.width = Math.random() * 8 + 4 + 'px';
                particle.style.height = particle.style.width;
                particle.style.background = `hsl(${Math.random() * 360}, 70%, 60%)`;
                particle.style.borderRadius = '50%';
                particle.style.pointerEvents = 'none';
                particle.style.left = Math.random() * 100 + '%';
                particle.style.top = Math.random() * 100 + '%';
                particle.style.animation = 'float 3s ease-out forwards';
                particle.style.zIndex = '1000';
                
                body.appendChild(particle);
                
                setTimeout(() => {
                    if (particle.parentNode) {
                        particle.parentNode.removeChild(particle);
                    }
                }, 3000);
            }, i * 100);
        }
    }
    
    // Attiva l'effetto transizione dell'immagine di sfondo
    function activateBackgroundTransition() {
        if (backgroundImage && !backgroundImage.classList.contains('show')) {
            console.log('🖼️ Attivazione transizione immagine di sfondo');
            
            // Aggiungi la classe 'show' per avviare la transizione
            backgroundImage.classList.add('show');
            
            // Dopo un breve delay, riduci l'opacità degli effetti grafici per creare trasparenza
            setTimeout(() => {
                const backgroundContainer = document.querySelector('.background-container');
                if (backgroundContainer) {
                    backgroundContainer.style.opacity = '0.3';
                    console.log('✨ Effetti grafici resi trasparenti');
                }
            }, 2000); // Attendi che la transizione dell'immagine sia completata
        }
    }
    
    // Configurazione effetti visivi
    function setupVisualEffects() {
        // Effetto parallax leggero sul mouse move
        let mouseX = 0, mouseY = 0;
        
        body.addEventListener('mousemove', (e) => {
            mouseX = e.clientX / window.innerWidth;
            mouseY = e.clientY / window.innerHeight;
            
            // Movimento leggero delle particelle
            const particles = document.querySelectorAll('.particle');
            particles.forEach((particle, index) => {
                const speed = (index + 1) * 0.02;
                particle.style.transform = `translate(${mouseX * speed * 10}px, ${mouseY * speed * 10}px)`;
            });
        });
        
        // L'effetto typewriter per il sottotitolo sarà attivato solo dopo il primo click
    }
    
    // Effetto typewriter
    function typeWriterEffect() {
        const subtitle = document.querySelector('.subtitle');
        if (!subtitle) return;
        
        const text = subtitle.textContent;
        subtitle.textContent = '';
        subtitle.style.borderRight = '2px solid white';
        
        let i = 0;
        const timer = setInterval(() => {
            subtitle.textContent += text.charAt(i);
            i++;
            
            if (i > text.length) {
                clearInterval(timer);
                setTimeout(() => {
                    subtitle.style.borderRight = 'none';
                }, 500);
            }
        }, 100);
    }
    
    // Gestione visibilità pagina
    function handleVisibilityChange() {
        if (document.hidden) {
            // Pagina nascosta, pausa audio se attivo
            if (isPlaying) {
                pauseAudio();
            }
        }
    }
    
    // Gestione resize
    function handleResize() {
        // Ricalcola posizioni se necessario
        console.log('📱 Finestra ridimensionata');
    }
    
    // Utility: Console art
    console.log(`
    🎉 PIGIAMA PARTY 🎉
    ═══════════════════
    
    🛌 Il party più comodo dell'anno!
    ✨ Con effetti dinamici e audio
    🎵 Clicca ovunque per iniziare!
    
    Codice con ❤️ per il divertimento
    `);
});

// Funzione globale per debug
window.debugParty = function() {
    console.log('🔍 Debug Pigiama Party:', {
        audioLoaded: document.getElementById('partyAudio')?.readyState,
        bodyClasses: document.body.className,
        userInteracted: window.isUserInteracted || false
    });
};
