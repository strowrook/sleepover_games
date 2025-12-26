# Piano di Implementazione Modal per Catalog.html

## Analisi del Progetto
- **File principale**: pages/catalog.html
- **Immagini necessarie**: ✅ nanna_background.png, ✅ relax_background.png (esistono)
- **Musica necessaria**: ❌ nanna_background.mp3 (manca), ✅ relax music disponibile
- **Card target**: 
  - Card-7: "Nanna!" (🛌 🌙)
  - Card-0: "Skincare e tisana" (💆‍♀️ 🍵)

## Piano di Implementazione

### Step 1: Creazione File Audio Mancante
- [x] Creare file `music/nanna_background.mp3` (placeholder o usare file esistente)
- [x] Verificare che il file sia accessibile

### Step 2: Implementazione HTML Modal
- [x] Aggiungere HTML per due modal (modal-nanna e modal-relax)
- [x] Struttura: overlay, modal container, contenuto, pulsante chiudi

### Step 3: Implementazione CSS Modal
- [x] Stili per modal con backdrop blur
- [x] Stili per sfondo con immagini
- [x] Animazioni apertura/chiusura
- [x] Responsive design

### Step 4: Implementazione JavaScript Modal
- [x] Funzioni per aprire/chiudere modal
- [x] Gestione audio (play/pause)
- [x] Modifica logica click per card-7 e card-0
- [x] Prevenzione navigazione per questi modal

### Step 5: Test e Verifica
- [x] Test modal "Nanna!" con blur + nanna_background.mp3
- [x] Test modal "Skincare e tisana" con relax_background.png + musica tranquilla
- [x] Verifica funzionamento su mobile e desktop

## Implementazione Completata ✅

### Caratteristiche Implementate:
- ✅ Modal fullscreen (95vw x 95vh) 
- ✅ Effetto blur sullo sfondo (backdrop-filter: blur(15px))
- ✅ Immagini di sfondo: nanna_background.png e relax_background.png
- ✅ Audio per entrambi i modal (nanna_background.mp3 e intesa_background.mp3)
- ✅ Rimozione immagine duplicata (solo background del modal)
- ✅ Testo bianco con ombra per migliore leggibilità
- ✅ Design responsive per mobile e desktop
- ✅ Animazioni apertura/chiusura
- ✅ Pulsante chiudi personalizzato
- ✅ Chiusura con ESC o click fuori dal modal
- ✅ Gestione audio automatica (play/pause)

### Funzionalità:
- **Card "Nanna!" (card-7)**: Apre modal con sfondo nanna_background.png + audio nanna_background.mp3
- **Card "Skincare e tisana" (card-0)**: Apre modal con sfondo relax_background.png + audio intesa_background.mp3
- Le altre card mantengono la funzionalità originale di navigazione

## Note Tecniche
- Utilizzerò `intesa_background.mp3` come musica tranquilla per "Skincare e tisana"
- Creerò placeholder per `nanna_background.mp3` se necessario
- Mantenimento della funzionalità esistente per le altre card
