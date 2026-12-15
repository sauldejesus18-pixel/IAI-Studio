# AI Studio — Fase 1

Prototipo mobile-first della struttura di AI Studio.

## Cosa include
- Interfaccia responsive progettata prima per Android.
- Dashboard e creazione/archiviazione locale delle schede progetto.
- Area di lavoro con schede Anteprima, Codice e Chat AI.
- Sezione modelli AI e impostazioni.
- Manifest PWA e service worker per rendere disponibile la shell offline dopo il primo caricamento.

## Limiti dichiarati
Questa fase NON include ancora:
- modello AI locale integrato;
- generazione o modifica automatica del codice;
- anteprima eseguibile dei progetti generati;
- compilazione APK;
- editor di codice completo.

I pulsanti e le schermate che dipendono da queste funzioni sono predisposizioni UI, non funzioni AI già operative.

## Avvio di prova
Per testare PWA e service worker serve servire la cartella tramite un server web locale o hosting HTTPS. Aprire `index.html` direttamente come file permette di provare l'interfaccia, ma non installa il service worker.

## Prossime fasi
2. Verifica compatibilità del telefono e integrazione del runtime AI on-device.
3. Generazione sicura di file e progetti.
4. Editor e anteprima isolata realmente eseguibile.
5. Test, versioni e packaging Android.
