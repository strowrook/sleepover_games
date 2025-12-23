const gameCards = [
  {
    "question": "Preferiresti vivere in una città caotica ma piena di vita o in un paesino tranquillo ma noioso?",
    "left": "Città caotica",
    "right": "Paesino tranquillo"
  },
  {
    "question": "Qual è la cosa più imbarazzante che hai fatto durante un appuntamento?",
    "left": "Racconto l'imbarazzo",
    "right": "Cambiamo discorso"
  },
  {
    "question": "Se potessi avere una notte con chiunque, chi sceglieresti?",
    "left": "Celebrità internazionale",
    "right": "Persona normale ma affascinante"
  },
  {
    "question": "Preferiresti perdere la capacità di mentire o credere sempre a qualsiasi bugia ti raccontano?",
    "left": "Perdere la capacità di mentire",
    "right": "Credere sempre alle bugie"
  },
  {
    "question": "Se fossi costretto a scegliere, cosa sacrificheresti: il tuo telefono o la tua libertà per una settimana?",
    "left": "Il mio telefono",
    "right": "La mia libertà"
  },
  {
    "question": "Qual è la bugia più grande che hai mai detto a un partner?",
    "left": "Racconto la bugia",
    "right": "Non ho mai mentito"
  },
  {
    "question": "Se potessi leggere i pensieri delle persone per un giorno, lo faresti?",
    "left": "Sì, lo farei",
    "right": "No, mi spaventa"
  },
  {
    "question": "Preferiresti essere super intelligente ma infelice o mediamente intelligente ma sempre felice?",
    "left": "Super intelligente ma infelice",
    "right": "Mediamente intelligente ma felice"
  },
  {
    "question": "Se dovessi scegliere tra denaro illimitato o amore vero per tutta la vita, cosa prendi?",
    "left": "Denaro illimitato",
    "right": "Amore vero"
  },
  {
    "question": "Qual è il tuo limite invalicabile in una relazione?",
    "left": "Tradimento",
    "right": "Mancanza di rispetto"
  },
  {
    "question": "Se potessi cancellare un ricordo doloroso, lo faresti?",
    "left": "Sì, lo cancellerei",
    "right": "No, mi ha reso più forte"
  },
  {
    "question": "Preferiresti essere molto bello/a ma stupido/a o brutto/a ma geniale?",
    "left": "Bello/a ma stupido/a",
    "right": "Brutto/a ma geniale"
  },
  {
    "question": "Qual è la cosa più audace che hai fatto per amore?",
    "left": "Racconto l'audacia",
    "right": "Non ho mai fatto nulla di audace"
  },
  {
    "question": "Se dovessi scegliere tra perdere tutte le tue foto o perdere tutti i tuoi amici, cosa scegli?",
    "left": "Perdere tutte le foto",
    "right": "Perdere tutti gli amici"
  },
  {
    "question": "Preferiresti sempre dire la verità o sempre dire bugie utili?",
    "left": "Sempre dire la verità",
    "right": "Sempre dire bugie utili"
  },
  {
    "question": "Se potessi rivivere un giorno della tua vita infinite volte, quale sceglieresti?",
    "left": "Un giorno felice",
    "right": "Un giorno da dimenticare"
  },
  {
    "question": "Qual è la tua paura più irrazionale?",
    "left": "Racconto la paura",
    "right": "Non ho paure irrazionali"
  },
  {
    "question": "Se potessi controllare il tempo per un giorno, come lo useresti?",
    "left": "Per i miei scopi",
    "right": "Per aiutare gli altri"
  },
  {
    "question": "Preferiresti essere il/la più bello/a del mondo ma solo per un giorno, o mediamente bello/a per tutta la vita?",
    "left": "Il più bello per un giorno",
    "right": "Mediamente bello per tutta la vita"
  },
  {
    "question": "Se dovessi scegliere tra avere una memoria fotografica o dimenticare tutto il male ricevuto, cosa prendi?",
    "left": "Memoria fotografica",
    "right": "Dimenticare tutto il male"
  },
  {
    "question": "Qual è il segreto che non hai mai confessato a nessuno?",
    "left": "Racconto il segreto",
    "right": "Non ho segreti"
  },
  {
    "question": "Se potessi essere immortale ma solo watching others die, lo faresti?",
    "left": "Sì, lo farei",
    "right": "No, preferisco morire"
  },
  {
    "question": "Preferiresti essere povero ma amato o ricco ma solo?",
    "left": "Povero ma amato",
    "right": "Ricco ma solo"
  },
  {
    "question": "Se dovessi scegliere tra perdere tutti i tuoi soldi o perdere tutti i tuoi ricordi, cosa scegli?",
    "left": "Perdere tutti i soldi",
    "right": "Perdere tutti i ricordi"
  },
  {
    "question": "Qual è la bugia che ti ha fatto sentire più in colpa?",
    "left": "Racconto la bugia",
    "right": "Non ho mai mentito"
  },
  {
    "question": "Se potessi chiedere una cosa a chiunque al mondo, cosa chiederesti e a chi?",
    "left": "Ricchezza a Bill Gates",
    "right": "Saggezza a un filosofo"
  },
  {
    "question": "Preferiresti vivere in un mondo senza colori o senza suoni?",
    "left": "Senza colori",
    "right": "Senza suoni"
  },
  {
    "question": "Se dovessi scegliere tra avere una relazione perfetta ma breve o una relazione buona ma infinita, cosa prendi?",
    "left": "Relazione perfetta ma breve",
    "right": "Relazione buona ma infinita"
  },
  {
    "question": "Qual è la cosa più egoista che hai mai fatto?",
    "left": "Racconto l'egoismo",
    "right": "Non ho mai fatto nulla di egoista"
  },
  {
    "question": "Se potessi cancellare una persona dalla tua vita, lo faresti?",
    "left": "Sì, lo farei",
    "right": "No, tengo a tutti"
  },
  {
    "question": "Preferiresti essere famoso per una buona ragione o completamente ignoto?",
    "left": "Famoso per una buona ragione",
    "right": "Completamente ignoto"
  },
  {
    "question": "Se dovessi scegliere tra perdere tutti i tuoi capelli o diventare calvo/a strategicamente, cosa scegli?",
    "left": "Perdere tutti i capelli",
    "right": "Divento calvo/a strategicamente"
  },
  {
    "question": "Qual è la cosa più imbarazzante che hai fatto al lavoro?",
    "left": "Racconto l'imbarazzo",
    "right": "Non ho mai fatto nulla di imbarazzante"
  },
  {
    "question": "Se potessi vivere in qualsiasi epoca storica, quale sceglieresti?",
    "left": "Rinascimento",
    "right": "Futuro distopico"
  },
  {
    "question": "Preferiresti essere il/la più bravo/a in qualcosa che odii o mediocre in qualcosa che ami?",
    "left": "Bravo in qualcosa che odio",
    "right": "Mediocre in qualcosa che amo"
  },
  {
    "question": "Se dovessi scegliere tra avere sempre ragione o essere sempre simpatico, cosa prendi?",
    "left": "Avere sempre ragione",
    "right": "Essere sempre simpatico"
  },
  {
    "question": "Qual è la cosa più crudele che hai mai detto a qualcuno?",
    "left": "Racconto la crudeltà",
    "right": "Non ho mai detto nulla di crudele"
  },
  {
    "question": "Se potessi cambiare il tuo passato, cosa modificheresti?",
    "left": "Una decisione importante",
    "right": "Niente, il passato è perfetto"
  },
  {
    "question": "Preferiresti essere invidiato o compassionato?",
    "left": "Invidato",
    "right": "Compassionato"
  },
  {
    "question": "Se dovessi scegliere tra perdere la vista o perdere l'udito, cosa scegli?",
    "left": "Perdere la vista",
    "right": "Perdere l'udito"
  },
  {
    "question": "Qual è il rimpianto più grande della tua vita?",
    "left": "Racconto il rimpianto",
    "right": "Non ho rimpianti"
  },
  {
    "question": "Se potessi essere l'unica persona al mondo con un superpotere, quale sceglieresti?",
    "left": "Telepatia",
    "right": "Invisibilità"
  },
  {
    "question": "Preferiresti vivere in una società perfetta ma noiosa o in una società caotica ma interessante?",
    "left": "Società perfetta ma noiosa",
    "right": "Società caotica ma interessante"
  },
  {
    "question": "Se dovessi scegliere tra avere la capacità di volare o di respirare sott'acqua, cosa prendi?",
    "left": "Capacità di volare",
    "right": "Capacità di respirare sott'acqua"
  },
  {
    "question": "Qual è la cosa più vergognosa che hai mai fatto per gelosia?",
    "left": "Racconto la vergogna",
    "right": "Non ho mai fatto nulla per gelosia"
  },
  {
    "question": "Se potessi chiedere perdono a una persona che non c'è più, a chi chiederesti perdono?",
    "left": "Un familiare",
    "right": "Un amico"
  },
  {
    "question": "Preferiresti essere intelligente ma incompreso o stupido ma amato?",
    "left": "Intelligente ma incompreso",
    "right": "Stupido ma amato"
  },
  {
    "question": "Se dovessi scegliere tra perdere tutti i tuoi soldi o perdere la tua identità, cosa scegli?",
    "left": "Perdere tutti i soldi",
    "right": "Perdere la mia identità"
  },
  {
    "question": "Qual è la bugia più bianca che hai mai detto?",
    "left": "Racconto la bugia",
    "right": "Non ho mai detto bugie bianche"
  },
  {
    "question": "Se potessi vivere per sempre ma invecchiando lentamente, lo faresti?",
    "left": "Sì, lo farei",
    "right": "No, preferisco una vita normale"
  },
  {
    "question": "Preferiresti essere ricco e solo o povero ma circondato dall'amore?",
    "left": "Ricco e solo",
    "right": "Povero ma circondato dall'amore"
  },
  {
    "question": "Se dovessi scegliere tra avere un lavoro che ami ma pagato poco o un lavoro che odi ma pagato bene, cosa prendi?",
    "left": "Lavoro che amo ma pagato poco",
    "right": "Lavoro che odio ma pagato bene"
  },
  {
    "question": "Qual è la cosa più imbarazzante che hai fatto davanti ai tuoi genitori?",
    "left": "Racconto l'imbarazzo",
    "right": "Non ho mai fatto nulla di imbarazzante"
  },
  {
    "question": "Se potessi tornare indietro nel tempo per salvare una persona, lo faresti?",
    "left": "Sì, lo farei",
    "right": "No, non altererei la storia"
  },
  {
    "question": "Preferiresti essere molto famoso per un giorno o poco conosciuto ma felice per tutta la vita?",
    "left": "Famoso per un giorno",
    "right": "Poco conosciuto ma felice"
  },
  {
    "question": "Se dovessi scegliere tra perdere tutti i tuoi capelli o perdere tutti i tuoi denti, cosa scegli?",
    "left": "Perdere tutti i capelli",
    "right": "Perdere tutti i denti"
  },
  {
    "question": "Qual è la cosa più coraggiosa che hai mai fatto?",
    "left": "Racconto il coraggio",
    "right": "Non ho mai fatto nulla di coraggioso"
  },
  {
    "question": "Se potessi avere una conversazione con chiunque al mondo, morto o vivo, chi sceglieresti?",
    "left": "Leonardo da Vinci",
    "right": "Mia nonna"
  },
  {
    "question": "Preferiresti essere il/la più bello/a del mondo per un anno o mediocre per tutta la vita?",
    "left": "Più bello/a per un anno",
    "right": "Mediocre per tutta la vita"
  },
  {
    "question": "Se dovessi scegliere tra avere una memoria perfetta o dimenticare tutto il dolore, cosa prendi?",
    "left": "Memoria perfetta",
    "right": "Dimenticare tutto il dolore"
  },
  {
    "question": "Qual è la cosa più generosa che hai mai fatto per uno sconosciuto?",
    "left": "Racconto la generosità",
    "right": "Non ho mai fatto nulla di generoso"
  },
  {
    "question": "Se potessi viaggiare gratis ovunque per un anno, dove andresti prima?",
    "left": "Giappone",
    "right": "Isola tropicale"
  },
  {
    "question": "Preferiresti essere molto talentuoso ma pigro o poco talentuoso ma lavoratore?",
    "left": "Talentuoso ma pigro",
    "right": "Poco talentuoso ma lavoratore"
  },
  {
    "question": "Se dovessi scegliere tra perdere la vista o perdere l'udito, cosa scegli?",
    "left": "Perdere la vista",
    "right": "Perdere l'udito"
  },
  {
    "question": "Qual è la bugia più Elaborata che hai mai costruito?",
    "left": "Racconto la bugia",
    "right": "Non ho mai mentito Elaboratamente"
  },
  {
    "question": "Se potessi avere la certezza che qualcuno ti ama davvero per tutta la vita, lo faresti?",
    "left": "Sì, lo farei",
    "right": "No, preferisco l'incertezza"
  },
  {
    "question": "Preferiresti essere l'unico a conoscere un segreto importante o condividerlo con tutti?",
    "left": "Essere l'unico a conoscerlo",
    "right": "Condividerlo con tutti"
  },
  {
    "question": "Se dovessi scegliere tra perdere tutti i tuoi soldi o perdere tutti i tuoi ricordi d'infanzia, cosa scegli?",
    "left": "Perdere tutti i soldi",
    "right": "Perdere tutti i ricordi d'infanzia"
  },
  {
    "question": "Qual è la cosa più rischiosa che hai mai fatto?",
    "left": "Racconto il rischio",
    "right": "Non ho mai fatto nulla di rischioso"
  },
  {
    "question": "Se potessi vivere in un mondo fantasy magico o nel futuro tecnologico, cosa scegli?",
    "left": "Mondo fantasy magico",
    "right": "Futuro tecnologico"
  },
  {
    "question": "Preferiresti essere amato da tutti ma non avere veri amici o avere pochi veri amici ma essere ignorato da tutti gli altri?",
    "left": "Amato da tutti ma senza veri amici",
    "right": "Pochi veri amici ma ignorato dagli altri"
  },
  {
    "question": "Se dovessi scegliere tra avere sempre fame ma poter mangiare qualsiasi cosa o non aver mai fame ma poter mangiare solo cibo disgustoso, cosa prendi?",
    "left": "Sempre fame ma cibo eccellente",
    "right": "Mai fame ma cibo disgustoso"
  },
  {
    "question": "Qual è la cosa più stupida che hai mai fatto per dimostrare qualcosa a qualcuno?",
    "left": "Racconto la stupidità",
    "right": "Non ho mai fatto nulla di stupido"
  },
  {
    "question": "Se potessi incontrare il tuo io del futuro o del passato, chi incontreresti?",
    "left": "Il mio io del futuro",
    "right": "Il mio io del passato"
  },
  {
    "question": "Preferiresti essere molto ricco ma malato o povero ma in perfetta salute?",
    "left": "Molto ricco ma malato",
    "right": "Povero ma in perfetta salute"
  },
  {
    "question": "Se dovessi scegliere tra perdere tutti i tuoi soldi o perdere la tua capacità di sognare, cosa scegli?",
    "left": "Perdere tutti i soldi",
    "right": "Perdere la capacità di sognare"
  },
  {
    "question": "Qual è la cosa più romantica che hai mai fatto?",
    "left": "Racconto il romanticismo",
    "right": "Non ho mai fatto nulla di romantico"
  },
  {
    "question": "Se potessi avere una relazione perfetta ma breve o una relazione buona ma che dura tutta la vita, cosa scegli?",
    "left": "Relazione perfetta ma breve",
    "right": "Relazione buona ma duratura"
  },
  {
    "question": "Preferiresti essere immortale ma solo o mortale ma circondato dall'amore?",
    "left": "Immortale ma solo",
    "right": "Mortale ma circondato dall'amore"
  },
  {
    "question": "Se dovessi scegliere tra avere la capacità di fermare il tempo o di viaggiare nel tempo, cosa prendi?",
    "left": "Fermare il tempo",
    "right": "Viaggiare nel tempo"
  },
  {
    "question": "Qual è la cosa più crudele che hai mai fatto a un animale?",
    "left": "Racconto la crudeltà",
    "right": "Non ho mai fatto nulla di crudele agli animali"
  },
  {
    "question": "Se potessi salvare una persona o mille persone, cosa sceglieresti?",
    "left": "Salvare una persona speciale",
    "right": "Salvare mille persone"
  },
  {
    "question": "Preferiresti essere molto intelligente ma infelice o mediamente intelligente ma sempre felice?",
    "left": "Molto intelligente ma infelice",
    "right": "Mediamente intelligente ma felice"
  },
  {
    "question": "Se dovessi scegliere tra perdere tutti i tuoi soldi o perdere la tua creatività, cosa scegli?",
    "left": "Perdere tutti i soldi",
    "right": "Perdere la creatività"
  },
  {
    "question": "Qual è la cosa più vergognosa che hai mai fatto per gelosia?",
    "left": "Racconto la vergogna",
    "right": "Non ho mai fatto nulla per gelosia"
  },
  {
    "question": "Se potessi avere una conversazione con Dio, cosa gli chiederesti?",
    "left": "Il senso della vita",
    "right": "Perché esiste il male"
  },
  {
    "question": "Preferirsi essere molto famoso ma infelice o completamente ignoto ma felice?",
    "left": "Famoso ma infelice",
    "right": "Ignoto ma felice"
  },
  {
    "question": "Se dovessi scegliere tra perdere tutti i tuoi soldi o perdere la tua memoria, cosa scegli?",
    "left": "Perdere tutti i soldi",
    "right": "Perdere la memoria"
  },
  {
    "question": "Qual è la bugia più Elaborata che hai mai costruito per coprire una bugia?",
    "left": "Racconto la bugia a cascata",
    "right": "Non ho mai fatto bugie a cascata"
  },
  {
    "question": "Se potessi vivere in un mondo dove tutto è perfetto ma artificiale o in un mondo imperfetto ma naturale, cosa scegli?",
    "left": "Mondo perfetto ma artificiale",
    "right": "Mondo imperfetto ma naturale"
  },
  {
    "question": "Preferiresti essere ammirato per le tue capacità o amato per chi sei?",
    "left": "Ammirato per le capacità",
    "right": "Amato per chi sono"
  },
  {
    "question": "Se dovessi scegliere tra perdere tutti i tuoi soldi o perdere la tua identità, cosa scegli?",
    "left": "Perdere tutti i soldi",
    "right": "Perdere la mia identità"
  },
  {
    "question": "Qual è la cosa più coraggiosa che hai mai fatto per amore?",
    "left": "Racconto il coraggio",
    "right": "Non ho mai fatto nulla di coraggioso per amore"
  },
  {
    "question": "Se potessi avere una seconda possibilità con il tuo primo amore, la prenderesti?",
    "left": "Sì, la prenderei",
    "right": "No, il passato è passato"
  },
  {
    "question": "Preferiresti essere molto talentuoso in qualcosa che odii o mediocre in qualcosa che ami?",
    "left": "Talentuoso in qualcosa che odio",
    "right": "Mediocre in qualcosa che amo"
  },
  {
    "question": "Se dovessi scegliere tra avere sempre ragione o essere sempre perdonato, cosa prendi?",
    "left": "Avere sempre ragione",
    "right": "Essere sempre perdonato"
  },
  {
    "question": "Qual è la cosa più imbarazzante che hai mai detto a qualcuno che ti piaceva?",
    "left": "Racconto l'imbarazzo",
    "right": "Non ho mai detto nulla di imbarazzante"
  },
  {
    "question": "Se potessi cancellare una persona dalla tua vita ma guadagnarci qualcosa di importante, lo faresti?",
    "left": "Sì, lo farei",
    "right": "No, non cancellerei nessuno"
  },
  {
    "question": "Preferirsi essere il/la più bello/a del mondo ma per un giorno o mediamente bello/a per tutta la vita?",
    "left": "Più bello/a per un giorno",
    "right": "Mediamente bello/a per tutta la vita"
  }
];