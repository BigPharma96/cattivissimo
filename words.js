/* Cattivissimo Impostor: vocabolario e indizi.

   FORMATO (una parola per riga, si può modificare a mano)
     nouns                 italiano|inglese|francese|spagnolo:indizio,indizio,...
                           le righe con * sono indizi comuni a tutte le parole sotto
     animals, cities,      Nome @gruppo @gruppo: indizio, indizio, ...
     football, sports      @gruppo: definisce indizi condivisi da più parole
                           #it, #en, #fr, #es: parole usate solo con quella nazione
     dict                  traduzione degli indizi (italiano|inglese|francese|spagnolo)
                           un indizio assente da dict resta uguale in tutte le lingue
                           la riga ! elenca gli indizi mostrati solo a chi gioca in italiano
   Ogni parola deve avere almeno 15 indizi. */

var RAW = {
nouns: `
* casa, stanza, arredamento, famiglia, interno, muri, trasloco, comodità
casa|house|maison|casa:tetto,mutuo,indirizzo,chiave,giardino,affitto,nido,proprietario
porta|door|porte|puerta:maniglia,chiave,ingresso,serratura,campanello,legno,aprire,bussare
finestra|window|fenêtre|ventana:vetro,tenda,panorama,luce,balcone,aria,persiana,spiffero
tetto|roof|toit|tejado:tegola,camino,pioggia,soffitta,antenna,gatto,neve,altezza
muro|wall|mur|pared:mattone,vernice,quadro,chiodo,cemento,confine,Berlino,graffiti
pavimento|floor|sol|suelo:piastrella,tappeto,scopa,parquet,piede,marmo,lavare,polvere
scala|stairs|escalier|escalera:gradino,piano,salire,corrimano,ascensore,altezza,fatica,pompiere
cucina|kitchen|cuisine|cocina:forno,pentola,cena,fornello,cuoco,odore,ricetta,frigorifero
bagno|bathroom|salle de bain|baño:doccia,specchio,sapone,acqua,asciugamano,privacy,piastrella,rubinetto
camera|bedroom|chambre|dormitorio:letto,armadio,sonno,cuscino,notte,comodino,albergo,pigiama
salotto|living room|salon|salón:divano,televisione,ospite,tappeto,relax,poltrona,camino,conversazione
giardino|garden|jardin|jardín:erba,fiore,siepe,altalena,albero,annaffiare,nano,cancello
balcone|balcony|balcon|balcón:ringhiera,vaso,panorama,Giulietta,piano,stendino,fiore,sigaretta
garage|garage|garage|garaje:automobile,saracinesca,attrezzo,officina,bicicletta,olio,parcheggio,benzina
cantina|cellar|cave|sótano:vino,buio,umidità,botte,scala,topo,bottiglia,freddo
corridoio|hallway|couloir|pasillo:porta,lungo,passaggio,albergo,scuola,ospedale,attesa,tappeto
soffitto|ceiling|plafond|techo:lampadario,altezza,ragno,affresco,crepa,lampadina,ventilatore,bianco
ascensore|elevator|ascenseur|ascensor:pulsante,piano,grattacielo,silenzio imbarazzante,condominio,claustrofobia,salire,specchio
appartamento|apartment|appartement|apartamento:affitto,condominio,vicino,piano,coinquilino,ascensore,città,agenzia
camino|fireplace|cheminée|chimenea:fuoco,legna,cenere,Babbo Natale,fumo,inverno,calore,calza
cancello|gate|portail|verja:ferro,ingresso,giardino,chiave,villa,telecomando,cane,recinto
* casa, arredamento, falegname, legno, negozio, trasloco, comodità, soggiorno
tavolo|table|table|mesa:sedia,cena,tovaglia,quattro gambe,riunione,ping pong,ristorante,apparecchiare
sedia|chair|chaise|silla:quattro gambe,schienale,sedersi,tavolo,ufficio,scuola,musica,dondolo
letto|bed|lit|cama:sonno,cuscino,materasso,lenzuolo,sogno,pigrizia,notte,castello
divano|sofa|canapé|sofá:televisione,cuscino,relax,pigrizia,coperta,telecomando,popcorn,salotto
armadio|wardrobe|armoire|armario:vestito,gruccia,scheletro,anta,cassetto,ordine,naftalina,mostro
cassetto|drawer|tiroir|cajón:calzino,segreto,maniglia,scrivania,posata,sogno,disordine,ufficio
specchio|mirror|miroir|espejo:riflesso,vanità,Biancaneve,sfortuna,trucco,bagno,vampiro,vetro
lampada|lamp|lampe|lámpara:luce,genio,lampadina,buio,Aladino,comodino,interruttore,lettura
tappeto|carpet|tapis|alfombra:Persia,volare,polvere,Aladino,pavimento,rosso,aspirapolvere,yoga
cuscino|pillow|oreiller|almohada:piuma,sonno,battaglia,testa,letto,morbido,federa,divano
coperta|blanket|couverture|manta:freddo,lana,letto,inverno,Linus,divano,picnic,calore
materasso|mattress|matelas|colchón:molla,sonno,schiena,soldi nascosti,letto,morbido,acaro,rimbalzare
scrivania|desk|bureau|escritorio:computer,ufficio,compito,cassetto,penna,studio,sedia,capo
tenda|curtain|rideau|cortina:finestra,teatro,luce,privacy,sipario,doccia,stoffa,gatto
quadro|painting|tableau|cuadro:pittore,museo,cornice,chiodo,Monna Lisa,asta,ladro,colore
scaffale|shelf|étagère|estante:libro,polvere,supermercato,ordine,biblioteca,mensola,Svezia,vite
poltrona|armchair|fauteuil|sillón:nonno,relax,lettura,velluto,camino,cinema,potere,massaggio
vaso|vase|vase|jarrón:fiore,ceramica,acqua,fragile,Cina,terra,balcone,regalo
candela|candle|bougie|vela:cera,fiamma,compleanno,romantico,chiesa,blackout,torta,profumo
orologio|clock|horloge|reloj:ora,lancetta,Svizzera,ritardo,polso,sveglia,puntualità,pendolo
sveglia|alarm clock|réveil|despertador:mattina,suono,ritardo,odio,lunedì,sonno,rimandare,telefono
* casa, elettricità, cucina, bucato, spina, bolletta, garanzia, casalinga
frigorifero|fridge|réfrigérateur|frigorífico:freddo,latte,calamita,spuntino di notte,luce,yogurt,congelatore,avanzi
forno|oven|four|horno:pizza,torta,calore,teglia,pane,arrosto,Hansel e Gretel,temperatura
lavatrice|washing machine|machine à laver|lavadora:calzino,detersivo,centrifuga,oblò,macchia,bianco,rumore,acqua
doccia|shower|douche|ducha:acqua,shampoo,cantare,vapore,mattina,Psycho,vetro,sudore
vasca|bathtub|baignoire|bañera:schiuma,paperella,acqua,relax,Archimede,tappo,rubinetto,candela
rubinetto|tap|robinet|grifo:goccia,acqua,idraulico,caldo,lavandino,spreco,perdita,bere
sapone|soap|savon|jabón:schiuma,mano,pulito,Marsiglia,igiene,scivoloso,bolla,profumo
asciugamano|towel|serviette|toalla:bagnato,spiaggia,doccia,mare,pugile,albergo,morbido,mano
spazzolino|toothbrush|brosse à dents|cepillo de dientes:dente,dentista,dentifricio,setola,mattina,igiene,bicchiere,viaggio,doccia, valigia, sorriso
dentifricio|toothpaste|dentifrice|pasta de dientes:menta,dente,tubetto,dentista,alito,bianco,sorriso,schiuma
scopa|broom|balai|escoba:strega,polvere,volare,Harry Potter,pavimento,Befana,setola,paletta
secchio|bucket|seau|cubo:acqua,sabbia,manico,pozzo,vernice,spiaggia,lavare,mungere
spazzatura|trash|poubelle|basura:puzza,riciclo,sacco,camion,topo,bidone,plastica,avanzi
lampadina|light bulb|ampoule|bombilla:Edison,idea,luce,vetro,interruttore,filamento,buio,fumetto
interruttore|light switch|interrupteur|interruptor:luce,dito,muro,buio,accendere,pulsante,elettricista,clic
chiave|key|clé|llave:serratura,porta,portachiavi,ladro,automobile,segreto,mazzo,San Pietro
ombrello|umbrella|parapluie|paraguas:pioggia,vento,Mary Poppins,Londra,manico,dimenticare,cocktail,nuvola
ferro da stiro|iron|fer à repasser|plancha:vapore,camicia,piega,calore,asse,bruciatura,Monopoli,vestito
aspirapolvere|vacuum cleaner|aspirateur|aspiradora:polvere,rumore,tappeto,sacchetto,gatto,robot,filo,briciola
* cucina, cena, ristorante, apparecchiare, cuoco, lavastoviglie, pranzo, mangiare
piatto|plate|assiette|plato:ceramica,rompere,forchetta,Grecia,lavare,pasta,rotondo,porzione
bicchiere|glass|verre|vaso:vetro,acqua,brindisi,bere,sete,mezzo pieno,cristallo,bar
tazza|cup|tasse|taza:caffè,tè,manico,colazione,cappuccino,ufficio,ceramica,latte
bottiglia|bottle|bouteille|botella:vino,tappo,messaggio,mare,acqua,vetro,plastica,cantina
forchetta|fork|fourchette|tenedor:spaghetti,denti,posata,metallo,infilzare,Sirenetta,argento,tovagliolo
coltello|knife|couteau|cuchillo:lama,tagliare,bistecca,affilato,delitto,macellaio,Svizzera,pane
cucchiaio|spoon|cuillère|cuchara:zuppa,Uri Geller,minestra,gelato,posata,zucchero,neonato,misura
pentola|pot|casserole|olla:coperchio,pasta,arcobaleno,bollire,fornello,minestra,vapore,strega
padella|frying pan|poêle|sartén:uovo,friggere,Rapunzel,olio,antiaderente,bruciatura,frittata,manico
tovaglia|tablecloth|nappe|mantel:macchia,tavolo,quadretti,picnic,mago,stoffa,briciola,festa,ricamo, vino, domenica
tovagliolo|napkin|serviette de table|servilleta:bocca,macchia,carta,ginocchia,educazione,barba,piegare,cameriere
vassoio|tray|plateau|bandeja:cameriere,colazione a letto,mensa,equilibrio,aperitivo,aereo,argento,maggiordomo
* mangiare, cucina, supermercato, fame, tavola, gusto, spesa, calorie
pane|bread|pain|pan:forno,farina,panettiere,crosta,briciola,lievito,Gesù,baguette
pasta|pasta|pâtes|pasta:Italia,sugo,forchetta,pentola,carboidrato,al dente,Barilla,farina
riso|rice|riz|arroz:Cina,sushi,matrimonio,bacchette,risotto,Vercelli,mondina,chicco,bianco, acqua, India
pizza|pizza|pizza|pizza:Napoli,forno,mozzarella,cartone,sabato sera,rotondo,ananas,pomodoro
carne|meat|viande|carne:macellaio,bistecca,griglia,vegetariano,proteina,sangue,mucca,coltello
pesce|fish|poisson|pescado:mare,lisca,amo,venerdì,aprile,acquario,rete da pesca,sushi
pollo|chicken|poulet|pollo:arrosto,uovo,gallina,KFC,coscia,piuma,strada,patatina
uovo|egg|œuf|huevo:gallina,Pasqua,frittata,guscio,tuorlo,Colombo,sodo,carbonara
latte|milk|lait|leche:mucca,neonato,bianco,colazione,formaggio,calcio (minerale),gatto,cereali
formaggio|cheese|fromage|queso:topo,Francia,latte,buco,puzza,mucca,grattugia,fotografia
burro|butter|beurre|mantequilla:pane,marmellata,grasso,panetto,Parigi,latte,cornetto,sciogliere
olio|oil|huile|aceite:oliva,insalata,friggere,macchia,frantoio,Grecia,motore,bottiglia
sale|salt|sel|sal:mare,sfortuna,insalata,pressione,strada ghiacciata,pizzico,bianco,ferita
pepe|pepper|poivre|pimienta:starnuto,macinare,carbonara,spezia,nero,India,piccante,bistecca
zucchero|sugar|sucre|azúcar:dolce,caffè,diabete,canna,velo,zolletta,carie,torta
farina|flour|farine|harina:mulino,pane,pizza,bianco,grano,polvere,torta,panettiere
insalata|salad|salade|ensalada:dieta,verde,olio,lattuga,pomodoro,Caesar,lumaca,contorno
zuppa|soup|soupe|sopa:cucchiaio,calda,Andy Warhol,inverno,malattia,verdura,mosca,pentola
panino|sandwich|sandwich|bocadillo:prosciutto,picnic,maionese,pausa,scuola,McDonald's,pane,autogrill
prosciutto|ham|jambon|jamón:Parma,maiale,melone,affettato,crudo,panino,Spagna,osso
salsiccia|sausage|saucisse|salchicha:maiale,griglia,Germania,senape,hot dog,polenta,sagra,cane
patata|potato|pomme de terre|patata:friggere,terra,purè,sbucciare,Belgio,America,gnocchi,tubero
patatina|chip|chips|patata frita:sale,sacchetto,aperitivo,croccante,film,friggere,grasso,ketchup
salsa|sauce|sauce|salsa:ketchup,pomodoro,maionese,scarpetta,macchia,barbecue,cucchiaio,kebab
hamburger|hamburger|hamburger|hamburguesa:McDonald's,ketchup,America,patatina,grasso,panino,mucca,ciccione
minestra|broth|bouillon|caldo:cucchiaio,ospedale,nonna,inverno,verdura,calda,dado,influenza
spezia|spice|épice|especia:India,curry,Marco Polo,piccante,profumo,mercato,Dune,cannella
aglio|garlic|ail|ajo:vampiro,alito,spicchio,bruschetta,puzza,peperoncino,pesto,cipolla
* natura, mangiare, vitamina, mercato, salute, estate, fruttivendolo, dieta
frutta|fruit|fruit|fruta:albero,macedonia,succo,buccia,cesto,maturo,dessert,colore,colazione, giardino, banana, tropici
verdura|vegetable|légume|verdura:orto,minestra,bambino capriccioso,verde,vegetariano,contorno,contadino,fibra
mela|apple|pomme|manzana:Newton,Biancaneve,Eva,iPhone,Beatles,verme,medico,New York
pera|pear|poire|pera:formaggio,verde,albero,lampadina,Williams,succo,forma,autunno
banana|banana|banane|plátano:scimmia,buccia,giallo,scivolare,potassio,Andy Warhol,tropici,Minions
arancia|orange|orange|naranja:Sicilia,succo,inverno,vitamina C,Olanda,spicchio,raffreddore,carnevale
limone|lemon|citron|limón:acido,giallo,tè,Sorrento,pesce,smorfia,tequila,Beyoncé
fragola|strawberry|fraise|fresa:rosso,panna,primavera,Wimbledon,gelato,bosco,Beatles,marmellata
uva|grapes|raisin|uva:vino,vendemmia,grappolo,volpe,Capodanno,Bacco,settembre,chicco
ciliegia|cherry|cerise|cereza:rosso,torta,Giappone,coppia,nocciolo,giugno,slot machine,albero
pesca|peach|pêche|melocotón:nocciolo,succo,velluto,emoji,tè,Georgia,Super Mario,guancia
anguria|watermelon|pastèque|sandía:rosso,seme,Ferragosto,fetta,acqua,pesante,Messico,verde,spiaggia, coltello, luglio
ananas|pineapple|ananas|piña:pizza,Hawaii,SpongeBob,tropici,spina,giallo,cocktail,corona
pomodoro|tomato|tomate|tomate:rosso,sugo,pizza,ketchup,insalata,Napoli,teatro,tecnica di studio
carota|carrot|carotte|zanahoria:coniglio,arancione,vista,pupazzo di neve,bastone,cavallo,Bugs Bunny,radice
cipolla|onion|oignon|cebolla:lacrima,strato,alito,soffritto,Shrek,Tropea,affettare,zuppa
zucca|pumpkin|citrouille|calabaza:Halloween,Cenerentola,arancione,autunno,carrozza,Mantova,seme,tortelli
fungo|mushroom|champignon|seta:bosco,velenoso,autunno,Super Mario,porcino,Puffi,cappello,pioggia
oliva|olive|olive|aceituna:olio,Grecia,Martini,nocciolo,Ascoli,ramo,aperitivo,Popeye
fagiolo|bean|haricot|judía:Jack,Messico,gas,Bud Spencer,chili,legume,Mr. Bean,barattolo
mais|corn|maïs|maíz:popcorn,Messico,pannocchia,polenta,giallo,campo,spaventapasseri,gallina
noce|walnut|noix|nuez:guscio,scoiattolo,schiaccianoci,cervello,Natale,albero,torta,inverno
* dolce, golosità, festa, zucchero, bambino, dessert, dieta, colazione
torta|cake|gâteau|tarta:candela,compleanno,forno,panna,fetta,matrimonio,desiderio,ricetta
gelato|ice cream|glace|helado:cono,estate,freddo,cioccolato,coppetta,Italia,sciogliere,fidanzato lasciato
cioccolato|chocolate|chocolat|chocolate:cacao,Svizzera,Pasqua,Willy Wonka,San Valentino,nero,brufolo,Perugia
biscotto|cookie|biscuit|galleta:latte,nonna,Babbo Natale,briciola,scatola,forno,tè,mostro blu
caramella|candy|bonbon|caramelo:Halloween,carie,carta,sconosciuto,gomma,dentista,Hansel e Gretel,tosse
marmellata|jam|confiture|mermelada:pane,barattolo,fragola,burro,Paddington,crostata,appiccicoso,nonna,colazione, pentola, orso
miele|honey|miel|miel:ape,orso,Winnie the Pooh,tosse,giallo,barattolo,luna,alveare
panna|cream|crème|nata:fragola,montare,torta,bianco,caffè,tortellini,latte,spray,mucca, gelato, spruzzo
budino|pudding|pudding|pudin:tremare,cucchiaio,cioccolato,vaniglia,ospedale,Inghilterra,stampo,morbido
cornetto|croissant|croissant|cruasán:Francia,burro,bar,cappuccino,luna,crema,mattina,sfoglia
* bere, bar, sete, bicchiere, bottiglia, cameriere, liquido, frigorifero
acqua|water|eau|agua:mare,H2O,fiume,rubinetto,deserto,vita,ghiaccio,trasparente
vino|wine|vin|vino:uva,Francia,rosso,cantina,ubriaco,Bacco,sommelier,Gesù
birra|beer|bière|cerveza:schiuma,Germania,luppolo,Homer Simpson,pub,ubriaco,Oktoberfest,partita
caffè|coffee|café|café:mattina,tazza,Napoli,zucchero,George Clooney,insonnia,nero,Brasile
tè|tea|thé|té:Inghilterra,limone,Cina,bustina,cinque del pomeriggio,biscotto,Cappellaio Matto,tazza
succo|juice|jus|zumo:arancia,cannuccia,frutta,colazione,vitamina,bambino,spremere,mela
alcol|alcohol|alcool|alcohol:ubriaco,discoteca,patente,vino,disinfettante,festa,vodka,proibizionismo
cocktail|cocktail|cocktail|cóctel:James Bond,ombrello,aperitivo,shaker,ghiaccio,spiaggia,oliva,mojito
ghiaccio|ice|glace|hielo:freddo,scivolare,pattino,Titanic,polo,inverno,pinguino,sciogliere
colazione|breakfast|petit déjeuner|desayuno:mattina,cornetto,caffè,cereali,Tiffany,albergo,latte,sveglia
pranzo|lunch|déjeuner|almuerzo:mezzogiorno,domenica,nonna,mensa,pausa,tavola,panino,ufficio
cena|dinner|dîner|cena:sera,ristorante,appuntamento,Leonardo da Vinci,candela,delitto,tavola,ospite
fame|hunger|faim|hambre:stomaco,lupo,digiuno,brontolare,Africa,spuntino,frigorifero,povertà
sete|thirst|soif|sed:deserto,acqua,sale,estate,vampiro,sport,cammello,gola
ricetta|recipe|recette|receta:nonna,ingrediente,libro,medico,segreto,dose,farmacia,televisione
* corpo, anatomia, medico, pelle, scheletro, persona, malattia, massaggio
testa|head|tête|cabeza:cappello,cervello,collo,ghigliottina,capelli,mal di testa,moneta,calcio (sport)
faccia|face|visage|cara:trucco,sorriso,maschera,ruga,schiaffo,specchio,espressione,Facebook
occhio|eye|œil|ojo:lacrima,occhiali,vista,pirata,ciclope,blu,ciglia,Sauron
naso|nose|nez|nariz:Pinocchio,odore,raffreddore,fazzoletto,pagliaccio,Cleopatra,dito,starnuto
bocca|mouth|bouche|boca:bacio,dente,lingua,rossetto,parlare,Roma,dentista,Rolling Stones
orecchio|ear|oreille|oreja:Van Gogh,suono,orecchino,Dumbo,elfo,cerume,cuffia,sordo
dente|tooth|dent|diente:dentista,topolino,carie,vampiro,squalo,sorriso,dentifricio,latte
lingua|tongue|langue|lengua:Einstein,gelato,parlare,serpente,Rolling Stones,straniero,bacio,gusto
capelli|hair|cheveux|pelo:parrucchiere,Rapunzel,shampoo,calvo,pettine,biondo,Sansone,forbici
barba|beard|barbe|barba:rasoio,Babbo Natale,hipster,uomo,mento,Garibaldi,pirata,saggio
baffi|mustache|moustache|bigote:Super Mario,gatto,Dalí,Freddie Mercury,latte,Hercule Poirot,poliziotto,Messico
collo|neck|cou|cuello:giraffa,vampiro,collana,cravatta,sciarpa,camicia,bottiglia,torcicollo
spalla|shoulder|épaule|hombro:zaino,pappagallo,piangere,nuoto,braccio,comico,alzata,massaggio
braccio|arm|bras|brazo:muscolo,abbraccio,tatuaggio,gomito,Popeye,vaccino,Venere di Milo,ferro
mano|hand|main|mano:dito,guanto,anello,saluto,Maradona,matrimonio,carta,applauso
dito|finger|doigt|dedo:anello,E.T.,unghia,impronta,puntare,pianoforte,dieci,naso
unghia|nail|ongle|uña:smalto,mordere,lima,gatto,dito,nervosismo,estetista,lavagna,strega, chitarra, colla
petto|chest|poitrine|pecho:gorilla,cuore,palestra,pollo,respiro,coraggio,depilazione,tosse
schiena|back|dos|espalda:zaino,dolore,Notre-Dame,materasso,letto,pugnale,tatuaggio,peso
pancia|belly|ventre|barriga:birra,gravidanza,Buddha,fame,farfalla,ombelico,Babbo Natale,digestione
gamba|leg|jambe|pierna:pirata,calcio (sport),gonna,ginocchio,correre,tavolo,sci,ballerina
ginocchio|knee|genou|rodilla:proposta di matrimonio,menisco,caduta,preghiera,cerotto,gamba,calciatore,cavaliere
piede|foot|pied|pie:scarpa,Cenerentola,Italia,calzino,puzza,Achille,sabbia,solletico
cuore|heart|cœur|corazón:amore,San Valentino,infarto,battito,Cupido,sangue,carta,ritmo
sangue|blood|sang|sangre:vampiro,rosso,ferita,vena,donatore,zanzara,delitto,cuore
cervello|brain|cerveau|cerebro:intelligenza,zombie,pensiero,Einstein,cranio,memoria,noce,Alzheimer
osso|bone|os|hueso:cane,scheletro,frattura,gesso,dinosauro,brodo,calcio (minerale),pirata
pelle|skin|peau|piel:tatuaggio,sole,crema,brufolo,serpente,ruga,giacca,abbronzatura
muscolo|muscle|muscle|músculo:palestra,Hulk,proteina,crampo,forza,Schwarzenegger,braccio,stretching
stomaco|stomach|estomac|estómago:fame,digestione,farfalla,acido,nausea,cibo,balena,ulcera
voce|voice|voix|voz:cantante,microfono,urlo,Sirenetta,telefono,coro,Siri,mal di gola
corpo|body|corps|cuerpo:anima,spiaggia,morto,atleta,nudo,museo di cera,donna,salute
sorriso|smile|sourire|sonrisa:felicità,dente,Monna Lisa,emoji,fotografia,dentista,Joker,labbra
lacrima|tear|larme|lágrima:pianto,occhio,cipolla,tristezza,film,coccodrillo,fazzoletto,gioia
labbra|lips|lèvres|labios:bacio,rossetto,bocca,silicone,balsamo,fischio,Angelina Jolie,rosso
tatuaggio|tattoo|tatouage|tatuaje:ago,inchiostro,marinaio,per sempre,pelle,prigione,delfino,rockstar
* persona, famiglia, casa, amore, albero genealogico, Natale, cognome, parente
famiglia|family|famille|familia:domenica,mafia,litigio,cognome,pranzo,Simpson,eredità,album,amore, foto di gruppo, divano, mafia, vacanza, cane
madre|mother|mère|madre:gravidanza,Freud,maggio,Teresa di Calcutta,neonato,cucina,Bohemian Rhapsody,abbraccio
padre|father|père|padre:Darth Vader,barba,cravatta,Dio,automobile,autorità,Pinocchio,figlio
figlio|son|fils|hijo:erede,scuola,gravidanza,Gesù,capriccio,paghetta,neonato,Simba
figlia|daughter|fille|hija:principessa,bambola,gelosia,matrimonio,erede,trecce,adolescente,Elsa
fratello|brother|frère|hermano:Super Mario,litigio,gemello,Caino,Wright,camera,Grande Fratello,gioco
sorella|sister|sœur|hermana:Cenerentola,suora,vestito prestato,gemello,litigio,Kardashian,camera,segreto
nonno|grandfather|grand-père|abuelo:Heidi,pensione,guerra,cantiere,bastone,racconto,poltrona,dentiera
nonna|grandmother|grand-mère|abuela:lupo,uncinetto,ricetta,Cappuccetto Rosso,occhiali,pranzo,rughe,paghetta
marito|husband|mari|marido:anello,divano,suocera,partita,altare,tradimento,calzino,divorzio
moglie|wife|épouse|esposa:anello,altare,anniversario,Barbablù,suocera,divorzio,cognome,Enrico VIII
zio|uncle|oncle|tío:Paperone,America,cugino,barzelletta,mancia,Sam,Fester,Vanja
cugino|cousin|cousin|primo:zio,vacanza,estate,gioco,matrimonio,Hazzard,nonna,coetaneo
neonato|newborn|nouveau-né|recién nacido:pannolino,pianto,cicogna,biberon,ospedale,latte,notte insonne,culla
gemello|twin|jumeau|gemelo:uguale,zodiaco,Romolo,Shining,scambio,camicia,DNA,due
fidanzato|boyfriend|petit ami|novio:bacio,San Valentino,gelosia,anello,Barbie,appuntamento,messaggio,amore
matrimonio|wedding|mariage|boda:anello,riso,sposa,chiesa,torta,abito bianco,testimone,confetto
divorzio|divorce|divorce|divorcio:avvocato,Enrico VIII,litigio,tribunale,alimenti,casa,firma,tradimento
* persona, vita, società, nome, età, incontro, gente, carattere
uomo|man|homme|hombre:barba,Adamo,cravatta,Marte,Vitruvio,luna,genere,muscolo
donna|woman|femme|mujer:Eva,mimosa,Venere,tacco,gonna,genere,otto marzo,Wonder Woman
bambino|child|enfant|niño:gioco,scuola,capriccio,Peter Pan,caramella,disegno,parco,innocenza
ragazzo|boy|garçon|chico:adolescente,pallone,brufolo,scuola,skateboard,motorino,Harry Potter,gioventù
ragazza|girl|fille|chica:trucco,adolescente,vestito,orecchino di perla,scuola,cotta,Ipanema,gioventù
amico|friend|ami|amigo:segreto,fiducia,cane,birra,serie TV,Facebook,scuola,abbraccio
nemico|enemy|ennemi|enemigo:guerra,odio,battaglia,Joker,Risiko,vendetta,spia,rivale
vicino|neighbor|voisin|vecino:rumore,zucchero in prestito,siepe,Totoro,condominio,litigio,pianerottolo,Flanders
ospite|guest|invité|invitado:cena,divano,pesce dopo tre giorni,albergo,talk show,regalo,campanello,Lumière
straniero|foreigner|étranger|extranjero:passaporto,lingua,frontiera,accento,viaggio,Camus,visto,turista
turista|tourist|touriste|turista:fotografia,mappa,sandali con calzini,Venezia,guida,souvenir,vacanza,coda
cittadino|citizen|citoyen|ciudadano:voto,diritto,tasse,Rivoluzione francese,passaporto,Orson Welles,città,legge
capo|boss|patron|jefe:ufficio,ordine,videogioco,stipendio,mafia,licenziamento,riunione,tribù
collega|colleague|collègue|compañero:ufficio,pausa caffè,riunione,pettegolezzo,stampante,Fantozzi,email,Natale aziendale,computer, amico, scherzo, aperitivo
vittima|victim|victime|víctima:delitto,processo,ladro,detective,sangue,bullo,truffa,gesso a terra
genio|genius|génie|genio:Einstein,Aladino,lampada,tre desideri,Leonardo da Vinci,intelligenza,scacchi,invenzione
eroe|hero|héros|héroe:mantello,Ercole,coraggio,medaglia,Superman,salvataggio,fumetto,monumento
gigante|giant|géant|gigante:Golia,Gulliver,alto,fagiolo,Hagrid,GGG,scarpa,basket
nano|dwarf|nain|enano:Biancaneve,sette,giardino,miniera,Gimli,barba,basso,Brontolo
re|king|roi|rey:corona,trono,scacchi,castello,Artù,Simba,sciabola,carta
regina|queen|reine|reina:corona,Elisabetta,ape,scacchi,Freddie Mercury,cuore,Cleopatra,Biancaneve
principe|prince|prince|príncipe:azzurro,rospo,William,Machiavelli,cavallo,bacio,Cenerentola,volpe
principessa|princess|princesse|princesa:Disney,pisello,torre,castello,rosa,drago,Diana,Leia
cavaliere|knight|chevalier|caballero:armatura,spada,Artù,drago,Zodiaco,Batman,torneo,scacchi
pirata|pirate|pirate|pirata:Johnny Depp,tesoro,benda,pappagallo,uncino,rum,bandiera,galeone
ladro|thief|voleur|ladrón:Lupin,banca,notte,passamontagna,polizia,gioielli,Robin Hood,Ali Babà
assassino|murderer|assassin|asesino:coltello,maggiordomo,prigione,delitto,Agatha Christie,film horror,seriale,impronta
* lavoro, stipendio, professione, contratto, esperienza, divisa, colloquio, orario
medico|doctor|médecin|médico:camice,ospedale,ricetta,stetoscopio,Dr. House,mela,malattia,sala d'attesa
infermiere|nurse|infirmier|enfermero:siringa,ospedale,cerotto,camice,notte,Joker,termometro,paziente
dentista|dentist|dentiste|dentista:trapano,carie,paura,sorriso,poltrona,anestesia,spazzolino,Nemo
avvocato|lawyer|avocat|abogado:tribunale,toga,giudice,divorzio,legge,Saul Goodman,parcella,difesa
giudice|judge|juge|juez:martelletto,sentenza,toga,tribunale,legge,X Factor,imparziale,Dredd
poliziotto|police officer|policier|policía:manette,ciambella,pistola,sirena,multa,ladro,distintivo,CHiPs
pompiere|firefighter|pompier|bombero:fuoco,scala,gatto sull'albero,calendario,sirena,camion,elmetto,idrante
soldato|soldier|soldat|soldado:guerra,fucile,elmetto,Ryan,trincea,marcia,piombo,mimetica
insegnante|teacher|enseignant|profesor:scuola,lavagna,voto,compito,interrogazione,gesso,L'attimo fuggente,vacanza estiva
studente|student|étudiant|estudiante:esame,università,zaino,fuori sede,pasta al tonno,libro,Erasmus,tesi
cuoco|cook|cuisinier|cocinero:cappello,padella,Ratatouille,MasterChef,stella Michelin,coltello,ricetta,sale
cameriere|waiter|serveur|camarero:vassoio,mancia,ordinazione,ristorante,conto,papillon,mosca nella zuppa,taccuino
barista|bartender|barman|barman:cocktail,caffè,bancone,shaker,pub,ubriaco,confidenze,mancia
contadino|farmer|fermier|granjero:trattore,campo,mucca,forcone,stivale,alba,raccolto,scarpe grosse cervello fino
operaio|worker|ouvrier|obrero:fabbrica,casco,sciopero,turno,tuta,sindacato,Charlie Chaplin,cantiere
muratore|bricklayer|maçon|albañil:mattone,cemento,cantiere,casco,cazzuola,tre porcellini,fischio,canottiera
idraulico|plumber|plombier|fontanero:Super Mario,tubo,rubinetto,perdita,chiave inglese,bagno,introvabile,sifone
elettricista|electrician|électricien|electricista:filo,scossa,lampadina,cortocircuito,interruttore,cacciavite,presa,nastro isolante
meccanico|mechanic|mécanicien|mecánico:motore,olio,officina,automobile,chiave inglese,conto salato,Formula 1,calendario
autista|driver|chauffeur|conductor:volante,autobus,limousine,patente,Lady Diana,Taxi Driver,strada,non parlare
pilota|pilot|pilote|piloto:aereo,Top Gun,casco,occhiali da sole,turbolenza,cielo,Formula 1,annuncio
marinaio|sailor|marin|marinero:mare,nodo,Popeye,ancora,porto,tatuaggio,una donna in ogni porto,Sindbad
pescatore|fisherman|pêcheur|pescador:rete da pesca,amo,barca,pazienza,San Pietro,verme,stivale,alba
cacciatore|hunter|chasseur|cazador:fucile,Bambi,cane,Cappuccetto Rosso,preda,bosco,trofeo,cinghiale
macellaio|butcher|boucher|carnicero:carne,coltello,grembiule,sangue,bistecca,mucca,gancio,vegano
panettiere|baker|boulanger|panadero:pane,notte,farina,forno,lievito,baguette,alba,profumo
parrucchiere|hairdresser|coiffeur|peluquero:forbici,capelli,pettegolezzo,shampoo,specchio,phon,rivista,tinta
sarto|tailor|tailleur|sastre:ago,filo,abito,metro,imperatore nudo,sette in un colpo,stoffa,su misura
giardiniere|gardener|jardinier|jardinero:rosa,cesoie,siepe,erba,annaffiare,innaffiatoio,Edward mani di forbice,guanto
giornalista|journalist|journaliste|periodista:notizia,intervista,Tintin,Clark Kent,scoop,microfono,fonte,edicola
scrittore|writer|écrivain|escritor:libro,penna,Shining,blocco,romanzo,Nobel,macchina da scrivere,editore
poeta|poet|poète|poeta:Dante,rima,Leopardi,amore,malinconia,alloro,verso,estinto
pittore|painter|peintre|pintor:tela,Picasso,pennello,modella,tavolozza,Van Gogh,imbianchino,basco
fotografo|photographer|photographe|fotógrafo:flash,matrimonio,modella,obiettivo,paparazzo,cheese,treppiede,rullino
attore|actor|acteur|actor:Hollywood,Oscar,copione,teatro,Leonardo DiCaprio,red carpet,controfigura,maschera
cantante|singer|chanteur|cantante:microfono,Sanremo,concerto,Adele,doccia,playback,karaoke,palco
ballerina|dancer|danseuse|bailarina:tutù,punte,cigno,Carla Fracci,scarpe,Degas,Billy Elliot,carillon
musicista|musician|musicien|músico:strumento,orchestra,Mozart,spartito,concerto,squattrinato,orecchio assoluto,strada
scienziato|scientist|scientifique|científico:laboratorio,Einstein,esperimento,camice,microscopio,pazzo,Nobel,Frankenstein
ingegnere|engineer|ingénieur|ingeniero:ponte,calcolo,Politecnico,progetto,Wolowitz,casco,matematica,Fantozzi,motore, architetto, numero, occhiali
architetto|architect|architecte|arquitecto:progetto,Gaudí,Renzo Piano,occhiali tondi,nero,edificio,matita,plastico
segretaria|secretary|secrétaire|secretaria:telefono,agenda,capo,appuntamento,tastiera,Bond,ufficio,tailleur
postino|postman|facteur|cartero:lettera,cane,Troisi,bicicletta,suona due volte,pacco,campanello,Neruda
commesso|shop assistant|vendeur|dependiente:negozio,cassa,cliente,sconto,taglia,scaffale,posso aiutarla,saldi
prete|priest|prêtre|sacerdote:chiesa,messa,confessione,Don Matteo,tonaca,campana,esorcismo,celibato
suora|nun|religieuse|monja:convento,velo,Sister Act,preghiera,scuola,Teresa di Calcutta,Lourdes,rosario
papa|pope|pape|papa:Vaticano,bianco,fumata,San Pietro,Francesco,conclave,Avignone,balcone
presidente|president|président|presidente:Casa Bianca,elezione,Lincoln,discorso,bandiera,Quirinale,scorta,mandato
ministro|minister|ministre|ministro:governo,auto blu,parlamento,scandalo,dimissioni,Silly Walks,poltrona,economia
politico|politician|homme politique|político:elezione,promessa,bugia,comizio,partito,talk show,corruzione,stretta di mano
sindaco|mayor|maire|alcalde:città,fascia,matrimonio,elezione,buca per strada,Peppone,municipio,multa
spia|spy|espion|espía:James Bond,segreto,Guerra Fredda,microfono nascosto,KGB,travestimento,binocolo,Mata Hari
detective|detective|détective|detective:Sherlock Holmes,lente,delitto,Poirot,impermeabile,indizio,Conan,pipa
astronauta|astronaut|astronaute|astronauta:luna,razzo,Armstrong,tuta,Houston,casco,gravità,Samantha Cristoforetti
mago|magician|magicien|mago:coniglio,cilindro,bacchetta,Houdini,trucco,Merlino,carta,sparire
pagliaccio|clown|clown|payaso:circo,naso rosso,IT,parrucca,palloncino,Joker,torta in faccia,Leoncavallo
modella|model|mannequin|modelo:passerella,dieta,Naomi Campbell,rivista,Milano,tacco,alta,fotografo
allenatore|coach|entraîneur|entrenador:panchina,tattica,spogliatoio,fischietto,Mourinho,lavagna,esonero,Pokémon
arbitro|referee|arbitre|árbitro:fischietto,cartellino,VAR,insulti,rigore,cornuto,Collina,monetina
calciatore|footballer|footballeur|futbolista:pallone,velina,milioni,tatuaggio,gol,figurina,scarpini,simulazione,maglia, stadio, Ferrari
tassista|taxi driver|chauffeur de taxi|taxista:tassametro,aeroporto,New York,giallo,De Niro,traffico,chiacchiera,mancia
veterinario|vet|vétérinaire|veterinario:cane,gatto,vaccino,collare elisabettiano,gabbia,animale,Dr. Dolittle,zecca
farmacista|pharmacist|pharmacien|farmacéutico:ricetta,pillola,croce verde,camice,sciroppo,Breaking Bad,cerotto,laboratorio
bibliotecario|librarian|bibliothécaire|bibliotecario:silenzio,libro,occhiali,scaffale,prestito,La Mummia,catalogo,polvere
bagnino|lifeguard|maître-nageur|socorrista:Baywatch,spiaggia,fischietto,abbronzatura,salvagente,Rimini,annegare,costume rosso
* vestirsi, moda, armadio, negozio, stoffa, taglia, stile, Milano
vestito|dress|robe|vestido:donna,festa,gruccia,Marilyn Monroe,sartoria,estate,cerniera,elegante
camicia|shirt|chemise|camisa:bottone,colletto,cravatta,ufficio,ferro da stiro,manica,hawaiana,forza
maglietta|T-shirt|t-shirt|camiseta:cotone,estate,concerto,stampa,bagnata,scollo,calcio (sport),lavatrice
maglione|sweater|pull|jersey:lana,inverno,Natale,nonna,pizzicare,collo alto,Norvegia,infeltrito
pantaloni|trousers|pantalon|pantalones:gamba,tasca,cintura,cerniera,jeans,piega,Obelix,uomo
jeans|jeans|jean|vaqueros:Levi's,strappo,blu,cowboy,Genova,tasca,America,denim
gonna|skirt|jupe|falda:Scozia,vento,gamba,minigonna,hula,scuola,pieghe,flamenco
giacca|jacket|veste|chaqueta:cravatta,pelle,bottone,ufficio,tasca,Fonzie,gruccia,Michael Jackson
cappotto|coat|manteau|abrigo:inverno,lana,freddo,attaccapanni,Matrix,Gogol,lungo,bottone
cappello|hat|chapeau|sombrero:testa,cilindro,sole,Indiana Jones,cowboy,Magritte,mago,vento
sciarpa|scarf|écharpe|bufanda:collo,tifoso,lana,freddo,Harry Potter,uncinetto,stadio,Isadora Duncan
guanto|glove|gant|guante:mano,portiere (sport),freddo,pugile,ladro,O.J. Simpson,chirurgo,sfida a duello
scarpa|shoe|chaussure|zapato:Cenerentola,laccio,tacco,piede,numero,suola,vetrina,Sex and the City
stivale|boot|botte|bota:Italia,gatto,cowboy,pioggia,pelle,militare,fango,neve
calzino|sock|chaussette|calcetín:spaiato,buco,lavatrice,piede,Dobby,sandali,puzza,Befana
cravatta|tie|cravate|corbata:nodo,ufficio,festa del papà,camicia,Fantozzi,colloquio,seta,mafia
cintura|belt|ceinture|cinturón:pantaloni,karate,buco,fibbia,Orione,sicurezza,castità,cuoio
borsa|handbag|sac à main|bolso:rossetto,Louis Vuitton,donna,disordine,Mary Poppins,tracolla,scippo,pelle
zaino|backpack|sac à dos|mochila:scuola,montagna,spalla,libro,Interrail,cerniera,merenda,Invicta
portafoglio|wallet|portefeuille|cartera:soldi,tasca,ladro,carta di credito,pelle,vuoto,documento,compleanno
occhiali|glasses|lunettes|gafas:occhio,lente,Harry Potter,vista,ottico,Clark Kent,sole,secchione
anello|ring|bague|anillo:Frodo,dito,matrimonio,diamante,Saturno,proposta,oro,Gollum
collana|necklace|collier|collar:perla,collo,oro,Titanic,Hawaii,gioielli,rapper,macaroni
orecchino|earring|boucle d'oreille|pendiente:buco,Vermeer,orecchio,pirata,perla,perduto,oro,cerchio
costume da bagno|swimsuit|maillot de bain|bañador:mare,piscina,bikini,estate,Borat,prova,crema solare,bagnino
pigiama|pyjamas|pyjama|pijama:letto,sonno,righe,party,domenica,lockdown,ospedale,flanella
mutande|underpants|slip|calzoncillos:elastico,Superman,intimità,Calvin Klein,Capodanno,cassetto,rosso,buco
reggiseno|bra|soutien-gorge|sujetador:pizzo,gancio,Madonna,seno,femminismo,Friends,coppa,elastico
bottone|button|bouton|botón:asola,ago,camicia,Coraline,merceria,perduto,Benjamin,rotondo
tasca|pocket|poche|bolsillo:mano,chiave,buco,jeans,canguro,moneta,Doraemon,fazzoletto
tacco|heel|talon|tacón:altezza,donna,Louboutin,Puglia,dolore,sampietrini,rumore,spillo
uniforme|uniform|uniforme|uniforme:militare,scuola,polizia,bottoni dorati,Giappone,ordine,hostess,gradi
trucco|makeup|maquillage|maquillaje:rossetto,specchio,mascara,pagliaccio,Kiss,youtuber,ragazza,struccante
rossetto|lipstick|rouge à lèvres|pintalabios:labbra,bacio,rosso,specchio,colletto della camicia,Chanel,macchia,donna
profumo|perfume|parfum|perfume:Chanel,naso,fiore,Francia,regalo,spruzzo,Süskind,polso
* città, strada, edificio, gente, rumore, mappa, quartiere, centro
città|city|ville|ciudad:traffico,sindaco,metropolitana,grattacielo,smog,Gotham,Batman,abitante
strada|street|rue|calle:asfalto,traffico,semaforo,buca,Kerouac,marciapiede,Roma,indirizzo
piazza|square|place|plaza:fontana,mercato,piccione,Navona,campanile,comizio,San Marco,monumento
ponte|bridge|pont|puente:fiume,Londra,Avignone,Brooklyn,Rialto,troll,lucchetto,ingegnere
parco|park|parc|parque:altalena,panchina,Jurassic,cane,jogging,anatra,New York,picnic
marciapiede|sidewalk|trottoir|acera:pedone,cacca di cane,strada,gradino,Hollywood,bordo,passeggiata,parcheggio abusivo
semaforo|traffic light|feu tricolore|semáforo:rosso,verde,incrocio,attesa,multa,lavavetri,giallo,automobile
incrocio|crossroads|carrefour|cruce:semaforo,precedenza,diavolo,stop,incidente,quattro,scelta,vigile
palazzo|building|immeuble|edificio:piano,ascensore,portinaio,facciata,condominio,architetto,cemento,altezza
grattacielo|skyscraper|gratte-ciel|rascacielos:New York,King Kong,Dubai,vertigini,ascensore,vetro,Spider-Man,altezza
torre|tower|tour|torre:Pisa,Eiffel,Rapunzel,scacchi,Babele,Sauron,castello,due
castello|castle|château|castillo:re,fossato,Dracula,sabbia,Disney,Kafka,Loira,fantasma
chiesa|church|église|iglesia:prete,campana,matrimonio,messa,altare,domenica,croce,silenzio
cimitero|cemetery|cimetière|cementerio:tomba,fiore,novembre,zombie,silenzio,croce,fantasma,Père-Lachaise
museo|museum|musée|museo:Louvre,quadro,dinosauro,guida,noia,gita scolastica,statua,custode
teatro|theater|théâtre|teatro:sipario,palco,Shakespeare,attore,applauso,opera,maschera,Fantasma dell'Opera
cinema|cinema|cinéma|cine:popcorn,film,buio,Hollywood,biglietto,Tarantino,primo bacio,schermo
biblioteca|library|bibliothèque|biblioteca:silenzio,libro,Alessandria,studio,scaffale,prestito,tessera,Borges
scuola|school|école|escuela:campanella,compito,lavagna,Hogwarts,zaino,insegnante,settembre,ricreazione
università|university|université|universidad:laurea,esame,Harvard,Bologna,studente,aula,tesi,fuori corso
ospedale|hospital|hôpital|hospital:medico,ambulanza,Grey's Anatomy,flebo,visita,corsia,operazione,neonato
farmacia|pharmacy|pharmacie|farmacia:croce verde,aspirina,ricetta,cerotto,turno,preservativo,sciroppo,medicina
banca|bank|banque|banco:soldi,rapina,cassaforte,mutuo,La casa di carta,sportello,conto,Svizzera
ufficio postale|post office|bureau de poste|oficina de correos:lettera,coda,francobollo,pensione,numeretto,pacco,raccomandata,giallo
negozio|shop|magasin|tienda:vetrina,saldi,cassa,commesso,orario,insegna,sacchetto,scontrino,camerino, regalo, furto
supermercato|supermarket|supermarché|supermercado:carrello,cassa,sconto,scaffale,lista della spesa,codice a barre,coda,surgelato
mercato|market|marché|mercado:bancarella,frutta,sabato,contrattare,pesce,urlo,Porta Portese,borsa valori
ristorante|restaurant|restaurant|restaurante:cameriere,menù,prenotazione,conto,mancia,stella Michelin,appuntamento,Gordon Ramsay
bar|café|café|bar:caffè,cornetto,bancone,aperitivo,Friends,anziani a carte,giornale,barista
albergo|hotel|hôtel|hotel:reception,valigia,Shining,stella,Monopoli,chiave,colazione,Budapest
stazione|train station|gare|estación:treno,binario,ritardo,valigia,Termini,tabellone,Hogwarts,addio,orologio, bacio, metropolitana
aeroporto|airport|aéroport|aeropuerto:aereo,passaporto,duty free,valigia,Tom Hanks,ritardo,metal detector,gate
porto|harbor|port|puerto:nave,mare,Genova,gru,marinaio,container,faro,Marsiglia
fabbrica|factory|usine|fábrica:operaio,fumo,Willy Wonka,catena di montaggio,sciopero,macchina,rumore,turno
ufficio|office|bureau|oficina:scrivania,computer,riunione,Fantozzi,stampante,pausa caffè,capo,badge
prigione|prison|prison|prisión:sbarre,Alcatraz,ladro,evasione,Monopoli,ora d'aria,saponetta,lima nella torta
tribunale|court|tribunal|tribunal:giudice,toga,avvocato,testimone,processo,martelletto,sentenza,Forum
fattoria|farm|ferme|granja:mucca,Orwell,contadino,gallina,ia ia oh,uovo,trattore,letame
stadio|stadium|stade|estadio:tifoso,pallone,San Siro,concerto,coro,curva,domenica,riflettori
palestra|gym|salle de sport|gimnasio:muscolo,peso,sudore,abbonamento,gennaio,proteina,specchio,Rocky
piscina|swimming pool|piscine|piscina:cloro,cuffia,trampolino,estate,Phelps,bagnino,ricchi,pipì
discoteca|nightclub|boîte de nuit|discoteca:ballare,buttafuori,Travolta,luci,Ibiza,sabato sera,alcol,DJ
zoo|zoo|zoo|zoo:gabbia,leone,Madagascar,scimmia,elefante,gita scolastica,noccioline,Berlino
circo|circus|cirque|circo:pagliaccio,tendone,leone,acrobata,Moira Orfei,trapezio,domatore,Dumbo
fontana|fountain|fontaine|fuente:Trevi,moneta,acqua,Anita Ekberg,piccione,Bernini,piazza,desiderio
statua|statue|statue|estatua:marmo,David,Libertà,piccione,Medusa,scultore,museo,immobile
monumento|monument|monument|monumento:turista,storia,Colosseo,fotografia,piazza,cartolina,eroe,visita
faro|lighthouse|phare|faro:luce,mare,scogli,nave,Virginia Woolf,isolamento,Alessandria,tempesta
villaggio|village|village|pueblo:campagna,piccolo,Puffi,Asterix,campanile,pettegolezzo,turistico,tribù
campagna|countryside|campagne|campo:trattore,verde,contadino,silenzio,mucca,topo,letame,weekend
quartiere|neighborhood|quartier|barrio:Spider-Man,Bronx,vicino,Latino,panettiere,periferia,parrocchia,confine
ambasciata|embassy|ambassade|embajada:bandiera,visto,Assange,diplomatico,passaporto,straniero,Ferrero Rocher,spia
* viaggio, trasporto, motore, strada, velocità, partenza, passeggero, biglietto
automobile|car|voiture|coche:volante,Ferrari,benzina,patente,traffico,ruota,Cars,parcheggio
bicicletta|bicycle|vélo|bicicleta:pedale,catena,casco,Olanda,E.T.,Giro d'Italia,due ruote,campanello
moto|motorcycle|moto|moto:casco,Valentino Rossi,Harley-Davidson,vento,due ruote,pelle,impennata,Ducati
autobus|bus|bus|autobús:fermata,autista,Speed,controllore,sudore,abbonamento,scuola,ritardo
treno|train|train|tren:binario,ritardo,stazione,Agatha Christie,Harry Potter,finestrino,controllore,galleria
aereo|airplane|avion|avión:ala,pilota,nuvola,hostess,Wright,turbolenza,aeroporto,Lost
nave|ship|bateau|barco:mare,Titanic,capitano,ancora,crociera,porto,pirata,iceberg
barca|rowing boat|barque|barca:remo,lago,vela,Caronte,pescatore,due,Venezia,Noè
metropolitana|subway|métro|metro:sotterraneo,Londra,ora di punta,linea,tornello,topo,musicista,Zazie
taxi|taxi|taxi|taxi:giallo,New York,tassametro,aeroporto,fischio,De Niro,autista,mancia
camion|truck|camion|camión:rimorchio,autogrill,autostrada,Bud Spencer,merce,clacson,calendario,Optimus Prime
elicottero|helicopter|hélicoptère|helicóptero:elica,rumore,salvataggio,Leonardo da Vinci,Kobe Bryant,Vietnam,tetto,presidente
razzo|rocket|fusée|cohete:spazio,NASA,luna,Elon Musk,conto alla rovescia,astronauta,Tintin,fumo
ambulanza|ambulance|ambulance|ambulancia:sirena,ospedale,incidente,barella,118,corsia d'emergenza,infermiere,scritta al contrario
trattore|tractor|tracteur|tractor:contadino,campo,ruota,lento,fango,protesta,aratro,fieno
ruota|wheel|roue|rueda:gomma,criceto,fortuna,rotondo,invenzione,panoramica,scorta,mulino
volante|steering wheel|volant|volante:mani,autista,clacson,Formula 1,curva,automobile,airbag,rotondo
freno|brake|frein|freno:pedale,stop,ruota,emergenza,bicicletta,pastiglia,discesa,semaforo
benzina|petrol|essence|gasolina:distributore,prezzo,automobile,petrolio,odore,incendio,Mad Max,tanica
patente|driving licence|permis de conduire|carnet de conducir:esame,diciotto anni,fototessera,foglio rosa,polizia,punti,automobile,alcol
autostrada|highway|autoroute|autopista:casello,autogrill,AC/DC,sorpasso,corsia,limite,coda,Ferragosto
galleria|tunnel|tunnel|túnel:buio,montagna,treno,Monte Bianco,luce in fondo,Manica,eco,talpa
parcheggio|parking lot|parking|aparcamiento:multa,strisce,automobile,disco orario,manovra,supermercato,parchimetro,introvabile
incidente|accident|accident|accidente:ambulanza,assicurazione,frenata,polizia,vetro rotto,Lady Diana,testimone,constatazione
traffico|traffic|circulation|tráfico:clacson,semaforo,smog,ora di punta,coda,nervosismo,vigile,Roma
valigia|suitcase|valise|maleta:vacanza,rotelle,smarrita,vestito,albergo,sedersi sopra,Pulp Fiction,peso
passaporto|passport|passeport|pasaporte:frontiera,fototessera,timbro,dogana,cittadinanza,straniero,aeroporto,documento
biglietto|ticket|billet|entrada:controllore,concerto,teatro,Willy Wonka,lotteria,coda,strappare,ingresso
mappa|map|carte|mapa:tesoro,X,Google,orientamento,turista,bussola,pirata,Malandrino
bussola|compass|boussole|brújula:nord,ago,magnete,Jack Sparrow,marinaio,orientamento,scout,oro
vacanza|holiday|vacances|vacaciones:mare,valigia,agosto,albergo,cartolina,relax,Griswold,ferie
viaggio|journey|voyage|viaje:Ulisse,mappa,zaino,aereo,Jules Verne,avventura,Marco Polo,partenza
frontiera|border|frontière|frontera:muro,passaporto,dogana,Messico,filo spinato,nazione,guardia,contrabbando
tenda da campeggio|tent|tente|tienda de campaña:zaino,picchetti,sacco a pelo,zanzara,scout,circo,montagna,Decathlon
campeggio|camping|camping|camping:roulotte,fuoco,zanzara,doccia comune,marshmallow,torcia,natura,Germania
cartolina|postcard|carte postale|postal:francobollo,saluti,turista,mare,edicola,vacanza,collezione,nostalgia
souvenir|souvenir|souvenir|recuerdo:calamita,palla di neve,turista,ricordo,Torre Eiffel,Cina,polvere,portachiavi
* natura, paesaggio, passeggiata, geografia, ambiente, fotografia, avventura, terra
mare|sea|mer|mar:onda,sale,pesce,spiaggia,blu,barca,estate,Mosè
oceano|ocean|océan|océano:Pacifico,balena,profondità,squalo,Vaiana,isola,continente,onda
spiaggia|beach|plage|playa:sabbia,ombrellone,mare,Baywatch,bikini,castello,conchiglia,sole
isola|island|île|isla:Robinson Crusoe,Sicilia,mare,palma,naufrago,Lost,tesoro,famosi
fiume|river|rivière|río:ponte,Po,Nilo,corrente,argine,pesce,canoa,piena
lago|lake|lac|lago:Garda,Loch Ness,cigno,barca,calma,ghiacciato,Como,Svizzera
montagna|mountain|montagne|montaña:neve,sci,Everest,Heidi,vetta,Maometto,altitudine,rifugio
collina|hill|colline|colina:Toscana,verde,Beverly Hills,Roma,Teletubbies,vigna,Hobbit,dolce salita
bosco|forest|forêt|bosque:albero,lupo,fungo,Cappuccetto Rosso,Robin Hood,scoiattolo,buio,elfo
giungla|jungle|jungle|selva:Tarzan,Mowgli,scimmia,liana,serpente,Amazzonia,Jumanji,tigre
deserto|desert|désert|desierto:sabbia,cammello,Sahara,oasi,miraggio,sete,Lawrence d'Arabia,cactus
sabbia|sand|sable|arena:spiaggia,castello,deserto,clessidra,secchio,scarpa,vetro,granello
onda|wave|vague|ola:surf,mare,Hokusai,tsunami,capelli,stadio,schiuma,radio
vulcano|volcano|volcan|volcán:Vesuvio,lava,Pompei,Etna,eruzione,cenere,cratere,Islanda
grotta|cave|grotte|cueva:pipistrello,preistoria,Lascaux,Batman,buio,Lourdes,stalattite,Platone
cascata|waterfall|cascade|cascada:Niagara,acqua,rumore,arcobaleno,Marmore,salto,Iguazú,doccia,canoa, rana, fotografia
valle|valley|vallée|valle:fiume,montagna,Aosta,verde,Silicon,Loira,eco,lacrime
campo|field|champ|campo de cultivo:grano,contadino,calcio (sport),trattore,papavero,spaventapasseri,battaglia,Il gladiatore
pietra|stone|pierre|piedra:Rolling Stones,scolpire,filosofale,muro,duro,Medusa,Stonehenge,preistoria,ghiaia, statua, rene
roccia|rock|rocher|roca:montagna,arrampicata,duro,Dwayne Johnson,scoglio,Prometeo,geologo,Uluru
ferro|iron metal|fer|hierro:ruggine,magnete,martello,cavallo,Tony Stark,spinaci,Torre Eiffel,età
oro|gold|or|oro:medaglia,anello,Re Mida,lingotto,miniera,pirata,giallo,Klondike
argento|silver|argent|plata:secondo posto,lupo mannaro,moneta,posata,Argentina,grigio,proiettile,luna
diamante|diamond|diamant|diamante:anello,Marilyn Monroe,duro,Pantera Rosa,Africa,ladro,carbonio,baseball
legno|wood|bois|madera:Pinocchio,falegname,albero,sega,fuoco,tarlo,tavolo,Ikea
carbone|coal|charbon|carbón:Befana,miniera,treno,nero,griglia,inquinamento,diamante,Mary Poppins
petrolio|petroleum|pétrole|petróleo:Arabia Saudita,benzina,nero,Dallas,barile,guerra,plastica,trivella
fango|mud|boue|barro:maiale,pioggia,stivale,terme,Glastonbury,Peppa Pig,macchia,scivolare
polvere|dust|poussière|polvo:starnuto,scopa,allergia,soffitta,stella,mobile,acaro,cenere
* natura, giardino, primavera, foglia, terra, radice, botanica, verde
albero|tree|arbre|árbol:foglia,Natale,ramo,Newton,genealogia,radice,ombra,scoiattolo
fiore|flower|fleur|flor:petalo,ape,primavera,profumo,San Valentino,vaso,nome di donna,allergia
rosa|rose|rose|rosa:spina,rosso,amore,La bella e la bestia,Titanic,petalo,Piccolo Principe,San Valentino
erba|grass|herbe|hierba:verde,mucca,tagliaerba,campo,Wimbledon,rugiada,Bob Marley,vicino
foglia|leaf|feuille|hoja:autunno,albero,Adamo,verde,Canada,tè,vento,rastrello
ramo|branch|branche|rama:albero,uccello,ulivo,nido,scimmia,sega,foglia,lago di Como
radice|root|racine|raíz:albero,terra,carota,quadrato,dente,origine,profondità,zenzero,numero, capelli, barbabietola
seme|seed|graine|semilla:pianta,terra,uccello,girasole,frutto,carta,contadino,inizio
pianta|plant|plante|planta:vaso,acqua,clorofilla,annaffiare,La piccola bottega degli orrori,balcone,ossigeno,medicinale
foresta pluviale|rainforest|forêt tropicale|selva tropical:Amazzonia,umidità,scimmia,polmone,tribù,rana velenosa,deforestazione,Sting
girasole|sunflower|tournesol|girasol:Van Gogh,giallo,sole,seme,olio,campo,alto,Ucraina
grano|wheat|blé|trigo:farina,campo,Il gladiatore,spiga,pane,giallo,estate,mulino
prato|meadow|pré|prado:picnic,mucca,erba,margherita,coperta,pecora,Heidi,Windows XP
* cielo, meteo, natura, stagione, previsioni, temperatura, clima, aria
sole|sun|soleil|sol:giallo,stella,estate,crema solare,Icaro,tramonto,abbronzatura,caldo
luna|moon|lune|luna:notte,Armstrong,lupo mannaro,marea,miele,Pink Floyd,formaggio,cratere
stella|star|étoile|estrella:notte,Hollywood,comete,desiderio,Natale,mare,astronomo,cinque punte
cielo|sky|ciel|cielo:blu,nuvola,aereo,uccello,paradiso,infinito,limite,angelo
nuvola|cloud|nuage|nube:pioggia,bianco,forma,cielo,Heidi,backup,ovatta,Goku
pioggia|rain|pluie|lluvia:ombrello,Gene Kelly,pozzanghera,Londra,novembre,arcobaleno,danza,bagnato
neve|snow|neige|nieve:bianco,sci,pupazzo,Natale,Olaf,freddo,palla,slitta
vento|wind|vent|viento:aquilone,vela,ombrello,Via col vento,mulino,Bora,capelli,Eolo
tempesta|storm|tempête|tormenta:fulmine,mare,Shakespeare,vento,onda,nave,Thor,calma
fulmine|lightning|éclair|rayo:Zeus,Harry Potter,tuono,elettricità,Bolt,Franklin,tempesta,Flash
tuono|thunder|tonnerre|trueno:fulmine,rumore,Thor,paura,temporale,cane sotto il letto,eco,Imagine Dragons
arcobaleno|rainbow|arc-en-ciel|arcoíris:sette,pioggia,pentola d'oro,colore,pace,Dorothy,sole,Rihanna
nebbia|fog|brouillard|niebla:Milano,Londra,grigio,fari,Stephen King,Pianura Padana,mistero,visibilità
tramonto|sunset|coucher de soleil|atardecer:romantico,arancione,sole,spiaggia,Piccolo Principe,cowboy,Instagram,sera
alba|sunrise|lever du soleil|amanecer:gallo,mattina,rosa,sole,inizio,vampiro,discoteca,Spartani
terremoto|earthquake|tremblement de terre|terremoto:Richter,macerie,faglia,Giappone,tremare,L'Aquila,San Francisco,sfollati
fuoco|fire|feu|fuego:calore,pompiere,fumo,Prometeo,accendino,drago,camino,preistoria
fumo|smoke|fumée|humo:sigaretta,fuoco,indiani,camino,polmone,nebbia,Vaticano,allarme
ombra|shadow|ombre|sombra:Peter Pan,sole,albero,nero,estate,forma,Platone,teatro cinese
luce|light|lumière|luz:lampadina,sole,velocità,interruttore,tunnel,Dio,candela,bolletta
buio|darkness|obscurité|oscuridad:notte,paura,torcia,cinema,mostro,Darth Vader,blackout,gatto
caldo|heat|chaleur|calor:estate,sudore,ventilatore,sole,sauna,luglio,deserto,ventaglio
freddo|cold|froid|frío:inverno,brivido,cappotto,neve,Siberia,frigorifero,pinguino,raffreddore
estate|summer|été|verano:mare,sole,gelato,zanzara,vacanza,Olivia Newton-John,Ferragosto,Vivaldi
inverno|winter|hiver|invierno:neve,freddo,Natale,sci,letargo,Il trono di spade,cappotto,Vivaldi
primavera|spring|printemps|primavera:fiore,rondine,allergia,Botticelli,marzo,Praga,ape,Vivaldi
autunno|autumn|automne|otoño:foglia,castagna,pioggia,arancione,malinconia,vendemmia,scuola,Vivaldi
aria|air|air|aire:respiro,ossigeno,palloncino,montagna,vento,invisibile,Michael Jordan,inquinamento
spazio|space|espace|espacio:astronauta,buco nero,Star Wars,razzo,infinito,silenzio,NASA,alieno
pianeta|planet|planète|planeta:Marte,Saturno,orbita,Terra,Piccolo Principe,Plutone,scimmie,telescopio
* tempo, calendario, giorno, appuntamento, orologio, vita, passato, futuro
tempo|time|temps|tiempo:orologio,clessidra,Einstein,denaro,ritardo,DeLorean,ruga,guarigione
giorno|day|jour|día:sole,ventiquattro,calendario,marmotta,notte,settimana,agenda,luce,lavoro, caffè, ventiquattro, gallo
notte|night|nuit|noche:luna,sonno,buio,Van Gogh,stella,civetta,discoteca,Sheherazade
mattina|morning|matin|mañana:caffè,sveglia,gallo,colazione,alba,oro in bocca,giornale,doccia
sera|evening|soir|tarde-noche:cena,tramonto,televisione,aperitivo,abito,pigiama,Maria De Filippi,stanchezza
settimana|week|semaine|semana:sette,lunedì,weekend,calendario,santa,ufficio,programma,bianca,lista, corso, vacanza, Dio
mese|month|mois|mes:trenta,affitto,stipendio,calendario,luna,febbraio,dodici,oroscopo
anno|year|année|año:compleanno,365,Capodanno,bisestile,calendario,zodiaco,luce,scuola,gennaio, candela, dodici mesi
secolo|century|siècle|siglo:cento,storia,Hugo,romano,passato,XXI,Novecento,vecchio,Medioevo, anziano, Victor Hugo, museo
ora|hour|heure|hora:sessanta,lancetta,legale,minuto,punta,parcheggio,lezione,ritardo
minuto|minute|minute|minuto:sessanta,secondo,microonde,recupero,Andy Warhol,orologio,ritardo,silenzio
momento|moment|moment|momento:attimo,Polaroid,giusto,attesa,presente,ricordo,adesso,Faust
data|date|date|fecha:calendario,compleanno,scadenza,storia,agenda,numero,1492,documento,matrimonio, Colombo, agenda
compleanno|birthday|anniversaire|cumpleaños:torta,candela,regalo,palloncino,festa,auguri,ruga,sorpresa
Natale|Christmas|Noël|Navidad:albero,regalo,Gesù,panettone,dicembre,Mamma ho perso l'aereo,renna,Mariah Carey
Pasqua|Easter|Pâques|Pascua:uovo,agnello,coniglio,colomba,cioccolato,risurrezione,primavera,lunedì
festa|party|fête|fiesta:musica,palloncino,ballare,invito,alcol,Grande Gatsby,sabato sera,coriandoli
fine settimana|weekend|week-end|fin de semana:sabato,riposo,The Weeknd,discoteca,gita,lunedì,venerdì,divano
domani|tomorrow|lendemain|mañana (día):pigrizia,futuro,promessa,Rossella O'Hara,dieta,oggi,sole,rimandare
passato|past|passé|pasado:storia,ricordo,nostalgia,DeLorean,museo,fotografia,verbo,ex
futuro|future|avenir|futuro:robot,sfera di cristallo,Marty McFly,oroscopo,sogno,incertezza,fantascienza,verbo
infanzia|childhood|enfance|infancia:gioco,nostalgia,scuola,cartone animato,nonna,album,innocenza,merenda
età|age|âge|edad:candela,ruga,carta d'identità,bugia,ghiaccio,pensione,numero,Medioevo
calendario|calendar|calendrier|calendario:mese,avvento,santo,Maya,modella,muro,camionista,domenica
* scuola, studio, compito, zaino, classe, insegnante, esame, sapere
libro|book|livre|libro:pagina,scrittore,biblioteca,copertina,Harry Potter,lettura,segnalibro,Gutenberg
quaderno|notebook|cahier|cuaderno:righe,penna,quadretti,copertina,appunti,spirale,elementari,calligrafia
penna|pen|stylo|bolígrafo:inchiostro,firma,Bic,taschino,blu,spada,scrittore,tappo
matita|pencil|crayon|lápiz:gomma,temperino,disegno,legno,Ikea,grafite,John Wick,punta
foglio|sheet of paper|feuille de papier|hoja de papel:bianco,stampante,origami,A4,aeroplanino,albero,appunti,taglio
pagina|page|page|página:libro,numero,angolo piegato,voltare,Google,giornale,bianca,capitolo
lavagna|blackboard|tableau noir|pizarra:gesso,Bart Simpson,cancellino,interrogazione,nero,matematica,unghia,Einstein
gomma|eraser|gomme|goma de borrar:matita,errore,cancellare,briciola,astuccio,rosa,cattivo odore,disegno
forbici|scissors|ciseaux|tijeras:tagliare,carta,parrucchiere,sasso,Edward,sarto,punta arrotondata,due lame
righello|ruler|règle|regla:centimetro,linea,geometria,retta,trenta,plastica,suora severa,misura
colla|glue|colle|pegamento:appiccicoso,carta,riparare,cavallo,Attak,figurina,bastoncino,slime
lezione|lesson|leçon|lección:noia,campanella,Piaget,appunti,guida,pianoforte,vita,Socrate
esame|exam|examen|examen:ansia,voto,università,patente,maturità,bocciatura,notte prima,suggerimento
voto|grade|note|nota:dieci,pagella,insufficienza,registro,premio,delusione,genitori,Fonzie
domanda|question|question|pregunta:risposta,punto interrogativo,quiz,curiosità,Amleto,bambino,polizia,Google
risposta|answer|réponse|respuesta:domanda,quiz,42,Gerry Scotti,soluzione,eco,silenzio,dizionario
parola|word|mot|palabra:dizionario,Scarabeo,lettera,promessa,magica,cruciverba,silenzio,bocca
lettera|letter|lettre|carta:busta,francobollo,postino,amore,alfabeto,Hogwarts,Babbo Natale,scarlatta
frase|sentence|phrase|frase:verbo,punto,Baci Perugina,grammatica,parola,tatuaggio,celebre,soggetto
storia|history|histoire|historia:passato,Napoleone,guerra,data,Romani,Clio,bugia del bambino,museo
geografia|geography|géographie|geografía:mappa,capitale,fiume,atlante,mondo,bandiera,montagna,nomi cose città
matematica|mathematics|mathématiques|matemáticas:numero,Pitagora,calcolatrice,equazione,odio,Archimede,Beautiful Mind,quattro
scienza|science|science|ciencia:laboratorio,Galileo,esperimento,microscopio,Nobel,fantascienza,teoria,Frankenstein
arte|art|art|arte:museo,Leonardo da Vinci,pennello,Rinascimento,banana con nastro adesivo,bellezza,Banksy,statua
numero|number|nombre|número:matematica,tredici,Pitagora,telefono,lotteria,maglia,Fibonacci,infinito
alfabeto|alphabet|alphabet|alfabeto:lettera,ABC,ventisei,Morse,Grecia,elementari,ordine,Ouija
dizionario|dictionary|dictionnaire|diccionario:parola,lingua,Zingarelli,significato,pesante,sinonimo,traduzione,Scarabeo
linguaggio|language|langage|lenguaje:parola,traduzione,grammatica,Babele,gesti,Duolingo,madrelingua,emoji
* tecnologia, elettricità, schermo, batteria, pulsante, internet, invenzione, futuro
telefono|phone|téléphone|teléfono:chiamata,numero,iPhone,E.T.,cornetta,suoneria,Meucci,messaggio
computer|computer|ordinateur|ordenador:tastiera,Bill Gates,virus,mouse,ufficio,programma,scacchi,gatto sulla tastiera
televisione|television|télévision|televisión:telecomando,divano,telegiornale,pubblicità,canale,Netflix,antenna,Poltergeist
radio|radio|radio|radio:musica,Marconi,automobile,frequenza,Queen,notizia,antenna,onda
tastiera|keyboard|clavier|teclado:lettera,dito,computer,QWERTY,pianoforte,briciola,password,hacker
schermo|screen|écran|pantalla:cinema,vetro,crepa,luce blu,telefono,pixel,Netflix,crema solare
macchina fotografica|camera|appareil photo|cámara de fotos:flash,obiettivo,Kodak,turista,sorriso,rullino,treppiede,paparazzo
fotografia|photograph|photo|fotografía:album,cornice,ricordo,selfie,cheese,Instagram,matrimonio,flash
robot|robot|robot|robot:metallo,Asimov,WALL-E,Terminator,intelligenza,Giappone,aspirapolvere,captcha
internet|internet|internet|internet:Google,wifi,gattini,password,sito,social network,pirata,video
messaggio|message|message|mensaje:WhatsApp,bottiglia,spunta blu,telefono,Morse,piccione,emoji,segreteria
password|password|mot de passe|contraseña:segreto,123456,dimenticare,asterisco,Alì Babà,hacker,data di nascita,accesso
sito web|website|site web|sitio web:Google,browser,cookie,indirizzo,link,pagina,Amazon,pubblicità
videogioco|video game|jeu vidéo|videojuego:Super Mario,joystick,PlayStation,Fortnite,adolescente,livello,Pac-Man,vite
batteria|battery|pile|pila:Duracell,scarica,telecomando,polo,energia,coniglio rosa,caricatore,Volta
macchina|machine|machine|máquina:ingranaggio,fabbrica,Turing,olio,caffè,tempo,rivoluzione industriale,robot
motore|engine|moteur|motor:Ferrari,rombo,olio,pistone,meccanico,cavallo,cofano,ricerca
satellite|satellite|satellite|satélite:orbita,Sputnik,GPS,luna,parabola,spazio,telefono,spia
telecamera|video camera|caméra|videocámara:regista,film,sorveglianza,Grande Fratello,microfono,reality,ciak,candid
microfono|microphone|micro|micrófono:cantante,Sanremo,voce,karaoke,discorso,fischio,podcast,Freddie Mercury
cuffie|headphones|casque|auriculares:musica,orecchio,DJ,metropolitana,Bluetooth,isolamento,groviglio,gaming
stampante|printer|imprimante|impresora:inchiostro,carta inceppata,ufficio,toner,odio,foglio,3D,colore
telecomando|remote control|télécommande|mando a distancia:televisione,divano,batteria,zapping,litigio,canale,perduto,garage
elettricità|electricity|électricité|electricidad:fulmine,scossa,bolletta,Tesla,filo,presa,blackout,Frankenstein,lampadina, anguilla, corrente
energia|energy|énergie|energía:sole,Red Bull,nucleare,petrolio,Einstein,batteria,bambino,crisi
filo|thread|fil|hilo:ago,Arianna,ragno,cucire,uncinetto,gatto,sarto,aquilone
* cantiere, attrezzo, bricolage, cassetta degli attrezzi, riparare, metallo, artigiano, ferramenta
martello|hammer|marteau|martillo:chiodo,Thor,falce,dito schiacciato,giudice,colpo,squalo,muro
chiodo|metal nail|clou|clavo:martello,croce,quadro,fisso,fachiro,ruggine,gomma bucata,punta
vite|screw|vis|tornillo:cacciavite,Ikea,Archimede,girare,filetto,bullone,trapano,occhiali
cacciavite|screwdriver|tournevis|destornillador:vite,croce,Ikea,elettricista,girare,manico,Doctor Who,punta
sega|saw|scie|sierra:legno,falegname,L'enigmista,mago,denti,tagliare,albero,prigione
trapano|drill|perceuse|taladro:buco,rumore,dentista,muro,domenica mattina,vicino,punta,polvere
ascia|axe|hache|hacha:legna,Shining,boia,pompiere,vichingo,albero,Gimli,tagliare
pala|shovel|pelle|pala:buco,neve,tesoro,tomba,sabbia,cantiere,terra,pirata
corda|rope|corde|cuerda:nodo,arrampicata,saltare,marinaio,cowboy,campana,tiro,legare
catena|chain|chaîne|cadena:bicicletta,prigioniero,anello,cane,neve,fantasma,sant'Antonio,oro
tubo|pipe|tuyau|tubo:idraulico,acqua,Super Mario,gas,perdita,YouTube,annaffiare,topo
mattone|brick|brique|ladrillo:muro,rosso,LEGO,tre porcellini,Pink Floyd,muratore,Tetris,libro noioso
cemento|concrete|béton|hormigón:grigio,betoniera,grattacielo,mafia,muro,duro,ponte,impronta
vernice|paint|peinture|pintura:pennello,colore,imbianchino,muro,odore,fresca,panchina,rullo
pennello|brush|pinceau|pincel:pittore,vernice,Cinghiale,trucco,setola,tela,barba,Bob Ross
ago|needle|aiguille|aguja:pagliaio,filo,siringa,Bella Addormentata,sarta,agopuntura,cruna,tatuaggio
torcia|flashlight|lampe torche|linterna:buio,batteria,campeggio,blackout,grotta,statua della Libertà,storia di paura,Olimpiadi
accendino|lighter|briquet|mechero:sigaretta,fiamma,gas,concerto,Zippo,tasca,rubato,candela
scatola|box|boîte|caja:trasloco,Pandora,scarpa,cioccolatini,cartone,gatto,sorpresa,Schrödinger
sacco|sack|sac|saco:Babbo Natale,pugile,patata,pelo,farina,ladro,spazzatura,juta
cestino|basket|panier|cesta:Cappuccetto Rosso,picnic,mela,bicicletta,carta,vimini,fungo,Yoghi
barile|barrel|tonneau|barril:petrolio,vino,Donkey Kong,birra,Diogene,rum,Niagara,legno
* musica, concerto, suono, orchestra, note, spartito, artista, palco
musica|music|musique|música:cuffia,ballare,Mozart,Spotify,ritmo,strumento,radio,festa
canzone|song|chanson|canción:ritornello,cantante,Sanremo,radio,amore,testo,karaoke,doccia
chitarra|guitar|guitare|guitarra:corda,Jimi Hendrix,flamenco,falò,plettro,rock,elettrica,Coco
pianoforte|piano|piano|piano:tasto,bianco e nero,Chopin,coda,Einaudi,sgabello,Beethoven,pesante
violino|violin|violon|violín:Stradivari,archetto,Paganini,Einstein,Vivaldi,Titanic,mento,corda
tamburo|drum|tambour|tambor:ritmo,bacchette,Ringo Starr,rumore,tribù,battaglia,Jumanji,rullo
flauto|flute|flûte|flauta:Mozart,topo,Hamelin,soffio,scuola media,buco,Pan,serpente
tromba|trumpet|trompette|trompeta:jazz,Louis Armstrong,ottone,Apocalisse,guance,esercito,sordina,Miles Davis
campana|bell|cloche|campana:chiesa,Notre-Dame,domenica,mucca,matrimonio,bronzo,Hemingway,Pasqua
fischio|whistle|sifflet|silbato:arbitro,treno,pecora,labbra,cane,vigile,gol,Morricone
concerto|concert|concert|concierto:palco,Coldplay,biglietto,folla,San Siro,transenna,bis,accendino
ballo|dance|danse|baile:tango,Cenerentola,discoteca,coppia,TikTok,valzer,piedi pestati,John Travolta
suono|sound|son|sonido:orecchio,velocità,volume,onda,campana,eco,rumore,cassa
rumore|noise|bruit|ruido:trapano,vicino,traffico,Shakespeare,tappi,bambino,fastidio,decibel
silenzio|silence|silence|silencio:biblioteca,oro,agnello,notte,mimo,neve,imbarazzo,dito sulle labbra
ritmo|rhythm|rythme|ritmo:tamburo,cuore,ballo,samba,piede,rap,metronomo,Brasile
* divertimento, spettacolo, pubblico, storia, personaggio, sera, emozione, fantasia
film|movie|film|película:popcorn,regista,Oscar,cinema,Netflix,attore,trailer,sottotitoli
cartone animato|cartoon|dessin animé|dibujos animados:Disney,bambino,Topolino,Simpson,sabato mattina,colore,sigla,merenda
fumetto|comic|bande dessinée|cómic:Topolino,Marvel,nuvoletta,edicola,Tex,vignetta,supereroe,manga
romanzo|novel|roman|novela:scrittore,amore,capitolo,I promessi sposi,spiaggia,rosa,trama,giallo
poesia|poem|poème|poema:rima,Leopardi,verso,imparare a memoria,amore,Ungaretti,Dante,cuore
fiaba|fairy tale|conte de fées|cuento de hadas:c'era una volta,Grimm,principessa,lupo,morale,nonna,lieto fine,fata
leggenda|legend|légende|leyenda:Artù,Atlantide,mito,Loch Ness,Will Smith,Zelda,mistero,anziano
giornale|newspaper|journal|periódico:notizia,edicola,caffè,titolo,pesce,strillone,Gazzetta dello Sport,quarto potere
rivista|magazine|magazine|revista:Vogue,parrucchiere,copertina,gossip,sala d'attesa,oroscopo,modella,cruciverba
notizia|news|nouvelle|noticia:telegiornale,falsa,giornalista,urgente,buona,edizione straordinaria,Twitter,colpo di scena
pubblicità|advertisement|publicité|publicidad:televisione,Coca-Cola,cartellone,interruzione,slogan,YouTube,persuasione,Mad Men
spettacolo|show|spectacle|espectáculo:sipario,applauso,Truman,fuochi d'artificio,Broadway,luci,biglietto,Freddie Mercury,circo, teatro, mago
gioco|game|jeu|juego:regola,dado,bambino,Monopoli,vincere,trono,calamaro,squadra
giocattolo|toy|jouet|juguete:Toy Story,LEGO,Natale,bambola,rotto,soffitta,trenino,batteria non inclusa
bambola|doll|poupée|muñeca:Barbie,Chucky,vudù,porcellana,vestito,Russia,capelli,Lars
palla|ball|balle|pelota:rimbalzare,cane,tennis,rotondo,cannone,neve,Natale,bowling
pallone|football|ballon|balón:calcio (sport),gol,Maradona,cuoio,cortile,parco,bucato,rigore
carta da gioco|playing card|carte à jouer|naipe:asso,poker,briscola,cuore,Las Vegas,mago,mazzo,Regina di cuori
dado|dice|dé|dado:sei,Giulio Cesare,Monopoli,fortuna,cubo,brodo,Yahtzee,lanciare
scacchi|chess|échecs|ajedrez:re,Kasparov,cavallo,regina,strategia,La regina degli scacchi,morte,64
puzzle|jigsaw puzzle|puzzle|rompecabezas:pezzo mancante,pazienza,mille,bordo,Ravensburger,cornice,tavolo,vecchi
aquilone|kite|cerf-volant|cometa:vento,corda,Afghanistan,spiaggia,cielo,coda,Mary Poppins,volare
altalena|swing|balançoire|columpio:parco,spinta,dondolare,bambino,catena,ginocchia sbucciate,umore,albero
regalo|gift|cadeau|regalo:Natale,fiocco,compleanno,sorpresa,carta,riciclato,Babbo Natale,calzino
palloncino|balloon|ballon de baudruche|globo:elio,compleanno,Up,Banksy,scoppiare,IT,filo,Nena
scommessa|bet|pari|apuesta:cavallo,quota,vincere,Pascal,bookmaker,azzardo,fortuna,debito
lotteria|lottery|loterie|lotería:numero,milionario,biglietto,fortuna,sogno,Capodanno,gratta e vinci,Napoli
sogno|dream|rêve|sueño:Freud,letto,Martin Luther King,Inception,incubo,cassetto,volare,cuscino
incubo|nightmare|cauchemar|pesadilla:Freddy Krueger,sudore,urlo,mostro,letto,cadere,Tim Burton,esame
* sport, squadra, allenamento, competizione, vincere, tifoso, Olimpiadi, atleta
sport|sport|sport|deporte:palestra,sudore,medaglia,pallone,salute,scarpe da ginnastica,doping,record
squadra|team|équipe|equipo:maglia,capitano,allenatore,unione,undici,spogliatoio,A-Team,geometria
partita|match|match|partido:novanta minuti,domenica,arbitro,birra,stadio,risultato,divano,fischio
giocatore|player|joueur|jugador:maglia,numero,Ready Player One,panchina,contratto,infortunio,casinò,joystick
gol|goal|but|gol:rete da calcio,portiere (sport),esultanza,urlo,rigore,VAR,punto,fuorigioco
medaglia|medal|médaille|medalla:oro,podio,collo,inno,guerra,mordere,eroe,terzo posto
gara|race|course|carrera:traguardo,velocità,cronometro,partenza,tartaruga,pistola,sudore,Formula 1
premio|prize|prix|premio:Oscar,Nobel,busta,discorso,lotteria,coppa,produzione,applauso
vittoria|victory|victoire|victoria:podio,Nike,coppa,due dita,esultanza,Churchill,trionfo,spumante
sconfitta|defeat|défaite|derrota:Waterloo,lacrima,Caporetto,perdere,delusione,scusa,Napoleone,ultimo posto
campione|champion|champion|campeón:Queen,coppa,medaglia,Rocky,cintura,podio,gratuito,Ali
corsa|running|course à pied|carrera a pie:Forrest Gump,fiatone,maratona,scarpe da ginnastica,Bolt,parco,ladro,oro
salto|jump|saut|salto:canguro,asta,Super Mario,trampolino,corda,rana,cavalletta,paracadute
calcio|soccer|football|fútbol:pallone,rigore,Maradona,undici,stadio,fuorigioco,Mondiali,FIFA
nuoto|swimming|natation|natación:piscina,cuffia,Phelps,stile libero,delfino,cloro,spalla,corsia
sci|skiing|ski|esquí:neve,Tomba,montagna,settimana bianca,scarponi,slalom,seggiovia,gesso alla gamba
tennis|tennis|tennis|tenis:racchetta,Federer,Wimbledon,rete da tennis,pallina gialla,Sinner,terra rossa,ace
boxe|boxing|boxe|boxeo:guantoni,Rocky,ring,Ali,pugno,KO,paradenti,Tyson
pugno|fist|poing|puño:boxe,mano chiusa,rissa,Bud Spencer,occhio nero,Tyson,tavolo,Hokuto
* soldi, economia, lavoro, banca, contratto, burocrazia, numero, prezzo
soldi|money|argent|dinero:portafoglio,banca,ricco,Paperone,felicità,ABBA,dollaro,mazzetta
moneta|coin|pièce de monnaie|moneda:testa o croce,fontana di Trevi,euro,Super Mario,salvadanaio,metallo,Giuda,cambio
banconota|banknote|billet de banque|billete:euro,falsario,carta,portafoglio,filigrana,Totò,bancomat,La casa di carta,Leonardo da Vinci, presidente, mancia, regina
prezzo|price|prix|precio:sconto,etichetta,inflazione,cartellino,Iva Zanicchi,contrattare,zero,99 centesimi
stipendio|salary|salaire|sueldo:fine mese,busta paga,aumento,capo,sciopero,tasse,affitto,calciatore
tassa|tax|impôt|impuesto:Stato,evasione,Robin Hood,commercialista,IVA,Al Capone,morte,odio
debito|debt|dette|deuda:mutuo,Grecia,Lannister,rata,banca,Squid Game,usuraio,pubblico
conto|bill|addition|cuenta:cameriere,ristorante,dividere,scontrino,mancia,matematica,Dracula,sorpresa
azienda|company|entreprise|empresa:capo,ufficio,fatturato,Apple,dipendente,logo,fallimento,riunione
lavoro|job|travail|trabajo:stipendio,ufficio,colloquio,Jobs,curriculum,fatica,lunedì,repubblica
riunione|meeting|réunion|reunión:Zoom,poteva essere una email,sbadiglio,tavolo,PowerPoint,capo,caffè,verbale
cliente|customer|client|cliente:sempre ragione,negozio,cassa,recensione,avvocato,sconto,fedeltà,reclamo
prodotto|product|produit|producto:scaffale,etichetta,marca,fabbrica,moltiplicazione,Amazon,scadenza,supermercato
affare|deal|affaire|negocio:stretta di mano,Trump,sconto,firma,Wall Street,occasione,mercatino,diavolo
contratto|contract|contrat|contrato:firma,clausola,avvocato,diavolo,penna,indeterminato,scadenza,Sirenetta
firma|signature|signature|firma:penna,contratto,autografo,assegno,falsificare,documento,Zorro,scarabocchio
documento|document|document|documento:carta d'identità,firma,fotocopia,archivio,PDF,passaporto,cartella,polizia
ricco|rich person|riche|rico:Paperone,yacht,Bill Gates,villa,cammello nella cruna,maggiordomo,Dubai,caviale
povero|poor person|pauvre|pobre:elemosina,Robin Hood,Cenerentola,strada,San Francesco,mensa,Oliver Twist,crisi
crisi|crisis|crise|crisis:1929,economia,nervi,governo,coppia,Lehman Brothers,mezza età,astinenza
borsa valori|stock market|bourse|bolsa de valores:Wall Street,azioni,toro,grafico,crollo,DiCaprio,rischio,Milano
assicurazione|insurance|assurance|seguro:incidente,polizza,automobile,vita,truffa,agente,Gli Incredibili,grandine
* governo, società, legge, Stato, storia, televisione, notizia, diritto
paese|country|pays|país:bandiera,inno,confine,Alice,nazionale,mappa,presidente,capitale
nazione|nation|nation|nación:bandiera,inno,ONU,popolo,Sei Nazioni,esercito,confine,patria,Italia, Francia, passaporto, calcio (sport)
governo|government|gouvernement|gobierno:ministro,crisi,Palazzo Chigi,tasse,ladro,elezione,opposizione,caduta
legge|law|loi|ley:giudice,Murphy,avvocato,tribunale,gravità,infrangere,Hammurabi,codice
diritto|right|droit|derecho:costituzione,dovere,avvocato,donna,sciopero,voto,Beastie Boys,uguaglianza
elezione|election|élection|elección:scheda,urna,matita,candidato,comizio,sondaggio,Trump,domenica
politica|politics|politique|política:partito,destra e sinistra,parlamento,promessa,litigio a tavola,Aristotele,potere,corruzione
partito|political party|parti|partido político:elezione,tessera,simbolo,comunista,comizio,segretario,parlamento,sinistra
bandiera|flag|drapeau|bandera:colore,pirata,vento,luna,tricolore,scacchi,nazione,asta
polizia|police|police|policía (cuerpo):sirena,manette,Sting,pistola,multa,ladro,distintivo,113
esercito|army|armée|ejército:soldato,carro armato,terracotta,generale,mimetica,guerra,marcia,Napoleone
guerra|war|guerre|guerra:pace,Tolstoj,soldato,bomba,Troia,trincea,Star Wars,mondiale
pace|peace|paix|paz:colomba,guerra,John Lennon,hippie,Gandhi,Nobel,arcobaleno,ramo d'ulivo
battaglia|battle|bataille|batalla:Waterloo,spada,navale,cuscino,esercito,Braveheart,Lepanto,generale
rivoluzione|revolution|révolution|revolución:Francia,Che Guevara,ghigliottina,1789,Lenin,barricata,Copernico,industriale
libertà|freedom|liberté|libertad:statua,New York,prigione,Mandela,uccello,William Wallace,Delacroix,farfalla
giustizia|justice|justice|justicia:bilancia,tribunale,Batman,benda,giudice,Themis,spada,vendetta
democrazia|democracy|démocratie|democracia:voto,Atene,dittatura,parlamento,popolo,elezione,Pericle,libertà
potere|power|pouvoir|poder:trono,Spider-Man,anello,Machiavelli,presidente,soldi,Voldemort,corruzione
sciopero|strike|grève|huelga:treno,venerdì,sindacato,operaio,Francia,piazza,fame,cartello
crimine|crime|crime|crimen:prigione,CSI,ladro,Gotham,indizio,polizia,mafia,castigo
omicidio|murder|meurtre|asesinato:arma,Cluedo,detective,sangue,movente,alibi,Agatha Christie,Orient Express
rapina|robbery|braquage|atraco:banca,passamontagna,pistola,La casa di carta,ostaggio,Dalí,gioielleria,fuga
pistola|gun|pistolet|pistola:proiettile,James Bond,cowboy,acqua,duello,polizia,roulette russa,grilletto
fucile|rifle|fusil|fusil:cacciatore,cecchino,soldato,Cechov,Garibaldi,doppietta,safari,mirino
spada|sword|épée|espada:Excalibur,cavaliere,Zorro,laser,duello,samurai,roccia,Damocle
bomba|bomb|bombe|bomba:Hiroshima,esplosione,filo rosso,conto alla rovescia,Oppenheimer,calorie,artificieri,terrorista
proiettile|bullet|balle de fusil|bala:pistola,Matrix,argento,foro,giubbotto,sceriffo,velocità,Kennedy
arma|weapon|arme|arma:Cluedo,guerra,delitto,porto d'armi,duello,museo,polizia,letale
* salute, medico, ospedale, paziente, corpo, paura, farmacia, guarigione
malattia|illness|maladie|enfermedad:febbre,letto,virus,ospedale,Molière,medicina,contagio,certificato
febbre|fever|fièvre|fiebre:termometro,trentotto,sudore,sabato sera,brivido,scuola saltata,aspirina,delirio
raffreddore|cold (illness)|rhume|resfriado:naso,fazzoletto,starnuto,inverno,tosse,tisana,Rudolph,vitamina C
tosse|cough|toux|tos:sciroppo,gola,fumatore,teatro,miele,notte,gomito,caramella
dolore|pain|douleur|dolor:aspirina,ferita,urlo,dentista,parto,cuore spezzato,Leopardi,mignolo contro lo spigolo
ferita|wound|blessure|herida:cerotto,sangue,sale,cicatrice,guerra,disinfettante,ginocchio,Harry Potter
medicina|medicine|médicament|medicina:pillola,sciroppo,foglietto illustrativo,ricetta,amara,zucchero,Ippocrate,dose
pillola|pill|pilule|pastilla:Matrix,acqua,blu,anticoncezionale,blister,dose,amara,Morpheus
siringa|syringe|seringue|jeringuilla:ago,vaccino,paura,braccio,infermiere,sangue,Pulp Fiction,insulina
vaccino|vaccine|vaccin|vacuna:Covid,braccio,ago,mucca,Pasteur,no vax,influenza,neonato
virus|virus|virus|virus:Covid,computer,mascherina,contagio,influenza,laboratorio,Wuhan,zombie
operazione|surgery|opération|operación:chirurgo,bisturi,anestesia,cicatrice,allegro chirurgo,sala,Grey's Anatomy,sangue
allergia|allergy|allergie|alergia:primavera,polline,starnuto,arachide,gatto,polvere,prurito,occhi rossi
cerotto|plaster|pansement|tirita:ferita,ginocchio,strappare,sangue,bambino,vescica,nicotina,disinfettante
gravidanza|pregnancy|grossesse|embarazo:nove mesi,pancia,voglie,cicogna,test,nausea,ecografia,Juno
nascita|birth|naissance|nacimiento:neonato,cicogna,Venere,ospedale,compleanno,cometa,fiocco,cordone
morte|death|mort|muerte:falce,cimitero,Settimo sigillo,funerale,scheletro,nero,Venezia,Voldemort
funerale|funeral|enterrement|funeral:bara,nero,fiore,lacrima,prete,cimitero,marcia,quattro matrimoni
vita|life|vie|vida:morte,Benigni,nascita,DNA,respiro,cellula,Monty Python,linea della mano
salute|health|santé|salud:mela,medico,brindisi,starnuto,sport,dieta,ferro,desiderio di Capodanno,vitamina, acqua, sonno, verdura
sonno|sleep|sommeil|sueño (dormir):letto,Bella Addormentata,russare,pecora,cuscino,sbadiglio,otto ore,caffè
dieta|diet|régime|dieta (alimentaria):bilancia,insalata,lunedì,mediterranea,fame,prova costume,calorie,Dukan
sigaretta|cigarette|cigarette|cigarrillo:accendino,fumo,polmone,Marlboro,pausa,vizio,Humphrey Bogart,posacenere
droga|drug|drogue|droga:Breaking Bad,Pablo Escobar,spacciatore,dipendenza,Trainspotting,cane antidroga,Amsterdam,overdose
* emozione, sentimento, cuore, psicologo, persona, vita, poesia, canzone
amore|love|amour|amor:San Valentino,bacio,Romeo,Cupido,farfalla,cieco,matrimonio,Beatles
odio|hate|haine|odio:nemico,amore,rabbia,vendetta,guerra,social network,suocera,bullo
felicità|happiness|bonheur|felicidad:sorriso,Al Bano e Romina,Will Smith,gelato,lacrima,soldi,ricerca,Pharrell Williams
tristezza|sadness|tristesse|tristeza:lacrima,pioggia,Inside Out,gelato,blu,pagliaccio,addio,lunedì
paura|fear|peur|miedo:buio,ragno,urlo,brivido,Halloween,fantasma,Dante,novanta
rabbia|anger|colère|ira:Hulk,rosso,urlo,cane,pugno,Achille,peccato capitale,traffico
gioia|joy|joie|alegría:sorriso,Beethoven,lacrima,Inside Out,esultanza,neonato,saltare,festa
sorpresa|surprise|surprise|sorpresa:uovo di Pasqua,Kinder,compleanno,regalo,bocca aperta,festa,colpo di scena,scatola
speranza|hope|espoir|esperanza:verde,ultima a morire,Pandora,Obama,Star Wars,naufrago,preghiera,luce
sentimento|feeling|sentiment|sentimiento:cuore,amore,romanticismo,poeta,diario,nostalgia,Morris Albert,confuso,felicità, tristezza, lettera, gioia
bacio|kiss|baiser|beso:labbra,Perugina,Klimt,rospo,vischio,Giuda,San Valentino,film
abbraccio|hug|étreinte|abrazo:braccio,orso,amico,koala,gratis,addio,aeroporto,calore
gelosia|jealousy|jalousie|celos:Otello,fidanzato,verde,telefono controllato,ex,tradimento,fratello minore,litigio
vergogna|shame|honte|vergüenza:guancia rossa,foglia di fico,Game of Thrones,nascondersi,Cersei,errore,nudo,Adamo
orgoglio|pride|fierté|orgullo:pregiudizio,leone,pavone,Jane Austen,peccato capitale,arcobaleno,medaglia,genitori
coraggio|courage|courage|valor:leone,eroe,cane fifone,soldato,Don Abbondio,Ribelle,medaglia,paura
solitudine|loneliness|solitude|soledad:Garcia Marquez,cent'anni,isola,gatto,Robinson Crusoe,vecchiaia,silenzio,Pausini
amicizia|friendship|amitié|amistad:cane,braccialetto,Frodo e Sam,fiducia,segreto,Facebook,birra,per sempre
ricordo|memory|souvenir (mémoire)|recuerdo (memoria):fotografia,elefante,nostalgia,Proust,Alzheimer,diario,infanzia,Dory
fortuna|luck|chance|suerte:quadrifoglio,ruota,coccinella,tredici,ferro di cavallo,lotteria,Gastone,bendata
sfortuna|bad luck|malchance|mala suerte:gatto nero,specchio rotto,diciassette,Paperino,scala,Fantozzi,sale,nuvola
noia|boredom|ennui|aburrimiento:sbadiglio,Moravia,riunione,domenica pomeriggio,pioggia,orologio,lezione,Bart Simpson
scherzo|joke|blague|broma:aprile,telefonata,risata,Amici miei,carnevale,cuscino rumoroso,Joker,amico
risata|laugh|rire|risa:barzelletta,iena,solletico,Joker,comico,pancia,contagiosa,Stanlio e Ollio
pianto|crying|pleurs|llanto:lacrima,neonato,cipolla,fazzoletto,film,Titanic,muro,coccodrillo
urlo|scream|cri|grito:Munch,paura,Tarzan,Tardelli,stadio,film horror,gola,mercato
stress|stress|stress|estrés:lavoro,esame,traffico,yoga,capelli bianchi,pallina antistress,scadenza,cortisolo
fiducia|trust|confiance|confianza:amico,banca,governo,segreto,bugia,cadere all'indietro,stretta di mano,password
* pensiero, filosofia, discorso, società, persona, mente, libro, vita
idea|idea|idée|idea:lampadina,Platone,genio,invenzione,cervello,Eureka,Ikea,doccia
pensiero|thought|pensée|pensamiento:Rodin,Cartesio,cervello,filosofo,nuvoletta,insonnia,viola,telepatia
problema|problem|problème|problema:matematica,soluzione,Houston,compito,treno che parte alle nove,Fantozzi,telefono,stress
soluzione|solution|solution|solución:problema,enigma,chimica,lente a contatto,Settimana Enigmistica,risposta,Sherlock Holmes,cubo di Rubik
verità|truth|vérité|verdad:bugia,giuramento,tribunale,X-Files,nuda,Pinocchio,obbligo,Jim Carrey
bugia|lie|mensonge|mentira:naso,Pinocchio,gambe corte,politico,poligrafo,curriculum,scusa,tradimento
segreto|secret|secret|secreto:diario,spia,cassaforte,Pulcinella,sussurro,password,Victoria,tomba
errore|mistake|erreur|error:gomma,matita rossa,404,scusa,umano,imparare,calcolo,arbitro
scelta|choice|choix|elección (opción):bivio,Matrix,Sophie,menù,dubbio,moneta,Hercules,cavo rosso o blu
motivo|reason|raison|motivo:perché,scusa,delitto,ragione,causa,melodia,ricorso,tappezzeria
regola|rule|règle (norme)|regla (norma):arbitro,Fight Club,gioco,scuola,eccezione,infrangere,fuorigioco,cartello
ordine|order|ordre|orden:armadio,alfabeto,generale,Marie Kondo,caos,ristorante,Amazon,Fenice
caos|chaos|chaos|caos:disordine,farfalla,traffico,Joker,camera di un adolescente,universo,trasloco,greco antico
cambiamento|change|changement|cambio:bruco,Obama,trasloco,Gattopardo,camaleonte,climatico,taglio di capelli,Bowie
inizio|beginning|début|principio:alba,fine,via,Genesi,gennaio,prima pagina,Batman,seme
fine|end|fin|fin:titoli di coda,morte,traguardo,The Doors,addio,punto,Apocalisse,inizio
causa|cause|cause|causa:effetto,tribunale,avvocato,scintilla,domino,perché,ribelle senza,motivo
risultato|result|résultat|resultado:partita,matematica,analisi del sangue,elezione,uguale,esame,totocalcio,somma
esempio|example|exemple|ejemplo:dizionario,imitare,genitori,insegnante,modello,campione,matematica,caso
differenza|difference|différence|diferencia:Settimana Enigmistica,sottrazione,gemello,resto,uguale,confronto,trova,raccolta
progetto|project|projet|proyecto:architetto,Erasmus,Manhattan,scadenza,squadra,PowerPoint,futuro,strega di Blair
piano|plan|plan|plan:strategia,B,A-Team,rapina,professore,mappa,vacanza,Marshall
consiglio|advice|conseil|consejo:nonna,amico,oroscopo,non richiesto,psicologo,saggio,gratis,TripAdvisor
aiuto|help|aide|ayuda:SOS,Beatles,112,urlo,mano,amico,volontario,supereroe
promessa|promise|promesse|promesa:mignolo,politico,anello,matrimonio,marinaio,I promessi sposi,dito incrociato,Capodanno
decisione|decision|décision|decisión:moneta,giudice,capo,bivio,dubbio,firma,arbitro,Ponzio Pilato
opinione|opinion|avis|opinión:sondaggio,social network,suocera,talk show,recensione,litigio,voto,giornale
esperienza|experience|expérience|experiencia:curriculum,colloquio,barba bianca,Jimi Hendrix,errore,viaggio,anziano,videogioco
conoscenza|knowledge|connaissance|conocimiento:libro,mela,Adamo,scuola,Wikipedia,potere,Socrate,curiosità
intelligenza|intelligence|intelligence|inteligencia:Einstein,artificiale,quoziente,ChatGPT,delfino,scacchi,volpe,secchione
curiosità|curiosity|curiosité|curiosidad:gatto,bambino,serratura,Marte,Alice,scienziato,Pandora,vicino
fantasia|imagination|imagination|imaginación:bambino,unicorno,Rodari,Disney,scrittore,sogno,SpongeBob,arcobaleno
memoria|memory (mind)|mémoire|memoria:elefante,Memento,Dory,chiavetta USB,post-it,poesia,Alzheimer,gioco delle coppie
attenzione|attention|attention|atención:cartello,cane,pavimento bagnato,insegnante,gradino,like,scossa,fragile
dubbio|doubt|doute|duda:Amleto,Cartesio,punto interrogativo,bivio,San Tommaso,quiz,indizio,sopracciglio alzato
possibilità|possibility|possibilité|posibilità:porta,probabilità,futuro,seconda,dado,scelta,lotteria,Eminem
rischio|risk|risque|riesgo:casinò,Risiko,equilibrista,paracadute,assicurazione,azzardo,casco,borsa
pericolo|danger|danger|peligro:cartello,teschio,squalo,alta tensione,burrone,rosso,Dangerous,coraggio
successo|success|succès|éxito:fama,tappeto rosso,vittoria,scala,Hollywood,invidia,applauso,soldi
obiettivo|goal (aim)|objectif|objetivo:bersaglio,fotografo,traguardo,Capodanno,missione,freccia,Risiko,lista
missione|mission|mission|misión:Tom Cruise,Apollo 13,Africa,suora,spia,impossibile,soldato,Dio
abitudine|habit|habitude|costumbre:caffè,monaco,routine,mordersi le unghie,Svizzera,ripetizione,sigaretta,mattina
* mistero, fantasia, fede, storia, leggenda, libro, film, credere
Dio|God|Dieu|Dios:chiesa,barba bianca,Bibbia,Morgan Freeman,preghiera,creazione,Michelangelo,cielo
religione|religion|religion|religión:chiesa,papa,Bibbia,moschea,Marx,preghiera,Buddha,ora alternativa
preghiera|prayer|prière|oración:mani giunte,ginocchio,Madonna,chiesa,rosario,Mecca,candela,Amen
Bibbia|Bible|Bible|Biblia:Mosè,comodino d'albergo,Vangelo,Gutenberg,Genesi,prete,apostolo,giuramento
croce|cross|croix|cruz:Gesù,chiesa,vampiro,pronto soccorso,Svizzera,tomba,cimitero,X
angelo|angel|ange|ángel:ala,aureola,Natale,Lucifero,Charlie,Victoria's Secret,custode,arpa
diavolo|devil|diable|diablo:corna,Prada,inferno,Milan,forcone,Faust,coda,Tasmania
inferno|hell|enfer|infierno:Dante,fuoco,diavolo,AC/DC,peccato,caldo,Virgilio,girone
paradiso|paradise|paradis|paraíso:Adamo,angelo,Beatrice,nuvola,mela,spiaggia tropicale,Coolio,fiscale
fantasma|ghost|fantôme|fantasma:lenzuolo,Ghostbusters,castello,catena,Casper,Pac-Man,Canterville,Patrick Swayze
mostro|monster|monstre|monstruo:Loch Ness,Frankenstein,armadio,Halloween,biscotto,Monsters & Co.,letto,Medusa
strega|witch|sorcière|bruja:scopa,Salem,cappello,gatto nero,Halloween,calderone,Hansel e Gretel,verruca
vampiro|vampire|vampire|vampiro:Dracula,sangue,aglio,Twilight,pipistrello,croce,Transilvania,bara
drago|dragon|dragon|dragón:fuoco,San Giorgio,Il trono di spade,Cina,cavaliere,Smaug,uovo,Dragon Ball
zombie|zombie|zombie|zombi:The Walking Dead,cervello,Michael Jackson,morto,apocalisse,Romero,lento,tomba
alieno|alien|extraterrestre|extraterrestre:E.T.,Area 51,UFO,Marte,verde,Sigourney Weaver,Roswell,cerchi nel grano
fata|fairy|fée|hada:bacchetta,Trilli,ali,Cenerentola,Pinocchio,topolino dei denti,bosco,turchina
unicorno|unicorn|licorne|unicornio:corno,arcobaleno,cavallo,vergine,bambina,Scozia,rosa,start-up
sirena|mermaid|sirène|sirena:Ariel,Ulisse,coda,Copenaghen,canto,Starbucks,scoglio,Andersen
magia|magic|magie|magia:Harry Potter,bacchetta,coniglio,Disney,Merlino,abracadabra,illusione,strega
miracolo|miracle|miracle|milagro:Lourdes,San Gennaro,pani e pesci,Gesù,Padre Pio,34ª strada,santo,acqua in vino
tesoro|treasure|trésor|tesoro:pirata,mappa,Gollum,forziere,isola,oro,caccia,X
corona|crown|couronne|corona:re,trono,oro,Elisabetta,dente,Netflix,Fabrizio,alloro
trono|throne|trône|trono:re,spada,corona,bagno,Westeros,Uomini e donne,regina,erede
maschera|mask|masque|máscara:carnevale,Venezia,Zorro,Batman,Jim Carrey,Covid,teatro,Dalí
destino|fate|destin|destino:oroscopo,Edipo,stella,Forza,mano,tarocchi,lettera nella bottiglia,moira
anima|soul|âme|alma:diavolo,corpo,gemello,21 grammi,musica nera,paradiso,Pixar,Dorian Gray
mito|myth|mythe|mito:Zeus,Grecia,Ercole,Icaro,Minotauro,dei,James Dean,Olimpo
* animale, natura, zampa, zoo, documentario, coda, fotografia, veterinario
cane|dog|chien|perro:abbaiare,osso,guinzaglio,Lassie,fedeltà,pulce,cuccia,postino
gatto|cat|chat|gato:miagolare,sette vite,topo,Garfield,lettiera,Egitto,baffi,stivale
cavallo|horse|cheval|caballo:sella,Troia,cowboy,zoccolo,scacchi,Spirit,scommessa,carota
mucca|cow|vache|vaca:latte,Milka,India,campanaccio,erba,bistecca,Svizzera,macchia
maiale|pig|cochon|cerdo:prosciutto,fango,Peppa Pig,rosa,salvadanaio,Orwell,grugnito,tre
pecora|sheep|mouton|oveja:lana,insonnia,Dolly,pastore,nera,lupo,formaggio,gregge
capra|goat|chèvre|cabra:Sgarbi,Heidi,formaggio,corna,montagna,barba,Messi,Picasso
topo|mouse (animal)|souris|ratón:formaggio,gatto,Mickey,buco,trappola,Ratatouille,Tom e Jerry,computer
coniglio|rabbit|lapin|conejo:carota,Pasqua,Alice,mago,Bugs Bunny,Playboy,orecchie,Roger
leone|lion|lion|león:criniera,re,Simba,savana,Venezia,ruggito,Metro-Goldwyn-Mayer,agosto
tigre|tiger|tigre|tigre:strisce,Shere Khan,India,Vita di Pi,arancione,Rocky,Salgari,cereali
elefante|elephant|éléphant|elefante:proboscide,Dumbo,avorio,Annibale,memoria,topo,cristalleria,Babar
orso|bear|ours|oso:miele,letargo,Yoghi,Berlino,Baloo,abbraccio,salmone,DiCaprio
lupo|wolf|loup|lobo:Cappuccetto Rosso,luna,Roma,tre porcellini,ululato,branco,pecora,Wall Street
volpe|fox|renard|zorro:furbizia,uva,Piccolo Principe,rosso,Pinocchio,gallina,caccia,pelliccia
scimmia|monkey|singe|mono:banana,Darwin,King Kong,albero,Gazzè,Tarzan,Gabbani,dispettoso
serpente|snake|serpent|serpiente:Eva,veleno,Voldemort,strisciare,Kaa,Cleopatra,muta,Medusa
rana|frog|grenouille|rana:stagno,principe,Kermit,salto,verde,Francia,mosca,gracidare
uccello|bird|oiseau|pájaro:ala,nido,Hitchcock,volare,piuma,gabbia,Twitter,ramo
gallina|hen|poule|gallina:uovo,pollaio,Rosita,fattoria,cresta,Banderas,brodo,Galline in fuga
gallo|rooster|coq|gallo:alba,Francia,chicchirichì,cresta,San Pietro,pollaio,Tottenham,banderuola
anatra|duck|canard|pato:Paperino,stagno,arancia,Donald,brutto,becco,Ducati,quack
aquila|eagle|aigle|águila:Lazio,America,rapace,Gandalf,montagna,Romani,vista,Hogwarts
squalo|shark|requin|tiburón:pinna,Spielberg,dente,surf,Australia,sangue,Baby Shark,oceano
balena|whale|baleine|ballena:Moby Dick,Pinocchio,Giona,oceano,gigante,plancton,Giappone,canto
delfino|dolphin|dauphin|delfín:Flipper,intelligenza,acquario,salto,tatuaggio,mare,Olimpiadi,sonar
ape|bee|abeille|abeja:miele,Maia,fiore,pungiglione,alveare,regina,Piaggio,strisce
formica|ant|fourmi|hormiga:cicala,briciola,fila,zucchero,laboriosità,regina,Marvel,formicaio
farfalla|butterfly|papillon|mariposa:bruco,stomaco,ala,Belén,effetto,nuoto,Puccini,fiore
ragno|spider|araignée|araña:tela,Spider-Man,otto,paura,Aragog,mosca,soffitto,Lucia
mosca|fly|mouche|mosca:cacca,ronzio,Russia,Cronenberg,zuppa,ragno,cavallo,tazzina
zanzara|mosquito|moustique|mosquito:estate,sangue,prurito,ronzio,malaria,notte,zampirone,Jurassic Park
tartaruga|turtle|tortue|tortuga:guscio,Ninja,lento,Achille,lepre,cento anni,addominali,Momo
coccodrillo|crocodile|crocodile|cocodrilo:lacrima,Capitan Uncino,Lacoste,Nilo,borsa,Australia,dente,palude
dinosauro|dinosaur|dinosaure|dinosaurio:Jurassic Park,meteorite,fossile,estinto,T-Rex,uovo,Barney,museo
animale|animal|animal|animal:zoo,Noè,fattoria,Orwell,istinto,Piero Angela,cane,domestico,gatto, giungla, cucciolo, Noè, zampa
gabbia|cage|cage|jaula:uccello,criceto,sbarre,zoo,Nicolas,prigione,canarino,matto,tigre, leone, pappagallo, squalo
nido|nest|nid|nido:uovo,uccello,ramo,rondine,cuculo,vespa,Pechino,culla
piuma|feather|plume|pluma:uccello,cuscino,leggero,Forrest Gump,indiano,Dumbo,solletico,inchiostro
ala|wing|aile|ala:aereo,uccello,Icaro,angelo,Red Bull,pollo,castello,farfalla
coda|tail|queue|cola:scimmia,cane,capelli,diavolo,lucertola,cavallo,sirena,aereo
corno|horn|corne|cuerno:toro,Napoli,rinoceronte,vichingo,unicorno,scaramanzia,Africa,tradimento
* aspetto, geometria, arte, vista, descrizione, design, matematica, misura
colore|colour|couleur|color:arcobaleno,pennello,semaforo,pittore,matita,Pantone,camaleonte,daltonico
rosso|red|rouge|rojo:sangue,Ferrari,semaforo,fragola,toro,Taylor Swift,vino,vergogna
blu|blue|bleu|azul:mare,Puffi,Avatar,cielo,Picasso,Modugno,sangue,jeans
verde|green|vert|verde:erba,Hulk,Irlanda,speranza,Shrek,semaforo,ecologia,rana
giallo|yellow|jaune|amarillo:sole,limone,Simpson,Pikachu,taxi,Coldplay,girasole,sottomarino
nero|black|noir|negro:notte,Batman,lutto,gatto,buco,caffè,Rolling Stones,pantera
bianco|white|blanc|blanco:neve,sposa,latte,Juventus,Moby Dick,dentifricio,orso,fantasma
forma|shape|forme|forma:cerchio,nuvola,torta,biscotto,geometria,palestra,Tetris,stampo
cerchio|circle|cercle|círculo:compasso,ruota,Giotto,pi greco,Olimpiadi,fuoco,pizza,Il re leone
quadrato|square (shape)|carré|cuadrato:quattro,SpongeBob,dado,scacchi,radice,ring,Kandinskij,Malevič
triangolo|triangle|triangle|triángulo:Pitagora,piramide,Bermuda,Renato Zero,Toblerone,tre,emergenza,amanti
linea|line|ligne|línea:righello,retta,metropolitana,dieta,telefono,rosa,geometria,confine,treno, matita, fila, arrivo
punto|dot|point|punto:finale,fine,G,esclamativo,ago,sutura,classifica,Kandinskij
angolo|corner|coin|esquina:novanta gradi,strada,castigo,calcio (sport),Dirty Dancing,geometria,ragnatela,cottura
altezza|height|hauteur|altura:vertigini,basket,metro,torre,montagna,tacco,giraffa,Everest
peso|weight|poids|peso:bilancia,dieta,palestra,Messico,elefante,chilo,gravità,valigia
velocità|speed|vitesse|velocidad:autovelox,Ferrari,Bolt,Flash,luce,Sonic,ghepardo,multa
distanza|distance|distance|distancia:chilometro,mappa,sociale,relazione,Skype,maratona,luce,binocolo
misura|size|taille|tamaño:metro,scarpa,sarto,righello,XL,litro,Hobbit,taglia,chilo, distanza, bilancia
centro|centre|centre|centro:bersaglio,freccia,commerciale,città,Guglielmo Tell,gravità,sociale,terra
lato|side|côté|lado:oscuro,triangolo,Darth Vader,dado,letto,quadrato,B,forza
superficie|surface|surface|superficie:lago,tavolo,area,sottomarino,ghiaccio,liscia,pavimento,Microsoft
metà|half|moitié|mitad:cinquanta percento,mela,amore,Thanos,torta,due,Platone,dividere
pezzo|piece|morceau|trozzo:puzzle,torta,LEGO,scacchi,formaggio,ricambio,torre,rompere
gruppo|group|groupe|grupo:WhatsApp,sangue,Beatles,amico,montagna,Mondiali,squadra,terapia
lista|list|liste|lista:spesa,Schindler,Babbo Natale,Tarantino,invitato,desiderio,post-it,attesa
bellezza|beauty|beauté|belleza:Miss Italia,Venere,specchio,Dostoevskij,estetista,grande,bestia,Elena di Troia
moda|fashion|mode|moda:Milano,passerella,Armani,Prada,Vogue,Parigi,influencer,modella
odore|smell|odeur|olor:naso,profumo,puzza,formaggio,cane,calzino,fiore,pioggia
gusto|taste|goût|gusto:gelato,lingua,amaro,ricetta,pistacchio,cinque,palato,cattivo
* oggetto, casa, borsa, negozio, regalo, tasca, plastica, cassetto
oggetto|object|objet|objeto:smarrito,museo,soffitta,mercatino,collezione,asta,desiderio,volante non identificato
cosa|thing|chose|cosa:Fantastici Quattro,nomi città,nostra,oggetto,Addams,indovinello,soffitta,qualcosa,scatola, tasca, regalo, segreto, armadio
borraccia|water bottle|gourde|cantimplora:montagna,acqua,palestra,Greta Thunberg,ciclista,scuola,deserto,alluminio
fazzoletto|tissue|mouchoir|pañuelo:naso,raffreddore,lacrima,Otello,addio al treno,starnuto,mago,Tempo
pettine|comb|peigne|peine:capelli,denti,Fonzie,pidocchi,calvo,nodo,parrucchiere,Sirenetta
spazzola|hairbrush|brosse à cheveux|cepillo:capelli,cento colpi,Rapunzel,microfono finto,phon,setola,bambola,cavallo,bagno, specchio, coniglio, treccia, doccia
rasoio|razor|rasoir|maquinilla de afeitar:barba,Gillette,Occam,schiuma,taglio,barbiere,Sweeney Todd,mattina
crema|cream (skin)|crème pour la peau|crema:sole,ruga,mano,spiaggia,tubetto,massaggio,spalmare,Nivea
shampoo|shampoo|shampooing|champú:capelli,doccia,schiuma,forfora,occhi che bruciano,flacone,parrucchiere,Gaber
carta igienica|toilet paper|papier toilette|papel higiénico:bagno,rotolo,lockdown,cane,mummia,strappo,scorta,mascherina
pannolino|diaper|couche|pañal:neonato,cacca,puzza,borotalco,cambio,notte insonne,papà,Pampers
passeggino|stroller|poussette|carrito de bebé:neonato,parco,ruota,mamma,scale,Potëmkin,sonnellino,marciapiede
culla|cradle|berceau|cuna:neonato,ninna nanna,Gesù,dondolare,civiltà,sonno,legno,giostrina
busta|envelope|enveloppe|sobre:lettera,francobollo,Oscar,Maria De Filippi,leccare,matrimonio,paga,rossa
francobollo|stamp|timbre|sello:lettera,collezione,leccare,cartolina,Gronchi rosa,postino,regina,dentellato
pacco|parcel|colis|paquete:Amazon,corriere,fiocco,Affari tuoi,Natale,nonna del Sud,scotch,campanello
borsone|sports bag|sac de sport|bolsa de deporte:palestra,scarpe da ginnastica,calcetto,puzza,rapina,asciugamano,spalla,spogliatoio
carrello|shopping cart|chariot|carrito:supermercato,moneta,ruota storta,spesa,aeroporto,bambino,Amazon,Indiana Jones,cassa, frutta, lista
bilancia|scale|balance|balanza:dieta,peso,giustizia,zodiaco,bugiarda,farmacia,mercato,bagno
termometro|thermometer|thermomètre|termómetro:febbre,mercurio,gradi,Celsius,ascella,estate,infermiere,carne al forno
calcolatrice|calculator|calculatrice|calculadora:matematica,numero,tasto,commercialista,Casio,somma,Pascal,copiare
lente|lens|loupe|lupa:Sherlock Holmes,formica bruciata,occhio,francobollo,detective,occhiali,Galileo,indizio
magnete|magnet|aimant|imán:frigorifero,ferro,polo,bussola,Magneto,attrazione,souvenir,opposti
telescopio|telescope|télescope|telescopio:stella,Galileo,Hubble,luna,astronomo,lente,James Webb,osservatorio
microscopio|microscope|microscope|microscopio:cellula,laboratorio,batterio,vetrino,scienziato,lente,CSI,piccolo
binocolo|binoculars|jumelles|prismáticos:spia,teatro,uccello,safari,lontano,cavallo,Hitchcock,soldato
bandierina|pennant|fanion|banderín:guardalinee,calcio d'angolo,golf,castello di sabbia,festa,slalom,tifoso,vento
etichetta|label|étiquette|etiqueta:prezzo,vestito,vino,galateo,lavaggio,taglia,barattolo,Made in Italy
nodo|knot|nœud|nudo:cravatta,scarpa,marinaio,corda,scout,Gordio,gola,cuffie
buco|hole|trou|agujero:calzino,ozono,formaggio,nero,golf,talpa,ciambella,serratura
bolla|bubble|bulle|burbuja:sapone,spumante,gomma da masticare,scoppiare,fumetto,calciomercato,vasca,idromassaggio
macchia|stain|tache|mancha:sugo,camicia,Rorschach,dalmata,vino,lavatrice,Don Chisciotte,smacchiatore
barattolo|jar|bocal|tarro:marmellata,Nutella,coperchio,biscotto,nonna,vetro,conserva,Andy Warhol
gomma da masticare|chewing gum|chewing-gum|chicle:bolla,sotto il banco,scarpa,alito,menta,America,mascella,Brooklyn
* persona, società, comunicazione, vita, parola, gente, giornata, incontro
nome|name|nom|nombre:rosa,anagrafe,battesimo,citofono,passaporto,Shakespeare,cognome,neonato
persona|person|personne|persona:folla,corpo,carattere,Bergman,gente,individuo,educazione,anima,nome, corpo, voce, identità
gente|people|gens|gente:folla,piazza,coda,strada,metropolitana,concerto,chiacchiera,Mediaset,città, festa, spiaggia
folla|crowd|foule|multitud:stadio,concerto,claustrofobia,metropolitana,Manzoni,transenna,Black Friday,piazza,papa, urlo, mercato
gruppo di amici|gang|bande|pandilla:adolescente,muretto,Goonies,bullo,motorino,Stand by Me,pizza,sabato sera
conversazione|conversation|conversation|conversación:caffè,telefono,silenzio,meteo,cena,chiacchiera,ascolto,ascensore
discorso|speech|discours|discurso:microfono,re balbuziente,Oscar,politico,testimone di nozze,Martin Luther King,applauso,foglietto
litigio|argument|dispute|discusión:piatto rotto,coppia,urlo,parcheggio,fratello,pace,porta sbattuta,eredità
saluto|greeting|salutation|saludo:mano,ciao,inchino,militare,bacio sulla guancia,cartolina,porta,Spock
incontro|encounter|rencontre|encuentro:appuntamento,Tinder,boxe,stretta di mano,caso,bar,terzo tipo,destino
appuntamento|appointment|rendez-vous|cita:agenda,dentista,cena,fiore,ritardo,Tinder,primo,orologio
invito|invitation|invitation|invitación:festa,busta,matrimonio,RSVP,ballo,gufo,cena,vampiro
visita|visit|visite|visita:museo,ospedale,nonna,medico,suocera,campanello,guida,prigione
scusa|excuse|excuse|excusa:cane che ha mangiato i compiti,ritardo,fiore,traffico,Justin Bieber,bugia,mal di testa,perdono
lingua straniera|foreign language|langue étrangère|idioma extranjero:Duolingo,accento,viaggio,grammatica,Erasmus,the pen is on the table,traduttore,Babele
abitante|inhabitant|habitant|habitante:città,villaggio,casa,censimento,Terra,isola,quartiere,popolo
popolo|people (nation)|peuple|pueblo (gente):nazione,re,rivoluzione,Egitto,elezione,Mosè,piazza,sovranità
bambinaia|babysitter|nounou|niñera:Mary Poppins,Tata,pannolino,Mrs. Doubtfire,ninna nanna,parco,Tata Lucia,merenda
bullo|bully|harceleur|matón:scuola,Nelson,merenda rubata,Biff,cortile,secchione,banda,spinta
cultura|culture|culture|cultura:museo,libro,tradizione,Greci,teatro,viaggio,Alberto Angela,generale
tradizione|tradition|tradition|tradición:nonna,Natale,panettone,costume tipico,ricetta,processione,Violinista sul tetto,sagra
servizio|service|service|servicio:cameriere,tennis,telegiornale,militare,tazza,piatto,pubblico,ace
programma|program|programme|programa:computer,televisione,scuola,agenda,codice,teatro,elezione,spazio
giro|tour|tour|vuelta:Italia,giostra,turista,bicicletta,pista,mondo,Jules Verne,vinile
fila|queue|file d'attente|fila:posta,pazienza,supermercato,inglesi,furbo,numeretto,museo,formica,concerto, biglietto, noia
serie|series|série|serie:Netflix,puntata,Friends,divano,spoiler,stagione,A,maratona
capolavoro|masterpiece|chef-d'œuvre|obra maestra:Monna Lisa,museo,Leonardo da Vinci,Louvre,genio,Cappella Sistina,film,asta
invenzione|invention|invention|invento:Edison,ruota,lampadina,Archimede Pitagorico,brevetto,Leonardo da Vinci,genio,telefono
scoperta|discovery|découverte|descubrimiento:Colombo,America,scienziato,1492,penicillina,acqua calda,canale TV,Eureka
esperimento|experiment|expérience scientifique|experimento:laboratorio,cavia,Frankenstein,esplosione,scienziato,provetta,Pavlov,fagiolo nel cotone
sistema|system|système|sistema:solare,nervoso,computer,operativo,Matrix,organizzazione,scommessa,metrico
metodo|method|méthode|método:Montessori,Galileo,scienza,Stanislavskij,ricetta,anticoncezionale,ordine,passo
qualità|quality|qualité|calidad:prezzo,certificato,Made in Italy,controllo,difetto,marchio,vino,quantità
effetto|effect|effet|efecto:farfalla,speciale,placebo,causa,domino,serra,biliardo,cinema
prova|proof|preuve|prueba:indizio,tribunale,DNA,impronta,orale,camerino,detective,fuoco
indizio|clue|indice|pista:Sherlock Holmes,impronta,Cluedo,detective,giallo,lente,soffiata,briciola
traccia|trace|trace|huella:impronta,neve,briciola,CD,tema di maturità,cane poliziotto,fango,DNA
spesa|shopping|courses|compras:supermercato,lista,carrello,sacchetto,sabato,scontrino,frigorifero,offerta
offerta|special offer|promotion|oferta:3x2,Black Friday,volantino,messa,irrinunciabile,Il padrino,domanda,sconto
sconto|discount|remise|descuento:saldi,percentuale,codice,Black Friday,cartellino,pena,contrattare,outlet
coppia|couple|couple|pareja:due,amore,divorzio,San Valentino,Noè,poker,ballo,calzino
compagnia|theater company|troupe|compañía:teatro,attore,anello,tournée,Shakespeare,circo,pullman,amico
aria condizionata|air conditioning|climatisation|aire acondicionado:estate,telecomando,torcicollo,ufficio,bolletta,freddo,litigio,treno
riscaldamento|heating|chauffage|calefacción:inverno,termosifone,bolletta,gas,globale,condominio,muscolo,pantofola
rifugio|shelter|refuge|refugio:montagna,cane abbandonato,polenta,bomba,tempesta,Anna Frank,alpinista,coperta
passo|step|pas|paso:Armstrong,ballo,piede,montagna,elefante,scala,Dolomiti,orma
* vita, casa, persona, natura, storia, viaggio, giornata, lavoro
mondo|world|monde|mundo:mappa,pianeta,Jules Verne,Mondiali,ottanta giorni,Sofia,bandiera,globo
terra|earth|terre|tierra:pianeta,contadino,blu,vaso,verme,luna,piatta,promessa
nord|north|nord|norte:bussola,Babbo Natale,freddo,polo,stella,Vichingo,Il trono di spade,Lega
sud|south|sud|sur:mare,pinguino,caldo,Napoli,bussola,emigrante,polo,Benvenuti
borsellino|purse|porte-monnaie|monedero:moneta,nonna,spiccioli,cerniera,tasca,borsa,scippo,ferro di cavallo,metallo, mercato, Capodanno
padrone|owner|maître|dueño:cane,guinzaglio,servo,Arlecchino,Django,casa,azienda,gatto
gambero|shrimp|crevette|gamba:Forrest Gump,rosa,indietro,salsa,crosta,sushi,mare,aperitivo
polpo|octopus|pieuvre|pulpo:tentacolo,otto,inchiostro,Paul,patata,Ursula,Galizia,ventosa
conchiglia|shell|coquillage|concha:mare,spiaggia,orecchio,Venere,collana,perla,Santiago,pasta
ragnatela|cobweb|toile d'araignée|telaraña:soffitta,Spider-Man,Halloween,mosca,angolo,filo,castello,polvere
candidato|candidate|candidat|candidato:elezione,colloquio,cravatta,manifesto,promessa,curriculum,Oscar,dibattito
pubblico|audience|public|público:teatro,applauso,stadio,De Filippi,poltrona,silenzio,standing ovation,concerto
applauso|applause|applaudissements|aplauso:mano,teatro,concerto,aereo atterrato,bis,sipario,foca,funerale
palco|stage|scène|escenario:cantante,Sanremo,sipario,microfono,attore,ansia,concerto,riflettori
sedile|seat|siège|asiento:automobile,cinema,treno,cintura,aereo,ribaltabile,cinepanettone,popcorn
tosaerba|lawnmower|tondeuse|cortacésped:prato,rumore,domenica mattina,benzina,vicino,Hank Hill,siepe,giardiniere
maniglia|handle|poignée|manija:porta,scassinatore,amore,cassetto,panico,girare,ascensore,metallo
campanello|doorbell|sonnette|timbre:porta,postino,ospite,scherzo,bicicletta,testimoni di Geova,cane,citofono
sipario|stage curtain|rideau de scène|telón:teatro,rosso,applauso,fine,velluto,attore,Muppets,palco
penisola|peninsula|péninsule|península:Italia,mare,Florida,iberica,geografia,istmo,Corea,stivale
bacchetta|wand|baguette magique|varita:mago,Harry Potter,fata,orchestra,Cenerentola,sambuco,scintilla,Olivander
squillo|ring tone|sonnerie|tono de llamada:telefono,cinema,Nokia,imbarazzo,sveglia,messaggio,tasca,scuola
`,

animals: `
@z: animale, documentario, natura
@felino: artigli, baffi, predatore, agile, fusa
@savana: savana, Africa, safari, Il re leone, branco
@canide: muso, zampa, ululato, branco, fiuto
@fatt: fattoria, stalla, contadino, campagna, fieno
@cortile: pollaio, uovo, becco, piuma, contadino, fattoria
@casa: domestico, veterinario, cuccia, bambino, coccole, gabbia
@uccello: becco, piuma, ala, volare, nido
@rapace: rapace, artigli, preda, vista
@acq: stagno, lago, acqua, zampa palmata
@mare: mare, oceano, acquario, nuotare, Alla ricerca di Nemo
@pesce: pinna, branchie, pescatore, rete da pesca
@cetaceo: mammifero, respiro, freddo, pinna
@inv: scogli, ristorante, spiaggia, senza ossa
@rett: rettile, squame, sangue freddo, coda, terrario
@serp: veleno, strisciare, lingua biforcuta, paura, muta
@anf: anfibio, stagno, umidità, girino, pelle
@ins: insetto, sei zampe, estate, antenna, ronzio, giardino
@picc: giardino, piccolo, schifo, foglia, sasso, terra
@bosco: bosco, autunno, cacciatore, foglia, tana, Bambi
@mont: montagna, neve, altitudine, arrampicata, corna, sentiero
@rod: roditore, denti, tana, noce, coda, piccolo
@prim: scimmia, albero, banana, Darwin, giungla, mani
@aus: Australia, marsupio, Sydney, isola, eucalipto
@polo: ghiaccio, freddo, polo, neve, riscaldamento globale
@des: deserto, sabbia, caldo, sete, Sahara
@sud: Sudamerica, Ande, Perù, foresta, Amazzonia
@nord: Nordamerica, bosco, Canada, notte, coda
#base
Leone|Lion|Lion|León @z @felino @savana: criniera, re, ruggito, Simba, zodiaco, Metro-Goldwyn-Mayer, Venezia
Tigre|Tiger|Tigre|Tigre @z @felino: strisce, arancione, India, Shere Khan, Vita di Pi, giungla, cereali, Rocky, Cina
Leopardo|Leopard|Léopard|Leopardo @z @felino @savana: macchie, pelliccia, moda, albero, veloce, notte
Ghepardo|Cheetah|Guépard|Guepardo @z @felino @savana: velocità, corsa, macchie, gazzella, cento all'ora, magro
Giaguaro|Jaguar|Jaguar|Jaguar @z @felino @sud: automobile, macchie, Maya, forte, nuotare, Aztechi
Puma|Cougar|Puma|Puma @z @felino: scarpe, montagna, America, sport, salto, marca, solitario, Ande
Gatto|Cat|Chat|Gato @z @felino @casa: miagolare, sette vite, topo, lettiera, Garfield, stivale, croccantini
Lince|Lynx|Lynx|Lince @z @felino: vista, orecchie, bosco, neve, coda corta, Iberia, raro, ciuffi
Cane|Dog|Chien|Perro @z @casa: abbaiare, guinzaglio, osso, Lassie, fedeltà, palla, scodinzolare, postino
Lupo|Wolf|Loup|Lobo @z @canide: Cappuccetto Rosso, luna, Roma, tre porcellini, pecora, bosco, Wall Street, fame
Volpe|Fox|Renard|Zorro @z @bosco: furbizia, uva, Piccolo Principe, gallina, pelliccia, Pinocchio, rossa, coda
Sciacallo|Jackal|Chacal|Chacal @z @canide @savana: carogna, Anubi, Egitto, avanzi, opportunista
Coyote|Coyote|Coyote|Coyote @z @canide: Willy, deserto, Messico, dinamite, Beep Beep, cactus, America, tequila
Dingo|Dingo|Dingo|Dingo @z @canide @aus: selvatico, cane, arancione, gallina, recinto
Mucca|Cow|Vache|Vaca @z @fatt: latte, macchie, campanaccio, formaggio, India, erba, bistecca, muggito
Maiale|Pig|Cochon|Cerdo @z @fatt: prosciutto, fango, rosa, Peppa Pig, grugnito, salvadanaio, coda arricciata, salame
Pecora|Sheep|Mouton|Oveja @z @fatt: lana, insonnia, Dolly, gregge, pastore, nera, lupo, belare
Capra|Goat|Chèvre|Cabra @z @fatt: barba, corna, formaggio, Heidi, latte, montagna, Messi, arrampicata
Cavallo|Horse|Cheval|Caballo @z @fatt: sella, zoccolo, Troia, cowboy, ippodromo, carota, scacchi, criniera
Asino|Donkey|Âne|Burro @z @fatt: orecchie, testardo, Shrek, raglio, Pinocchio, scuola, soma, presepe
Gallina|Hen|Poule|Gallina @z @cortile: brodo, cresta, coccodè, volpe, pulcino, cova, Galline in fuga
Gallo|Rooster|Coq|Gallo @z @cortile: alba, chicchirichì, Francia, cresta, sveglia, San Pietro, combattimento
Oca|Goose|Oie|Ganso @z @cortile: Campidoglio, foie gras, giuoco da tavolo, collo, Aristogatti, Nils Holgersson
Anatra|Duck|Canard|Pato @z @uccello @acq: Paperino, arancia, quack, brutto, fila, Pechino, pane
Tacchino|Turkey|Dinde|Pavo @z @cortile: Ringraziamento, America, Natale, ripieno, bargiglio, novembre, Mr. Bean
Coniglio|Rabbit|Lapin|Conejo @z @casa: carota, orecchie, Pasqua, mago, Alice, Bugs Bunny, tana, salto
Criceto|Hamster|Hamster|Hámster @z @casa @rod: ruota, guance, semi di girasole, notte, letargo
Cavia|Guinea pig|Cochon d'Inde|Cobaya @z @casa @rod: laboratorio, esperimento, Perù, pelo, fischio
Furetto|Ferret|Furet|Hurón @z @casa: lungo, puzza, tubo, Draco Malfoy, caccia, dispettoso, dormire, coniglio
Pappagallo|Parrot|Perroquet|Loro @z @uccello: pirata, parlare, ripetere, verde, trespolo, giungla, gabbia, Portobello, colori
Elefante|Elephant|Éléphant|Elefante @z @savana: proboscide, zanne, avorio, memoria, Dumbo, Annibale, grigio, topo
Rinoceronte|Rhinoceros|Rhinocéros|Rinoceronte @z @savana: corno, carica, Dürer, bracconiere, grigio, pelle spessa, estinzione
Ippopotamo|Hippopotamus|Hippopotame|Hipopótamo @z @savana: fiume, bocca, Pippo, pesante, fango, pannolini, Gloria, dorso
Bufalo|Buffalo|Buffle|Búfalo @z @savana: mozzarella, corna, Toro Seduto, ali di pollo, mandria, carica, Bill, formaggio, prateria, mucca
Giraffa|Giraffe|Girafe|Jirafa @z @savana: collo, alta, macchie, foglia, torcicollo, Melman, lingua blu
Zebra|Zebra|Zèbre|Cebra @z @savana: strisce, bianco e nero, pedone, cavallo, Marty, leone, codice a barre, Juventus
Gnu|Wildebeest|Gnou|Ñu @z @savana: migrazione, corna, mandria, fiume, Mufasa, coccodrillo, polvere, Linux
Antilope|Antelope|Antilope|Antílope @z @savana: corna, corsa, salto, leone, elegante, erba, fuga
Gazzella|Gazelle|Gazelle|Gacela @z @savana: corsa, ghepardo, elegante, Adidas, salto, occhi, preda, fuga
Iena|Hyena|Hyène|Hiena @z @savana: risata, Tarantino, carogna, Scar, notte, brutta, televisione
Aquila|Eagle|Aigle|Águila @z @uccello @rapace: Romani, America, montagna, Gandalf, Napoleone, Lazio, regina
Falco|Hawk|Faucon|Halcón @z @uccello @rapace: velocità, picchiata, Egitto, guanto, cavaliere, Ladyhawke, Millennium
Gufo|Owl|Hibou|Búho @z @uccello @rapace: notte, Harry Potter, saggezza, occhi, menagramo, albero, testa girevole
Civetta|Little owl|Chouette|Lechuza @z @uccello @rapace: Atene, notte, sfortuna, Minerva, seduttrice, occhi, saggezza
Avvoltoio|Vulture|Vautour|Buitre @z @uccello @rapace: carogna, deserto, morte, calvo, western, Libro della giungla, attesa
Cigno|Swan|Cygne|Cisne @z @uccello @acq: Čajkovskij, balletto, collo, bianco, nero, brutto anatroccolo, elegante
Pellicano|Pelican|Pélican|Pelícano @z @uccello @acq: pesce, sacca, mare, Bianca e Bernie, New Orleans, grande, bocca
Fenicottero|Flamingo|Flamant rose|Flamenco @z @uccello @acq: rosa, una zampa, gonfiabile, gamberetto, Sardegna, Alice, Camargue
Airone|Heron|Héron|Garza @z @uccello @acq: risaia, gambe, collo, Miyazaki, grigio, immobile, pesce
Tucano|Toucan|Toucan|Tucán @z @uccello @sud: colori, Brasile, frutta, cereali, giungla
Pavone|Peacock|Paon|Pavo real @z @uccello: ruota, colori, vanità, coda, occhi, giardino, India, blu, zoo
Colibrì|Hummingbird|Colibri|Colibrí @z @uccello: nettare, piccolo, fiore, velocissimo, Pocahontas, fermo in aria, Messico, cuore, colori
Struzzo|Ostrich|Autruche|Avestruz @z @uccello: sabbia, corsa, uovo, gambe, Africa, testa nascosta, bistecca, collo, savana
Pinguino|Penguin|Manchot|Pingüino @z @polo: Antartide, frac, Madagascar, Batman, pesce, uovo, scivolare, bianco e nero
Emù|Emu|Émeu|Emú @z @uccello @aus: guerra, corsa, gambe, collo, uovo verde
Kiwi|Kiwi|Kiwi|Kiwi @z @uccello: Nuova Zelanda, frutto, rugby, notte, tondo, verde, isola, vitamina, lucido da scarpe
Piccione|Pigeon|Pigeon|Paloma @z @uccello: piazza, cacca, messaggio, Venezia, statua, briciola, viaggiatore, grigio, città
Colomba|Dove|Colombe|Paloma blanca @z @uccello: pace, bianca, Noè, Pasqua, Picasso, ramo d'ulivo, matrimonio, mago, sapone
Passero|Sparrow|Moineau|Gorrión @z @uccello: Édith Piaf, briciola, Jack, solitario, Leopardi, piccolo, marrone, città, grondaia
Corvo|Crow|Corbeau|Cuervo @z @uccello: nero, Edgar Allan Poe, intelligenza, cimitero, formaggio, Brandon Lee, Il trono di spade, malaugurio, noce
Gabbiano|Seagull|Mouette|Gaviota @z @uccello: porto, Jonathan Livingston, patatina, spiaggia, urlo, Sepúlveda, bianco, discarica, Čechov
Rondine|Swallow|Hirondelle|Golondrina @z @uccello: primavera, migrazione, coda, tetto, Pascoli, Africa, insetti, frac, cielo
Squalo|Shark|Requin|Tiburón @z @mare @pesce: Spielberg, dente, surf, sangue, martello, Baby Shark
Orca|Orca|Orque|Orca @z @mare @cetaceo: assassina, bianco e nero, Free Willy, foca, SeaWorld, delfino
Barracuda|Barracuda|Barracuda|Barracuda @z @mare @pesce: denti, veloce, lungo, tropici, predatore, Heart
Tonno|Tuna|Thon|Atún @z @mare @pesce: scatoletta, sushi, insalata, olio, tagliare con un grissino, pizza
Pesce spada|Swordfish|Espadon|Pez espada @z @mare: spada, Messina, naso, griglia, duello, scherma, Travolta, veloce, Modugno
Delfino|Dolphin|Dauphin|Delfín @z @mare @cetaceo: intelligenza, Flipper, salto, sonar, tatuaggio, sorriso
Balena|Whale|Baleine|Ballena @z @mare @cetaceo: Moby Dick, Pinocchio, gigante, plancton, spruzzo, canto, Giona
Foca|Seal|Phoque|Foca @z @polo: baffi, palla, circo, applauso, pelliccia, orca, pesce
Tricheco|Walrus|Morse|Morsa @z @polo: zanne, baffi, Beatles, grasso, Alice, ostrica, dentista
Polpo|Octopus|Pieuvre|Pulpo @z @mare @inv: tentacolo, otto, inchiostro, patata, Paul, ventosa, intelligenza
Calamaro|Squid|Calmar|Calamar @z @mare @inv: fritto, anelli, Squid Game, inchiostro, gigante, tentacolo, limone
Granchio|Crab|Crabe|Cangrejo @z @mare @inv: chele, di lato, Sebastian, sabbia, zodiaco, rosso, guscio
Medusa|Jellyfish|Méduse|Medusa @z @mare @inv: puntura, trasparente, Gorgone, tentacolo, estate, SpongeBob, serpente
Stella marina|Starfish|Étoile de mer|Estrella de mar @z @mare @inv: cinque, Patrick, cielo, ricresce, sabbia, collezione, arancione
Aragosta|Lobster|Homard|Langosta @z @mare @inv: lusso, chele, bollire, Friends, bavaglino, rosso, Dalí
Coccodrillo|Crocodile|Crocodile|Cocodrilo @z @rett: lacrima, Nilo, Capitan Uncino, Lacoste, borsa, palude, denti, Dundee
Alligatore|Alligator|Alligator|Caimán @z @rett: Florida, palude, New Orleans, fogne, denti, borsa, golf, bayou
Pitone|Python|Python|Pitón @z @rett @serp: stritolare, borsa, programmazione, Monty, Kaa
Anaconda|Anaconda|Anaconda|Anaconda @z @rett @serp @sud: Jennifer Lopez, gigante, Nicki Minaj, stritolare
Varano|Monitor lizard|Varan|Varano @z @rett: Komodo, Indonesia, lucertola, drago, grande, preistoria, saliva, isola
Serpente|Snake|Serpent|Serpiente @z @rett @serp: Eva, mela, Nokia, Voldemort, farmacia, uovo
Cobra|Cobra|Cobra|Cobra @z @rett @serp: incantatore, India, flauto, cappuccio, Karate Kid, mangusta
Vipera|Viper|Vipère|Víbora @z @rett @serp: Cleopatra, seno, montagna, siero, pettegola, automobile
Lucertola|Lizard|Lézard|Lagarto @z @rett: coda staccata, muro, sole, verde, estate, Jim Morrison, sasso, gatto
Camaleonte|Chameleon|Caméléon|Camaleón @z @rett: colori, mimetismo, lingua, occhi, politico, Rapunzel, lento, Boy George
Geco|Gecko|Gecko|Geco @z @rett: soffitto, muro, ventosa, zanzara, notte, portafortuna, casa, estate
Iguana|Iguana|Iguane|Iguana @z @rett: verde, Galápagos, cresta, Messico, sole, drago, albero, vacanza
Rana|Frog|Grenouille|Rana @z @anf: principe, salto, Kermit, verde, gracidare, mosca, Francia, bacio
Rospo|Toad|Crapaud|Sapo @z @anf: principe, verruca, strega, bacio, Super Mario, brutto, gracidare, inghiottire
Salamandra|Salamander|Salamandre|Salamandra @z @anf: fuoco, giallo e nero, bosco, coda, Harry Potter, Escher, pioggia, lucertola
Tritone|Newt|Triton|Tritón @z @anf: Sirenetta, Poseidone, coda, fontana, Newt Scamander, lucertola, musica, piccolo
Ape|Bee|Abeille|Abeja @z @ins: miele, Maia, pungiglione, alveare, regina, fiore, giallo e nero
Vespa|Wasp|Guêpe|Avispa @z @ins: pungiglione, Piaggio, vita stretta, nido, fastidio, giallo e nero, Bruno
Formica|Ant|Fourmi|Hormiga @z @ins: cicala, briciola, fila, laboriosità, regina, zucchero, Z
Termite|Termite|Termite|Termita @z @ins: legno, mobile, Africa, colonia, regina, distruggere, casa, formichiere
Farfalla|Butterfly|Papillon|Mariposa @z @ins: bruco, stomaco, colori, ali, nuoto, Belén, effetto, bozzolo
Libellula|Dragonfly|Libellule|Libélula @z @ins: stagno, elicottero, ali, colori, leggera, preistoria, tatuaggio
Zanzara|Mosquito|Moustique|Mosquito @z @ins: sangue, prurito, malaria, notte, zampirone, orecchio, Jurassic Park
Mosca|Fly|Mouche|Mosca @z @ins: cacca, Russia, zuppa, ragno, Cronenberg, fastidio, cavallo, vetro
Ragno|Spider|Araignée|Araña @z @picc: tela, Spider-Man, otto zampe, Aragog, soffitto, mosca, paura, vedova nera
Scorpione|Scorpion|Scorpion|Escorpión @z @des @picc: pungiglione, veleno, zodiaco, chele, novembre, scarpa, coda
Scarabeo|Beetle|Scarabée|Escarabajo @z @ins: Egitto, cacca, La Mummia, portafortuna, gioco di parole, faraone, corno, corazza
Coccinella|Ladybug|Coccinelle|Mariquita @z @ins: fortuna, puntini, rossa, Miraculous, sette, foglia, afidi, desiderio
Cavalletta|Grasshopper|Sauterelle|Saltamontes @z @ins: salto, Egitto, piaga, prato, verde, Karate Kid, invasione, erba
Lumaca|Snail|Escargot|Caracol @z @picc: guscio, lenta, bava, pioggia, Francia, aglio, lattuga, casa in spalla
Cervo|Deer|Cerf|Ciervo @z @bosco: corna, Babbo Natale, Harry Potter, autostrada, trofeo, Miyazaki, elegante, Jägermeister
Cinghiale|Wild boar|Sanglier|Jabalí @z @bosco: Obelix, zanne, Roma, polenta, setola, Pumbaa, pappardelle, Umbria
Tasso|Badger|Blaireau|Tejón @z @bosco: Tassorosso, strisce, notte, letargo, barba, pennello, dormire, scavare
Riccio|Hedgehog|Hérisson|Erizo @z @bosco: aculei, Sonic, letargo, castagna, palla, notte, eleganza, strada
Lepre|Hare|Lièvre|Liebre @z @bosco: tartaruga, corsa, orecchie, marzo, salmì, salto, campo, Dürer
Scoiattolo|Squirrel|Écureuil|Ardilla @z @bosco @rod: ghianda, Scrat, Cip e Ciop, coda, albero, parco
Stambecco|Ibex|Bouquetin|Íbice @z @mont: Gran Paradiso, parete, diga, equilibrio, Alpi, barba, sale, zodiaco
Camoscio|Chamois|Chamois|Rebeco @z @mont: Abruzzo, pelle, scarpe, Alpi, salto, parete, branco, giacca
Marmotta|Marmot|Marmotte|Marmota @z @rod: letargo, montagna, cioccolato, dormire, fischio, Bill Murray, prato, Alpi, giorno
Orso|Bear|Ours|Oso @z @bosco: miele, letargo, Yoghi, Baloo, salmone, abbraccio, Berlino, peluche
Topo|Mouse|Souris|Ratón @z @rod: formaggio, gatto, trappola, Topolino, buco, Ratatouille, Jerry, computer, cantina
Ratto|Rat|Rat|Rata @z @rod: peste, fogna, Ratatouille, nave, Splinter, Hamelin, New York, laboratorio, Camus
Castoro|Beaver|Castor|Castor @z @rod: diga, legno, fiume, Canada, coda piatta, ingegnere, Narnia, Mel Gibson
Lontra|Otter|Loutre|Nutria @z @acq: fiume, pesce, mano nella mano, pancia, giocherellona, pelliccia, sasso, sushi, simpatica
Salmone|Salmon|Saumon|Salmón @z @pesce: Norvegia, sushi, controcorrente, orso, affumicato, rosa, fiume, Capodanno, omega 3
Trota|Trout|Truite|Trucha @z @pesce: fiume, montagna, Bossi, Schubert, mosca, padella, lago, mandorle, arcobaleno
Scimmia|Monkey|Singe|Mono @z @prim: Gabbani, dispettosa, coda, tre sagge, zoo, Tarzan, spulciare, gabbia, Jumanji, King Kong, Giocattolo, coda
Gorilla|Gorilla|Gorille|Gorila @z @prim: King Kong, petto, forte, nebbia, Harambe, buttafuori, Donkey Kong
Orango|Orangutan|Orang-outan|Orangután @z @prim: arancione, Borneo, olio di palma, Re Luigi, pelo, solitario, Indonesia
Scimpanzé|Chimpanzee|Chimpanzé|Chimpancé @z @prim: Jane Goodall, Cita, intelligenza, Africa, risata, DNA, spazio
Babbuino|Baboon|Babouin|Babuino @z @prim: sedere rosso, Rafiki, Egitto, denti, savana, branco, via di Roma
Lemure|Lemur|Lémurien|Lémur @z @prim: Madagascar, Re Julien, coda a righe, occhi, notte, isola, ballo
Canguro|Kangaroo|Kangourou|Canguro @z @aus: salto, boxe, tasca, coda, cucciolo, bandiera, Quantas
Koala|Koala|Koala|Koala @z @aus: dormire, albero, abbraccio, incendio, orecchie, pigrizia, peluche
Ornitorinco|Platypus|Ornithorynque|Ornitorrinco @z @aus: becco, uovo, Perry, strano, mammifero, castoro, anatra
Wombat|Wombat|Wombat|Wómbat @z @aus: cacca a cubetti, tana, tozzo, notte, peluche, scavare, erba
Orso polare|Polar bear|Ours polaire|Oso polar @z @polo: Coca-Cola, foca, bianco, banchisa, Lost, estinzione, Svalbard
Renna|Reindeer|Renne|Reno @z @polo: Babbo Natale, slitta, Rudolph, corna, Lapponia, Sven, naso rosso
Volpe artica|Arctic fox|Renard polaire|Zorro ártico @z @polo: bianca, pelliccia, Islanda, mimetismo, inverno, piccola, Svezia, zaino
Cammello|Camel|Chameau|Camello @z @des: gobbe, sigarette, Re Magi, cruna, oasi, sputo, carovana
Dromedario|Dromedary|Dromadaire|Dromedario @z @des: una gobba, Arabia, Tunisia, carovana, corsa, beduino, sputo, turista
Suricato|Meerkat|Suricate|Suricato @z @des: Timon, in piedi, sentinella, famiglia, Africa, tana, Hakuna Matata, scorpione
Fennec|Fennec fox|Fennec|Fénec @z @des: orecchie, volpe, piccolo, notte, Piccolo Principe, Zootropolis, Algeria, carino
Panda|Panda|Panda|Panda @z: bambù, Cina, bianco e nero, WWF, Kung Fu, Fiat, estinzione, dormire, carino, orso, occhiaie, diplomazia
Tartaruga|Turtle|Tortue|Tortuga @z @rett: guscio, lenta, Ninja, lepre, cento anni, lattuga, Achille, addominali
Bradipo|Sloth|Paresseux|Perezoso @z @sud: lento, pigrizia, dormire, Zootropolis, L'era glaciale, ramo, sorriso, tartaruga, divano, lunedì
Lama|Llama|Lama|Llama @z @sud: sputo, lana, Dalai, Kuzco, Machu Picchu, collo, sella
Alpaca|Alpaca|Alpaga|Alpaca @z @sud: lana, maglione, ciuffo, morbido, carino, pecora, collo
Condor|Condor|Condor|Cóndor @z @uccello @sud: Simon e Garfunkel, apertura alare, carogna, tre giorni
Armadillo|Armadillo|Tatou|Armadillo @z @sud: corazza, palla, Texas, Mondiali, Aerosmith, scavare, tana
Procione|Raccoon|Raton laveur|Mapache @z @nord: mascherina, spazzatura, Rocket, ladro, Meeko, lavare, mani
Puzzola|Skunk|Mouffette|Mofeta @z @nord: puzza, spray, Pepé Le Pew, bianco e nero, Fiore, pomodoro, scappare
Opossum|Opossum|Opossum|Zarigüeya @z @nord: morto finto, coda, L'era glaciale, spazzatura, marsupio, cuccioli sulla schiena, brutto, gatto, albero, notte, topo
Alce|Moose|Élan|Alce @z @nord: corna, Svezia, enorme, neve, sbirro, cartello stradale, Alaska, lago
Pipistrello|Bat|Chauve-souris|Murciélago @z: Batman, grotta, vampiro, notte, testa in giù, sonar, Halloween, Covid, ali, cieco, soffitta, Bacardi
Talpa|Mole|Taupe|Topo @z @bosco: tunnel, cieca, giardino, spia, scavare, occhiali, buio, metropolitana
`,

cities: `
@c: città, turista
@cap: capitale, parlamento
@nord: Scandinavia, freddo, biondo, vichingo, Baltico, design
@balt: Baltico, Unione Sovietica, freddo, NATO, foresta, medievale, ambra
@ceu: Mitteleuropa, birra, castello, fiume, inverno, guerra mondiale, tram
@balc: Balcani, Danubio, Jugoslavia, grigliata, rakija, inverno, est
@med: Mediterraneo, sole, sud, mare, ulivo, estate
@oeu: Europa occidentale, Unione Europea, monarchia, museo, pioggia, treno
@est: Est, Unione Sovietica, vodka, inverno, neve, cirillico, metropolitana
@asia: Asia, riso, traffico, tempio, grattacielo, umidità, street food
@golfo: Golfo Persico, petrolio, deserto, sceicco, moschea, grattacielo, caldo, Islam
@nam: America, bandiera, presidente, museo, inverno, metropoli
@sam: Sudamerica, calcio (sport), spagnolo, Ande, Libertadores, inflazione, colonia
@afr: Africa, caldo, mercato, colonia, polvere, sole, minareto
@oce: Oceania, surf, lontano, canguro, inglese, rugby, jet lag, emisfero sud
@usa: Stati Uniti, America, grattacielo, hamburger, taxi, film, metropoli
#base
Stoccolma|Stockholm|Stockholm|Estocolmo @c @cap @nord: Svezia, sindrome, Nobel, ABBA, isole, Ikea, Vasa
Oslo @c @cap @nord: Norvegia, Munch, fiordo, Nobel per la pace, caro, sci, tigre
Copenaghen|Copenhagen|Copenhague|Copenhague @c @cap @nord: Danimarca, Sirenetta, bicicletta, Tivoli, Christiania, Andersen, LEGO
Helsinki @c @cap @nord: Finlandia, sauna, Nokia, Babbo Natale, La casa di carta, cattedrale bianca, renna
Reykjavík|Reykjavík|Reykjavík|Reikiavik @c @cap @nord: Islanda, vulcano, geyser, Björk, aurora boreale, terme, elfo
Tallinn @c @cap @balt: Estonia, torri, Skype, mura, digitale, traghetto, Finlandia
Riga @c @cap @balt: Lettonia, art nouveau, Porziņģis, Daugava, mercato, gatto nero, Bruno
Vilnius|Vilnius|Vilnius|Vilna @c @cap @balt: Lituania, barocco, Užupis, basket, collina, mongolfiera, Zappa
Vienna|Vienna|Vienne|Viena @c @cap @ceu: Austria, valzer, Sissi, Sachertorte, Freud, Mozart, Klimt
Praga|Prague|Prague|Praga @c @cap @ceu: Repubblica Ceca, Kafka, ponte Carlo, orologio astronomico, Moldava, primavera, addio al celibato
Budapest @c @cap @ceu: Ungheria, terme, gulasch, Danubio, Grand Hotel, ruin bar, due città
Bratislava @c @cap @ceu: Slovacchia, Danubio, vicino a Vienna, UFO, Hamšík, piccola, Hostel
Berlino|Berlin|Berlin|Berlín @c @cap @ceu: Germania, muro, techno, currywurst, orso, Guerra Fredda, cielo sopra
Varsavia|Warsaw|Varsovie|Varsovia @c @cap @ceu: Polonia, Chopin, ghetto, Il pianista, Vistola, ricostruita, patto
Lubiana|Ljubljana|Ljubljana|Liubliana @c @cap @ceu: Slovenia, drago, tre ponti, Dončić, verde, piccola, Plečnik
Belgrado|Belgrade|Belgrade|Belgrado @c @cap @balc: Serbia, Djokovic, Stella Rossa, vita notturna, Sava, Tito, bianca
Zagabria|Zagreb|Zagreb|Zagreb @c @cap @balc: Croazia, Modrić, cravatta, mercatini di Natale, funicolare, tetto colorato, relazioni finite
Sarajevo @c @cap @balc: Bosnia, Francesco Ferdinando, assedio, ponte, Olimpiadi 1984, burek, moschea
Skopje @c @cap @balc: Macedonia, Teresa di Calcutta, statua, Alessandro Magno, terremoto, bazar, kitsch
Tirana @c @cap @balc: Albania, aquila, bunker, piazza Skanderbeg, palazzi colorati, Hoxha, piramide, Edi Rama
Sofia|Sofia|Sofia|Sofía @c @cap @balc: Bulgaria, Nevskij, rosa, yogurt, nome di donna, cupola, Stoichkov
Bucarest|Bucharest|Bucarest|Bucarest @c @cap @balc: Romania, Ceaușescu, Palazzo del Parlamento, Dracula, Hagi, Steaua, piccola Parigi, rivoluzione
Podgorica @c @cap @balc: Montenegro, Titograd, piccola, Vučinić, montagne nere, Savićević, sconosciuta
Roma|Rome|Rome|Roma @c @cap @med: Colosseo, papa, lupa, carbonara, gladiatore, sette colli, Vacanze romane, Totti
Madrid @c @cap @med: Spagna, Prado, Real, Almodóvar, orso, tapas, movida, Gran Vía
Lisbona|Lisbon|Lisbonne|Lisboa @c @cap @med: Portogallo, fado, tram 28, Belém, azulejos, baccalà, Pessoa, oceano
Atene|Athens|Athènes|Atenas @c @cap @med: Grecia, Partenone, Acropoli, Socrate, Olimpiadi 2004, filosofia, civetta, gyros
Nicosia @c @cap @med: Cipro, muro, divisa in due, Turchia, isola, linea verde, Afrodite, halloumi
La Valletta|Valletta|La Valette|La Valeta @c @cap @med: Malta, cavalieri, Caravaggio, isola, inglese, bastioni, croce, Popeye
Parigi|Paris|Paris|París @c @cap @oeu: Francia, Torre Eiffel, baguette, amore, Louvre, moda, Notre-Dame, Ratatouille
Londra|London|Londres|Londres @c @cap @oeu: Big Ben, Tamigi, tè, regina, Sherlock Holmes, autobus rosso, Harry Potter, Brexit
Bruxelles|Brussels|Bruxelles|Bruselas @c @cap @oeu: Belgio, cavolini, Atomium, Manneken Pis, cioccolato, waffle, Tintin
Amsterdam @c @cap @oeu: Olanda, canali, bicicletta, coffee shop, tulipano, quartiere a luci rosse, Van Gogh, Anna Frank
Dublino|Dublin|Dublin|Dublín @c @cap @oeu: Irlanda, Guinness, Joyce, San Patrizio, pub, U2, trifoglio, Temple Bar
Lussemburgo|Luxembourg|Luxembourg|Luxemburgo @c @cap @oeu: banche, granducato, ricco, piccola, Corte di giustizia, Juncker, benzina, trasporti gratuiti
Berna|Bern|Berne|Berna @c @cap @oeu: Svizzera, orso, Einstein, Aare, portici, neutralità, orologio, non Zurigo
Mosca|Moscow|Moscou|Moscú @c @cap @est: Russia, Cremlino, Putin, piazza Rossa, San Basilio, KGB, Bolshoi, colbacco
Kiev|Kyiv|Kiev|Kiev @c @cap @est: Ucraina, Zelensky, Shevchenko, Maidan, pollo, cupole d'oro, Dnipro, guerra
Minsk @c @cap @est: Bielorussia, Lukashenko, accordi, trattore, hockey, dittatura, patata, isolata
Tokyo|Tokyo|Tokyo|Tokio @c @cap @asia: Giappone, sushi, Shibuya, manga, Godzilla, Pokémon, ciliegio, robot
Pechino|Beijing|Pékin|Pekín @c @cap @asia: Cina, Città Proibita, Grande Muraglia, anatra, Mao, Tienanmen, smog, panda
Seul|Seoul|Séoul|Seúl @c @cap @asia: Corea del Sud, K-pop, Gangnam Style, Samsung, BTS, kimchi, Parasite, Olimpiadi 1988
Nuova Delhi|New Delhi|New Delhi|Nueva Delhi @c @cap @asia: India, Gandhi, curry, tuk-tuk, inquinamento, mucca, Bollywood, spezie
Bangkok @c @cap @asia: Thailandia, tuk-tuk, Una notte da leoni 2, massaggio, Buddha, muay thai, mercato galleggiante, pad thai
Hanoi|Hanoi|Hanoï|Hanói @c @cap @asia: Vietnam, Ho Chi Minh, pho, motorino, guerra, lago, cappello a cono, caffè all'uovo
Jakarta @c @cap @asia: Indonesia, Giava, affonda, Bali, vulcano, batik, isola, sovraffollata
Manila @c @cap @asia: Filippine, Pacquiao, Ali contro Frazier, busta, jeepney, tifone, karaoke, Imelda
Riad|Riyadh|Riyad|Riad @c @cap @golfo: Arabia Saudita, Cristiano Ronaldo, re, donne al volante, bin Salman, Expo 2030, datteri
Abu Dhabi|Abu Dhabi|Abu Dhabi|Abu Dabi @c @cap @golfo: Emirati, Formula 1, Louvre, Ferrari World, Sheikh Zayed, Verstappen, Garfield, ricco
Doha @c @cap @golfo: Qatar, Mondiali 2022, Al Jazeera, aeroporto, Messi, perla, aria condizionata
Kuwait City @c @cap @golfo: Guerra del Golfo, Saddam Hussein, torri, 1990, emiro, invasione, dinaro
Manama @c @cap @golfo: Bahrein, Formula 1, isola, perle, ponte, Grosjean, piccola
Mascate|Muscat|Mascate|Mascate @c @cap @golfo: Oman, incenso, sultano, Sindbad, montagne, bianca, tranquilla
Washington @c @cap @nam: Casa Bianca, Lincoln, Obama, Pentagono, obelisco, Capitol Hill, D.C., Watergate, House of Cards
Ottawa @c @cap @nam: Canada, foglia d'acero, Trudeau, pattinare sul canale, non Toronto, castoro, francese, hockey, Alanis Morissette
Città del Messico|Mexico City|Mexico|Ciudad de México @c @cap @nam: tacos, Frida Kahlo, sombrero, Azteca, smog, Día de Muertos, Maradona, Aztechi, tequila
Brasilia|Brasília|Brasilia|Brasilia @c @cap @sam: Brasile, Niemeyer, aeroplano, costruita da zero, non Rio, Lula, modernista
Buenos Aires @c @cap @sam: Argentina, tango, Maradona, Boca Juniors, Evita, asado, papa Francesco, Borges
Lima @c @cap @sam: Perù, ceviche, fagiolo, oceano Pacifico, Paddington, Machu Picchu, pisco, unghia
Santiago del Cile|Santiago|Santiago du Chili|Santiago de Chile @c @cap @sam: Pinochet, Allende, Neruda, terremoto, Vidal, vino, Coppa Davis 1976, Isola di Pasqua
Bogotà|Bogotá|Bogota|Bogotá @c @cap @sam: Colombia, caffè, Shakira, altitudine, Escobar, Betty la fea, museo dell'oro, Botero
Montevideo @c @cap @sam: Uruguay, 1930, mate, Mujica, Suárez, Centenario, Galeano, rambla
Quito @c @cap @sam: Ecuador, equatore, altitudine, vulcano, metà del mondo, Galápagos, banana, chiese
Caracas @c @cap @sam: Venezuela, Chávez, Maduro, petrolio, Miss Universo, arepas, Bolívar, teleferica
Il Cairo|Cairo|Le Caire|El Cairo @c @cap @afr: Egitto, piramide, Sfinge, Nilo, Tutankhamon, faraone, Salah, traffico
Rabat @c @cap @afr: Marocco, re, non Casablanca, couscous, oceano, Hassan, kasbah, Hakimi
Tunisi|Tunis|Tunis|Túnez @c @cap @afr: Tunisia, Cartagine, Craxi, gelsomini, Annibale, Sidi Bou Said, Bardo, harissa
Algeri|Algiers|Alger|Argel @c @cap @afr: Algeria, battaglia, Camus, casbah, Francia, Pontecorvo, Mahrez, bianca
Nairobi @c @cap @afr: Kenya, La casa di carta, La mia Africa, safari, Obama, maratona, giraffa, Masai
Pretoria @c @cap @afr: Sudafrica, Mandela, Pistorius, jacaranda, tre capitali, apartheid, Elon Musk, boeri
Abuja @c @cap @afr: Nigeria, non Lagos, petrolio, Osimhen, costruita da zero, Nollywood, roccia, moschea dorata
Addis Abeba|Addis Ababa|Addis-Abeba|Adís Abeba @c @cap @afr: Etiopia, Lucy, Mussolini, caffè, Unione Africana, nuovo fiore, altitudine, Selassié
Accra @c @cap @afr: Ghana, cacao, oro, bare strane, golfo di Guinea, Boateng, Essien, Black Stars
Canberra @c @cap @oce: Australia, non Sydney, compromesso, pianificata, politica, lago artificiale, noiosa
Wellington @c @cap @oce: Nuova Zelanda, vento, Peter Jackson, manzo, Waterloo, Hobbit, stivali
Sydney|Sydney|Sydney|Sídney @c @oce: Australia, Opera House, Olimpiadi 2000, baia, Nemo, Capodanno, ponte, squalo
Melbourne @c @oce: Australia, tennis, caffè, Formula 1, tram, cricket, Medibank, street art
Auckland @c @oce: Nuova Zelanda, vela, Sky Tower, Maori, All Blacks, America's Cup, Luna Rossa, kiwi
New York @c @usa: Statua della Libertà, Friends, mela, Central Park, Times Square, King Kong, Brooklyn, 11 settembre
Los Angeles @c @usa: Hollywood, Lakers, spiaggia, La La Land, angelo, autostrada, Malibù, Beverly Hills
Chicago @c @usa: Al Capone, Michael Jordan, vento, musical, blues, pizza alta, gangster, fagiolo
San Francisco @c @usa: Golden Gate, Alcatraz, nebbia, tram, Silicon Valley, hippie, arcobaleno, terremoto
Miami @c @usa: Florida, spiaggia, Scarface, CSI, bikini, Messi, art déco, Dexter
Boston @c @usa: tè, Celtics, Harvard, maratona, irlandesi, aragosta, Red Sox, rivoluzione
Las Vegas @c @usa: casinò, deserto, Elvis, matrimonio, Una notte da leoni, slot machine, neon, Ocean's Eleven
Seattle @c @usa: Grey's Anatomy, Starbucks, Nirvana, pioggia, Space Needle, Bill Gates, Amazon, grunge
Shanghai|Shanghai|Shanghai|Shanghái @c @asia: Cina, porto, Expo 2010, Bund, torre delle perle, treno veloce, Tesla, metropoli
Hong Kong @c @asia: Bruce Lee, Cina, Inghilterra, ombrelli, Jackie Chan, borsa valori, baia, dim sum
Mumbai|Mumbai|Bombay|Bombay @c @asia: India, Bollywood, The Millionaire, slum, Bombay, cricket, monsone, Shantaram
Osaka @c @asia: Giappone, castello, Expo 2025, polpo, takoyaki, Naomi, Kansai, baseball
Singapore|Singapore|Singapour|Singapur @c @asia: gomma da masticare vietata, Formula 1, piscina sul tetto, pulita, leone, multa, isola, finanza
Kuala Lumpur @c @asia: Malesia, torri gemelle, Petronas, Entrapment, giungla, scalo aereo, Sandokan, grotte
Barcellona|Barcelona|Barcelone|Barcelona @c @med: Gaudí, Sagrada Família, Messi, rambla, Catalogna, Olimpiadi 1992, paella, spiaggia, Erasmus
Venezia|Venice|Venise|Venecia @c @med: gondola, canali, carnevale, acqua alta, piccione, ponte di Rialto, Casanova, Mostra del cinema, laguna
Istanbul|Istanbul|Istanbul|Estambul @c @med: Turchia, kebab, Bosforo, due continenti, Santa Sofia, Costantinopoli, gatto, bazar, trapianto di capelli, minareto
Dubai|Dubai|Dubaï|Dubái @c @golfo: Burj Khalifa, influencer, lusso, palma artificiale, centro commerciale, hotel a vela, Emirates, tasse, cioccolato al pistacchio
San Paolo|São Paulo|São Paulo|São Paulo @c @sam: Brasile, Senna, metropoli, Interlagos, elicotteri, santo, Corinthians, grattacielo, italiani
Rio de Janeiro @c @sam: Cristo Redentore, carnevale, Copacabana, samba, favela, bikini, Maracanã, pappagallo blu, Olimpiadi 2016
#it
Torino|Turin|Turin|Turín @c @pie: Mole Antonelliana, Fiat, Juventus, gianduiotto, Sindone, museo egizio, prima capitale, Olimpiadi 2006
Novara @c @pie: gorgonzola, risaia, cupola, De Agostini, biscottini, San Gaudenzio, vicino a Milano
Alessandria @c @pie: cappello Borsalino, Umberto Eco, Gianni Rivera, nebbia, cittadella, omonima in Egitto, Tanaro
Asti @c @pie: spumante, palio, Paolo Conte, Alfieri, moscato, barbera, torri
Cuneo @c @pie: Totò militare, forma a cuneo, cuneesi al rum, piazza grande, montagna, Ferrero, Resistenza
Genova|Genoa|Gênes|Génova @c @lig: Colombo, pesto, acquario, ponte Morandi, De André, Lanterna, caruggi, Renzo Piano
Savona @c @lig: crociere, Pertini, Papa Sisto, Fabio Fazio, chinotto, Vado, porto
La Spezia @c @lig: marina militare, Cinque Terre, arsenale, mitili, golfo dei poeti, Spalletti, aquilotti
Imperia @c @lig: olio, Oneglia, Porto Maurizio, targa, Scajola, vele d'epoca, spaghetti
Milano|Milan|Milan|Milán @c @lom: Duomo, moda, panettone, aperitivo, San Siro, cotoletta, Ultima Cena, imbruttito
Bergamo @c @lom: Atalanta, Città Alta, Arlecchino, polenta, muratori, Covid, Donizetti, Orio al Serio
Brescia @c @lom: leonessa, Mille Miglia, armi, tondino, Pirlo, spiedo, Baggio
Como @c @lom: lago, George Clooney, seta, Volta, funicolare, villa, Promessi sposi, Svizzera
Varese @c @lom: Lega, Svizzera, giardini, basket, lago, Sacro Monte, frontalieri
Pavia @c @lom: università, Certosa, Ticino, ponte coperto, zuppa, Max Pezzali, collegi
Monza @c @lom: autodromo, Formula 1, monaca, Villa Reale, corona ferrea, Berlusconi, Brianza, Marco Mengoni
Cremona @c @lom: violino, torrone, Stradivari, Torrazzo, mostarda, Mina, tre T
Mantova @c @lom: tortelli di zucca, Gonzaga, Virgilio, Rigoletto, laghi, Festivaletteratura, camera degli sposi
Verona|Verona|Vérone|Verona @c @ven: Romeo e Giulietta, Arena, pandoro, balcone, Amarone, opera, Vinitaly, 1985
Padova|Padua|Padoue|Padua @c @ven: sant'Antonio, Giotto, spritz, università, gran dottori, Prato della Valle, Galileo, santo
Vicenza @c @ven: Palladio, magnagatti, baccalà, oro, Paolo Rossi, base americana, ville
Treviso @c @ven: tiramisù, radicchio, prosecco, Benetton, rugby, canali, Pinarello
Rovigo @c @ven: Polesine, alluvione, nebbia, rugby, delta del Po, Katia Ricciarelli, Accademia dei Concordi
Belluno @c @ven: Dolomiti, Cortina, occhiali, Vajont, Buzzati, neve, casunziei
Trieste @c @nes: bora, Svevo, caffè, Miramare, Joyce, Basaglia, piazza Unità, Barcolana
Udine @c @nes: Zoff, prosciutto di San Daniele, Tiepolo, terremoto 1976, frico, zebra, alpini
Pordenone @c @nes: Zanussi, Tre Allegri Ragazzi Morti, lavatrici, libri, cinema muto, portici, coltelli
Gorizia @c @nes: confine, Slovenia, Capitale della Cultura 2025, Ungaretti, Isonzo, castello, Nova Gorica, vino, collina, fiume, frontiera
Trento @c @nes: concilio, mercatini di Natale, De Gasperi, mele, festival dell'economia, autonomia, Buonconsiglio
Bolzano @c @nes: Ötzi, tedesco, speck, mercatini di Natale, mele, loden, Sinner, canederli
Bologna|Bologna|Bologne|Bolonia @c @emi: tortellini, università, portici, due torri, Lucio Dalla, mortadella, grassa, Zecchino d'Oro
Modena @c @emi: Ferrari, Pavarotti, aceto balsamico, figurine, Vasco Rossi, Bottura, zampone, Ghirlandina
Parma @c @emi: prosciutto, parmigiano, Verdi, Buffon, duchessa, Barilla, violetta, Correggio
Reggio Emilia @c @emi: tricolore, parmigiano, Ligabue, asili, erbazzone, Calatrava, Kobe Bryant, maiale, ponte, bicicletta, scuola
Ferrara @c @emi: Estensi, bicicletta, Buskers, Bassani, castello, coppia, nebbia
Ravenna @c @emi: mosaico, tomba di Dante, Teodorico, bizantini, Mirabilandia, piadina, Giustiniano
Rimini @c @emi: Fellini, spiaggia, discoteca, piadina, bagnino, ombrellone, tedeschi, Pantani
Forlì @c @emi: Mussolini, piadina, San Domenico, aeroporto, Caterina Sforza, Romagna, Cesena
Piacenza @c @emi: Giorgio Armani, Inzaghi, coppa, cavalli in piazza, Po, pisarei e fasò, primogenita
Firenze|Florence|Florence|Florencia @c @tos: David, Uffizi, bistecca, Dante, Ponte Vecchio, Medici, Brunelleschi, giglio
Pisa|Pisa|Pise|Pisa @c @tos: torre, pendenza, Galileo, Normale, conte Ugolino, fotografia, Repubblica marinara, meglio un morto in casa
Livorno @c @tos: cacciucco, Modigliani, Vernacoliere, ponce, porto, Allegri, teste false, comunismo
Siena|Siena|Sienne|Siena @c @tos: palio, piazza del Campo, contrade, panforte, Monte dei Paschi, cavallo, santa Caterina
Lucca @c @tos: fumetti, cosplay, Puccini, mura, buccellato, anfiteatro, bicicletta
Arezzo @c @tos: La vita è bella, oro, Piero della Francesca, antiquariato, Giostra del Saracino, Petrarca, Vasari
Prato @c @tos: cinesi, tessuti, cantucci, Benigni, erba, stracci, Filippo Lippi
Grosseto @c @tos: Maremma, butteri, cinghiale, Ambra, Luciano Bianciardi, mura, mare
Pistoia @c @tos: blues, vivai, camicia sulla torre, trattato, Marini, Montecatini, pistola
Viterbo @c @laz: terme, papi, conclave, Santa Rosa, macchina, Bonucci, peperino
Latina @c @laz: Tiziano Ferro, bonifica, fascismo, lingua morta, Littoria, grattacielo Pennacchi, mare
Frosinone @c @laz: Ciociaria, Stellone, Vittorio De Sica, Fiuggi, stadio, Manfredi, Alberto Sordi
Rieti @c @laz: centro d'Italia, Lucio Battisti, meeting di atletica, San Francesco, Terminillo, umbilicus, Amatrice
Perugia|Perugia|Pérouse|Perugia @c @umb: Baci, cioccolato, jazz, università per stranieri, Meredith, etruschi, minimetrò, Gaucci
Terni @c @umb: San Valentino, acciaio, cascata delle Marmore, operai, Liberati, pampepato, fabbrica
Ancona @c @mar: porto, traghetto, gomito, Croazia, Conero, Tamberi, stoccafisso, Mancini
Pesaro @c @mar: Rossini, motociclette, Valentino Rossi, cucine, basket, Capitale della Cultura 2024, sfera
Macerata @c @mar: Sferisterio, Matteo Ricci, vincisgrassi, opera, Lube, università, colline, teatro, montagna, vino, musica
Ascoli Piceno @c @mar: olive, travertino, Quintana, anisetta, piazza del Popolo, Rozzi, fritto
L'Aquila @c @abr: terremoto, aquila, 2009, 99 cannelle, zafferano, G8, Gran Sasso
Pescara @c @abr: D'Annunzio, Zeman, arrosticini, spiaggia, Verratti, trabocchi, Flaiano
Chieti @c @abr: guerriero di Capestrano, Achille, De Cecco, camomilla, processione, D'Annunzio, camomilla di città
Teramo @c @abr: mosto cotto, virtù, scrippelle, Gran Sasso, Pannella, università, pallottine
Campobasso @c @abr: Molise, non esiste, Fred Bongusto, castello, misteri, caciocavallo, Di Pietro
Napoli|Naples|Naples|Nápoles @c @cam: pizza, Vesuvio, Maradona, San Gennaro, Pulcinella, sfogliatella, Totò, Gomorra
Salerno @c @cam: luci d'artista, sbarco, scuola medica, De Luca, Costiera, Salernitana, lungomare
Caserta @c @cam: reggia, Star Wars, Vanvitelli, mozzarella, Saviano, fontana, basket
Avellino @c @cam: Irpinia, lupo, terremoto 1980, De Mita, Fiano, castagna, Sibilia
Benevento @c @cam: Strega, streghe, arco di Traiano, torrone, Pippo Inzaghi, sannita, Forche Caudine
Bari @c @pug: San Nicola, focaccia, Lino Banfi, orecchiette, Cassano, Fiera del Levante, Petruzzelli, Checco Zalone
Lecce @c @pug: barocco, Salento, pasticciotto, pizzica, Santa Croce, Negramaro, Sud Sound System
Taranto @c @pug: Ilva, due mari, cozze, spartani, ponte girevole, MArTA, acciaio
Foggia @c @pug: Zeman, Tavoliere, grano, Renzo Arbore, Zemanlandia, Padre Pio, Gargano
Brindisi @c @pug: porto, brindare, via Appia, Grecia, colonne, Al Bano, basket
Barletta @c @pug: disfida, Pietro Mennea, Ettore Fieramosca, Eraclio, provincia a tre, De Nittis, spiaggia
Reggio Calabria @c @cal: Bronzi di Riace, stretto, bergamotto, Versace, fata morgana, lungomare, Messina
Cosenza @c @cal: Alarico, tesoro, Busento, Brunori Sas, Sila, liquirizia, Lupi
Catanzaro @c @cal: Mimmo Rotella, morzello, vento, ponte, Palanca, seta, tre colli
Crotone @c @cal: Pitagora, Milone, Capo Colonna, squali, Nicola, Magna Grecia, Rino Gaetano
Vibo Valentia @c @cal: Tropea, cipolla, nduja, tonno, Callipo, Pizzo, tartufo gelato
Potenza @c @bas: scale mobili, Lucania, freddo, Papaleo, forza, terremoto 1980, montagna, petrolio
Matera @c @bas: Sassi, Mel Gibson, James Bond, Imma Tataranni, pane, Capitale della Cultura 2019, grotta, presepe
Palermo|Palermo|Palerme|Palermo @c @sic: Falcone e Borsellino, arancina, Vucciria, Ballarò, Teatro Massimo, Il Gattopardo, Mondello, rosanero
Catania|Catania|Catane|Catania @c @sic: Etna, elefante, arancino, Bellini, Sant'Agata, Carmen Consoli, pescheria
Messina|Messina|Messine|Mesina @c @sic: stretto, ponte, terremoto 1908, Colapesce, Nibali, pesce spada, traghetto
Siracusa|Syracuse|Syracuse|Siracusa @c @sic: Archimede, teatro greco, Ortigia, orecchio di Dionisio, papiro, Aretusa, santa Lucia
Trapani @c @sic: saline, couscous, Egadi, tonno, vento, Erice, pesto
Agrigento @c @sic: Valle dei Templi, Pirandello, Camilleri, mandorlo, Scala dei Turchi, Capitale della Cultura 2025, Concordia
Ragusa @c @sic: Montalbano, barocco, Ibla, cioccolato di Modica, caciocavallo, scaccia, ponti
Caltanissetta @c @sic: torrone, zolfo, miniera, vare, amaro, centro, nissena
Enna @c @sic: più alta, nebbia, castello di Lombardia, Proserpina, Pergusa, ombelico, incappucciati
Cagliari|Cagliari|Cagliari|Cagliari @c @sar: Gigi Riva, Poetto, bastione, fregola, fenicotteri, Sant'Efisio, Barella
Sassari @c @sar: Cavalcata, Berlinguer, Cossiga, lumache, Dinamo, candelieri, Segni
Nuoro @c @sar: Grazia Deledda, Barbagia, Redentore, Salvatore Satta, Gramsci, maschere, banditi
Oristano @c @sar: Sartiglia, bottarga, Eleonora d'Arborea, vernaccia, stagni, Tharros, cavaliere
Assisi @c @umb: San Francesco, Giotto, basilica, santa Chiara, frate, terremoto 1997, pellegrino, pace
Urbino @c @mar: Raffaello, Federico da Montefeltro, Palazzo Ducale, Rinascimento, naso, università, città ideale
Riccione @c @emi: Thegiornalisti, viale Ceccarini, discoteca, spiaggia, Aquafan, adolescente, Mussolini
Sorrento @c @cam: limone, limoncello, Lucio Dalla, Torna a, sirena, noce, costiera, gnocchi
Positano @c @cam: costiera, case colorate, moda, scale, limone, Instagram, spiaggia, vip
Taormina @c @sic: teatro greco, Etna, G7, The White Lotus, Isola Bella, granita, festival del cinema
Portofino @c @lig: vip, yacht, piazzetta, Dolce Vita, Dolce e Gabbana, Berlusconi, caro
Alghero @c @sar: catalano, corallo, aragosta, Grotte di Nettuno, bastioni, aeroporto, spiaggia
Gallipoli @c @pug: discoteca, spiaggia, Salento, gambero viola, Ferragosto, adolescente, città bella
@pie: Piemonte, Barolo, Savoia, Alpi, bagna cauda, tartufo, nocciola, Nord
@lig: Liguria, focaccia, mare, avaro, Riviera, scogli, terrazzamenti, Sanremo
@lom: Lombardia, nebbia, risotto, Pianura Padana, lavoro, Promessi sposi, Nord
@ven: Veneto, spritz, Nord-Est, Serenissima, polenta, prosecco, bestemmia
@nes: Nord-Est, confine, montagna, Austria, grappa, regione autonoma, freddo
@emi: Emilia-Romagna, lambrusco, Pianura Padana, piadina, nebbia, via Emilia, liscio
@tos: Toscana, Chianti, colline, C aspirata, vino, campanilismo, Medioevo
@laz: Lazio, provincia di Roma, pecorino, autostrada, pendolare, ciociari, campagna, guanciale
@umb: Umbria, colline, cuore verde, tartufo, Medioevo, frati, olio, norcineria
@mar: Marche, Adriatico, colline, olive ascolane, verdicchio, Leopardi, scarpe
@abr: Abruzzo, Appennini, arrosticini, pecora, montepulciano, parco, transumanza, lupo
@cam: Campania, Sud, mozzarella, mare, limone, ragù, caffè
@pug: Puglia, Salento, trulli, tacco, orecchiette, burrata, Adriatico, Sud
@cal: Calabria, Sud, peperoncino, nduja, Sila, punta dello stivale, Salerno-Reggio, Aspromonte
@bas: Basilicata, Sud, Lucania, Rocco Papaleo, peperone crusco, calanchi, aglianico
@sic: Sicilia, isola, cannolo, mafia, Sud, granita, agrumi, barocco
@sar: Sardegna, isola, nuraghe, pecorino, mirto, pecora, quattro mori, mare
#en
London @c @eng: Big Ben, Thames, tea, King, Sherlock Holmes, red bus, Harry Potter, Tube
Birmingham @c @eng: Peaky Blinders, Black Sabbath, canals, Bullring, Cadbury, Brummie, Aston Villa
Manchester @c @eng: Oasis, United, City, rain, Coronation Street, bee, Haçienda, cotton
Liverpool @c @eng: Beatles, Anfield, Scouse, Mersey, Cilla Black, docks, Cavern Club
Leeds @c @eng: Yorkshire, Kaiser Chiefs, Harvey Nichols, Elland Road, festival, Marks & Spencer, university
Sheffield @c @eng: steel, The Full Monty, Arctic Monkeys, snooker, Pulp, cutlery, hills
Bristol @c @eng: Banksy, suspension bridge, Massive Attack, hot air balloons, Wallace and Gromit, Brunel, cider
Newcastle @c @eng: Geordie, brown ale, Tyne Bridge, Ant and Dec, Shearer, Angel of the North, Greggs
Oxford @c @eng: university, Inspector Morse, dreaming spires, Tolkien, dictionary, Bullingdon Club, Radcliffe Camera
Cambridge @c @eng: university, punting, Newton, Stephen Hawking, Footlights, boat race, King's College
York @c @eng: Vikings, Minster, Shambles, duke, Terry's Chocolate Orange, city walls, ghosts
Bath @c @eng: Romans, Jane Austen, spa, Bridgerton, Royal Crescent, tub, honey-coloured stone
Canterbury @c @eng: archbishop, Chaucer, cathedral, Thomas Becket, pilgrims, Kent, tales
Durham @c @eng: cathedral, miners, Harry Potter, castle, university, gala, Billy Elliot
Winchester @c @eng: cathedral, King Alfred, Round Table, rifle, public school, Hampshire, watermeadows
Salisbury @c @eng: spire, Stonehenge, Novichok, steak, Magna Carta, Plain, clock
Glasgow @c @sco: Celtic, Rangers, Billy Connolly, Clyde, traffic cone, Taggart, shipbuilding
Edinburgh @c @sco: Fringe, castle, Trainspotting, Hogmanay, Arthur's Seat, J.K. Rowling, Greyfriars Bobby
Aberdeen @c @sco: oil, granite, North Sea, Annie Lennox, Ferguson, Angus, grey
Dundee @c @sco: cake, Beano, jute, jam, journalism, V&A, penguins
Inverness @c @sco: Loch Ness, Highlands, Macbeth, Culloden, monster, Outlander, northern
Cardiff @c @wal: Doctor Who, Millennium Stadium, Shirley Bassey, Gavin and Stacey, bay, capital, Gareth Bale
Swansea @c @wal: Dylan Thomas, Mumbles, Catherine Zeta-Jones, Gower, swan, cockles, Twin Town
Newport @c @wal: Transporter Bridge, Goldie Lookin Chain, Ryder Cup, steel, Severn, Chartists, isle
Bangor @c @wal: day trip, university, pier, Menai, Snowdonia, Fiddler's Dram, small
Belfast @c @ire: Titanic, Troubles, George Best, murals, Kenneth Branagh, peace walls, Van Morrison
Londonderry @c @ire: Derry Girls, Bloody Sunday, name dispute, walls, Undertones, Halloween, Foyle
Dublin @c @ire: Guinness, U2, James Joyce, Temple Bar, Liffey, Molly Malone, Trinity College
Galway @c @ire: Ed Sheeran, oysters, buskers, ring, Atlantic, races, hooker boat
Brighton @c @eng: pier, Pride, rocks, The Lanes, Royal Pavilion, Fatboy Slim, seagulls
Blackpool @c @eng: tower, illuminations, Strictly, stick of rock, donkeys, Pleasure Beach, stag do
Bournemouth @c @eng: beach, pensioners, language schools, Beryl bikes, pier, cherries, Tolkien's grave
Margate @c @eng: Tracey Emin, Turner, Dreamland, Only Fools and Horses, Chas & Dave, seaside, Kent
Scarborough @c @eng: fair, Simon & Garfunkel, Anne Brontë, castle, Yorkshire, seaside, Alan Ayckbourn
Nottingham @c @eng: Robin Hood, sheriff, lace, Torvill and Dean, Boots, Brian Clough, caves
Leicester @c @eng: Richard III, car park, foxes, crisps, Diwali, Vardy, Red Leicester
Coventry @c @eng: Lady Godiva, Blitz, cathedral, The Specials, City of Culture, ring road, cars
Derby @c @eng: Rolls-Royce, horse race, ram, hat, trains, Lara Croft, porcelain
Stoke-on-Trent @c @eng: pottery, Robbie Williams, oatcakes, Slash, Wedgwood, six towns, darts
Wolverhampton @c @eng: wolf, Slade, Black Country, Billy Wright, orange, Goldie, locks
Southampton @c @eng: Titanic, cruise ships, Craig David, Le Tissier, saints, docks, Spitfire
Portsmouth @c @eng: HMS Victory, navy, Dickens, Spinnaker Tower, Mary Rose, Pompey, ferry
Plymouth @c @eng: Mayflower, gin, Francis Drake, navy, Hoe, Devon, Tom Daley
Exeter @c @eng: cathedral, rugby, Devon, university, Harry Potter author, cream tea, Chiefs
Norwich @c @eng: Alan Partridge, Delia Smith, mustard, canary, Norfolk, cathedral, Stephen Fry
Ipswich @c @eng: Ed Sheeran, tractor boys, Suffolk, Bobby Robson, port, Alf Ramsey, East Anglia
@eng: England, pub, rain, fish and chips, train, football club, high street, chippy
@sco: Scotland, kilt, whisky, bagpipes, haggis, cold, Irn-Bru, William Wallace
@wal: Wales, dragon, rugby, sheep, rain, leek, choir, Tom Jones
@ire: Ireland, pub, shamrock, rain, St Patrick, green, potato, fiddle
#fr
Paris @c @idf: tour Eiffel, Louvre, amour, Notre-Dame, métro, Montmartre, Seine, Mbappé
Versailles @c @idf: château, Louis XIV, jardins, traité, Marie-Antoinette, galerie des Glaces, Phoenix, bourgeois
Créteil @c @idf: lac, préfecture, choux, université, Val-de-Marne, handball, hôpital
Nanterre @c @idf: université, mai 68, La Défense, basket, Paris La Défense Arena, Hauts-de-Seine, préfecture
Saint-Denis @c @idf: Stade de France, basilique, rois, NTM, tombeaux, Grand Corps Malade, 1998
Marseille @c @pro: OM, bouillabaisse, Vieux-Port, savon, Jul, Bonne Mère, calanques, Plus belle la vie
Toulon @c @pro: marine, rugby, rade, Raimu, porte-avions, Mayol, Var
Nice @c @pro: promenade des Anglais, salade, socca, carnaval, Côte d'Azur, galets, aéroport
Aix-en-Provence @c @pro: Cézanne, cours Mirabeau, calisson, fontaines, étudiants, Sainte-Victoire, festival
Avignon @c @pro: pont, papes, théâtre, festival, on y danse, Rhône, remparts
Cannes @c @pro: festival, tapis rouge, palme d'or, Croisette, yacht, stars, La Cité de la peur
Lyon @c @rha: bouchon, Fête des Lumières, Bocuse, traboules, OL, Guignol, frères Lumière, quenelle
Grenoble @c @rha: JO 1968, Stendhal, noix, bulles, téléphérique, Vercors, Chartreuse
Saint-Étienne @c @rha: verts, Manufrance, design, mine, Lavilliers, Chaudron, Forez
Annecy @c @rha: lac, Venise des Alpes, animation, pont des Amours, reblochon, vélo, vieille ville
Chambéry @c @rha: éléphants, ducs de Savoie, Rousseau, handball, Opinel, truffes, Bauges
Valence @c @rha: suisse (biscuit), Drôme, Anne-Sophie Pic, porte du Midi, autoroute du soleil, abricots, Rhône
Bordeaux @c @sou: vin, canelé, Juppé, miroir d'eau, Garonne, Zidane, dune du Pilat
Toulouse @c @sou: ville rose, Airbus, Nougaro, cassoulet, violette, rugby, Bigflo et Oli, Capitole
Montpellier @c @sou: étudiants, Comédie, médecine, tramway, Nicollin, écusson, plage
Perpignan @c @sou: Dalí, gare, catalan, rugby, tramontane, USAP, sang et or
Nîmes @c @sou: arènes, denim, feria, crocodile, Romains, Maison carrée, corrida
Biarritz @c @sou: surf, Basque, Napoléon III, casino, golf, thalasso, rugby
Pau @c @sou: Henri IV, Béarn, Bayrou, Pyrénées, basket, funiculaire, jurançon
Nantes @c @bre: éléphant, petit Lu, Jules Verne, ducs, Zadig, Barbara, canari, machines de l'île
Rennes @c @bre: Transmusicales, galette-saucisse, rue de la Soif, Étienne Daho, parlement, étudiants, métro
Brest @c @bre: tonnerre, Miossec, Prévert, rade, marine, téléphérique, bombardements
Saint-Malo @c @bre: corsaires, Surcouf, remparts, Étonnants Voyageurs, marée, Chateaubriand, Route du Rhum
Quimper @c @bre: faïence, bols à prénom, cathédrale penchée, Cornouaille, Max Jacob, Finistère, crêpe dentelle
Lorient @c @bre: festival interceltique, sous-marins, merlus, Compagnie des Indes, pêche, Tabarly, Gourcuff
Lille @c @nor: braderie, moules-frites, Martine Aubry, Eurostar, LOSC, ch'ti, De Gaulle, vieux
Amiens @c @nor: cathédrale, Macron, hortillonnages, Jules Verne, Somme, Ruffin, Whirlpool
Calais @c @nor: bourgeois, Rodin, tunnel, migrants, dentelle, ferry, dragon
Dunkerque @c @nor: Christopher Nolan, carnaval, harengs, port, 1940, Jean Bart, plage
Roubaix @c @nor: pavés, vélo, piscine, textile, vélodrome, Desplechin, La Redoute
Arras @c @nor: Robespierre, beffroi, places flamandes, Main Square, Vauban, tunnels, andouillette
Strasbourg @c @gre: marché de Noël, cigogne, cathédrale, Parlement européen, choucroute, Petite France, Marseillaise
Metz @c @gre: Pompidou, quiche, Moselle, Graoully, mirabelle, gare allemande, Platini
Nancy @c @gre: Stanislas, bergamote, Art nouveau, macarons, Platini, Lorraine, Gallé
Colmar @c @gre: petite Venise, colombages, Bartholdi, retable, vin, cigogne, Hansi
Mulhouse @c @gre: automobiles, trains, textile, zoo, Bugatti, Suisse, industrie
Besançon @c @gre: citadelle, Victor Hugo, montre, Vauban, frères Lumière, Doubs, Lip
Dijon @c @gre: moutarde, Bourgogne, chouette, pain d'épices, kir, ducs, tuiles
Rouen @c @nrm: Jeanne d'Arc, Monet, cathédrale, bûcher, Gros-Horloge, Flaubert, Armada
Le Havre @c @nrm: Édouard Philippe, béton, Perret, port, Aki Kaurismäki, Monet, conteneurs
Caen @c @nrm: Mémorial, Guillaume le Conquérant, tripes, Orelsan, abbayes, débarquement, Malherbe
Deauville @c @nrm: planches, festival américain, casino, chevaux, Parisiens, parasols, Un homme et une femme
Cherbourg @c @nrm: parapluies, Catherine Deneuve, sous-marins, Cité de la Mer, ferry, nucléaire, Jacques Demy
Tours @c @cen: saint Martin, plumeau, Loire, rillettes, Balzac, accent parfait, TGV
Orléans @c @cen: Jeanne d'Arc, pucelle, Loire, vinaigre, La Nouvelle, duc, 1429
Limoges @c @cen: porcelaine, limoger, basket, gare, vache, Renoir, émaux
Poitiers @c @cen: Charles Martel, Futuroscope, 732, Aliénor, étudiants, Notre-Dame la Grande, Ségolène Royal
La Rochelle @c @cen: Francofolies, tours, île de Ré, rugby, Richelieu, Fort Boyard, voile
Angers @c @cen: Apocalypse, Cointreau, roi René, château, douceur, tapisserie, fouées
Le Mans @c @cen: 24 heures, rillettes, circuit, Steve McQueen, Plantagenêt, sarthois, Ferrari
Ajaccio @c @cor: Napoléon, Tino Rossi, Sanguinaires, Bonaparte, aéroport, préfet, golfe
Bastia @c @cor: Furiani, port, Terra Nova, ferry, Cap Corse, rivalité, place Saint-Nicolas
Porto-Vecchio @c @cor: Palombaggia, plage, sel, vedettes, Santa Giulia, paillotes, yacht
Calvi @c @cor: Légion étrangère, citadelle, Christophe Colomb, On the Rocks, Balagne, plage, Jacques Higelin
@idf: Île-de-France, RER, banlieue, embouteillages, Paris, métro, stress
@pro: Provence, soleil, pastis, cigale, accent, pétanque, mistral, lavande
@rha: Rhône-Alpes, montagne, ski, fromage, fondue, Alpes, rivière, raclette
@sou: Sud-Ouest, soleil, canard, accent, rugby, pain au chocolat, vacances, pin
@bre: Bretagne, crêpe, pluie, cidre, océan, beurre salé, phare, marinière
@nor: Nord, bière, frites, pluie, brique, maroilles, beffroi, Bienvenue chez les Ch'tis
@gre: Est, froid, bière, Allemagne, frontière, neige, mirabelle, colombages
@nrm: Normandie, camembert, pluie, pommier, calvados, vaches, débarquement, falaise
@cen: Loire, châteaux, plaine, train, campagne, rivière, vin, pierre blanche
@cor: Corse, île, Astérix, mer, charcuterie, sieste, maquis, polyphonie
#es
Madrid @c @cas: Prado, Real, movida, oso y madroño, Gran Vía, Retiro, kilómetro cero, bocata de calamares
Toledo @c @cas: El Greco, espada, tres culturas, mazapán, Tajo, Alcázar, inquisición
Segovia @c @cas: acueducto, cochinillo, alcázar, Machado, romanos, castillo de Disney, sierra
Ávila @c @cas: murallas, santa Teresa, yemas, Adolfo Suárez, chuletón, frío, convento
Guadalajara @c @cas: maratón de cuentos, México, miel, Alcarria, Infantado, corredor, Cela
Cuenca @c @cas: casas colgadas, mirando a, José Luis Perales, hoces, morteruelo, arte abstracto, puente
Barcelona @c @cat: Gaudí, Sagrada Familia, Messi, Ramblas, 1992, playa, Park Güell, Estopa
Tarragona @c @cat: romanos, anfiteatro, PortAventura, castellers, petroquímica, playa, muralla
Girona @c @cat: Juego de tronos, Celler de Can Roca, flores, Onyar, Costa Brava, catedral, murallas
Lleida @c @cat: caracoles, fruta, Seu Vella, niebla, Segre, AVE, templarios
Sitges @c @cat: cine fantástico, carnaval, playa, orgullo, Bacardí, modernismo, zombis
Valencia @c @val: Fallas, paella, horchata, Calatrava, naranja, petardos, Mestalla, Albufera
Alicante @c @val: turrón, hogueras, Santa Bárbara, playa, tardeo, aeropuerto, Explanada
Castellón @c @val: aeropuerto sin aviones, azulejos, Magdalena, Peñíscola, FIB, cítricos, Plana
Benidorm @c @val: rascacielos, jubilados, ingleses, sucedáneo de Manhattan, festival, buffet, Fest
Elche @c @val: dama, palmeral, zapatos, dátil, Misteri, Martínez Valero, Pikolinos
Sevilla @c @and: Giralda, Semana Santa, feria, Triana, 92, Betis, flamenco, color especial
Córdoba @c @and: mezquita, patios, salmorejo, califato, judería, Medina Azahara, flamenquín
Granada @c @and: Alhambra, Lorca, tapas gratis, Sierra Nevada, Boabdil, Albaicín, Erasmus
Málaga @c @and: Picasso, espetos, Antonio Banderas, feria, playa, boquerones, Chiquito de la Calzada
Cádiz @c @and: carnaval, chirigotas, tacita de plata, La Caleta, 1812, pescaíto, viento
Huelva @c @and: Rocío, jamón de Jabugo, Colón, fresas, Doñana, Recreativo, gambas
Jaén @c @and: aceite, ocho apellidos, picual, Cástulo, lagarto, castillo, Joaquín Sabina
Almería @c @and: desierto, spaghetti western, invernaderos, Cabo de Gata, Indalo, Bisbal, Clint Eastwood
Marbella @c @and: jeques, Jesús Gil, Puerto Banús, yate, golf, corrupción, Gunilla
Bilbao @c @vas: Guggenheim, Athletic, Puppy, chulería, ría, Kepa Junkera, bilbaínos nacen donde quieren
San Sebastián @c @vas: Concha, festival de cine, pintxos, Arzak, tamborrada, paraguas, Belle Époque
Vitoria @c @vas: Baskonia, patatas, verde, catedral, Gasteiz, baraja de cartas, Ignatius
Pamplona @c @vas: San Fermín, toros, Hemingway, encierro, chupinazo, pañuelo rojo, Osasuna
Logroño @c @vas: Rioja, calle Laurel, vino, champiñón, San Mateo, Camino de Santiago, Pepe Blanco
Santander @c @vas: banco, Sardinero, Magdalena, anchoas, Revilla, sobaos, bahía
A Coruña @c @gal: torre de Hércules, Zara, Riazor, María Pita, Deportivo, Estrella Galicia, cristal
Vigo @c @gal: luces de Navidad, Abel Caballero, Cíes, celta, conservas, movida, Citroën
Santiago de Compostela @c @gal: Camino, apóstol, botafumeiro, peregrino, catedral, tarta, Obradoiro
Ourense @c @gal: termas, pulpo, Miño, puente romano, sin mar, Luis Tosar, chorizo
Pontevedra @c @gal: peatonal, Peregrina, camelia, Valle-Inclán, Sanxenxo, plazas, Teucro
Lugo @c @gal: muralla romana, comer, San Froilán, Ribeira Sacra, lacón, interior, Breogán
Zaragoza @c @int: Pilar, Goya, cierzo, Expo 2008, Ebro, Bunbury, jota
Huesca @c @int: Pirineos, Ordesa, castañas de mazapán, cine, trufa, San Lorenzo, esquí
Teruel @c @int: existe, amantes, jamón, dinosaurios, mudéjar, torico, frío
Valladolid @c @int: Seminci, Pucela, Delibes, Cervantes, buen castellano, Ronaldo, Ribera del Duero
Burgos @c @int: Cid, morcilla, catedral, Atapuerca, frío, papamoscas, queso
Salamanca @c @int: universidad, rana, Plaza Mayor, Unamuno, astronauta, hornazo, tuna
León @c @int: rey de la selva, catedral, vidrieras, Zapatero, cecina, barrio Húmedo, San Marcos
Zamora @c @int: románico, no se ganó en una hora, trofeo de portero, Duero, Semana Santa, Viriato, queso
Palma de Mallorca @c @isl: ensaimada, Nadal, alemanes, catedral, realeza, crucero, Eto'o
Ibiza @c @isl: discoteca, Pachá, hippie, David Guetta, guiris, ropa blanca, puesta de sol
Mahón @c @isl: mayonesa, Menorca, caldereta, puerto natural, ginebra, avarcas, ingleses
Las Palmas @c @isl: carnaval, Las Canteras, gofio, Galdós, papas arrugadas, una hora menos, Pedri
Santa Cruz de Tenerife @c @isl: Teide, carnaval, auditorio, mojo, una hora menos, guaguas, plátano
Oviedo @c @ovi: Woody Allen, Letizia, Princesa de Asturias, carbayón, Campoamor, La Regenta, sidra, Tartiere
Gijón @c @ovi: Sporting, Molinón, sidra, Semana Negra, Jovellanos, Elogio del Horizonte, San Lorenzo, Quini
Avilés @c @ovi: Niemeyer, acero, carnaval, ría, carbón, soportales, Arcelor, sidra
Murcia @c @mur: huerta, acho, limón, pastel de carne, Bando, Alcaraz, playa, paparajotes
Cartagena @c @mur: romanos, submarino, teatro, asiático, Aníbal, puerto, Colombia, Cantón
Badajoz @c @ext: frontera, Portugal, carnaval, alcazaba, Porrina, Godoy, puente, calor
Cáceres @c @ext: Juego de tronos, casco antiguo, WOMAD, cigüeñas, torta del Casar, Atrio, conquistadores, medieval
Mérida @c @ext: teatro romano, festival, Augusto, acueducto, puente, museo, capital, calor
@cas: Castilla, meseta, tren, frío, cocido, excursión, Quijote, interior
@cat: Cataluña, Costa Brava, pan con tomate, sardana, cava, fuet, Sant Jordi, playa
@val: Comunidad Valenciana, sol, playa, arroz, naranjas, chiringuito, verano, ladrillo
@and: Andalucía, sol, gazpacho, flamenco, acento, calor, feria, siesta
@vas: norte, lluvia, pintxos, sidra, verde, euskera, mar Cantábrico, frontón
@gal: Galicia, lluvia, pulpo, gaita, meigas, marisco, Atlántico, orballo
@int: interior, frío, románico, vino, castillo, asado, río, reino
@isl: isla, playa, vacaciones, turistas, ferry, sol, avión
@ovi: Asturias, sidra, fabada, lluvia, minas, cachopo, verde
@mur: sureste, calor, sol, sequía, playa, tomates, mar Menor
@ext: Extremadura, jamón, dehesa, conquistadores, calor, embalse, migas, encina
`,

football: `
@club: squadra, stadio, tifosi, maglia
@sa: Serie A, Italia, scudetto
@sainf: Serie B, provincia, salvezza
@liga: Liga, Spagna, LaLiga
@pl: Premier League, Inghilterra, FA Cup
@bl: Bundesliga, Germania, DFB-Pokal
@l1: Ligue 1, Francia, Coupe de France
@ere: Eredivisie, Olanda, Johan Cruyff Arena
@pt: Primeira Liga, Portogallo, Europa League
@p: calciatore, figurina, pallone
@por: portiere, guantoni, numero 1, parata, rigore
@dif: difensore, fascia da capitano, colpo di testa, marcatura, scivolata
@ter: terzino, corsa, cross, fascia, sovrapposizione
@cen: centrocampista, passaggio, regia, assist, visione di gioco
@att: attaccante, gol, area di rigore, esultanza, dribbling
@all: allenatore, panchina, tattica, spogliatoio, conferenza stampa, giacca, lavagna, trofeo
@ITA: Italia, Azzurri
@ESP: Spagna, Furie Rosse
@ENG: Inghilterra, Three Lions
@GER: Germania, Die Mannschaft
@FRA: Francia, Les Bleus
@NED: Olanda, arancione
@BRA: Brasile, Seleção
@ARG: Argentina, albiceleste
@POR: Portogallo, Lisbona
@BEL: Belgio, Diavoli Rossi
@CRO: Croazia, scacchi
@URU: Uruguay, Celeste
#base
Juventus @club @sa: bianco e nero, Torino, zebra, Agnelli, Vecchia Signora, Del Piero, Allianz Stadium, Calciopoli
Inter @club @sa: nerazzurro, biscione, San Siro, triplete, Zanetti, Moratti, Milano, Mourinho
Milan @club @sa: rossonero, diavolo, San Siro, Berlusconi, Maldini, Champions League, Sacchi, Van Basten
Napoli @club @sa: Maradona, azzurro, Vesuvio, ciuccio, De Laurentiis, Hamsik, pizza, Osimhen
Roma @club @sa: giallorosso, lupa, Totti, Olimpico, De Rossi, Colosseo, Falcão, capitale, sette colli, gladiatore, Dybala
Lazio @club @sa: aquila, biancoceleste, Olimpico, Immobile, Lotito, Nesta, capitale, derby
Atalanta @club @sa: Bergamo, Dea, Gasperini, nerazzurro, vivaio, Gomez, Ilicic, mitologia
Fiorentina @club @sa: viola, giglio, Batistuta, Baggio, Artemio Franchi, Antognoni, bistecca, Conference League
Torino @club @sa: granata, toro, Superga, Mazzola, Mole Antonelliana, Belotti, derby, Pulici
Udinese @club @sa: Di Natale, Zico, Pozzo, Friuli, bianco e nero, zebra, Nord-Est, Dacia Arena
Sassuolo @club @sa: neroverde, Squinzi, Mapei, piastrella, Berardi, De Zerbi, Emilia, Raspadori
Bologna @club @sa: rossoblù, Dall'Ara, tortellini, Thiago Motta, portici, Coppa Italia, Baggio, Mihajlovic
Sampdoria @club @sa: Vialli, Mancini, Genova, blucerchiato, Mantovani, Marassi, marinaio, Quagliarella
Genoa @club @sa: grifone, rossoblù, Marassi, Lanterna, più antica, Milito, Preziosi, inglesi, porto, pesto, focaccia
Real Madrid @club @liga: Bernabéu, bianco, Cristiano Ronaldo, Galácticos, Champions League, Florentino Pérez, Zidane, Clásico
Barcellona|Barcelona|Barcelone|Barcelona @club @liga: Camp Nou, blaugrana, Messi, tiki-taka, Catalogna, Guardiola, La Masia, Clásico
Atlético Madrid @club @liga: Simeone, colchoneros, materasso, Griezmann, biancorosso, Fernando Torres, grinta, derby
Siviglia|Sevilla|Séville|Sevilla @club @liga: Andalusia, Monchi, Sánchez-Pizjuán, biancorosso, flamenco, sette volte, Kanouté, Betis
Valencia @club @liga: pipistrello, Mestalla, paella, Benítez, Villa, arancia, Cúper, David Silva
Villarreal @club @liga: sottomarino, giallo, Riquelme, ceramica, Emery, piccola città, Forlán, Cazorla
Athletic Bilbao @club @liga: Baschi, San Mamés, solo baschi, Williams, biancorosso, leoni, Guggenheim, Aduriz
Real Sociedad @club @liga: San Sebastián, Baschi, Griezmann, Oyarzabal, bianco e azzurro, spiaggia, Xabi Alonso, corona
Manchester United @club @pl: Old Trafford, Ferguson, Red Devils, Beckham, Rooney, diavolo, rosso, Cantona
Manchester City @club @pl: Guardiola, celeste, Haaland, Etihad, sceicchi, Oasis, De Bruyne, Agüero
Liverpool @club @pl: Anfield, Klopp, You'll Never Walk Alone, rosso, Gerrard, Istanbul, Salah, Kop
Chelsea @club @pl: Stamford Bridge, blu, Abramovich, Lampard, Londra, Drogba, Mourinho, leone
Arsenal @club @pl: Gunners, cannone, Wenger, Henry, Londra, Emirates, invincibili, rosso
Tottenham @club @pl: Spurs, gallo, Kane, Londra, Son, White Hart Lane, bianco, zero trofei
Newcastle @club @pl: Shearer, magpies, St James' Park, bianco e nero, birra, Tonali, Arabia Saudita, Geordie
Everton @club @pl: Goodison Park, Liverpool, toffees, blu, Rooney, caramella, derby, Ancelotti
Bayern Monaco|Bayern Munich|Bayern Munich|Bayern Múnich @club @bl: Allianz Arena, Baviera, Müller, rosso, Oktoberfest, Lewandowski, Robben, Beckenbauer
Borussia Dortmund @club @bl: Klopp, muro giallo, giallo e nero, ape, Reus, Haaland, Lewandowski, Signal Iduna Park
RB Lipsia|RB Leipzig|RB Leipzig|RB Leipzig @club @bl: Red Bull, toro, Werner, energy drink, giovane, Nagelsmann, Sassonia, ali
Bayer Leverkusen @club @bl: aspirina, Xabi Alonso, farmacia, imbattuta, Ballack, Wirtz, Neverkusen, BayArena
Schalke 04 @club @bl: Gelsenkirchen, minatori, Raúl, Neuer, blu, Ruhr, Huntelaar, Gazprom
Eintracht Francoforte|Eintracht Frankfurt|Eintracht Francfort|Eintracht Fráncfort @club @bl: aquila, banche, Europa League, aeroporto, Kostic, rosso e nero, BCE, Jović
Werder Brema|Werder Bremen|Werder Brême|Werder Bremen @club @bl: musicanti, verde, Klose, Özil, Diego, Weser, asino, Pizarro
Paris Saint-Germain @club @l1: Torre Eiffel, Mbappé, Ibrahimović, Qatar, Neymar, Parco dei Principi, Messi, Verratti
Marsiglia|Marseille|Marseille|Marsella @club @l1: Vélodrome, sapone, porto, Champions League 1993, bianco e azzurro, Tapie, Drogba, bouillabaisse
Lione|Lyon|Lyon|Lyon @club @l1: Juninho, sette scudetti, leone, Benzema, Aulas, Lacazette, Rodano, calcio femminile
Monaco @club @l1: Principato, Mbappé, casinò, Falcao, biancorosso, Formula 1, Grace Kelly, Trezeguet
Lilla|Lille|Lille|Lille @club @l1: Hazard, mastino, Belgio, Galtier, Osimhen, rosso, nord, Leão
Nizza|Nice|Nice|Niza @club @l1: Costa Azzurra, Balotelli, aquila, rosso e nero, promenade, salade, Allianz Riviera, Favre
Rennes @club @l1: Bretagna, Camavinga, Dembélé, rosso e nero, Pinault, ermellino, crêpe, Doku
Saint-Étienne @club @l1: verde, Platini, minatori, Geoffroy-Guichard, pali quadrati, Aubameyang, derby, dieci titoli
Ajax @club @ere: Amsterdam, Cruyff, detersivo, Troia, vivaio, De Ligt, ten Hag, calcio totale
PSV Eindhoven @club @ere: Philips, lampadina, Romário, Van Nistelrooy, biancorosso, Ronaldo, Hiddink, Gakpo
Feyenoord @club @ere: Rotterdam, De Kuip, porto, Van Persie, biancorosso, Slot, Conference League, operai
AZ Alkmaar @club @ere: formaggio, Van Gaal, rosso, banca, lettere, Koopmeiners, mercato del formaggio, Altidore
Twente @club @ere: Enschede, rosso, cavallo, McClaren, Arnautović, regione, Bryan Ruiz, De Grolsch Veste
Utrecht @club @ere: Van Basten, Dom, canali, biancorosso, trattato, Kuyt, Galgenwaard, treni
Benfica @club @pt: Eusébio, aquila, Lisbona, maledizione, Guttmann, rosso, da Luz, Rui Costa
Porto @club @pt: Mourinho, drago, vino, bianco e blu, Deco, Dragão, Champions League 2004, Falcao, ponte, fiume, oceano
Sporting Lisbona|Sporting CP|Sporting Portugal|Sporting de Lisboa @club @pt: Cristiano Ronaldo, verde, leone, Alvalade, Amorim, vivaio, Figo, Gyökeres, capitale, Lisbona, oceano
Braga @club @pt: stadio nella roccia, rosso, Arsenal, nord, Minho, Amorim, arcivescovo, guerrieri
Gianluigi Buffon @p @por @ITA: Superman, Juventus, Parma, Berlino 2006, Ilaria D'Amico, Carrara, Paris Saint-Germain
Iker Casillas @p @por @ESP: Real Madrid, San Iker, bacio in diretta, Sudafrica 2010, Porto, Robben, Mourinho
Manuel Neuer @p @por @GER: Bayern Monaco, Schalke 04, portiere volante, Brasile 2014, sci, alto, biondo
Petr Čech @p @por: caschetto, Chelsea, Repubblica Ceca, Arsenal, batteria, hockey, Monaco 2012, Premier League
Edwin van der Sar @p @por @NED: Juventus, Manchester United, Ajax, alto, Mosca 2008, dirigente, gambe lunghe
Oliver Kahn @p @por @GER: Bayern Monaco, titano, urlo, Pallone d'oro, 2002, biondo, banana
David De Gea @p @por @ESP: Manchester United, fax, Fiorentina, magro, riflessi, piedi, Atlético Madrid
Thibaut Courtois @p @por @BEL: Real Madrid, Chelsea, alto, Champions League 2022, Atlético Madrid, Genk, braccia lunghe
Marc-André ter Stegen @p @por @GER: Barcellona, piedi, riserva di Neuer, Borussia Mönchengladbach, ginocchio, Girona, biondo
Alisson Becker @p @por @BRA: Roma, Liverpool, barba, gol di testa, Salah, Champions League 2019, bello
Ederson @p @por @BRA: Manchester City, tatuaggio, rilanci, Guardiola, Benfica, piedi, Fenerbahçe
Jan Oblak @p @por: Slovenia, Atlético Madrid, Simeone, Benfica, muro, Zamora, porta inviolata, capitano
Keylor Navas @p @por: Costa Rica, Real Madrid, tre Champions, Paris Saint-Germain, fede, Levante, Nottingham Forest, Pumas
Sergio Ramos @p @dif @ESP: Real Madrid, cartellino rosso, minuto 93, tatuaggio, Siviglia, Pilar Rubio, rigore a cucchiaio
Gerard Piqué @p @dif @ESP: Shakira, Barcellona, Kings League, Casio, Manchester United, Waka Waka, alto
Carles Puyol @p @dif @ESP: capelli ricci, Barcellona, semifinale 2010, cuore, catalano, bandiera, leone
Giorgio Chiellini @p @dif @ITA: Juventus, morso di Suárez, Pisa, laurea, Wembley 2021, Saka, naso rotto
Leonardo Bonucci @p @dif @ITA: Juventus, sciacquatevi la bocca, Milan, Wembley 2021, Viterbo, BBC, sgabello
Alessandro Nesta @p @dif @ITA: Lazio, Milan, Berlino 2006, elegante, infortunio, Messi, bandana
Virgil van Dijk @p @dif @NED: Liverpool, Southampton, codino, Celtic, Champions League 2019, torre, Pallone d'oro sfiorato
Nemanja Vidić @p @dif: Serbia, Manchester United, Ferdinand, Inter, roccia, Spartak Mosca, Ferguson, duro
Rio Ferdinand @p @dif @ENG: Manchester United, Vidić, televisione, Leeds, antidoping dimenticato, West Ham, carnevale
Thiago Silva @p @dif @BRA: Milan, Paris Saint-Germain, Chelsea, quarantenne, Fluminense, o monstro, lacrime
Mats Hummels @p @dif @GER: Borussia Dortmund, Bayern Monaco, Roma, elegante, gol alla Francia, barba, bello
Vincent Kompany @p @dif @BEL: Manchester City, gol al Leicester, Burnley, Bayern Monaco, capitano, Anderlecht, allenatore
Marcelo @p @ter @BRA: Real Madrid, capelli ricci, Fluminense, stop, sinistro, Cristiano Ronaldo, sorriso
Dani Alves @p @ter @BRA: Barcellona, banana, Juventus, quarantatré trofei, Siviglia, vestiti strani, Messi
Philipp Lahm @p @ter @GER: Bayern Monaco, piccolo, capitano, Brasile 2014, zero rossi, intelligente, Euro 2024
Maicon @p @ter @BRA: Inter, triplete, gol alla Juventus, Manchester City, Roma, potenza, Bale
Cafu @p @ter @BRA: Pendolino, Roma, Milan, tre finali, Giappone 2002, sorriso, capitano
Roberto Carlos @p @ter @BRA: punizione impossibile, Real Madrid, cosce, sinistro, Inter, Francia 1997, tre dita
Ashley Cole @p @ter @ENG: Chelsea, Arsenal, Cheryl, Roma, foto di Roma, sinistro, invincibili
Trent Alexander-Arnold @p @ter @ENG: Liverpool, Real Madrid, corner rapido, assist, tre nomi, destro, Klopp
Theo Hernández @p @ter @FRA: Milan, fratello, treno, Al-Hilal, coast to coast, sinistro, Real Madrid
Achraf Hakimi @p @ter: Marocco, Inter, Paris Saint-Germain, velocità, cucchiaio alla Spagna, mamma, Real Madrid, Borussia Dortmund
João Cancelo @p @ter @POR: Juventus, Manchester City, Inter, tre dita, Barcellona, prestito, Arabia Saudita
Alphonso Davies @p @ter: Canada, Bayern Monaco, rifugiato, velocità, TikTok, Vancouver, Barcellona 8-2, sinistro
Andrea Pirlo @p @cen @ITA: maestro, vino, barba, Juventus, Milan, cucchiaio, Berlino 2006, punizione
Xavi @p @cen @ESP: Barcellona, tiki-taka, Iniesta, girarsi, Qatar, Sudafrica 2010, metronomo
Andrés Iniesta @p @cen @ESP: gol in finale 2010, Barcellona, calvo, Giappone, vino, Stamford Bridge, Illusionista
Luka Modrić @p @cen @CRO: Real Madrid, Pallone d'oro 2018, fascia tra i capelli, Milan, esterno, quarantenne, Cruijff
Toni Kroos @p @cen @GER: Real Madrid, precisione, cecchino, Bayern Monaco, scarpe bianche, 7-1, Euro 2024
Sergio Busquets @p @cen @ESP: Barcellona, polpo, Messi, Miami, cucù, magro, simulazione
Xabi Alonso @p @cen @ESP: Bayer Leverkusen, Liverpool, Istanbul, barba, Real Madrid, elegante, allenatore
Steven Gerrard @p @cen @ENG: Liverpool, scivolone, Istanbul, bandiera, tiro da fuori, capitano, Rangers
Frank Lampard @p @cen @ENG: Chelsea, gol fantasma, inserimento, Mourinho, allenatore, latino, Germania 2010
Paul Scholes @p @cen @ENG: Manchester United, rosso di capelli, asma, tiro da fuori, Ferguson, timido, ritorno dal ritiro
Patrick Vieira @p @cen @FRA: Arsenal, Inter, Keane, invincibili, gambe lunghe, Senegal, Crystal Palace
Paul Pogba @p @cen @FRA: Juventus, capelli colorati, dab, doping, Manchester United, polpo, fratello
N'Golo Kanté @p @cen @FRA: sorriso, Leicester, Chelsea, Mini, polmoni, umile, Al-Ittihad
Kevin De Bruyne @p @cen @BEL: Manchester City, rosso di capelli, Napoli, cross, Wolfsburg, guance rosse, Courtois
Jude Bellingham @p @cen @ENG: Real Madrid, Hey Jude, braccia aperte, Borussia Dortmund, Birmingham, giovane, numero 5
Lionel Messi @p @att @ARG: Barcellona, pulce, Pallone d'oro, Antonella, Qatar 2022, sinistro, Miami, Rosario
Cristiano Ronaldo @p @att @POR: siuuu, Real Madrid, CR7, addominali, Georgina, Juventus, Madeira, Arabia Saudita
Neymar @p @att @BRA: rotolarsi, Santos, Paris Saint-Germain, 222 milioni, Barcellona, compleanno della sorella, capelli
Kylian Mbappé @p @att @FRA: Tartaruga Ninja, Real Madrid, velocità, Paris Saint-Germain, tripletta in finale, Bondy, Monaco
Ronaldinho @p @att @BRA: sorriso, Barcellona, denti, Milan, feste, prigione in Paraguay, traversa, samba
Ronaldo|Ronaldo Nazário|Ronaldo Nazário|Ronaldo Nazário @p @att @BRA: Fenomeno, Inter, ginocchio, taglio a mezzaluna, Real Madrid, Giappone 2002, 5 maggio, pancia
Erling Haaland @p @att: Norvegia, Manchester City, vichingo, robot, codino, Borussia Dortmund, latte, meditazione
Robert Lewandowski @p @att: Polonia, Bayern Monaco, Barcellona, cinque gol in nove minuti, Borussia Dortmund, Scarpa d'oro, moglie nutrizionista, numero 9
Zlatan Ibrahimović @p @att: Svezia, taekwondo, dio, Milan, ego, naso, rovesciata, Malmö, codino
Luis Suárez @p @att @URU: morso, Liverpool, Barcellona, Chiellini, mano col Ghana, esame di italiano, denti
Edinson Cavani @p @att @URU: Napoli, Matador, Paris Saint-Germain, capelli lunghi, Palermo, pesca, Manchester United
Ruud van Nistelrooy @p @att @NED: Manchester United, Real Madrid, cavallo, opportunista, PSV Eindhoven, Ferguson, Keown
Filippo Inzaghi @p @att @ITA: fuorigioco, Milan, Atene 2007, fratello Simone, Juventus, opportunista, urlo
Christian Vieri @p @att @ITA: Bobo, Inter, veline, Australia, BoboTV, sinistro, dieci squadre
Luca Toni @p @att @ITA: orecchio, Fiorentina, Bayern Monaco, Verona, Berlino 2006, alto, Modena
Thierry Henry @p @att @FRA: Arsenal, statua, mano con l'Irlanda, Barcellona, elegante, invincibili, televisione
Arjen Robben @p @att @NED: calvo, sinistro a giro, Bayern Monaco, Wembley 2013, Casillas, Chelsea, vetro
Franck Ribéry @p @att @FRA: cicatrice, Bayern Monaco, Fiorentina, Pallone d'oro sfiorato, Salernitana, bistecca d'oro, Robben
Mohamed Salah @p @att: Egitto, Liverpool, Roma, faraone, Ramos, Fiorentina, sinistro, Ramadan
Sadio Mané @p @att: Senegal, Liverpool, ospedale donato, Bayern Monaco, telefono rotto, umile, Coppa d'Africa, Arabia Saudita
Raheem Sterling @p @att @ENG: Manchester City, Giamaica, Liverpool, corsa strana, Chelsea, Wembley, tatuaggio del fucile
Lorenzo Insigne @p @att @ITA: Napoli, tiraggiro, Toronto, piccolo, Pescara, Wembley 2021, Frattamaggiore
Federico Chiesa @p @att @ITA: figlio d'arte, Fiorentina, Juventus, Liverpool, Wembley 2021, ginocchio, Austria
Karim Benzema @p @att @FRA: Real Madrid, Pallone d'oro 2022, Lione, mano fasciata, Valbuena, gatto, Arabia Saudita
Sergio Agüero @p @att @ARG: Kun, 93:20, Manchester City, genero di Maradona, cuore, Barcellona, Twitch
Didier Drogba @p @att: Costa d'Avorio, Chelsea, Monaco 2012, elefante, guerra civile, potenza, Marsiglia, rigore decisivo
Wayne Rooney @p @att @ENG: Manchester United, rovesciata, trapianto di capelli, Everton, Shrek, bulldog, Coleen
Samuel Eto'o @p @att: Camerun, Barcellona, Inter, triplete, leone, terzino, Maiorca, federazione
Harry Kane @p @att @ENG: Tottenham, Bayern Monaco, zero trofei, capitano, Scarpa d'oro, rigore sbagliato, uragano
Alan Shearer @p @att @ENG: Newcastle, Blackburn, braccio alzato, 260 gol, televisione, record, Wembley 1996
Diego Armando Maradona|Diego Maradona|Diego Maradona|Diego Maradona @p @att @ARG: Napoli, mano de Dios, Messico 1986, Pibe de Oro, sigaro, murales, Buenos Aires, dieci
Pelé @p @att @BRA: O Rei, Santos, mille gol, tre Mondiali, Fuga per la vittoria, Svezia 1958, dieci
Johan Cruyff @p @att @NED: Ajax, Barcellona, calcio totale, quattordici, sigaretta, finta, 1974
Franz Beckenbauer @p @dif @GER: Kaiser, Bayern Monaco, libero, braccio al collo, 1974, elegante, 1990
Michel Platini @p @cen @FRA: Juventus, Le Roi, UEFA, Euro 1984, tre Palloni d'oro, Heysel, sdraiato sull'erba
Alfredo Di Stéfano @p @att @ARG: Real Madrid, Saeta Rubia, cinque Coppe dei Campioni, Puskás, rapimento, anni Cinquanta, River Plate
George Best @p @att: Irlanda del Nord, Manchester United, alcol, quinto Beatle, donne, aeroporto, Belfast, playboy
Roberto Baggio @p @att @ITA: Divin Codino, rigore di Pasadena, Juventus, Brescia, buddismo, Fiorentina, USA 1994
Francesco Totti @p @att @ITA: Roma, Ilary, cucchiaio, capitano, barzellette, pollice in bocca, selfie, Rolex
Alessandro Del Piero @p @att @ITA: Juventus, Pinturicchio, uccellino, linguaccia, gol a giro, Germania 2006, Sydney
Zinédine Zidane @p @cen @FRA: testata, Materazzi, Real Madrid, Juventus, veronica, calvo, Marsiglia, Glasgow
Juan Román Riquelme @p @cen @ARG: Boca Juniors, Villarreal, Topo Gigio, tunnel, triste, Bombonera, presidente
Rui Costa @p @cen @POR: Fiorentina, Milan, Benfica, calzettoni bassi, assist, presidente, dieci
Gianfranco Zola @p @att @ITA: Chelsea, Sardegna, piccolo, Magic Box, Cagliari, tacco, punizione
Marco van Basten @p @att @NED: Milan, caviglia, volée 1988, cigno di Utrecht, Ajax, ritiro a ventotto anni, tre Palloni d'oro
Luís Figo @p @att @POR: Real Madrid, testa di maiale, Barcellona, Inter, tradimento, Pallone d'oro 2000, sette
Kaká @p @att @BRA: Milan, Dio, bravo ragazzo, Pallone d'oro 2007, Real Madrid, Manchester 2007, indice al cielo
Andriy Shevchenko @p @att: Ucraina, Milan, rigore di Manchester, Chelsea, Pallone d'oro 2004, Dinamo Kiev, golf, Sheva
Pavel Nedvěd @p @cen: Repubblica Ceca, Juventus, Furia Ceca, biondo, Lazio, Pallone d'oro 2003, corsa, dirigente, ammonizione
Rivaldo @p @att @BRA: Barcellona, Milan, gambe storte, Pallone d'oro 1999, rovesciata al Valencia, simulazione, Giappone 2002
Romário @p @att @BRA: Barcellona, USA 1994, mille gol, senatore, piccolo, spiaggia, feste
Pep Guardiola @all @ESP: Barcellona, Manchester City, tiki-taka, calvo, Bayern Monaco, ossessione, Brescia
José Mourinho @all @POR: Special One, Inter, triplete, manette, zeru tituli, Porto, Roma, interprete
Carlo Ancelotti @all @ITA: sopracciglio, Real Madrid, Milan, sigaro, tortellini, Brasile, cinque Champions, leader calmo
Alex Ferguson @all: Manchester United, Scozia, chewing gum, scarpino a Beckham, naso rosso, ventisei anni, sir, orologio
Jürgen Klopp @all @GER: Liverpool, Borussia Dortmund, denti, cappellino, abbracci, heavy metal, Red Bull
Arsène Wenger @all @FRA: Arsenal, invincibili, professore, piumino, ventidue anni, occhiali, FIFA
Diego Simeone @all @ARG: Atlético Madrid, Cholo, vestito nero, gesto, Beckham 1998, figli, grinta, Lazio
Antonio Conte @all @ITA: Juventus, parrucchino, Chelsea, Lecce, agghiacciante, Inter, Napoli, urlo
Arrigo Sacchi @all @ITA: Milan, pressing, Fusignano, scarpe, occhiali da sole, USA 1994, intensità
Fabio Capello @all @ITA: Milan, Real Madrid, Inghilterra, mascella, opinionista, disciplina, Roma, arte
Marcello Lippi @all @ITA: Berlino 2006, sigaro, Viareggio, Juventus, Cina, Paul Newman, capelli bianchi
Massimiliano Allegri @all @ITA: Livorno, Juventus, cappotto lanciato, corto muso, cavalli, Milan, halma
#it
Cagliari @club @sa: Gigi Riva, Sardegna, 1970, quattro mori, rossoblù, Ranieri, mare, Barella
Verona @club @sa: 1985, Bagnoli, gialloblù, Arena, Toni, Giulietta, mastino, Elkjaer
Empoli @club @sainf: azzurro, Toscana, Spalletti, Sarri, vivaio, Di Natale, vetro, Castellani
Lecce @club @sainf: giallorosso, Salento, lupa, Via del Mare, Corvino, barocco, Puglia, Conte
Parma @club @sa: Tanzi, Parmalat, Buffon, prosciutto, Tardini, Coppa UEFA, gialloblù, Crespo, formaggio, Emilia, Cannavaro, Thuram
Monza @club @sainf: Berlusconi, Galliani, Formula 1, Brianza, Pessina, biancorosso, Palladino, autodromo
Como @club @sainf: lago, Fàbregas, Hartono, George Clooney, azzurro, Nico Paz, seta, Henry
Venezia @club @sainf: laguna, maglia bella, gondola, Penzo, arancioneroverde, Recoba, leone, isola
Palermo @club @sainf: rosanero, Zamparini, Dybala, Cavani, arancina, Barbera, Miccoli, Toni
Brescia @club @sainf: Baggio, leonessa, Mazzone, Cellino, Tonali, Rigamonti, V bianca, Guardiola
Perugia @club @sainf: Gaucci, Materazzi, Nakata, grifone, cioccolato, Curi, Umbria, Gheddafi
Bari @club @sainf: galletto, San Nicola, Cassano, Matarrese, biancorosso, focaccia, Renzo Piano, Puglia
Ciro Immobile @p @att @ITA: Lazio, Scarpa d'oro, Torre Annunziata, Jessica, tram, Besiktas, Zeman
Mauro Icardi @p @att @ARG: Wanda Nara, Inter, Maxi López, Galatasaray, fascia tolta, Instagram, Sampdoria
Gonzalo Higuaín @p @att @ARG: Napoli, Juventus, novanta milioni, 36 gol, pancia, Pipita, Real Madrid
Antonio Di Natale @p @att @ITA: Udinese, Totò, no alla Juventus, Empoli, due volte capocannoniere, piccolo, Euro 2012
Fabio Quagliarella @p @att @ITA: Sampdoria, gol impossibili, stalker, Napoli, Castellammare, tacco, 2019
Victor Osimhen @p @att: Nigeria, Napoli, mascherina, Galatasaray, scudetto 2023, colpo di testa, Lagos, Lilla
Lautaro Martínez @p @att @ARG: Inter, Toro, capitano, Agustina, Bahía Blanca, Racing, 2024
Franco Baresi @p @dif @ITA: Milan, libero, numero 6 ritirato, rigore di Pasadena, piscinin, menisco, USA 1994
Paolo Maldini @p @dif @ITA: Milan, bandiera, Cesare, tre, occhi azzurri, cinque Champions, dirigente
Fabio Cannavaro @p @dif @ITA: Pallone d'oro 2006, Berlino 2006, Napoli, Juventus, piccolo, Cina, Parma
Giacinto Facchetti @p @dif @ITA: Inter, terzino, presidente, Treviglio, Mazzola, anni Sessanta, signorile
Gaetano Scirea @p @dif @ITA: Juventus, libero, mai espulso, Polonia, incidente, Spagna 1982, signore
Dino Zoff @p @por @ITA: Spagna 1982, Juventus, quarantenne, Pertini, carte sull'aereo, Friuli, silenzioso
Walter Zenga @p @por @ITA: Inter, Uomo Ragno, Italia 1990, Caniggia, Simona Ventura, Dubai, allenatore
Gianluigi Donnarumma @p @por @ITA: Milan, Raiola, Paris Saint-Germain, Wembley 2021, giovane, Dollarumma, alto
Paolo Rossi @p @att @ITA: Spagna 1982, Pablito, Brasile 3-2, calcioscommesse, Juventus, Vicenza, Pallone d'oro 1982
Gigi Riva @p @att @ITA: Cagliari, Rombo di Tuono, sinistro, 35 gol, Messico 1970, no alla Juventus, Leggiuno
Marco Tardelli @p @cen @ITA: urlo, Spagna 1982, Juventus, Pertini, Schizzo, Irlanda, Toscana
Gianluca Vialli @p @att @ITA: Sampdoria, Juventus, Chelsea, Mancini, abbraccio di Wembley, malattia, cremonese
Nicolò Barella @p @cen @ITA: Inter, Cagliari, Sardegna, vino, quattro figli, 23, radio
Jorginho @p @cen @ITA: saltello, Chelsea, Napoli, Brasile, rigore sbagliato con la Svizzera, Arsenal, Verona
Marco Verratti @p @cen @ITA: Paris Saint-Germain, Pescara, gufetto, Qatar, piccolo, Abruzzo, sigaretta
Sandro Tonali @p @cen @ITA: scommesse, Newcastle, Milan, Brescia, Gattuso, capelli, squalifica
Manuel Locatelli @p @cen @ITA: Juventus, Sassuolo, doppietta alla Svizzera, Milan, Lecco, capitano, Wembley 2021
Daniele De Rossi @p @cen @ITA: Roma, Ostia, barba, capitan Futuro, Boca Juniors, allenatore, Berlino 2006
Gennaro Gattuso @p @cen @ITA: Ringhio, Milan, Calabria, Rangers, pesce, qualche volta maybe good, Schillaci del mediano
Domenico Berardi @p @att @ITA: Sassuolo, Calabria, sinistro, fedeltà, tendine, quattro gol al Milan, punizione
Gianluca Scamacca @p @att @ITA: Atalanta, West Ham, tatuaggio, Roma, legamento, Sassuolo, alto
Giacomo Raspadori @p @att @ITA: Sassuolo, Napoli, Jack, piccolo, gol alla Juventus, Atlético Madrid, studente
Federico Dimarco @p @ter @ITA: Inter, sinistro, gol da centrocampo, milanese, tifoso, Parma, assist
Alessandro Bastoni @p @dif @ITA: Inter, Atalanta, sinistro, Cremona, alto, cross, giovane
#en
Leicester City @club @pl: Vardy, Ranieri, volpe, favola, 5000 a 1, blu, Mahrez, Thailandia
Leeds United @club @pl: Bielsa, bianco, spia, Elland Road, Kewell, Yorkshire, Cantona, Viduka
Southampton @club @pl: Le Tissier, santi, porto, Titanic, St Mary's, biancorosso, Bale, Van Dijk
Crystal Palace @club @pl: aquila, Zaha, Londra, Selhurst Park, Hodgson, esposizione universale, Eze, Glasner
Wolverhampton @club @pl: lupo, arancione, Molineux, Mendes, portoghesi, Neves, Jiménez, Black Country
Brighton @club @pl: gabbiano, De Zerbi, spiaggia, Mac Allister, molo, blu, Potter, dati
Fulham @club @pl: Craven Cottage, Tamigi, Londra, Michael Jackson, Al-Fayed, Dempsey, bianco, Zamora
Nottingham Forest @club @pl: Robin Hood, Clough, due Coppe dei Campioni, albero, rosso, Marinakis, sceriffo, City Ground
Brentford @club @pl: ape, Toney, Londra, dati, Eriksen, Mbeumo, Danimarca, Thomas Frank
Bournemouth @club @pl: ciliegia, Howe, piccolo stadio, spiaggia, Solanke, rosso e nero, Iraola, pensionati
West Ham @club @pl: martello, bolle di sapone, Londra, Di Canio, Rice, Hammers, Conference League, stadio olimpico
Robin van Persie @p @att @NED: Arsenal, Manchester United, colpo di testa in volo, sinistro, Feyenoord, volée, venti
Jamie Vardy @p @att @ENG: Leicester City, operaio, Rebekah, energy drink, Cremonese, favola, provocatore
Son Heung-min @p @att: Corea del Sud, Tottenham, sorriso, servizio militare, Los Angeles, Premio Puskás, fotografia, Kane
David Beckham @p @cen @ENG: Victoria, sette, Manchester United, punizione, Los Angeles, Miami, tatuaggio, mutande
Michael Owen @p @att @ENG: Liverpool, gol all'Argentina, Pallone d'oro 2001, baby fenomeno, muscoli, cavalli, Real Madrid
Bobby Charlton @p @att @ENG: Manchester United, Monaco 1958, 1966, riporto, fratello Jack, sir, cannone
Gary Lineker @p @att @ENG: patatine, BBC, Messico 1986, undici contro undici, Barcellona, mai ammonito, mutande in tv
John Terry @p @dif @ENG: Chelsea, scivolone di Mosca, divisa completa, Bridge, capitano, scandalo, Lampard
Gary Neville @p @ter @ENG: Manchester United, Sky Sports, fratello Phil, Carragher, Valencia, hotel, classe '92
Peter Shilton @p @por @ENG: mano de Dios, record di presenze, Nottingham Forest, Italia 1990, capelli ricci, mille partite, due Coppe dei Campioni
Sol Campbell @p @dif @ENG: Arsenal, Tottenham, tradimento, Giuda, invincibili, Parigi 2006, colosso
Bukayo Saka @p @att @ENG: Arsenal, Starboy, rigore di Wembley, unicorno gonfiabile, sinistro, sette, giovane
Phil Foden @p @cen @ENG: Manchester City, Stockport, pesca, capelli biondi, Guardiola, sinistro, giovane
Declan Rice @p @cen @ENG: Arsenal, riso, West Ham, Irlanda, punizioni al Real Madrid, 105 milioni, scarpe
Cole Palmer @p @cen @ENG: Chelsea, brividi, freddo, Manchester City, rigore, quattro gol, Wythenshawe
Marcus Rashford @p @att @ENG: Manchester United, mense scolastiche, Barcellona, Aston Villa, murales, dito alla tempia, Wembley
Jack Grealish @p @att @ENG: polpacci, Aston Villa, Manchester City, cento milioni, calzettoni bassi, feste, Gucci
Jordan Pickford @p @por @ENG: Everton, borraccia, braccia corte, Colombia, sinistro, Sunderland, smorfie
Kyle Walker @p @ter @ENG: Manchester City, velocità, scandalo, Milan, Burnley, Tottenham, Sheffield
John Stones @p @dif @ENG: Manchester City, piedi, centrocampo, Everton, Barnsley, infortunio, salvataggio sulla linea
Luke Shaw @p @ter @ENG: Manchester United, gol a Wembley, infortunio, gamba rotta, Mourinho, sinistro, Southampton
Harry Maguire @p @dif @ENG: Manchester United, testa grande, meme, Leicester City, Mykonos, ottanta milioni, frigorifero
#fr
Nantes @club @l1: canarino, giallo e verde, Beaujoire, Emiliano Sala, elefante meccanico, Deschamps, Loira, Coppa 2022
Bordeaux @club @l1: vino, Girondins, Zidane, Gourcuff, blu, V bianca, fallimento, Giresse
Montpellier @club @l1: Nicollin, Giroud, 2012, La Paillade, arancione, Mediterraneo, Blanc, Mosson
Strasbourg @club @l1: Alsazia, cicogna, Parlamento europeo, Meinau, blu, cattedrale, BlueCo, crauti
Toulouse @club @l1: Airbus, violetto, rugby, Gignac, Coppa 2023, mattoni rosa, Ben Yedder, Garonna
Lens @club @l1: miniera, Bollaert, sangue e oro, Varane, 1998, nord, Haise, Les Corons
Reims @club @l1: champagne, Kopa, Fontaine, cattedrale, anni Cinquanta, Will Still, biancorosso, Batlles
Brest @club @l1: Bretagna, pirata, pioggia, Ribéry, Champions League 2024, Roy, porto, marina
Angers @club @l1: bianco e nero, castello, Pépé, Loira, Moulin, Raymond Kopa, Cointreau, arazzo
Auxerre @club @l1: Guy Roux, Cantona, Borgogna, Cissé, berretto, 1996, bianco e blu, vivaio
Just Fontaine @p @att @FRA: tredici gol, Svezia 1958, record, Marocco, Reims, scarpe in prestito, anni Cinquanta
Raymond Kopa @p @att @FRA: Real Madrid, Reims, Pallone d'oro 1958, minatore, Polonia, Angers, dribbling
Éric Cantona|Eric Cantona|Éric Cantona|Eric Cantona @p @att @FRA: Manchester United, colletto alzato, kung-fu, gabbiani, King, cinema, barba, sette
Didier Deschamps @p @cen @FRA: capitano 1998, Juventus, portatore d'acqua, allenatore, Russia 2018, Marsiglia, denti
Laurent Blanc @p @dif @FRA: bacio a Barthez, 1998, golden gol, Inter, Paris Saint-Germain, presidente, elegante
Fabien Barthez @p @por @FRA: testa baciata, calvo, 1998, Manchester United, Marsiglia, maniche corte, automobilismo
Marcel Desailly @p @dif @FRA: Milan, Chelsea, the Rock, Ghana, rosso in finale 1998, Marsiglia, gol in finale
Lilian Thuram @p @dif @FRA: doppietta alla Croazia, Juventus, Parma, antirazzismo, figlio Marcus, Guadalupa, occhiali
Bixente Lizarazu @p @ter @FRA: Baschi, surf, Bayern Monaco, 1998, 69, Bordeaux, Mannaudou
David Trezeguet @p @att @FRA: golden gol 2000, Juventus, traversa di Berlino, Argentina, Monaco, 17, opportunista
Jean-Pierre Papin @p @att @FRA: papinade, Marsiglia, Milan, Pallone d'oro 1991, volée, Bayern Monaco, JPP
Olivier Giroud @p @att @FRA: Milan, Arsenal, bello, scorpione, Montpellier, portiere per un giorno, Formula 1
Wissam Ben Yedder @p @att @FRA: Monaco, futsal, Siviglia, Tolosa, tribunale, piccolo, Manchester United eliminato
Alexandre Lacazette @p @att @FRA: Lione, Arsenal, saluto con Aubameyang, capitano, Arabia Saudita, L invertita, rigorista
André-Pierre Gignac @p @att @FRA: Tigres, Messico, Marsiglia, palo in finale 2016, pancia, Tolosa, hamburger
Antoine Griezmann @p @att @FRA: Atlético Madrid, Fortnite, Barcellona, La Decisión, mate, Russia 2018, capelli lunghi
Hugo Lloris @p @por @FRA: Tottenham, capitano 2018, Nizza, papera in finale, Los Angeles, Lione, discreto
Raphaël Varane @p @dif @FRA: Real Madrid, Lens, Manchester United, quattro Champions, ritiro precoce, Como, bacio alla coppa
Aurélien Tchouaméni @p @cen @FRA: Real Madrid, Monaco, gol all'Inghilterra, Bordeaux, rigore sbagliato, cento milioni, Rouen
Eduardo Camavinga @p @cen @FRA: Real Madrid, Rennes, casa bruciata, Angola, terzino, trecce, giovane
Ousmane Dembélé @p @att @FRA: Paris Saint-Germain, Pallone d'oro 2025, ambidestro, infortunio, videogiochi, Barcellona, ritardo
Mike Maignan @p @por @FRA: Milan, Magic Mike, Lilla, aquila, scudetto 2022, Guyana, lancio lungo
Jules Koundé @p @dif @FRA: Barcellona, moda, Siviglia, borsetta, terzino, gol al Real Madrid, piccolo
#es
Real Betis @club @liga: Siviglia, verde, Joaquín, Isco, Villamarín, Denilson, Pellegrini, peluche in campo
Celta de Vigo @club @liga: Galizia, Aspas, celeste, Balaídos, croce, Mostovoi, pesce, Oliveira dos Cen Anos
Espanyol @club @liga: pappagallo, Barcellona, Jarque, Tamudo, bianco e azzurro, derby, Cornellà, Puado
Getafe @club @liga: Bordalás, azzurro, periferia, Coliseum, falli, noia, Torres, Soria
Osasuna @club @liga: Pamplona, San Fermín, tori, El Sadar, rosso, Budimir, Navarra, salute
Rayo Vallecano @club @liga: Vallecas, fulmine, fascia rossa, quartiere operaio, Trejo, piccolo stadio, Falcao, Iraola, Madrid, pirata, bianco
Mallorca @club @liga: Baleari, Eto'o, Son Moix, isola, tedeschi, Aguirre, Muriqi, Valerón
Granada @club @liga: Alhambra, melagrana, Los Cármenes, biancorosso, Bryan Zaragoza, Europa League, Sierra Nevada, tapas, Andalusia, montagna, flamenco
Levante @club @liga: rana, Valencia, rossoblù, Morales, Keylor Navas, 5-4 al Barcellona, Ciutat de València, Ballesteros
Deportivo La Coruña @club @liga: Superdepor, Djalminha, Riazor, Makaay, Bebeto, Galizia, Valerón, rigore di Djukić
Alavés @club @liga: Vitoria, finale 2001, Mendizorrotza, Baschi, 5-4 col Liverpool, volpe, Jordi Cruyff, rosa
Girona @club @liga: Catalogna, Stuani, Míchel, City Group, Montilivi, sorpresa 2024, biancorosso, Dovbyk
Raúl @p @att @ESP: Real Madrid, bacio all'anello, sette, Schalke 04, capitano, dito sulle labbra, capelli ricci
Fernando Hierro @p @dif @ESP: Real Madrid, ferro, gol da difensore, capitano, Russia 2018, Málaga, rigore
Emilio Butragueño @p @att @ESP: Buitre, Real Madrid, quattro gol alla Danimarca, Quinta, avvoltoio, dirigente, 1986
Míchel @p @cen @ESP: Quinta del Buitre, Real Madrid, Valderrama, gol fantasma, otto, Getafe, destro
Fernando Morientes @p @att @ESP: Real Madrid, Monaco, Raúl, Corea 2002, colpo di testa, Liverpool, Moro
David Villa @p @att @ESP: Guaje, Valencia, Barcellona, Sudafrica 2010, Asturie, tibia, New York
Fernando Torres @p @att @ESP: Niño, Atlético Madrid, Liverpool, Vienna 2008, biondo, Chelsea, lentiggini
Álvaro Morata @p @att @ESP: Juventus, Alice Campello, capitano 2024, fuorigioco, Milan, fischi, Atlético Madrid
Diego Costa @p @att @ESP: Chelsea, Brasile, rissa, Atlético Madrid, SMS di Conte, placenta, cattivo
Iago Aspas @p @att @ESP: Celta de Vigo, Galizia, corner sbagliato, Liverpool, bandiera, Moaña, lacrime
Fernando Llorente @p @att @ESP: Athletic Bilbao, Juventus, Re Leone, alto, gol di anca, Tottenham, biondo
Rodri @p @cen @ESP: Manchester City, Pallone d'oro 2024, crociato, niente social, Istanbul 2023, stampelle, laurea
Pedri @p @cen @ESP: Barcellona, Canarie, Golden Boy, giovane, Iniesta, Tenerife, polpaccio
Gavi @p @cen @ESP: Barcellona, scarpe slacciate, grinta, Golden Boy, giovane, ginocchio, Andalusia
Lamine Yamal @p @att @ESP: Barcellona, apparecchio, sedici anni, 304, bagnetto con Messi, Euro 2024, sinistro
Nico Williams @p @att @ESP: Athletic Bilbao, fratello Iñaki, Euro 2024, Ghana, balletto con Yamal, trecce, velocità
Dani Olmo @p @cen @ESP: Barcellona, RB Lipsia, tesseramento, Dinamo Zagabria, Euro 2024, orologio, Terrassa
Mikel Merino @p @cen @ESP: Arsenal, giro della bandierina, Germania, Real Sociedad, centravanti improvvisato, colpo di testa, padre
Fabián Ruiz @p @cen @ESP: Napoli, Paris Saint-Germain, sinistro, Betis, Euro 2024, mamma donna delle pulizie, alto
Unai Simón @p @por @ESP: Athletic Bilbao, papera con la Croazia, Euro 2024, polso, Baschi, piedi, Vitoria
Dani Carvajal @p @ter @ESP: Real Madrid, prima pietra, sei Champions, gol in finale 2024, crociato, Leganés, grinta
Jordi Alba @p @ter @ESP: Barcellona, Messi, Miami, sinistro, piccolo, Euro 2012, velocità
César Azpilicueta @p @dif @ESP: Chelsea, Dave, nome impronunciabile, capitano, Baschi, Marsiglia, tutte le coppe
Aymeric Laporte @p @dif @ESP: Francia, Manchester City, naturalizzato, sinistro, Arabia Saudita, Athletic Bilbao, Agen
`,

sports: `
@s: sport, atleta, campione, medaglia, record
@nba: basket, NBA, canestro, schiacciata, parquet, canottiera, America
@f1: Formula 1, casco, pole position, gran premio, circuito, sorpasso, pit stop
@ten: tennis, racchetta, Wimbledon, Roland Garros, ace, rovescio, tie-break
@nuo: nuoto, piscina, cuffia, occhialini, cloro, Olimpiadi, corsia
@atl: atletica, pista, Olimpiadi, scarpe chiodate, stadio, cronometro
@box: pugilato, guantoni, ring, KO, cintura, paradenti, peso
@mot: MotoGP, moto, casco, curva, piega, ginocchio a terra, tuta
@cic: ciclismo, bicicletta, Tour de France, salita, maglia gialla, borraccia, sellino
@vol: pallavolo, rete, schiacciata, muro, battuta, nazionale, palazzetto
@sci: sci, neve, slalom, montagna, scarponi, Olimpiadi, discesa
@jud: judo, kimono, tatami, cintura nera, Olimpiadi, ippon, Giappone
@snk: tavolo verde, pub, birra, precisione, televisione, silenzio, Sheffield
@cri: cricket, mazza, tè, Australia, bianco, noia, wicket
@rug: rugby, palla ovale, mischia, meta, Sei Nazioni, fango, placcaggio
@ITA: Italia, tricolore
@FRA: Francia, Marsigliese
@ESP: Spagna, Furie Rosse
@GBR: Gran Bretagna, Union Jack
@USA: Stati Uniti, stelle e strisce
#base
Michael Jordan @s @nba: Chicago Bulls, 23, Space Jam, Air, lingua fuori, Nike, baseball, The Last Dance
Kobe Bryant @s @nba: Los Angeles Lakers, Mamba, elicottero, 24, Reggio Emilia, 81 punti, Shaq, figlia
LeBron James @s @nba: Los Angeles Lakers, Cleveland, King, Miami Heat, Space Jam, figlio Bronny, talco, 40000 punti
Shaquille O'Neal @s @nba: Los Angeles Lakers, gigante, tiri liberi, tabellone rotto, Kobe, Orlando Magic, Superman, piede 57
Tim Duncan @s @nba: San Antonio Spurs, Isole Vergini, Popovich, tabellone, noioso, Ginóbili, 21, nuoto
Magic Johnson @s @nba: Los Angeles Lakers, Showtime, HIV, sorriso, Bird, 32, assist, Dream Team
Larry Bird @s @nba: Boston Celtics, uccello, bianco, Indiana, Magic, 33, tiro da tre, baffi
Stephen Curry @s @nba: Golden State Warriors, tiro da tre, spezia, paradenti, notte notte, 30, San Francisco, riscaldamento
Kevin Durant @s @nba: Golden State Warriors, magro, serpente, Brooklyn Nets, 35, Oklahoma City, tiro in sospensione, account falso
Giannis Antetokounmpo @s @nba: Grecia, Milwaukee Bucks, Greek Freak, Nigeria, venditore ambulante, mani enormi, barzellette, cinquanta punti
Nikola Jokić @s @nba: Serbia, Denver Nuggets, cavalli, Joker, grasso, assist, tre volte MVP, fratelli
Luka Dončić @s @nba: Slovenia, Dallas Mavericks, Los Angeles Lakers, step back, arbitri, Real Madrid, birra, scambio clamoroso
James Harden @s @nba: barba, Houston Rockets, step back, tiri liberi, locali notturni, Philadelphia, mancino, 13
Ayrton Senna @s @f1: Brasile, Imola, McLaren, casco giallo, Prost, pioggia, Montecarlo, 1994
Alain Prost @s @f1: Francia, professore, Senna, McLaren, naso, Suzuka, quattro titoli, Renault
Michael Schumacher @s @f1: Ferrari, Germania, sette titoli, incidente di sci, Benetton, mento, figlio Mick, rosso
Niki Lauda @s @f1: Austria, cappellino rosso, incidente al Nürburgring, Rush, Hunt, Ferrari, orecchio, compagnia aerea
Juan Manuel Fangio @s @f1: Argentina, cinque titoli, anni Cinquanta, Maserati, rapimento a Cuba, Mercedes, Balcarce, bianco e nero
Nigel Mansell @s @f1 @GBR: baffi, Williams, Leone, Ferrari, 1992, gomma scoppiata, IndyCar
Lewis Hamilton @s @f1 @GBR: Mercedes, Ferrari, sette titoli, vegano, Roscoe, moda, 44, trecce
Max Verstappen @s @f1: Olanda, Red Bull, 33, Abu Dhabi 2021, padre Jos, arancione, simulatore, aggressivo
Sebastian Vettel @s @f1: Germania, Red Bull, Ferrari, quattro titoli, dito, api, Hockenheim, ecologia
Fernando Alonso @s @f1 @ESP: Renault, Asturie, 14, Aston Martin, Taylor Swift, Crashgate, magia, quarantenne
Kimi Räikkönen @s @f1: Finlandia, Ice Man, gelato, Ferrari, 2007, vodka, sette, poche parole
Jenson Button @s @f1 @GBR: Brawn GP, 2009, bottone, McLaren, triathlon, Giappone, pioggia
Nico Rosberg @s @f1: Germania, Hamilton, Mercedes, 2016, ritiro, padre Keke, YouTube, cappellino in faccia
Charles Leclerc @s @f1: Monaco, Ferrari, pianoforte, 16, Jules Bianchi, predestinato, gelato, sfortuna
Lando Norris @s @f1 @GBR: McLaren, papaya, videogiochi, milkshake, trofeo rotto, 4, 2025
George Russell @s @f1 @GBR: Mercedes, a torso nudo, 63, T-pose, Williams, eliminazione, elegante
Carlos Sainz @s @f1 @ESP: Ferrari, Smooth Operator, Williams, padre rally, peperoncino, 55, appendicite
Daniel Ricciardo @s @f1: Australia, sorriso, scarpa di champagne, Red Bull, Monza 2021, tasso, Netflix, cowboy
Felipe Massa @s @f1: Brasile, Ferrari, 2008, molla in testa, Interlagos, Glock, Williams, lacrime
Mark Webber @s @f1: Australia, Red Bull, Vettel, Multi 21, volo a Valencia, canguro, Porsche, Alonso
Roger Federer @s @ten: Svizzera, orologio, elegante, venti Slam, Nadal, quattro gemelli, erba, lacrime
Rafael Nadal @s @ten @ESP: terra rossa, Maiorca, mancino, quattordici, bottigliette, mutande, pirata, muscoli
Novak Djokovic @s @ten: Serbia, vaccino, senza glutine, 24 Slam, erba mangiata, Australia, imitazioni, robot
Andy Murray @s @ten @GBR: Scozia, anca di metallo, mamma Judy, Wimbledon 2013, 2012, smorfie, sir
Pete Sampras @s @ten @USA: quattordici Slam, Agassi, servizio, erba, vomito, anni Novanta, Pistol Pete
André Agassi|Andre Agassi|André Agassi|Andre Agassi @s @ten @USA: parrucca, Steffi Graf, Open, calvo, Las Vegas, jeans corti, risposta
Carlos Alcaraz @s @ten @ESP: Murcia, Ferrero, smorzata, giovane, Sinner, numero uno, sorriso, canotta
Jannik Sinner @s @ten @ITA: carota, rosso di capelli, Alto Adige, sci, San Candido, clostebol, Australia, Gucci
Daniil Medvedev @s @ten: Russia, polpo, lontano dalla riga, US Open 2021, scacchi, pubblico, Montecarlo, strano
Alexander Zverev @s @ten: Germania, zero Slam, diabete, caviglia, doppio fallo, alto, collane, Olimpiadi
Stefanos Tsitsipas @s @ten: Grecia, capelli lunghi, filosofo, bagno, Badosa, padre, vlog, rovescio a una mano
Stan Wawrinka @s @ten: Svizzera, pantaloncini a scacchi, rovescio a una mano, tatuaggio, Beckett, Federer, tre Slam, Stan the Man
Juan Martín del Potro @s @ten: Argentina, polso, dritto, torre di Tandil, US Open 2009, gigante, ginocchio, abbracci
Serena Williams @s @ten @USA: sorella, 23 Slam, potenza, Compton, tutù, gravidanza, Una famiglia vincente
Venus Williams @s @ten @USA: sorella, pianeta, Wimbledon, padre Richard, perline, alta, sindrome di Sjögren
Maria Sharapova @s @ten: Russia, urlo, meldonium, caramelle, bionda, Siberia, Porsche, diciassette anni
Simona Halep @s @ten: Romania, squalifica, piccola, Costanza, Wimbledon 2019, Parigi 2018, finale persa, gambe
Naomi Osaka @s @ten: Giappone, cuffie, depressione, Haiti, US Open, mascherine, manga, timida
Iga Świątek @s @ten: Polonia, terra rossa, cappellino, libri, Taylor Swift, psicologa, numero uno, Parigi
Michael Phelps @s @nuo @USA: 23 ori, squalo, delfino, Pechino 2008, coppettazione, braccia lunghe, 12000 calorie, Baltimora
Katie Ledecky @s @nuo @USA: stile libero, 1500 metri, bicchiere di latte, Stanford, nove ori, resistenza, Washington
Caeleb Dressel @s @nuo @USA: farfalla, tatuaggio, bandana, Tokyo 2020, velocità, Florida, muscoli
Adam Peaty @s @nuo @GBR: rana, tatuaggio, leone, Ballando, Tokyo 2020, Gordon Ramsay, paura dell'acqua
Ian Thorpe @s @nuo: Australia, Thorpedo, piede enorme, costume intero, Sydney 2000, stile libero, coming out, Pellegrini
Alexander Popov @s @nuo: Russia, zar, coltellata, 50 metri, Barcellona 1992, anguria, stile libero, Atlanta 1996
Usain Bolt @s @atl: Giamaica, fulmine, 9.58, arco, Pechino 2008, crocchette, reggae, Berlino
Justin Gatlin @s @atl @USA: doping, squalifica, Bolt, Atene 2004, Londra 2017, fischi, cento metri
Asafa Powell @s @atl: Giamaica, cento metri, eterno secondo, 9.74, Bolt, Rieti, staffetta, doping
Marcell Jacobs @s @atl @ITA: Tokyo 2020, cento metri, Desenzano, tatuaggio, Texas, Tamberi, salto in lungo
Carl Lewis @s @atl @USA: salto in lungo, figlio del vento, Los Angeles 1984, Ben Johnson, Pirelli, nove ori, tacchi a spillo
Allyson Felix @s @atl @USA: maternità, Nike, undici medaglie, staffetta, duecento metri, scarpe proprie, Coldwell
Simone Biles @s @USA: ginnastica, trave, piccola, twisties, body, capriola, Texas, Netflix, corpo libero, Rio 2016, salto mortale
Nadia Comăneci|Nadia Comaneci|Nadia Comăneci|Nadia Comăneci @s: ginnastica, dieci perfetto, Romania, Montréal 1976, quattordici anni, tabellone, trave, Ceaușescu, fuga, body, parallele, fiocco nei capelli
Muhammad Ali @s @box @USA: farfalla, ape, Vietnam, Kinshasa, Foreman, Parkinson, Cassius Clay, Will Smith
Mike Tyson @s @box @USA: orecchio, tigre, tatuaggio in faccia, Holyfield, prigione, Una notte da leoni, piccioni, voce
Floyd Mayweather @s @box @USA: Money, 50-0, McGregor, soldi, difesa, Las Vegas, imbattuto, Rolex
Manny Pacquiao @s @box: Filippine, senatore, mancino, otto categorie, cantante, povertà, Mayweather, piccolo
Tyson Fury @s @box @GBR: Gypsy King, gigante, Wilder, depressione, canzone sul ring, Usyk, pancia
Anthony Joshua @s @box @GBR: Londra 2012, Wembley, Nigeria, Ruiz, muscoli, Klitschko, AJ
Óscar De La Hoya @s @box: Golden Boy, Messico, Barcellona 1992, promoter, Los Angeles, Mayweather, bello, sinistro
Valentino Rossi @s @mot @ITA: 46, Tavullia, giallo, Dottore, Yamaha, tasse, Marquez, Ranch
Marc Márquez @s @mot @ESP: 93, Honda, Ducati, formica, braccio, Rossi, Cervera, gomito
Jorge Lorenzo @s @mot @ESP: Maiorca, martello, lecca-lecca, 99, Yamaha, Ducati, precisione
Casey Stoner @s @mot: Australia, Ducati, pesca, 27, Phillip Island, ritiro a ventisette anni, Honda, canguro
Giacomo Agostini @s @mot @ITA: quindici titoli, MV Agusta, Mino, bello, anni Settanta, Bergamo, Tourist Trophy
Eddy Merckx @s @cic: Belgio, Cannibale, cinque Tour, record dell'ora, Molteni, anni Settanta, Savona, Coppi
Miguel Indurain @s @cic @ESP: Navarra, cinque Tour, cronometro, polmoni, gigante, anni Novanta, 28 battiti
Marco Pantani @s @cic @ITA: Pirata, bandana, Cesenatico, Madonna di Campiglio, 1998, orecchino, Mortirolo, Rimini
Alberto Contador @s @cic @ESP: Pistolero, bistecca, doping, Madrid, scatto, Giro d'Italia, Schleck
Chris Froome @s @cic @GBR: Kenya, corsa a piedi, Sky, frullatore, quattro Tour, inalatore, Finestre
Tadej Pogačar @s @cic: Slovenia, cannibale moderno, ciuffo, Vingegaard, giovane, Emirates, Lombardia, sorriso
#it
Ivan Zaytsev @s @vol @ITA: Zar, cresta, Spoleto, Russia, opposto, Rio 2016, tatuaggio
Simone Giannelli @s @vol @ITA: palleggiatore, Bolzano, Trento, Perugia, capitano, Polonia 2022, MVP
Osmany Juantorena @s @vol @ITA: Cuba, Civitanova, doping, schiacciatore, Rio 2016, Pantera, naturalizzato
Simone Anzani @s @vol @ITA: centrale, Como, cuore, Civitanova, muro, Mondiale 2022, alto
Alessandro Michieletto @s @vol @ITA: Trento, mancino, giovane, padre Riccardo, schiacciatore, alto, Desenzano
Daniele Lavia @s @vol @ITA: Calabria, Trento, schiacciatore, Mondiale 2022, Cariati, dito, Europeo 2021
Andrea Lucchetta @s @vol @ITA: capelli dritti, Rai, Treviso, commentatore, Mondiale 1990, Spike Team, Crazy Lucky
Andrea Giani @s @vol @ITA: Modena, Napoli, tre Mondiali, allenatore, Francia, generazione di fenomeni, Velasco
Lorenzo Bernardi @s @vol @ITA: Mister Secolo, Treviso, Trento, ultimo punto, generazione di fenomeni, allenatore, 1994
Samuele Papi @s @vol @ITA: Treviso, quattro medaglie olimpiche, Ancona, Piacenza, Velasco, longevità, ricezione
Julio Velasco @s @vol @ITA: Argentina, occhi della tigre, allenatore, Parigi 2024, filosofia, alibi, baffi
Paola Egonu @s @vol @ITA: Cittadella, opposto, Sanremo, Nigeria, razzismo, Parigi 2024, Conegliano
Miriam Sylla @s @vol @ITA: Palermo, Costa d'Avorio, capitana, Conegliano, grinta, Parigi 2024, schiacciatrice
Alessia Orro @s @vol @ITA: palleggiatrice, Sardegna, stalker, Monza, Parigi 2024, MVP, Oristano
Anna Danesi @s @vol @ITA: centrale, capitana, Brescia, muro, Parigi 2024, Monza, Novara
Monica De Gennaro @s @vol @ITA: libero, Moky, Conegliano, Sorrento, piccola, ricezione, Parigi 2024
Alberto Tomba @s @sci @ITA: la Bomba, Bologna, Sanremo, Alex l'ariete, Calgary 1988, donne, carabiniere, pasta
Sofia Goggia @s @sci @ITA: Bergamo, ginocchio, discesa libera, oro 2018, coraggio, cadute, Vonn
Deborah Compagnoni @s @sci @ITA: Santa Caterina Valfurva, tre ori, ginocchio, Benetton, gigante, Lillehammer, urlo
Federica Brignone @s @sci @ITA: tigre sul casco, Valle d'Aosta, mamma Ninna, Coppa del Mondo, oceano, gamba rotta, 2025
Federica Pellegrini @s @nuo @ITA: Divina, duecento stile libero, Magnini, fenice, Italia's Got Talent, Giunta, Spinea
Gregorio Paltrinieri @s @nuo @ITA: Carpi, 1500 metri, mononucleosi, mare aperto, Rio 2016, resistenza, Fiamingo
Tania Cagnotto @s @ITA: tuffi, trampolino, piscina, Bolzano, padre Giorgio, Dallapé, Rio 2016, costume, acqua, sincronizzato, bionda
Massimiliano Rosolino @s @nuo @ITA: Napoli, Sydney 2000, Natalia Titova, Ballando con le stelle, misti, Australia, sorriso
Filippo Magnini @s @nuo @ITA: Pesaro, cento stile libero, Pellegrini, Montréal 2005, re Magno, doping, reality
Gianmarco Tamberi @s @atl @ITA: salto in alto, mezza barba, Tokyo 2020, Barshim, gesso, Ancona, calcoli renali, fede nuziale
Pietro Mennea @s @atl @ITA: Freccia del Sud, 19.72, Barletta, Mosca 1980, duecento metri, Città del Messico, quattro lauree
Valentina Vezzali @s @ITA: scherma, fioretto, Jesi, maschera, sei ori, politica, spada, urlo, pedana, porta a porta, Londra 2012
Sara Simeoni @s @atl @ITA: salto in alto, 2.01, Mosca 1980, Verona, Azzaro, Rai, anni Settanta
Matteo Berrettini @s @ten @ITA: Roma, servizio, martello, finale di Wimbledon, addominali, Melissa Satta, infortunio
Adriano Panatta @s @ten @ITA: 1976, Cile, magliette rosse, Coppa Davis, Roma, veronica, La profezia dell'armadillo
Lorenzo Musetti @s @ten @ITA: Carrara, rovescio a una mano, tatuaggio, bronzo a Parigi, papà giovane, talento, ciuffo
Sara Errani @s @ten @ITA: Vinci, doppio, tortellini, piccola, battuta da sotto, Paolini, oro a Parigi
Francesco Moser @s @cic @ITA: Trentino, record dell'ora, Saronni, vino, Città del Messico, Ignazio, 1984
Fausto Coppi @s @cic @ITA: Campionissimo, Dama Bianca, Bartali, malaria, Castellania, naso, cinque Giri
Gino Bartali @s @cic @ITA: Ginettaccio, Coppi, ebrei salvati, tutto sbagliato, Toscana, Togliatti, naso triste
Vincenzo Nibali @s @cic @ITA: Squalo, Messina, Milano-Sanremo, Tour 2014, discesa, Astana, tutti e tre i Giri
#en
Tim Henman @s @ten @GBR: Henman Hill, quattro semifinali, bravo ragazzo, anni Novanta, serve and volley, Sampras, eterno perdente
Emma Raducanu @s @ten @GBR: US Open 2021, qualificazioni, Romania, Cina, diciotto anni, Dior, allenatori cambiati
Virginia Wade @s @ten @GBR: 1977, regina Elisabetta, giubileo, cardigan rosa, tre Slam, ultima inglese, BBC
Mo Farah @s @atl @GBR: Mobot, Somalia, diecimila metri, Londra 2012, falso nome, maratona, sir
Jessica Ennis-Hill @s @atl @GBR: eptathlon, Londra 2012, Sheffield, Super Saturday, ostacoli, addominali, mamma
Daley Thompson @s @atl @GBR: decathlon, baffi, Los Angeles 1984, fischiettare, Lucozade, Mosca 1980, Hingsen
Sebastian Coe @s @atl @GBR: 1500 metri, Ovett, lord, Londra 2012, politica, presidente, Mosca 1980
Linford Christie @s @atl @GBR: cento metri, Barcellona 1992, Giamaica, lunchbox, doping, falsa partenza, Gladiators
Chris Hoy @s @cic @GBR: pista, sei ori, cosce, Scozia, velodromo, sir, keirin
Bradley Wiggins @s @cic @GBR: basette, 2012, mod, Sky, cronometro, trono, bancarotta
Mark Cavendish @s @cic @GBR: volata, 35 tappe, isola di Man, Merckx, missile, caduta, maglia verde
Geraint Thomas @s @cic @GBR: Galles, Tour 2018, Sky, cadute, podcast, G, trofeo rubato
Tom Daley @s @GBR: tuffi, uncinetto, Tokyo 2020, piscina, piattaforma, costume, Dustin Lance Black, Plymouth, trampolino, sincronizzato, cardigan
Rebecca Adlington @s @nuo @GBR: Pechino 2008, 800 metri, Mansfield, scarpe, naso, BBC, giungla
Duncan Goodhew @s @nuo @GBR: calvo, Mosca 1980, rana, dislessia, accappatoio, cento metri, bambino
Lennox Lewis @s @box @GBR: Canada, Tyson, scacchi, massimi, trecce, Holyfield, leone
Ricky Hatton @s @box @GBR: Manchester City, Hitman, birra, Pacquiao, Blue Moon, Mayweather, operaio
Naseem Hamed @s @box @GBR: Prince, Yemen, leopardato, capriola sulle corde, Sheffield, Barrera, tappeto volante
Ronnie O'Sullivan @s @snk @GBR: biliardo, snooker, Rocket, sette titoli, 147, corsa, ambidestro, bacchetta magica
Phil Taylor @s @snk @GBR: freccette, The Power, sedici titoli, Stoke-on-Trent, 180, bersaglio, tatuaggio, triplo venti
Steve Davis @s @snk @GBR: biliardo, snooker, anni Ottanta, noioso, 1985, ultima nera, sei titoli, DJ techno
Stephen Hendry @s @snk @GBR: biliardo, snooker, Scozia, sette titoli, anni Novanta, giovane, 147, White
Ben Stokes @s @cri @GBR: Headingley, Mondiale 2019, tatuaggio, Nuova Zelanda, rissa a Bristol, capitano, rosso di capelli
Joe Root @s @cri @GBR: Yorkshire, radice, 13000 punti, viso da bambino, capitano, Sheffield, Lord's
Ian Botham @s @cri @GBR: Beefy, 1981, Headingley, baffi, beneficenza, vino, lord
Andrew Flintoff @s @cri @GBR: Freddie, Ashes 2005, Top Gear, pedalò, incidente, Lancashire, ubriaco
Alastair Cook @s @cri @GBR: Chef, pecore, 12000 punti, fattoria, coro, capitano, Essex
Jonny Wilkinson @s @rug @GBR: calcio di drop, Mondiale 2003, mani giunte, Tolone, sinistro, Newcastle, perfezionista
Martin Johnson @s @rug @GBR: capitano 2003, Leicester, sopracciglia, gigante, tappeto rosso di Dublino, seconda linea, allenatore
Owen Farrell @s @rug @GBR: Saracens, calci, padre Andy, placcaggio alto, sorriso alla Haka, Parigi, capitano
Lawrence Dallaglio @s @rug @GBR: Wasps, Mondiale 2003, origini italiane, inno, numero otto, mento, beneficenza
#fr
Earvin Ngapeth @s @vol @FRA: Modena, schiacciatore, rap, Tokyo 2020, genio, padre Éric, colpi spettacolari
Benjamin Toniutti @s @vol @FRA: palleggiatore, capitano, Mulhouse, Polonia, Tokyo 2020, piccolo, regia
Antoine Brizard @s @vol @FRA: palleggiatore, Piacenza, Parigi 2024, Poitiers, giornalista, finta, Tokyo 2020
Trévor Clévenot @s @vol @FRA: schiacciatore, Piacenza, Polonia, Tokyo 2020, Parigi 2024, ricezione, Royan
Jean Patry @s @vol @FRA: opposto, Milano, Montpellier, mancino, Parigi 2024, Tokyo 2020, padre
Nicolas Le Goff @s @vol @FRA: centrale, muro, Montpellier, Berlino, alto, Parigi 2024, Tokyo 2020
Teddy Riner @s @jud @FRA: Guadalupa, gigante, Parigi 2024, mongolfiera, imbattuto, dieci anni, Paris Saint-Germain
David Douillet @s @jud @FRA: Atlanta 1996, Sydney 2000, ministro, Chirac, monetine gialle, incidente in moto, gigante
Clarisse Agbegnenou @s @jud @FRA: portabandiera, Tokyo 2020, Togo, prematura, sei Mondiali, mamma, Rennes
Lucie Décosse @s @jud @FRA: Guyana, Londra 2012, settanta chili, tre Mondiali, Pechino 2008, discreta, allenatrice
Tony Parker @s @nba @FRA: San Antonio Spurs, Eva Longoria, rap, Villeurbanne, nove, velocità, Belgio
Boris Diaw @s @nba @FRA: San Antonio Spurs, barca a vela, caffè, capitano, Phoenix, pancia, fotografia
Rudy Gobert @s @nba @FRA: Utah Jazz, Covid, stoppata, Minnesota, Saint-Quentin, difensore, microfoni
Victor Wembanyama @s @nba @FRA: San Antonio Spurs, alieno, 2.24, Star Wars, scacchi, Le Chesnay, tiro da tre
Nicolas Batum @s @nba @FRA: Normandia, Los Angeles Clippers, Portland, stoppata alla Slovenia, Lisieux, tiro da tre, pugno a Navarro
Renaud Lavillenie @s @atl @FRA: salto con l'asta, 6.16, Donetsk, fischi a Rio, Bubka, Londra 2012, Clermont-Ferrand
Marie-José Pérec @s @atl @FRA: gazzella, quattrocento metri, Atlanta 1996, Guadalupa, fuga da Sydney, braciere di Parigi, tre ori
Christine Arron @s @atl @FRA: cento metri, 10.73, Guadalupa, Budapest 1998, staffetta, Parigi 2003, ultima frazione
Kevin Mayer @s @atl @FRA: decathlon, 9126, Talence, barba, capelli lunghi, infortunio, giavellotto
Martin Fourcade @s @sci @FRA: biathlon, carabina, sci di fondo, Pirenei, cinque ori, Bø, fotofinish
Jean-Claude Killy @s @sci @FRA: Grenoble 1968, Val-d'Isère, tre ori, Coca-Cola, Albertville, bello, anni Sessanta
Luc Alphand @s @sci @FRA: Dakar, Coppa del Mondo 1997, automobilismo, Serre Chevalier, discesa libera, Lucho, vela
Alexis Pinturault @s @sci @FRA: Courchevel, combinata, Coppa del Mondo 2021, hotel, Norvegia, gigante, crociato
Laure Manaudou @s @nuo @FRA: Atene 2004, 400 metri, Luca Marin, fratello Florent, Pellegrini, anello lanciato, Lucas
Alain Bernard @s @nuo @FRA: cento stile libero, Pechino 2008, Lezak, muscoli, gigante, Antibes, staffetta persa
Léon Marchand @s @nuo @FRA: Parigi 2024, quattro ori, Tolosa, Bob Bowman, misti, farfalla, giovane
Camille Lacourt @s @nuo @FRA: dorso, Valérie Bègue, modello, occhi azzurri, Budapest 2010, Narbona, Danse avec les stars
Yannick Noah @s @ten @FRA: 1983, Saga Africa, cantante, trecce, Camerun, piedi nudi, padre di Joakim
Amélie Mauresmo @s @ten @FRA: Wimbledon 2006, Australia 2006, Murray, direttrice, coming out, vino, rovescio
Jo-Wilfried Tsonga @s @ten @FRA: Muhammad Ali, Le Mans, Kinder Bueno, balletto, finale in Australia, potenza, ginocchio
Gaël Monfils @s @ten @FRA: spettacolo, Svitolina, spaccata, Twitch, ballo, tuffo, showman
Marion Bartoli @s @ten @FRA: Wimbledon 2013, due mani, saltelli, padre medico, ritiro immediato, dieta, televisione
Jeannie Longo @s @cic @FRA: record, quarant'anni di carriera, Atlanta 1996, doping del marito, Grenoble, bio, 59 titoli
Bernard Hinault @s @cic @FRA: Tasso, Bretagna, cinque Tour, LeMond, pugno ai manifestanti, neve a Liegi, fascia
Laurent Jalabert @s @cic @FRA: Mazamet, maglia a pois, Jaja, France 2, ONCE, Vuelta 1995, caduta ad Armentières
Richard Virenque @s @cic @FRA: Festina, maglia a pois, doping, a sua insaputa, Eurosport, pianto, sette
Thibaut Pinot @s @cic @FRA: capre, lacrime, Vosgi, Alpe d'Huez, 2019, fattoria, coscia
#es
Juan Carlos Ferrero @s @ten @ESP: Mosquito, Parigi 2003, Alcaraz, allenatore, Onteniente, numero uno, accademia
Arantxa Sánchez Vicario @s @ten @ESP: tre Parigi, palline nella schiena, genitori, fratello Emilio, Steffi Graf, anni Novanta, topo
Garbiñe Muguruza @s @ten @ESP: Venezuela, Wimbledon 2017, Parigi 2016, Baschi, Conchita, selfie con un tifoso, alta
Pau Gasol @s @nba @ESP: Los Angeles Lakers, Kobe, fratello, medicina, Barcellona, barba, 16
Marc Gasol @s @nba @ESP: Toronto Raptors, Memphis, Girona, fratello, barba, Open Arms, difensore
Juan Carlos Navarro @s @nba @ESP: Barcellona, La Bomba, Memphis, lacrima, piccolo, Gasol, undici
Ricky Rubio @s @nba @ESP: Minnesota, salute mentale, passaggio no look, barba, baby fenomeno, Mondiale 2019, Joventut
Sergio Llull @s @nba @ESP: Real Madrid, mandarina, Minorca, tiro da metà campo, no alla NBA, Kaunas 2023, buzzer beater
Dani Pedrosa @s @mot @ESP: piccolo, Honda, 26, eterno secondo, clavicola, collaudatore, Sabadell
Alejandro Valverde @s @cic @ESP: Murcia, Mondiale 2018, Bala, Liegi, doping, quarantenne, volata
Pedro Delgado @s @cic @ESP: Perico, Segovia, Tour 1988, ritardo al prologo, televisione, Reynolds, commentatore
Federico Bahamontes @s @cic @ESP: Aquila di Toledo, gelato in cima, 1959, scalatore, Franco, maglia a pois, Coppi
Mireia Belmonte @s @nuo @ESP: farfalla, Badalona, Rio 2016, spalla, 200 metri, regina, portabandiera
Carolina Marín @s @ESP: badminton, volano, Huelva, Rio 2016, ginocchio, urlo, Parigi 2024, mancina, racchetta, Asia, tre Mondiali
Ruth Beitia @s @atl @ESP: salto in alto, Santander, Rio 2016, 37 anni, ritiro, politica, asticella
Lydia Valentín @s @ESP: sollevamento pesi, bilanciere, cuore con le mani, trucco, Ponferrada, medaglie in ritardo, forza, magnesio, doping altrui, muscoli, palestra
Sandra Sánchez @s @ESP: karate, kata, Tokyo 2020, Talavera, kimono, tatami, trentanove anni, cintura nera, mamma malata, Giappone, marito allenatore
Rafael Pascual @s @vol @ESP: opposto, Madrid, 1998, Italia, mancino, Barcellona 1992, migliore al mondo
Guillermo Falasca @s @vol @ESP: Argentina, Europeo 2007, fratello Miguel, Mendoza, opposto, Roma, Rusia
Ibán Pérez @s @vol @ESP: Europeo 2007, schiacciatore, Alcobendas, Russia, Superlega, capitano, ricezione
Manuel Sevillano @s @vol @ESP: Europeo 2007, Mosca, Teruel, schiacciatore, Soria, finale, Russia
`,

dict: `
= abracadabra; airbag; al dente; backup; badge; baguette; blackout; cappuccino; captcha; casinò; cheese; design; fajitas; flamenco; flash; golf; graffiti; hacker; hippie; hipster; hot dog; hula; iPhone; jogging; karaoke; karate; koala; kebab; ketchup; laser; like; link; lockdown; logo; malaria; manga; mojito; poker; polenta; pub; quiz; rap; rock; samba; shaker; skateboard; slalom; slime; slogan; smog; snorkeling; sonar; sushi; tequila; tortellini; tsunami; vodka; wifi; yoga; jazz; ace; ex; email; emoji; interviú
21 grammi|21 grams|21 grammes|21 gramos
34ª strada|34th Street|34e rue|calle 34
3x2|3 for 2|3 pour 2|3x2
99 centesimi|99 cents|99 centimes|99 céntimos
abbaiare|barking|aboyer|ladrar
abbonamento|subscription|abonnement|abono
abbronzatura|suntan|bronzage|bronceado
abito|suit|costume|traje
abito bianco|white dress|robe blanche|vestido blanco
acaro|dust mite|acarien|ácaro
accendere|switch on|allumer|encender
accento|accent|accent|acento
accesso|login|accès|acceso
acido|acid|acide|ácido
acqua calda|hot water|eau chaude|agua caliente
acqua in vino|water into wine|eau en vin|agua en vino
acquario|aquarium|aquarium|acuario
acrobata|acrobat|acrobate|acróbata
addio|farewell|adieu|adiós
addio al treno|goodbye at the station|adieu sur le quai|adiós en el andén
addominali|six-pack|abdominaux|abdominales
adesso|now|maintenant|ahora
adolescente|teenager|adolescent|adolescente
aereo atterrato|plane landing|atterrissage|aterrizaje
aeroplanino|paper plane|avion en papier|avión de papel
affettare|slicing|trancher|cortar en rodajas
affettato|cold cuts|charcuterie|embutido
affilato|sharp|aiguisé|afilado
affitto|rent|loyer|alquiler
affresco|fresco|fresque|fresco
agenda|diary|agenda|agenda
agente|agent|agent|agente
agenzia|agency|agence|agencia
agnello|lamb|agneau|cordero
agopuntura|acupuncture|acupuncture|acupuntura
agosto|August|août|agosto
albero genealogico|family tree|arbre généalogique|árbol genealógico
album|album|album|álbum
ali|wings|ailes|alas
alibi|alibi|alibi|coartada
alimenti|alimony|pension alimentaire|pensión alimenticia
alito|breath|haleine|aliento
allarme|alarm|alarme|alarma
allegro chirurgo|Operation board game|Docteur Maboul|Operación
allenamento|training|entraînement|entrenamiento
alloro|laurel|laurier|laurel
alluminio|aluminium|aluminium|aluminio
alpinista|mountaineer|alpiniste|alpinista
alta|tall|grande taille|alta
alta tensione|high voltage|haute tension|alta tensión
altare|altar|autel|altar
altitudine|altitude|altitude|altitud
alto|tall|grand|alto
alveare|beehive|ruche|colmena
alzata|raise|haussement|encogerse
amanti|lovers|amants|amantes
amara|bitter|amère|amarga
amaro|bitter|amer|amargo
ambiente|environment|environnement|medio ambiente
amo|fish hook|hameçon|anzuelo
anagrafe|registry office|état civil|registro civil
analisi del sangue|blood test|prise de sang|análisis de sangre
anatomia|anatomy|anatomie|anatomía
ancora|anchor|ancre|ancla
anestesia|anaesthesia|anesthésie|anestesia
angolo piegato|folded corner|coin corné|esquina doblada
annaffiare|watering|arroser|regar
annegare|drowning|se noyer|ahogarse
anniversario|anniversary|anniversaire de mariage|aniversario
annuncio|announcement|annonce|anuncio
ansia|anxiety|angoisse|ansiedad
anta|cupboard door|battant|puerta de armario
antenna|antenna|antenne|antena
antiaderente|non-stick|antiadhésif|antiadherente
anticoncezionale|contraceptive|contraceptif|anticonceptivo
anziani a carte|old men playing cards|papis jouant aux cartes|abuelos jugando a las cartas
anziano|elderly|personne âgée|anciano
aperitivo|aperitif|apéro|aperitivo
apocalisse|apocalypse|apocalypse|apocalipsis
apostolo|apostle|apôtre|apóstol
apparecchiare|setting the table|mettre la table|poner la mesa
appiccicoso|sticky|collant|pegajoso
appunti|notes|notes de cours|apuntes
aprile|April|avril|abril
aprire|opening|ouvrir|abrir
arachide|peanut|cacahuète|cacahuete
arancione|orange (colour)|orange (couleur)|naranja (color)
aratro|plough|charrue|arado
archetto|bow|archet|arco
archivio|archive|archives|archivo
area|area|aire|área
argine|riverbank|digue|dique
armatura|armour|armure|armadura
arpa|harp|harpe|arpa
arrampicata|climbing|escalade|escalada
arredamento|furnishing|ameublement|decoración
arrosto|roast|rôti|asado
artificiale|artificial|artificiel|artificial
artificieri|bomb squad|démineurs|artificieros
artigiano|craftsman|artisan|artesano
artista|artist|artiste|artista
ascella|armpit|aisselle|axila
ascolto|listening|écoute|escuchar
asfalto|asphalt|asphalte|asfalto
asola|buttonhole|boutonnière|ojal
aspetto|appearance|apparence|aspecto
aspirina|aspirin|aspirine|aspirina
asse|board|planche|tabla
assegno|cheque|chèque|cheque
asso|ace card|as|as
asta|auction|enchères|subasta
asterisco|asterisk|astérisque|asterisco
astinenza|withdrawal|manque|abstinencia
astronomo|astronomer|astronome|astrónomo
astuccio|pencil case|trousse|estuche
atlante|atlas|atlas|atlas
atleta|athlete|athlète|atleta
attaccapanni|coat rack|portemanteau|perchero
attesa|waiting|attente|espera
attimo|instant|instant|instante
attrazione|attraction|attraction|atracción
attrezzo|tool|outil|herramienta
auguri|best wishes|meilleurs vœux|felicidades
aula|classroom|salle de classe|aula
aumento|pay rise|augmentation|aumento
aureola|halo|auréole|aureola
auto blu|official car|voiture de fonction|coche oficial
autografo|autograph|autographe|autógrafo
autogrill|service area|aire d'autoroute|área de servicio
autorità|authority|autorité|autoridad
autovelox|speed camera|radar|radar
avanzi|leftovers|restes|sobras
avorio|ivory|ivoire|marfil
avvento|advent|avent|adviento
avventura|adventure|aventure|aventura
azioni|shares|actions|acciones
azzardo|gambling|jeu de hasard|juego de azar
azzurro|light blue|bleu ciel|azul celeste
bacchette|chopsticks|baguettes|palillos
bacio sulla guancia|kiss on the cheek|bise|beso en la mejilla
bagnata|wet|mouillée|mojada
bagnato|wet|mouillé|mojado
ballare|dancing|danser|bailar
balsamo|balm|baume|bálsamo
bambina|little girl|petite fille|niña
bambino capriccioso|fussy child|enfant difficile|niño caprichoso
banana con nastro adesivo|banana taped to a wall|banane scotchée au mur|plátano pegado con cinta
bancarella|market stall|étal|puesto de mercado
bancomat|cash machine|distributeur de billets|cajero automático
bancone|counter|comptoir|barra
banda|band|bande organisée|banda
banderuola|weathervane|girouette|veleta
bara|coffin|cercueil|ataúd
barba bianca|white beard|barbe blanche|barba blanca
barbecue|barbecue|barbecue|barbacoa
barbiere|barber|barbier|barbero
barella|stretcher|brancard|camilla
barricata|barricade|barricade|barricada
barzelletta|joke|histoire drôle|chiste
basco|beret|béret|boina
baseball|baseball|baseball|béisbol
basket|basketball|basket|baloncesto
basso|short|petit|bajito
bastoncino|stick|bâtonnet|barrita
bastone|walking stick|canne|bastón
batteria non inclusa|batteries not included|piles non fournies|pilas no incluidas
batterio|bacterium|bactérie|bacteria
battesimo|baptism|baptême|bautizo
battito|heartbeat|battement|latido
becco|beak|bec|pico
benda|eyepatch|bandeau|parche
bendata|blindfolded|yeux bandés|con los ojos vendados
bere|drinking|boire|beber
bersaglio|target|cible|diana
bestia|beast|bête|bestia
betoniera|cement mixer|bétonnière|hormigonera
bianca|white|blanche|blanca
bianco e nero|black and white|noir et blanc|blanco y negro
biberon|baby bottle|biberon|biberón
bidone|bin|bidon|bidón
bikini|bikini|bikini|biquini
biliardo|billiards|billard|billar
binario|railway track|quai|vía
biondo|blond|blond|rubio
bis|encore|rappel|bis
bisestile|leap|bissextile|bisiesto
bistecca|steak|steak|bistec
bisturi|scalpel|bistouri|bisturí
bivio|fork in the road|bifurcation|bifurcación
blister|blister pack|plaquette|blíster
blocco|writer's block|page blanche|bloqueo
bocca aperta|open mouth|bouche bée|boca abierta
bocciatura|failing|échec|suspenso
boia|executioner|bourreau|verdugo
bolletta|utility bill|facture|factura
bollire|boiling|bouillir|hervir
bookmaker|bookmaker|bookmaker|corredor de apuestas
bordo|edge|bord|borde
borotalco|talcum powder|talc|talco
botanica|botany|botanique|botánica
botte|cask|barrique|tonel
bottoni dorati|gold buttons|boutons dorés|botones dorados
bowling|bowling|bowling|bolos
braccialetto|bracelet|bracelet|pulsera
branco|pack|meute|manada
brevetto|patent|brevet|patente
briciola|crumb|miette|miga
bricolage|DIY|bricolage|bricolaje
brindisi|toast|toast porté|brindis
briscola|briscola|belote|brisca
brivido|shiver|frisson|escalofrío
brodo|stock|bouillon|caldo
brontolare|rumbling|gargouiller|rugir de tripas
bronzo|bronze|bronze|bronce
browser|browser|navigateur|navegador
bruciatura|burn|brûlure|quemadura
bruco|caterpillar|chenille|oruga
brufolo|pimple|bouton d'acné|grano
bruschetta|bruschetta|bruschetta|bruschetta
brutto|ugly|vilain|feo
buca|pothole|nid-de-poule|bache
buca per strada|pothole|nid-de-poule|bache
bucato|laundry|lessive|colada
buccia|peel|épluchure|cáscara
buco nero|black hole|trou noir|agujero negro
bugia del bambino|child's fib|mensonge d'enfant|mentirijilla
bugiarda|liar|menteuse|mentirosa
bullone|bolt|boulon|tuerca
buona|good|bonne|buena
burocrazia|bureaucracy|bureaucratie|burocracia
burrone|ravine|ravin|barranco
bussare|knocking|frapper|llamar con los nudillos
busta paga|payslip|fiche de paie|nómina
bustina|tea bag|sachet|bolsita
buttafuori|bouncer|videur|portero de discoteca
c'era una volta|once upon a time|il était une fois|érase una vez
cacao|cocoa|cacao|cacao
cacca|poo|caca|caca
cacca di cane|dog poo|crotte de chien|caca de perro
caccia|hunt|chasse|caza
cactus|cactus|cactus|cactus
cadere|falling|tomber|caer
cadere all'indietro|falling backwards|tomber en arrière|caer de espaldas
caduta|fall|chute|caída
calamaro|squid|calamar|calamar
calamita|magnet|aimant|imán
calcetto|five-a-side|futsal|fútbol sala
calcio (minerale)|calcium|calcium|calcio (mineral)
calcio (sport)|soccer|football|fútbol
calcio d'angolo|corner kick|coup de pied de coin|saque de esquina
calciomercato|transfer market|mercato|mercado de fichajes
calcolo|calculation|calcul|cálculo
calda|hot|chaude|caliente
calderone|cauldron|chaudron|caldero
calligrafia|handwriting|calligraphie|caligrafía
calma|calm|calme|calma
calore|warmth|chaleur|calor
calorie|calories|calories|calorías
calvo|bald|chauve|calvo
calza|stocking|chaussette de Noël|calcetín de Navidad
camaleonte|chameleon|caméléon|camaleón
cambio|exchange|change|cambio
camera di un adolescente|teenager's bedroom|chambre d'ado|cuarto de un adolescente
camerino|fitting room|cabine d'essayage|probador
camice|white coat|blouse blanche|bata blanca
camionista|lorry driver|camionneur|camionero
cammello|camel|chameau|camello
cammello nella cruna|camel through a needle's eye|chameau dans le chas|camello por el ojo de la aguja
campanaccio|cowbell|cloche de vache|cencerro
campanella|school bell|sonnerie de l'école|timbre del recreo
campanile|bell tower|clocher|campanario
canale|channel|chaîne télé|canal
canale TV|TV channel|chaîne télé|canal de televisión
canarino|canary|canari|canario
cancellare|erasing|effacer|borrar
cancellino|blackboard duster|brosse à tableau|borrador
candid|candid camera|caméra cachée|cámara oculta
cane abbandonato|abandoned dog|chien abandonné|perro abandonado
cane antidroga|sniffer dog|chien antidrogue|perro antidroga
cane che ha mangiato i compiti|dog ate my homework|chien qui a mangé les devoirs|perro que se comió los deberes
cane fifone|cowardly dog|chien froussard|perro cobarde
cane poliziotto|police dog|chien policier|perro policía
cane sotto il letto|dog under the bed|chien sous le lit|perro bajo la cama
canguro|kangaroo|kangourou|canguro
canna|cane|canne à sucre|caña
cannella|cinnamon|cannelle|canela
cannone|cannon|canon|cañón
cannuccia|drinking straw|paille|pajita
canoa|canoe|canoë|canoa
canottiera|vest|marcel|camiseta de tirantes
cantare|singing|chanter|cantar
cantiere|building site|chantier|obra
canto|song|chant|canto
capelli bianchi|grey hair|cheveux blancs|canas
capitale|capital|capitale|capital
capitano|captain|capitaine|capitán
capitolo|chapter|chapitre|capítulo
capriccio|tantrum|caprice|rabieta
carattere|character|caractère|carácter
carboidrato|carbohydrate|glucide|carbohidrato
carbonara|carbonara|carbonara|carbonara
carbonio|carbon|carbone|carbono
caricatore|charger|chargeur|cargador
carie|tooth decay|carie|caries
carillon|music box|boîte à musique|caja de música
carne al forno|roast meat|rôti au four|carne al horno
carnevale|carnival|carnaval|carnaval
carro armato|tank|char d'assaut|tanque
carrozza|carriage|carrosse|carroza
carta|card|carte|carta
carta d'identità|identity card|carte d'identité|DNI
carta di credito|credit card|carte de crédit|tarjeta de crédito
carta inceppata|paper jam|bourrage papier|atasco de papel
cartella|folder|dossier|carpeta
cartellino|card|carton|tarjeta
cartello|sign|panneau|cartel
cartellone|billboard|panneau d'affichage|valla publicitaria
cartone|cardboard|carton d'emballage|cartón
casalinga|housewife|femme au foyer|ama de casa
casco|helmet|casque de protection|casco
casello|toll booth|péage|peaje
caso|chance|hasard|casualidad
cassa|cash register|caisse|caja registradora
cassaforte|safe|coffre-fort|caja fuerte
cassetta degli attrezzi|toolbox|boîte à outils|caja de herramientas
castagna|chestnut|châtaigne|castaña
castello di sabbia|sandcastle|château de sable|castillo de arena
castigo|punishment|punition|castigo
castità|chastity|chasteté|castidad
catalogo|catalogue|catalogue|catálogo
catena di montaggio|assembly line|chaîne de montage|cadena de montaje
cattivo|bad|mauvais|mal gusto
cattivo odore|bad smell|mauvaise odeur|mal olor
cavalletta|grasshopper|sauterelle|saltamontes
cavia|guinea pig|cobaye|conejillo de Indias
caviale|caviar|caviar|caviar
cavo rosso o blu|red or blue wire|fil rouge ou bleu|cable rojo o azul
cazzuola|trowel|truelle|paleta de albañil
cecchino|sniper|tireur d'élite|francotirador
celebre|famous|célèbre|célebre
celibato|celibacy|célibat|celibato
cellula|cell|cellule|célula
cenere|ash|cendre|ceniza
censimento|census|recensement|censo
cent'anni|a hundred years|cent ans|cien años
centimetro|centimetre|centimètre|centímetro
cento|hundred|cent|cien
cento anni|a hundred years|cent ans|cien años
cento colpi|a hundred strokes|cent coups de brosse|cien pasadas
centrifuga|spin cycle|essorage|centrifugado
cera|wax|cire|cera
ceramica|ceramic|céramique|cerámica
cerchi nel grano|crop circles|cercles de culture|círculos en los cultivos
cereali|cereal|céréales|cereales
cerniera|zip|fermeture éclair|cremallera
certificato|certificate|certificat|certificado
cerume|earwax|cérumen|cera del oído
cesoie|shears|cisaille|podadera
cesto|basket|corbeille|cesto
chiacchiera|chat|bavardage|charla
chiamata|call|appel|llamada
chiave inglese|spanner|clé à molette|llave inglesa
chiavetta USB|USB stick|clé USB|memoria USB
chicchirichì|cock-a-doodle-doo|cocorico|quiquiriquí
chicco|grain|grain|grano
chili|chilli con carne|chili|chili
chilo|kilo|kilo|kilo
chilometro|kilometre|kilomètre|kilómetro
chimica|chemistry|chimie|química
chirurgo|surgeon|chirurgien|cirujano
ciak|clapperboard|clap de cinéma|claqueta
ciambella|doughnut|donut|dónut
ciao|hello|salut|hola
cibo|food|nourriture|comida
cicala|cicada|cigale|cigarra
cicatrice|scar|cicatrice|cicatriz
ciccione|fat man|gros|gordo
ciclista|cyclist|cycliste|ciclista
ciclope|cyclops|cyclope|cíclope
cicogna|stork|cigogne|cigüeña
cieco|blind|aveugle|ciego
ciglia|eyelashes|cils|pestañas
cigno|swan|cygne|cisne
cilindro|top hat|haut-de-forme|chistera
cinepanettone|Christmas comedy|comédie de Noël|comedia navideña
cinghiale|wild boar|sanglier|jabalí
cinquanta percento|fifty percent|cinquante pour cent|cincuenta por ciento
cinque|five|cinq|cinco
cinque del pomeriggio|five o'clock|cinq heures|cinco de la tarde
cinque punte|five points|cinq branches|cinco puntas
cioccolatini|chocolates|chocolats|bombones
citofono|intercom|interphone|telefonillo
cittadinanza|citizenship|nationalité|ciudadanía
civetta|owl|chouette|lechuza
civiltà|civilisation|civilisation|civilización
clacson|car horn|klaxon|claxon
classe|class|classe|clase
classifica|league table|classement|clasificación
clausola|clause|clause|cláusula
claustrofobia|claustrophobia|claustrophobie|claustrofobia
clessidra|hourglass|sablier|reloj de arena
clic|click|clic|clic
clima|climate|climat|clima
climatico|climate|climatique|climático
cloro|chlorine|chlore|cloro
clorofilla|chlorophyll|chlorophylle|clorofila
coccinella|ladybird|coccinelle|mariquita
codice|code|code|código
codice a barre|barcode|code-barres|código de barras
coetaneo|same age|même âge|de la misma edad
cofano|bonnet|capot|capó
cognome|surname|nom de famille|apellido
coinquilino|flatmate|colocataire|compañero de piso
colazione a letto|breakfast in bed|petit-déjeuner au lit|desayuno en la cama
collare elisabettiano|cone of shame|collerette|collar isabelino
colletto|collar|col|cuello de camisa
colletto della camicia|shirt collar|col de chemise|cuello de la camisa
collezione|collection|collection|colección
collo alto|turtleneck|col roulé|cuello alto
colloquio|job interview|entretien d'embauche|entrevista de trabajo
colomba|dove|colombe|paloma
colpo|blow|coup|golpe
colpo di scena|plot twist|coup de théâtre|giro inesperado
cometa|comet|comète|cometa
comete|comets|comètes|cometas
comico|comedian|humoriste|cómico
comizio|rally|meeting politique|mitin
commerciale|commercial|commercial|comercial
commercialista|accountant|comptable|asesor fiscal
comodino|bedside table|table de chevet|mesita de noche
comodino d'albergo|hotel nightstand|table de nuit d'hôtel|mesita de hotel
comodità|comfort|confort|comodidad
compasso|compass (geometry)|compas|compás
competizione|competition|compétition|competición
compito|homework|devoirs|deberes
comunicazione|communication|communication|comunicación
comunista|communist|communiste|comunista
conclave|conclave|conclave|cónclave
condominio|block of flats|copropriété|comunidad de vecinos
confessione|confession|confession|confesión
confetto|sugared almond|dragée|peladilla
confidenze|confidences|confidences|confidencias
confine|border|limite|frontera
confronto|comparison|comparaison|comparación
confuso|confused|confus|confuso
congelatore|freezer|congélateur|congelador
coniglio rosa|pink bunny|lapin rose|conejo rosa
cono|cone|cornet|cucurucho
conserva|preserve|conserve|conserva
constatazione|accident report|constat|parte de accidente
contagio|contagion|contagion|contagio
contagiosa|contagious|contagieux|contagiosa
container|container|conteneur|contenedor
continente|continent|continent|continente
conto alla rovescia|countdown|compte à rebours|cuenta atrás
conto salato|steep bill|facture salée|factura abultada
contorno|side dish|accompagnement|guarnición
contrabbando|smuggling|contrebande|contrabando
contrattare|haggling|marchander|regatear
controfigura|stunt double|doublure|doble de acción
controllo|check|contrôle|control
controllore|ticket inspector|contrôleur|revisor
convento|convent|couvent|convento
cookie|cookie|cookie|cookie
coperchio|lid|couvercle|tapa
copertina|cover|couverture de livre|portada
copiare|copying|copier|copiar
copione|script|scénario|guion
coppa|cup|coupe|copa
coppetta|tub|pot de glace|tarrina
cordone|umbilical cord|cordon ombilical|cordón umbilical
coriandoli|confetti|confettis|confeti
corna|horns|cornes|cuernos
cornetta|handset|combiné|auricular
cornice|frame|cadre|marco
cornuto|cuckold|cocu|cornudo
coro|choir|chœur|coro
corrente|current|courant|corriente
correre|running|courir|correr
corriere|courier|livreur|repartidor
corrimano|handrail|rampe|pasamanos
corruzione|corruption|corruption|corrupción
corsia|lane|couloir de course|carril
corsia d'emergenza|hard shoulder|bande d'arrêt d'urgence|arcén
cortile|courtyard|cour|patio
cortisolo|cortisol|cortisol|cortisol
cortocircuito|short circuit|court-circuit|cortocircuito
coscia|drumstick|cuisse|muslo
costituzione|constitution|constitution|constitución
costume rosso|red swimsuit|maillot rouge|bañador rojo
costume tipico|folk costume|costume folklorique|traje regional
cotone|cotton|coton|algodón
cotta|crush|béguin|flechazo
cottura|cooking|cuisson|cocina americana
cowboy|cowboy|cow-boy|vaquero
crampo|cramp|crampe|calambre
cranio|skull|crâne|cráneo
cratere|crater|cratère|cráter
creazione|creation|création|creación
credere|believing|croire|creer
crema solare|sunscreen|crème solaire|crema solar
crepa|crack|fissure|grieta
cresta|crest|crête|cresta
criceto|hamster|hamster|hámster
criniera|mane|crinière|melena
cristalleria|china shop|magasin de porcelaine|cacharrería
cristallo|crystal|cristal|cristal
croccante|crunchy|croustillant|crujiente
croce verde|green cross|croix verte|cruz verde
crociera|cruise|croisière|crucero
crollo|crash|krach|desplome
cronometro|stopwatch|chronomètre|cronómetro
crosta|crust|croûte|corteza
crostata|jam tart|tarte à la confiture|crostata
cruciverba|crossword|mots croisés|crucigrama
crudo|raw|cru|crudo
cruna|eye of a needle|chas|ojo de la aguja
cubo|cube|cube|cubo (geometría)
cubo di Rubik|Rubik's Cube|Rubik's Cube|cubo de Rubik
cuccia|kennel|niche|caseta
cucire|sewing|coudre|coser
cuculo|cuckoo|coucou|cuco
cuffia|cap|bonnet de bain|gorro
cuoio|leather|cuir|cuero
cuore spezzato|broken heart|cœur brisé|corazón roto
curriculum|CV|CV|currículum
curry|curry|curry|curry
curva|bend|virage|curva
cuscino rumoroso|whoopee cushion|coussin péteur|cojín de pedos
custode|guard|gardien|guardián
dalmata|Dalmatian|dalmatien|dálmata
daltonico|colour-blind|daltonien|daltónico
danza|dance|danse|danza
data di nascita|date of birth|date de naissance|fecha de nacimiento
decibel|decibel|décibel|decibelio
deforestazione|deforestation|déforestation|deforestación
dei|gods|dieux|dioses
delirio|delirium|délire|delirio
delitto|crime scene|scène de crime|escena del crimen
delusione|disappointment|déception|decepción
denaro|cash|liquide|dinero en efectivo
denim|denim|denim|tela vaquera
dentellato|perforated|dentelé|dentado
denti|teeth|dents|dientes
dentiera|dentures|dentier|dentadura postiza
depilazione|waxing|épilation|depilación
descrizione|description|description|descripción
desiderio|wish|vœu|deseo
desiderio di Capodanno|New Year's resolution|bonne résolution|propósito de Año Nuevo
dessert|dessert|dessert|postre
destra e sinistra|left and right|gauche et droite|izquierda y derecha
detersivo|detergent|lessive en poudre|detergente
diabete|diabetes|diabète|diabetes
diario|journal|journal intime|diario
dibattito|debate|débat|debate
dicembre|December|décembre|diciembre
diciassette|seventeen|dix-sept|diecisiete
diciotto anni|eighteen|dix-huit ans|dieciocho años
dieci|ten|dix|diez
difesa|defence|défense|defensa
difetto|flaw|défaut|defecto
digestione|digestion|digestion|digestión
digiuno|fasting|jeûne|ayuno
dimenticare|forgetting|oublier|olvidar
dimissioni|resignation|démission|dimisión
dipendente|employee|employé|empleado
dipendenza|addiction|dépendance|adicción
diplomatico|diplomat|diplomate|diplomático
discesa|downhill|descente|bajada
disco orario|parking disc|disque de stationnement|tique de aparcamiento
disegno|drawing|dessin|dibujo
disinfettante|disinfectant|désinfectant|desinfectante
disordine|mess|désordre|desorden
dispettoso|mischievous|espiègle|travieso
distintivo|badge|insigne|placa
distributore|petrol station|station-service|gasolinera
dito incrociato|crossed fingers|doigts croisés|dedos cruzados
dito schiacciato|crushed thumb|doigt écrasé|dedo machacado
dito sulle labbra|finger on lips|doigt sur la bouche|dedo en los labios
dittatura|dictatorship|dictature|dictadura
divertimento|fun|amusement|diversión
dividere|splitting|partager|dividir
divisa|work uniform|tenue de travail|ropa de trabajo
doccia comune|shared showers|douches communes|duchas comunes
documentario|documentary|documentaire|documental
dodici|twelve|douze|doce
dogana|customs|douane|aduana
dolce|sweet|sucré|dulce
dolce salita|gentle climb|pente douce|subida suave
dollaro|dollar|dollar|dólar
domatore|lion tamer|dompteur|domador
domenica|Sunday|dimanche|domingo
domenica mattina|Sunday morning|dimanche matin|domingo por la mañana
domenica pomeriggio|Sunday afternoon|dimanche après-midi|domingo por la tarde
domestico|domestic|domestique|doméstico
domino|dominoes|domino|dominó
donatore|donor|donneur|donante
dondolare|rocking|balancer|mecerse
dondolo|rocking|bascule|mecedora
doping|doping|dopage|dopaje
doppietta|double-barrelled|deux canons|escopeta de dos cañones
dose|dose|dose|dosis
dovere|duty|devoir|deber
due|two|deux|dos
due dita|two fingers|deux doigts|dos dedos
due lame|two blades|deux lames|dos hojas
due ruote|two wheels|deux roues|dos ruedas
duello|duel|duel|duelo
duro|hard|dur|duro
duty free|duty free|duty free|duty free
eccezione|exception|exception|excepción
eco|echo|écho|eco
ecografia|ultrasound scan|échographie|ecografía
ecologia|ecology|écologie|ecología
economia|economy|économie|economía
edicola|newsstand|kiosque à journaux|quiosco
edificio|building|bâtiment|edificación
editore|publisher|éditeur|editor
edizione straordinaria|breaking news|édition spéciale|última hora
educazione|good manners|politesse|buena educación
elastico|elastic|élastique|goma elástica
elegante|elegant|élégant|elegante
elementari|primary school|école primaire|primaria
elemosina|begging|aumône|limosna
elettrica|electric|électrique|eléctrica
elfo|elf|elfe|elfo
elica|propeller|hélice|hélice
elio|helium|hélium|helio
elmetto|helmet|casque de soldat|casco de soldado
emergenza|emergency|urgence|emergencia
emigrante|emigrant|émigré|emigrante
emozione|emotion|émotion|emoción
enigma|riddle|énigme|enigma
equazione|equation|équation|ecuación
equilibrio|balance|équilibre|equilibrio
equilibrista|tightrope walker|funambule|equilibrista
erede|heir|héritier|heredero
eredità|inheritance|héritage|herencia
eruzione|eruption|éruption|erupción
esclamativo|exclamation|exclamation|exclamación
esonero|sacking|limogeage|destitución
esorcismo|exorcism|exorcisme|exorcismo
esplosione|explosion|explosion|explosión
espressione|expression|expression|expresión
estetista|beautician|esthéticienne|esteticista
estinto|extinct|disparu|extinto
esultanza|celebration|célébration|celebración
euro|euro|euro|euro
evasione|escape|évasion|fuga
facciata|façade|façade|fachada
fachiro|fakir|fakir|faquir
fagiolo nel cotone|bean in cotton wool|haricot dans le coton|alubia en algodón
faglia|fault line|faille|falla
falce|scythe|faux|guadaña
falegname|carpenter|menuisier|carpintero
fallimento|bankruptcy|faillite|quiebra
falsa|fake|fausse|falsa
falsario|forger|faussaire|falsificador
falsificare|forging|falsifier|falsificar
falò|campfire|feu de camp|hoguera
fama|fame|célébrité|fama
famosi|celebrities|célébrités|famosos
fantascienza|science fiction|science-fiction|ciencia ficción
fari|headlights|phares de voiture|faros del coche
fascia|sash|écharpe tricolore|banda honorífica
fastidio|annoyance|gêne|molestia
fatica|effort|effort|esfuerzo
fatturato|turnover|chiffre d'affaires|facturación
febbraio|February|février|febrero
fede|faith|foi|fe
fedeltà|loyalty|fidélité|fidelidad
federa|pillowcase|taie|funda
femminismo|feminism|féminisme|feminismo
ferie|time off|congés|días libres
fermata|bus stop|arrêt|parada
ferramenta|hardware store|quincaillerie|ferretería
ferro di cavallo|horseshoe|fer à cheval|herradura
festa del papà|Father's Day|fête des Pères|día del padre
fetta|slice|tranche|rodaja
fiamma|flame|flamme|llama
fiatone|out of breath|essoufflement|sin aliento
fibbia|buckle|boucle de ceinture|hebilla
fibra|fibre|fibre|fibra
fidanzato lasciato|breakup|rupture amoureuse|ruptura amorosa
fieno|hay|foin|heno
figurina|football sticker|vignette Panini|cromo
filamento|filament|filament|filamento
filetto|thread (screw)|filetage|rosca
filigrana|watermark|filigrane|marca de agua
film horror|horror movie|film d'horreur|película de terror
filo rosso|red wire|fil rouge|cable rojo
filo spinato|barbed wire|fil barbelé|alambre de espino
filosofale|philosopher's|philosophale|filosofal
filosofia|philosophy|philosophie|filosofía
filosofo|philosopher|philosophe|filósofo
finale|full stop|final|final
fine mese|end of the month|fin du mois|fin de mes
finestrino|window seat|côté fenêtre|ventanilla
fiocco|bow|nœud de ruban|lazo
fiscale|tax haven|fiscal|fiscal
fischietto|referee's whistle|coup de sifflet|silbato de árbitro
fisso|staring|fixe|fijo
flacone|bottle|flacon|frasco
flanella|flannel|flanelle|franela
flebo|drip|perfusion|gotero
foca|seal|phoque|foca
foglia di fico|fig leaf|feuille de vigne|hoja de parra
foglietto|slip of paper|bout de papier|papelito
foglietto illustrativo|package leaflet|notice|prospecto
foglio rosa|learner's permit|conduite accompagnée|la L
fontana di Trevi|Trevi Fountain|fontaine de Trevi|Fontana de Trevi
fonte|source|source|fuente informativa
forcone|pitchfork|fourche|horca
forfora|dandruff|pellicules|caspa
formica bruciata|burning ants|fourmi brûlée|hormiga quemada
formicaio|anthill|fourmilière|hormiguero
fornello|stove|cuisinière|fogón
foro|hole|orifice|orificio
forza|strength|force|fuerza
forziere|chest|coffre au trésor|cofre
fossato|moat|douves|foso
fossile|fossil|fossile|fósil
fotocopia|photocopy|photocopie|fotocopia
fototessera|passport photo|photo d'identité|foto de carné
fragile|fragile|fragile|frágil
frantoio|oil mill|moulin à huile|almazara
fratello minore|younger brother|petit frère|hermano pequeño
frattura|fracture|fracture|fractura
freccia|arrow|flèche|flecha
frenata|braking|freinage|frenazo
frequenza|frequency|fréquence|frecuencia
fresca|fresh|fraîche|fresca
friggere|frying|frire|freír
frittata|omelette|omelette|tortilla francesa
fruttivendolo|greengrocer|marchand de fruits|frutero
frutto|fruit|fruit|fruto
fuga|getaway|fuite|huida
fumata|white smoke|fumée blanche|fumata
fumatore|smoker|fumeur|fumador
fuochi d'artificio|fireworks|feux d'artifice|fuegos artificiales
fuori corso|years behind|redoublant|repetidor
fuori sede|living away from home|logement étudiant|residencia de estudiantes
fuorigioco|offside|hors-jeu|fuera de juego
furbizia|cunning|ruse|astucia
furbo|queue-jumper|resquilleur|listillo
galateo|etiquette|savoir-vivre|protocolo
galeone|galleon|galion|galeón
gambe corte|short legs|jambes courtes|patas cortas
gaming|gaming|gaming|gaming
gancio|hook|crochet|gancho
garanzia|warranty|garantie|garantía
gas|gas|gaz|gas
gate|gate|porte d'embarquement|puerta de embarque
gattini|kittens|chatons|gatitos
gatto nero|black cat|chat noir|gato negro
gatto sull'albero|cat up a tree|chat dans l'arbre|gato en el árbol
gatto sulla tastiera|cat on the keyboard|chat sur le clavier|gato en el teclado
genealogia|genealogy|généalogie|genealogía
generale|general|général|general
genere|gender|genre|género
genitori|parents|parents|padres
gennaio|January|janvier|enero
geologo|geologist|géologue|geólogo
geometria|geometry|géométrie|geometría
gesso|chalk|craie|tiza
gesso a terra|chalk outline|tracé à la craie|silueta de tiza
gesso alla gamba|leg in plaster|jambe dans le plâtre|pierna escayolada
gesti|gestures|gestes|gestos
ghepardo|cheetah|guépard|guepardo
ghiacciato|frozen|gelé|helado
ghigliottina|guillotine|guillotine|guillotina
ginocchia|knees|genoux|rodillas
ginocchia sbucciate|scraped knees|genoux écorchés|rodillas raspadas
gioco delle coppie|memory game|jeu de paires|juego de parejas
gioielleria|jewellery shop|bijouterie|joyería
gioielli|jewels|bijoux|joyas
giornata|day|journée|jornada
giostra|merry-go-round|manège|tiovivo
giostrina|baby mobile|mobile de berceau|móvil de cuna
gioventù|youth|jeunesse|juventud
giraffa|giraffe|girafe|jirafa
girare|turning|tourner|girar
girone|circle of hell|cercle de l'enfer|círculo del infierno
gita|day trip|excursion|excursión
gita scolastica|school trip|sortie scolaire|excursión escolar
giubbotto|bulletproof vest|gilet pare-balles|chaleco antibalas
giugno|June|juin|junio
giuramento|oath|serment|juramento
giusto|right|bon|adecuado
globale|global|mondial|global
globo|globe|globe|globo terráqueo
gnocchi|gnocchi|gnocchis|ñoquis
goccia|drop|goutte|gota
gola|throat|gorge|garganta
golosità|treat|gourmandise|golosina
gomito|elbow|coude|codo
gomma bucata|flat tyre|pneu crevé|pinchazo
gorilla|gorilla|gorille|gorila
gossip|gossip|potins|cotilleo
gracidare|croaking|coasser|croar
gradi|degrees|degrés|grados
gradino|step|marche|peldaño
grafico|chart|graphique|gráfico
grafite|graphite|graphite|grafito
grammatica|grammar|grammaire|gramática
grande|great|grande|grande
grandine|hail|grêle|granizo
granello|grain of sand|grain de sable|grano de arena
grappolo|bunch|grappe|racimo
grasso|fat|gras|grasa
gratis|free|gratuit|gratis
gratta e vinci|scratch card|carte à gratter|rasca y gana
grattugia|grater|râpe|rallador
gratuito|free of charge|gratuit|gratuito
gravità|gravity|gravité|gravedad
greco antico|ancient Greek|grec ancien|griego antiguo
gregge|flock|troupeau|rebaño
grembiule|apron|tablier|delantal
grigio|grey|gris|gris
griglia|grill|grillade|parrilla
grilletto|trigger|gâchette|gatillo
groviglio|tangle|emmêlé|enredo
gru|crane|grue|grúa
gruccia|hanger|cintre|percha
grugnito|grunt|grognement|gruñido
guance|cheeks|joues|mejillas
guancia|cheek|joue|mejilla
guancia rossa|blushing|joues rouges|mejillas rojas
guantoni|gloves|gants|guantes
guardalinee|linesman|juge de touche|juez de línea
guardia|border guard|garde|guardia
guarigione|healing|guérison|curación
gufo|owl|hibou|búho
guida|guide|guide|guía
guinzaglio|leash|laisse|correa
guscio|shell|coquille|cáscara dura
hawaiana|Hawaiian|hawaïenne|hawaiana
hostess|flight attendant|hôtesse de l'air|azafata
ia ia oh|E-I-E-I-O|hiya hiya ho|ia ia o
iberica|Iberian|ibérique|ibérica
iceberg|iceberg|iceberg|iceberg
idrante|fire hydrant|bouche d'incendie|boca de incendios
idromassaggio|jacuzzi|jacuzzi|jacuzzi
iena|hyena|hyène|hiena
igiene|hygiene|hygiène|higiene
illusione|illusion|illusion|ilusión
imbarazzo|embarrassment|gêne|bochorno
imbianchino|house painter|peintre en bâtiment|pintor de brocha gorda
imitare|imitating|imiter|imitar
immobile|motionless|immobile|inmóvil
imparare|learning|apprendre|aprender
imparare a memoria|learning by heart|apprendre par cœur|aprender de memoria
imparziale|impartial|impartial|imparcial
impennata|wheelie|roue arrière|caballito
imperatore nudo|emperor's new clothes|habits neufs de l'empereur|traje nuevo del emperador
impermeabile|raincoat|imperméable|gabardina
impossibile|impossible|impossible|imposible
impronta|fingerprint|empreinte|huella dactilar
incendio|blaze|incendie|incendio
incertezza|uncertainty|incertitude|incertidumbre
inchino|bow|révérence|reverencia
inchiostro|ink|encre|tinta
indeterminato|permanent job|CDI|indefinido
indiani|smoke signals|signaux de fumée|señales de humo
indiano|Native American|Amérindien|indio americano
indietro|backwards|en arrière|hacia atrás
indirizzo|address|adresse|dirección
individuo|individual|individu|individuo
indovinello|riddle|devinette|adivinanza
industriale|industrial|industriel|industrial
infarto|heart attack|infarctus|infarto
infeltrito|shrunk in the wash|feutré|encogido
infilzare|skewering|piquer|pinchar
infinito|infinity|infini|infinito
inflazione|inflation|inflation|inflación
influencer|influencer|influenceur|influencer
influenza|flu|grippe|gripe
infortunio|injury|blessure sportive|lesión
infrangere|breaking|enfreindre|infringir
inglesi|the British|les Anglais|ingleses
ingranaggio|gear|engrenage|engranaje
ingrediente|ingredient|ingrédient|ingrediente
ingresso|entrance|entrée|vestíbulo
innaffiatoio|watering can|arrosoir|regadera
inno|national anthem|hymne|himno
innocenza|innocence|innocence|inocencia
inquinamento|pollution|pollution|contaminación
insegna|shop sign|enseigne|letrero
insonnia|insomnia|insomnie|insomnio
insufficienza|failing grade|mauvaise note|suspenso
insulina|insulin|insuline|insulina
insulti|insults|insultes|insultos
interno|indoors|intérieur|interior
interrogazione|oral test|interrogation orale|examen oral
interruzione|interruption|coupure|interrupción
intervista|interview|interview|entrevista
intimità|intimacy|intimité|intimidad
introvabile|impossible to find|introuvable|imposible de encontrar
invidia|envy|envie|envidia
invisibile|invisible|invisible|invisible
invitato|guest|convive|invitado
irrinunciabile|unmissable|immanquable|irrenunciable
isolamento|isolation|isolement|aislamiento
istinto|instinct|instinct|instinto
istmo|isthmus|isthme|istmo
joystick|joystick|manette|joystick
juta|jute|jute|yute
laboratorio|laboratory|laboratoire|laboratorio
laboriosità|hard work|assiduité|laboriosidad
laccio|shoelace|lacet|cordón
lacrime|tears|larmes|lágrimas
lago di Como|Lake Como|lac de Côme|lago de Como
lama|blade|lame|hoja afilada
lampadario|chandelier|lustre|lámpara de araña
lana|wool|laine|lana
lancetta|clock hand|aiguille d'horloge|manecilla
lanciare|throwing|lancer|lanzar
lattuga|lettuce|laitue|lechuga
laurea|degree|diplôme|título universitario
lava|lava|lave|lava
lavaggio|washing instructions|lavage|lavado
lavandino|sink|lavabo|lavabo
lavare|washing|laver|lavar
lavastoviglie|dishwasher|lave-vaisselle|lavavajillas
lavavetri|squeegee man|laveur de vitres|limpiaparabrisas
leccare|licking|lécher|lamer
legale|daylight saving|heure d'été|horario de verano
legare|tying|attacher|atar
leggero|light|léger|ligero
legna|firewood|bûche|leña
legume|legume|légumineuse|legumbre
lente a contatto|contact lens|lentille de contact|lentilla
lento|slow|lent|lento
lenzuolo|bed sheet|drap|sábana
lepre|hare|lièvre|liebre
letale|deadly|mortel|letal
letame|manure|fumier|estiércol
letargo|hibernation|hibernation|hibernación
lettera nella bottiglia|message in a bottle|message dans une bouteille|mensaje en una botella
lettiera|litter box|litière|arenero
lettura|reading|lecture|lectura
liana|vine|liane|liana
libro noioso|boring book|livre ennuyeux|libro aburrido
licenziamento|dismissal|licenciement|despido
lieto fine|happy ending|fin heureuse|final feliz
lievito|yeast|levure|levadura
lima|nail file|lime|lima de uñas
lima nella torta|file in a cake|lime dans le gâteau|lima en el pastel
limite|limit|limite|límite
limousine|limousine|limousine|limusina
linea della mano|palm reading|ligne de la main|línea de la mano
lingotto|gold bar|lingot|lingote
liquido|liquid|boisson|líquido
lisca|fishbone|arête|espina de pescado
liscia|smooth|lisse|lisa
lista della spesa|shopping list|liste de courses|lista de la compra
litigio a tavola|dinner table argument|dispute à table|discusión en la mesa
litro|litre|litre|litro
livello|level|niveau|nivel
lontano|far away|loin|lejos
lucchetto|padlock|cadenas|candado
luce blu|blue light|lumière bleue|luz azul
luce in fondo|light at the end|lumière au bout|luz al final
lucertola|lizard|lézard|lagartija
luci|lights|projecteurs|luces
luglio|July|juillet|julio
lumaca|snail|escargot|caracol
lunedì|Monday|lundi|lunes
lungo|long|long|largo
lupo mannaro|werewolf|loup-garou|hombre lobo
luppolo|hops|houblon|lúpulo
lutto|mourning|deuil|luto
macaroni|macaroni necklace|collier de nouilles|collar de macarrones
macchina da scrivere|typewriter|machine à écrire|máquina de escribir
macedonia|fruit salad|salade de fruits|macedonia
macerie|rubble|décombres|escombros
macinare|grinding|moudre|moler
madrelingua|native speaker|langue maternelle|lengua materna
mafia|mafia|mafia|mafia
maggio|May|mai|mayo
maggiordomo|butler|majordome|mayordomo
magica|magic|magique|mágica
maglia|jersey|maillot|camiseta deportiva
maionese|mayonnaise|mayonnaise|mayonesa
mal di gola|sore throat|mal de gorge|dolor de garganta
mal di testa|headache|mal de tête|dolor de cabeza
malinconia|melancholy|mélancolie|melancolía
mamma|mum|maman|mamá
mancia|tip|pourboire|propina
mandato|term of office|mandat|mandato
manette|handcuffs|menottes|esposas
mangiare|eating|manger|comer
mani|hands|mains|manos
mani giunte|folded hands|mains jointes|manos juntas
manica|sleeve|manche|manga (ropa)
manico|handle|manche d'outil|mango
manifesto|poster|affiche|cartel electoral
mano chiusa|clenched hand|main fermée|mano cerrada
manovra|parking manoeuvre|manœuvre|maniobra
mantello|cape|cape|capa
maratona|marathon|marathon|maratón
marca|brand|marque|marca
marchio|trademark|marque déposée|marca registrada
marcia|march|marche militaire|marcha
marea|tide|marée|marea
margherita|daisy|marguerite|margarita
marmo|marble|marbre|mármol
marmotta|groundhog|marmotte|marmota
marshmallow|marshmallow|chamallow|malvavisco
martelletto|gavel|maillet|mazo
marzo|March|mars|marzo
mascara|mascara|mascara|rímel
mascella|jaw|mâchoire|mandíbula
mascherina|face mask|masque chirurgical|mascarilla
massaggio|massage|massage|masaje
matita rossa|red pen|stylo rouge|boli rojo
matto|madman|fou|loco
maturità|final exams|bac|selectividad
maturo|ripe|mûr|maduro
mazzetta|wad of cash|liasse|fajo
mazzo|deck|paquet|mazo de cartas
medicinale|medicinal|médicinale|medicinal
mediterranea|Mediterranean|méditerranéen|mediterránea
melodia|melody|mélodie|melodía
melone|melon|melon|melón
menisco|meniscus|ménisque|menisco
mensa|canteen|cantine|comedor
mensola|wall shelf|tablette murale|repisa
menta|mint|menthe|menta
mente|mind|esprit|mente
mento|chin|menton|barbilla
menù|menu|menu|menú
mercatino|flea market|brocante|mercadillo
merce|goods|marchandise|mercancía
merceria|haberdashery|mercerie|mercería
mercurio|mercury|mercure|mercurio
merenda|afternoon snack|goûter|merienda
merenda rubata|stolen lunch money|goûter volé|merienda robada
messa|mass|messe|misa
metal detector|metal detector|détecteur de métaux|detector de metales
metallo|metal|métal|metal
meteo|weather|météo|tiempo atmosférico
meteorite|meteorite|météorite|meteorito
metrico|metric|métrique|métrico
metro|tape measure|mètre ruban|cinta métrica
metronomo|metronome|métronome|metrónomo
mezza età|midlife|quarantaine|mediana edad
mezzo pieno|half full|à moitié plein|medio lleno
mezzogiorno|noon|midi|mediodía
miagolare|meowing|miauler|maullar
microfono finto|pretend microphone|faux micro|micrófono de mentira
microfono nascosto|wiretap|micro caché|micrófono oculto
microonde|microwave|micro-ondes|microondas
mignolo|little finger|petit doigt|meñique
mignolo contro lo spigolo|stubbed toe|petit orteil contre un meuble|meñique contra la esquina
milionario|millionaire|millionnaire|millonario
milioni|millions|millions|millones
militare|military|militaire|militar
mille|thousand|mille|mil
mimetica|camouflage|treillis|camuflaje
mimo|mime|mime|mimo
mimosa|mimosa|mimosa|mimosa
miniera|mine|mine|mina
minigonna|miniskirt|minijupe|minifalda
miraggio|mirage|mirage|espejismo
mirino|gunsight|viseur|mira
mistero|mystery|mystère|misterio
mobile|furniture|meuble|mueble
modello|role model|modèle|modelo a seguir
moira|the Fates|Parques|las Moiras
molla|spring|ressort|muelle
moltiplicazione|multiplication|multiplication|multiplicación
monaco|monk|moine|monje
mondiale|world|mondiale|mundial
mondina|rice paddy worker|repiqueuse de riz|arrocera
monetina|coin toss|tirage au sort|lanzamiento de moneda
montare|whipping|fouetter|montar
morale|moral|morale|moraleja
morbido|soft|doux|blando
mordere|biting|mordre|morder
mordersi le unghie|nail biting|se ronger les ongles|morderse las uñas
morto|dead|mort|muerto
mosca nella zuppa|fly in the soup|mouche dans la soupe|mosca en la sopa
moschea|mosque|mosquée|mezquita
mostro blu|Cookie Monster|Macaron le Glouton|Monstruo de las galletas
motorino|moped|mobylette|ciclomotor
mouse|mouse|souris d'ordinateur|ratón de ordenador
movente|motive|mobile du crime|móvil del crimen
mozzarella|mozzarella|mozzarella|mozzarella
mulino|mill|moulin|molino
multa|fine|amende|multa
mummia|mummy|momie|momia
mungere|milking|traire|ordeñar
municipio|town hall|mairie|ayuntamiento
muretto|low wall|muret|murete
muri|walls|murs|paredes
museo di cera|wax museum|musée de cire|museo de cera
musica nera|soul music|musique soul|música soul
muta|shedding skin|mue|muda
mutuo|mortgage|prêt immobilier|hipoteca
naftalina|mothballs|naphtaline|naftalina
nascondersi|hiding|se cacher|esconderse
naso rosso|red nose|nez rouge|nariz roja
nastro isolante|electrical tape|ruban isolant|cinta aislante
natura|nature|nature|naturaleza
naufrago|castaway|naufragé|náufrago
nausea|nausea|nausée|náusea
navale|naval|navale|naval
nazionale|national team|équipe nationale|selección nacional
nera|black|noire|negra
nervi|nerves|nerfs|nervios
nervosismo|nervousness|nervosité|nerviosismo
nervoso|nervous|nerveux|nervioso
nicotina|nicotine|nicotine|nicotina
ninna nanna|lullaby|berceuse|nana
no vax|anti-vaxxer|antivax|antivacunas
noccioline|peanuts|cacahuètes|cacahuetes
nocciolo|fruit stone|noyau|hueso de fruta
nome di donna|woman's name|prénom féminin|nombre de mujer
nomi città|Scattergories|petit bac|tutti frutti
nomi cose città|Scattergories|petit bac|tutti frutti
non parlare|do not talk to driver|ne pas parler au chauffeur|no hablar al conductor
non richiesto|unsolicited|non sollicité|no solicitado
nonna del Sud|care package|colis de mamie|paquete de la abuela
nostalgia|nostalgia|nostalgie|nostalgia
nostra|mafia|Cosa Nostra|Cosa Nostra
note|musical notes|notes de musique|notas musicales
notte insonne|sleepless night|nuit blanche|noche en vela
notte prima|night before|veille|noche antes
novanta|ninety|quatre-vingt-dix|noventa
novanta gradi|ninety degrees|quatre-vingt-dix degrés|noventa grados
novanta minuti|ninety minutes|quatre-vingt-dix minutes|noventa minutos
nove mesi|nine months|neuf mois|nueve meses
novembre|November|novembre|noviembre
nucleare|nuclear|nucléaire|nuclear
nuda|naked|nue|desnuda
nudo|naked|nu|desnudo
numeretto|queue ticket|ticket numéroté|número de turno
nuvoletta|speech bubble|bulle de BD|bocadillo de cómic
oasi|oasis|oasis|oasis
obbligo|dare|action ou vérité|atrevimiento
oblò|porthole door|hublot|ojo de buey
occasione|bargain|occasion|oportunidad
occhi che bruciano|stinging eyes|yeux qui piquent|escozor de ojos
occhi rossi|red eyes|yeux rouges|ojos rojos
occhiali da sole|sunglasses|lunettes de soleil|gafas de sol
occhiali tondi|round glasses|lunettes rondes|gafas redondas
occhio nero|black eye|œil au beurre noir|ojo morado
officina|car workshop|garage automobile|taller mecánico
oggi|today|aujourd'hui|hoy
ombelico|belly button|nombril|ombligo
ombrellone|beach umbrella|parasol|sombrilla
opera|opera|opéra|ópera
operativo|operating|d'exploitation|operativo
opposizione|opposition|opposition|oposición
opposti|opposites|opposés|opuestos
ora alternativa|religious education|catéchisme|clase de religión
ora d'aria|yard time|promenade|hora del patio
ora di punta|rush hour|heure de pointe|hora punta
orale|oral|oral|oral
orario|opening hours|horaires|horario
orbita|orbit|orbite|órbita
orchestra|orchestra|orchestre|orquesta
ordinazione|order|commande|comanda
orecchie|ears|oreilles|orejas
orecchino di perla|pearl earring|jeune fille à la perle|joven de la perla
orecchio assoluto|perfect pitch|oreille absolue|oído absoluto
organizzazione|organisation|organisation|organización
orientamento|orientation|orientation|orientación
origami|origami|origami|origami
origine|origin|origine|origen
orma|footprint|empreinte de pas|pisada
oro in bocca|early bird|monde qui se lève tôt|a quien madruga
oroscopo|horoscope|horoscope|horóscopo
orto|vegetable garden|potager|huerto
oscuro|dark|obscur|oscuro
osservatorio|observatory|observatoire|observatorio
ossigeno|oxygen|oxygène|oxígeno
ostaggio|hostage|otage|rehén
ottanta giorni|eighty days|quatre-vingts jours|ochenta días
ottico|optician|opticien|óptico
otto|eight|huit|ocho
otto marzo|International Women's Day|8 mars|ocho de marzo
otto ore|eight hours|huit heures|ocho horas
ottone|brass|cuivres|latón
outlet|outlet store|magasin d'usine|outlet
ovatta|cotton wool|coton hydrophile|guata
overdose|overdose|overdose|sobredosis
ozono|ozone|ozone|ozono
paesaggio|landscape|paysage|paisaje
paga|pay|paie|paga
pagella|school report|bulletin scolaire|boletín de notas
paghetta|pocket money|argent de poche|paga semanal
pagliaio|haystack|botte de foin|pajar
palato|palate|palais|paladar
paletta|dustpan|pelle à poussière|recogedor
palla di neve|snow globe|boule à neige|bola de nieve
pallina antistress|stress ball|balle antistress|pelota antiestrés
pallina gialla|yellow ball|balle jaune|bola amarilla
palma|palm tree|palmier|palmera
palude|swamp|marais|pantano
panchina|bench|banc|banquillo
panetto|stick|plaquette de beurre|barra de mantequilla
panettone|panettone|panettone|panettone
pani e pesci|loaves and fishes|pains et poissons|panes y peces
panico|panic|panique|pánico
pannocchia|corn on the cob|épi de maïs|mazorca
panorama|view|panorama|panorama
panoramica|Ferris wheel|grande roue|noria
pantera|panther|panthère|pantera
pantofola|slipper|pantoufle|zapatilla de casa
paparazzo|paparazzo|paparazzi|paparazzi
papavero|poppy|coquelicot|amapola
paperella|rubber duck|canard en plastique|patito de goma
papillon|bow tie|nœud papillon|pajarita
pappagallo|parrot|perroquet|loro
papà|dad|papa|papá
parabola|satellite dish|antenne parabolique|parabólica
paracadute|parachute|parachute|paracaídas
paradenti|mouthguard|protège-dents|protector bucal
parcella|legal fee|honoraires|honorarios
parcheggio abusivo|illegal parking|stationnement interdit|aparcar mal
parchimetro|parking meter|parcmètre|parquímetro
parente|relative|parent éloigné|pariente
parlamento|parliament|parlement|parlamento
parlare|speaking|parler|hablar
parquet|wooden floor|parquet|parqué
parrocchia|parish|paroisse|parroquia
parrucca|wig|perruque|peluca
partenza|departure|départ|salida
parto|childbirth|accouchement|parto
party|slumber party|soirée pyjama|fiesta de pijamas
passaggio|passage|passage|paso
passamontagna|balaclava|cagoule|pasamontañas
passeggero|passenger|passager|pasajero
passeggiata|walk|promenade|paseo
passerella|catwalk|podium de mode|pasarela
pasta al tonno|instant noodles|coquillettes au beurre|macarrones con tomate
pastiglia|brake pad|plaquette de frein|pastilla de freno
pastore|shepherd|berger|pastor
patria|homeland|patrie|patria
pattino|ice skate|patin|patín
pausa|break|pause|pausa
pausa caffè|coffee break|pause-café|pausa del café
pavimento bagnato|wet floor|sol mouillé|suelo mojado
pavone|peacock|paon|pavo real
paziente|patient|patient|paciente
pazienza|patience|patience|paciencia
pazzo|mad|fou|loco
peccato|sin|péché|pecado
peccato capitale|deadly sin|péché capital|pecado capital
pedale|pedal|pédale|pedal
pedone|pedestrian|piéton|peatón
pelliccia|fur|fourrure|abrigo de piel
pelo|hair|poil|vello
pena|sentence|peine|pena
pendolo|pendulum|pendule|péndulo
penicillina|penicillin|pénicilline|penicilina
pensione|retirement|retraite|jubilación
pentola d'oro|pot of gold|chaudron d'or|olla de oro
peperoncino|chilli|piment|guindilla
per sempre|forever|pour toujours|para siempre
percentuale|percentage|pourcentage|porcentaje
perché|why|pourquoi|por qué
perdere|losing|perdre|perder
perdita|leak|fuite d'eau|escape
perdono|forgiveness|pardon|perdón
perduto|lost|perdu|perdido
periferia|suburbs|banlieue|afueras
perla|pearl|perle|perla
persiana|shutter|volet|persiana
personaggio|character|personnage|personaje
persuasione|persuasion|persuasion|persuasión
pesante|heavy|lourd|pesado
pesce dopo tre giorni|fish after three days|poisson au bout de trois jours|pescado al tercer día
pesto|pesto|pesto|pesto
petalo|petal|pétale|pétalo
pettegolezzo|gossip|commérage|cotilleo
pezzo mancante|missing piece|pièce manquante|pieza que falta
phon|hairdryer|sèche-cheveux|secador
pi greco|pi|pi|pi
pianerottolo|landing|palier|rellano
piangere|weeping|pleurer|llorar
piastrella|tile|carrelage|azulejo
piatta|flat|plate|plana
piatto rotto|broken plate|assiette cassée|plato roto
piccante|spicy|piquant|picante
picchetti|tent pegs|piquets|piquetas
piccione|pigeon|pigeon|paloma
piccolo|small|petit|pequeño
picnic|picnic|pique-nique|pícnic
pidocchi|head lice|poux|piojos
piedi pestati|trodden toes|pieds écrasés|pisotones
piega|crease|pli|pliegue
piegare|folding|plier|doblar
pieghe|pleats|plis|tablas
piena|flood|crue|crecida
pigrizia|laziness|paresse|pereza
ping pong|ping-pong|ping-pong|ping-pong
pinguino|penguin|pingouin|pingüino
pinna|fin|aileron|aleta
piombo|tin soldier|soldat de plomb|soldadito de plomo
pipa|pipe|pipe|pipa
pipistrello|bat|chauve-souris|murciélago
pipì|pee|pipi|pis
piramide|pyramid|pyramide|pirámide
pisello|pea|petit pois|guisante
pista|track|piste|pista
pistacchio|pistachio|pistache|pistacho
pistone|piston|piston|pistón
pixel|pixel|pixel|píxel
pizzicare|itching|gratter|picar
pizzico|pinch|pincée|pizca
pizzo|lace|dentelle|encaje
placebo|placebo|placebo|placebo
plancton|plankton|plancton|plancton
plastica|plastic|plastique|plástico
plastico|scale model|maquette|maqueta
playback|lip-syncing|playback|playback
plettro|plectrum|médiator|púa
podcast|podcast|podcast|pódcast
podio|podium|podium|podio
poligrafo|lie detector|détecteur de mensonges|polígrafo
polizza|policy|police d'assurance|póliza
pollaio|henhouse|poulailler|gallinero
polline|pollen|pollen|polen
polmone|lung|poumon|pulmón
polo|pole|pôle|polo
polso|wrist|poignet|muñeca (cuerpo)
popcorn|popcorn|pop-corn|palomitas
porcellana|porcelain|porcelaine|porcelana
porcino|porcini|cèpe|boletus
porta sbattuta|slammed door|porte qui claque|portazo
portachiavi|keyring|porte-clés|llavero
portiere (sport)|goalkeeper|gardien de but|portero
portinaio|doorman|concierge|conserje
porto d'armi|gun licence|permis de port d'arme|licencia de armas
porzione|portion|portion|ración
posacenere|ashtray|cendrier|cenicero
posata|cutlery|couverts|cubierto
posso aiutarla|can I help you?|je peux vous aider ?|¿le puedo ayudar?
post-it|Post-it note|post-it|post-it
posta|post office|la poste|correos
potassio|potassium|potassium|potasio
poteva essere una email|could have been an email|un mail aurait suffi|podía ser un correo
povertà|poverty|pauvreté|pobreza
pozzanghera|puddle|flaque|charco
pozzo|well|puits|pozo
precedenza|right of way|priorité|preferencia
preda|prey|proie|presa
pregiudizio|prejudice|préjugés|prejuicio
preistoria|prehistory|préhistoire|prehistoria
prenotazione|booking|réservation|reserva
presa|power socket|prise électrique|enchufe
presente|present|présent|presente
preservativo|condom|préservatif|preservativo
pressione|blood pressure|tension artérielle|tensión arterial
prestito|loan|prêt|préstamo
previsioni|forecast|prévisions|previsión
prigioniero|prisoner|prisonnier|prisionero
prima pagina|front page|une du journal|primera plana
primo|first|premier|primera
primo bacio|first kiss|premier baiser|primer beso
privacy|privacy|vie privée|privacidad
probabilità|probability|probabilité|probabilidad
proboscide|trunk|trompe|trompa
processione|procession|procession|procesión
processo|trial|procès|juicio
produzione|production bonus|prime de rendement|prima de productividad
professione|profession|profession|profesión
professore|professor|professeur|catedrático
profondità|depth|profondeur|profundidad
proibizionismo|Prohibition|prohibition|ley seca
pronto soccorso|first aid|premiers secours|primeros auxilios
proposta|proposal|demande en mariage|pedida de mano
proposta di matrimonio|marriage proposal|demande en mariage|pedida de mano
proprietario|landlord|propriétaire|propietario
proteina|protein|protéine|proteína
protesta|protest|manifestation|protesta
prova costume|beach body|maillot d'été|operación biquini
provetta|test tube|éprouvette|probeta
prurito|itch|démangeaison|picor
psicologo|psychologist|psychologue|psicólogo
pugile|boxer|boxeur|boxeador
pugnale|dagger|poignard|puñal
pulce|flea|puce|pulga
pulito|clean|propre|limpio
pullman|tour coach|autocar|autocar
pulsante|push button|bouton-poussoir|pulsador
pungiglione|sting|dard|aguijón
punta|tip|pointe|punta
punta arrotondata|rounded tip|bout rond|punta redonda
puntare|pointing|pointer|señalar
puntata|episode|épisode|episodio
punte|pointe shoes|pointes|puntas de ballet
punti|loyalty points|points|puntos
punto interrogativo|question mark|point d'interrogation|signo de interrogación
puntualità|punctuality|ponctualité|puntualidad
pupazzo|snowman|bonhomme|muñeco
pupazzo di neve|snowman|bonhomme de neige|muñeco de nieve
purè|mash|purée|puré
puzza|stink|puanteur|peste
quack|quack|coin-coin|cuac
quadretti|checked pattern|carreaux|cuadros
quadrifoglio|four-leaf clover|trèfle à quatre feuilles|trébol de cuatro hojas
qualcosa|something|quelque chose|algo
quantità|quantity|quantité|cantidad
quarto potere|Citizen Kane|quatrième pouvoir|cuarto poder
quattro|four|quatre|cuatro
quattro gambe|four legs|quatre pieds|cuatro patas
quattro matrimoni|Four Weddings|quatre mariages|cuatro bodas
quota|betting odds|cote|cuota
quoziente|IQ|quotient|cociente intelectual
racchetta|racket|raquette|raqueta
raccolta|recycling bins|tri sélectif|reciclaje
raccolto|harvest|récolte|cosecha
raccomandata|registered letter|lettre recommandée|correo certificado
racconto|tale|récit|cuento
ragione|rationale|raisonnement|razón
ramo d'ulivo|olive branch|rameau d'olivier|rama de olivo
rana velenosa|poison frog|grenouille venimeuse|rana venenosa
rapace|bird of prey|rapace|ave rapaz
rapper|rapper|rappeur|rapero
rastrello|rake|râteau|rastrillo
rata|instalment|mensualité|plazo
re balbuziente|The King's Speech|roi bègue|rey tartamudo
reality|reality show|téléréalité|telerrealidad
recensione|review|avis client|reseña
reception|reception desk|réception|recepción
recinto|fence|enclos|valla
reclamo|complaint|réclamation|reclamación
record|record|record|récord
recupero|stoppage time|temps additionnel|tiempo añadido
red carpet|red carpet|tapis rouge|alfombra roja
regista|director|réalisateur|director de cine
registro|class register|cahier d'appel|lista de clase
relax|relaxation|détente|relax
relazione|long-distance relationship|relation à distance|relación a distancia
remo|oar|rame|remo
renna|reindeer|renne|reno
repubblica|republic|république|república
respiro|breath|souffle|respiración
resto|change|monnaie rendue|vuelta
rete da calcio|back of the net|filet du but|red de la portería
rete da pesca|fishing net|filet de pêche|red de pesca
rete da tennis|tennis net|filet de tennis|red de tenis
retta|straight line|droite|recta
ribaltabile|reclining|rabattable|abatible
ribelle senza|rebel without one|fureur de vivre|rebelde sin
ricambio|spare part|pièce de rechange|recambio
ricchi|rich people|les riches|ricos
ricerca|search|recherche|búsqueda
riciclato|regifted|recyclé|reciclado
riciclo|recycling|recyclage|reciclaje
ricorso|appeal|recours|recurso
ricreazione|break time|récréation|recreo
riflesso|reflection|reflet|reflejo
riflettori|spotlights|projecteurs|focos
righe|stripes|rayures|rayas
rigore|penalty|penalty|penalti
rima|rhyme|rime|rima
rimandare|postponing|reporter|posponer
rimbalzare|bouncing|rebondir|rebotar
rimorchio|trailer truck|remorque|remolque
ring|boxing ring|ring|cuadrilátero
ringhiera|railing|balustrade|barandilla
rinoceronte|rhinoceros|rhinocéros|rinoceronte
riparare|repairing|réparer|reparar
ripetizione|repetition|répétition|repetición
riposo|rest|repos|descanso
risotto|risotto|risotto|risotto
rissa|brawl|bagarre|pelea
risurrezione|resurrection|résurrection|resurrección
ritardo|delay|retard|retraso
ritornello|chorus|refrain|estribillo
rivale|rival|rival|rival
rivoluzione industriale|Industrial Revolution|révolution industrielle|revolución industrial
rockstar|rock star|rockstar|estrella de rock
romano|Roman numerals|chiffres romains|números romanos
romanticismo|romance|romantisme|romanticismo
romantico|romantic|romantique|romántico
rombo|roar|vrombissement|rugido de motor
rompere|breaking|casser|romper
rondine|swallow|hirondelle|golondrina
ronzio|buzzing|bourdonnement|zumbido
rosario|rosary|chapelet|rosario
rospo|toad|crapaud|sapo
rossa|red|rouge|roja
rotelle|castors|roulettes|ruedecitas
rotolo|roll|rouleau|rollo
rotondo|round|rond|redondo
rotto|broken|cassé|roto
roulette russa|Russian roulette|roulette russe|ruleta rusa
roulotte|caravan|caravane|caravana
routine|routine|routine|rutina
rubato|stolen|volé|robado
ruga|wrinkle|ride|arruga
ruggine|rust|rouille|óxido
ruggito|roar|rugissement|rugido
rughe|wrinkles|rides|arrugas
rugiada|dew|rosée|rocío
rullino|roll of film|pellicule photo|carrete
rullo|roller|rouleau de peinture|rodillo
rum|rum|rhum|ron
ruota storta|wonky wheel|roue tordue|rueda torcida
russare|snoring|ronfler|roncar
sabato|Saturday|samedi|sábado
sabato mattina|Saturday morning|samedi matin|sábado por la mañana
sabato sera|Saturday night|samedi soir|sábado noche
sacchetto|carrier bag|sachet plastique|bolsita de plástico
sacco a pelo|sleeping bag|sac de couchage|saco de dormir
safari|safari|safari|safari
saggio|wise man|sage|sabio
sagra|food festival|fête de village|fiesta de pueblo
sala|operating theatre|bloc opératoire|quirófano
sala d'attesa|waiting room|salle d'attente|sala de espera
saldi|sales|soldes|rebajas
salire|going up|monter|subir
salmone|salmon|saumon|salmón
saltare|jumping|sauter|saltar
saluti|greetings|salutations|saludos
salvadanaio|piggy bank|tirelire|hucha
salvagente|lifebuoy|bouée|flotador
salvataggio|rescue|sauvetage|rescate
sambuco|elder|sureau|saúco
sampietrini|cobblestones|pavés|adoquines
samurai|samurai|samouraï|samurái
sandali|sandals|sandales|sandalias
sandali con calzini|socks with sandals|chaussettes-sandales|sandalias con calcetines
sant'Antonio|chain letter|chaîne de lettres|mensaje en cadena
santa|Holy Week|semaine sainte|Semana Santa
santo|saint|saint|santo
sapere|learning|savoir|saber
saponetta|bar of soap|savonnette|pastilla de jabón
saracinesca|roller shutter|rideau métallique|persiana metálica
sarta|seamstress|couturière|costurera
sartoria|tailoring|couture|costura
sasso|rock paper scissors|pierre-feuille-ciseaux|piedra papel tijera
sauna|sauna|sauna|sauna
savana|savannah|savane|sabana
sbadiglio|yawn|bâillement|bostezo
sbarre|bars|barreaux|barrotes
sbucciare|peeling|éplucher|pelar
scadenza|deadline|échéance|fecha límite
scale|steps|marches|escalones
scambio|swap|échange|intercambio
scandalo|scandal|scandale|escándalo
scarabocchio|doodle|gribouillis|garabato
scaramanzia|superstition|superstition|superstición
scarica|flat|à plat|descargada
scarlatta|scarlet|écarlate|escarlata
scarpe|shoes|chaussures|zapatos
scarpe da ginnastica|trainers|baskets (chaussures)|zapatillas de deporte
scarpe grosse cervello fino|smarter than he looks|bon sens paysan|sabiduría de pueblo
scarpetta|mopping up sauce|saucer le plat|mojar pan
scarpini|football boots|crampons|botas de tacos
scarponi|ski boots|chaussures de ski|botas de esquí
scassinatore|burglar|cambrioleur|ladrón de cajas fuertes
sceriffo|sheriff|shérif|sheriff
scheda|ballot paper|bulletin de vote|papeleta
scheletro|skeleton|squelette|esqueleto
schiaccianoci|nutcracker|casse-noisette|cascanueces
schiaffo|slap|gifle|bofetada
schienale|backrest|dossier de siège|respaldo
schiuma|foam|mousse|espuma
sciabola|sabre|sabre|sable
scimmie|apes|singes|simios
scintilla|spark|étincelle|chispa
sciogliere|melting|fondre|derretir
scippo|bag-snatching|vol à l'arraché|tirón
sciroppo|syrup|sirop|jarabe
scivolare|slipping|glisser|resbalar
scivoloso|slippery|glissant|resbaladizo
scogli|rocks|récifs|rocas
scoglio|sea rock|récif|peñasco
scoiattolo|squirrel|écureuil|ardilla
scollo|neckline|décolleté|escote
scolpire|sculpting|sculpter|esculpir
sconosciuto|stranger|inconnu|desconocido
scontrino|receipt|ticket de caisse|tique de compra
scoop|scoop|scoop|primicia
scoppiare|bursting|éclater|explotar
scorta|spare|réserve|repuesto
scossa|electric shock|décharge électrique|calambrazo
scotch|sticky tape|scotch|cinta adhesiva
scout|scouts|scouts|scouts
scritta al contrario|backwards writing|écriture inversée|letras al revés
scultore|sculptor|sculpteur|escultor
scuola media|school recorder|cours de musique au collège|clase de música
scuola saltata|day off school|école manquée|faltar a clase
secchione|swot|intello|empollón
seconda|second chance|seconde chance|segunda oportunidad
secondo|second|seconde|segundo
secondo posto|second place|deuxième place|segundo puesto
sedersi|sitting down|s'asseoir|sentarse
sedersi sopra|sitting on it|s'asseoir dessus|sentarse encima
seggiovia|chairlift|télésiège|telesilla
segnalibro|bookmark|marque-page|marcapáginas
segretario|party leader|secrétaire général|secretario general
segreteria|voicemail|répondeur|contestador
sei|six|six|seis
selfie|selfie|selfie|selfi
sella|saddle|selle|silla de montar
sempre ragione|always right|toujours raison|siempre tiene razón
senape|mustard|moutarde|mostaza
seno|breast|sein|pecho femenino
sentenza|verdict|verdict|sentencia
seriale|serial|en série|en serie
serie TV|TV series|série télé|serie de televisión
serra|greenhouse|serre|invernadero
serratura|lock|serrure|cerradura
servo|servant|serviteur|sirviente
sessanta|sixty|soixante|sesenta
seta|silk|soie|seda
setola|bristle|poil de brosse|cerda (pelo)
sette|seven|sept|siete
sette in un colpo|seven at one blow|sept d'un coup|siete de un golpe
sette vite|nine lives|sept vies|siete vidas
settembre|September|septembre|septiembre
settimana bianca|ski week|classe de neige|semana blanca
sfera di cristallo|crystal ball|boule de cristal|bola de cristal
sfida a duello|challenge to a duel|provocation en duel|reto a duelo
sfoglia|puff pastry|pâte feuilletée|hojaldre
sfollati|evacuees|évacués|evacuados
sgabello|stool|tabouret|taburete
sicurezza|seat belt|sécurité|seguridad
siepe|hedge|haie|seto
sifone|drain|siphon|sifón
sigla|theme tune|générique|sintonía
significato|meaning|signification|significado
silenzio imbarazzante|awkward silence|silence gênant|silencio incómodo
silicone|silicone|silicone|silicona
simbolo|symbol|symbole|símbolo
simulazione|diving|simulation|piscinazo
sindacato|trade union|syndicat|sindicato
sinistra|left wing|la gauche|izquierda
sinonimo|synonym|synonyme|sinónimo
sito|site|site|sitio
slitta|sledge|traîneau|trineo
slot machine|slot machine|machine à sous|tragaperras
smacchiatore|stain remover|détachant|quitamanchas
smalto|nail varnish|vernis|esmalte
smarrita|lost luggage|égarée|extraviada
smarrito|lost property|objets trouvés|objetos perdidos
smorfia|grimace|grimace|mueca
social network|social network|réseau social|red social
sociale|social|social|social
società|society|société|sociedad
sodo|hard-boiled|dur (œuf)|duro (huevo)
soffiata|tip-off|tuyau anonyme|chivatazo
soffio|blowing|souffler|soplar
soffitta|attic|grenier|desván
soffritto|fried onions|oignons revenus|sofrito
soggetto|subject|sujet|sujeto
soggiorno|living area|séjour|sala de estar
solare|solar|solaire|solar
soldi nascosti|hidden cash|argent caché|dinero escondido
solletico|tickle|chatouilles|cosquillas
somma|sum|addition|suma
sommelier|sommelier|sommelier|sumiller
sondaggio|opinion poll|sondage|encuesta
sonnellino|nap|sieste|siesta
sopracciglio alzato|raised eyebrow|sourcil levé|ceja levantada
sordina|mute|sourdine|sordina
sordo|deaf|sourd|sordo
sorpasso|overtaking|dépassement|adelantamiento
sorveglianza|surveillance|surveillance|vigilancia
sotterraneo|underground|souterrain|subterráneo
sotto il banco|under the desk|sous la table|debajo del pupitre
sottomarino|submarine|sous-marin|submarino
sottotitoli|subtitles|sous-titres|subtítulos
sottrazione|subtraction|soustraction|resta
sovranità|sovereignty|souveraineté|soberanía
spacciatore|dealer|dealer|camello (droga)
spaghetti|spaghetti|spaghettis|espaguetis
spaiato|odd|dépareillé|desparejado
spalmare|spreading|étaler|untar
sparire|vanishing|disparaître|desaparecer
spartito|sheet music|partition|partitura
spaventapasseri|scarecrow|épouvantail|espantapájaros
specchio rotto|broken mirror|miroir brisé|espejo roto
speciale|special|spécial|especial
spiaggia tropicale|tropical beach|plage tropicale|playa tropical
spicchio|segment|quartier de fruit|gajo
spiccioli|loose change|petite monnaie|calderilla
spiffero|draught|courant d'air|corriente de aire
spiga|ear of wheat|épi|espiga
spillo|stiletto|talon aiguille|aguja
spina|thorn|épine|espina
spinaci|spinach|épinards|espinacas
spinta|push|poussée|empujón
spirale|spiral|spirale|espiral
spogliatoio|changing room|vestiaire|vestuario
spoiler|spoiler|spoiler|spoiler
sportello|bank counter|guichet|ventanilla
sposa|bride|mariée|novia
spray|spray|bombe de crème|espray
spreco|waste|gaspillage|desperdicio
spremere|squeezing|presser|exprimir
spruzzo|squirt|pschitt|rociar
spumante|sparkling wine|mousseux|cava
spunta blu|blue ticks|coche bleue|doble check azul
spuntino|snack|en-cas|tentempié
spuntino di notte|midnight snack|fringale nocturne|picoteo nocturno
squattrinato|broke|fauché|sin blanca
stagione|season|saison|temporada
stagno|pond|étang|estanque
stalattite|stalactite|stalactite|estalactita
stampa|print|imprimé|estampado
stampo|mould|moule|molde
stanchezza|tiredness|fatigue|cansancio
standing ovation|standing ovation|standing ovation|ovación en pie
stanza|room|pièce|habitación
starnuto|sneeze|éternuement|estornudo
start-up|start-up|start-up|start-up
statua della Libertà|Statue of Liberty|statue de la Liberté|estatua de la Libertad
stella Michelin|Michelin star|étoile Michelin|estrella Michelin
stendino|clothes horse|étendoir|tendedero
stetoscopio|stethoscope|stéthoscope|estetoscopio
stile|style|style|estilo
stile libero|front crawl|crawl|crol
stoffa|fabric|tissu|tela
stop|stop sign|stop|señal de stop
storia di paura|scary story|histoire qui fait peur|cuento de miedo
strada ghiacciata|icy road|route verglacée|carretera helada
strappare|tearing|déchirer|arrancar
strappo|rip|déchirure|rasgón
strategia|strategy|stratégie|estrategia
strato|layer|couche d'oignon|capa de cebolla
strega di Blair|Blair Witch|Blair Witch|bruja de Blair
stretching|stretching|étirements|estiramientos
stretta di mano|handshake|poignée de main|apretón de manos
strillone|newspaper boy|crieur de journaux|voceador
strisce|stripes|rayures|rayas
strisciare|slithering|ramper|reptar
struccante|makeup remover|démaquillant|desmaquillante
strumento|instrument|instrument|instrumento
studio|studying|études|estudio
su misura|made to measure|sur mesure|a medida
sudore|sweat|sueur|sudor
suggerimento|whispered answer|antisèche|chuleta
sugo|tomato sauce|sauce tomate|salsa de tomate
suocera|mother-in-law|belle-mère|suegra
suola|sole|semelle|suela
suona due volte|always rings twice|sonne toujours deux fois|siempre llama dos veces
suoneria|ringtone|sonnerie de portable|tono del móvil
suora severa|strict nun|bonne sœur sévère|monja severa
supereroe|superhero|super-héros|superhéroe
surf|surfing|surf|surf
surgelato|frozen food|surgelés|congelados
sussurro|whisper|chuchotement|susurro
sutura|stitches|points de suture|puntos de sutura
tabellone|departure board|panneau des départs|panel de salidas
taccuino|notepad|carnet|libreta
taglia|size|taille|talla
tagliaerba|lawnmower|tondeuse|cortacésped
tagliare|cutting|couper|cortar
taglio|cut|coupure|corte
taglio di capelli|haircut|coupe de cheveux|corte de pelo
tailleur|women's suit|tailleur|traje de chaqueta
talk show|talk show|talk-show|tertulia
talpa|mole|taupe|topo
tango|tango|tango|tango
tanica|jerrycan|jerrican|bidón de gasolina
tappeto rosso|red carpet|tapis rouge|alfombra roja
tappezzeria|upholstery|tapisserie|tapicería
tappi|earplugs|bouchons d'oreilles|tapones
tappo|cork|bouchon|tapón
tarlo|woodworm|ver à bois|carcoma
tarocchi|tarot|tarot|tarot
taschino|breast pocket|poche de chemise|bolsillo de la camisa
tassametro|taximeter|compteur de taxi|taxímetro
tasse|taxes|impôts|impuestos
tasto|key|touche|tecla
tattica|tactics|tactique|táctica
tavola|dining table|tablée|mesa puesta
tavolozza|palette|palette|paleta
tazzina|espresso cup|petite tasse|tacita
teatro cinese|shadow puppets|théâtre d'ombres|sombras chinas
tecnica di studio|Pomodoro technique|technique de travail|técnica de estudio
tecnologia|technology|technologie|tecnología
teglia|baking tray|plaque de cuisson|bandeja de horno
tegola|roof tile|tuile|teja
tela|canvas|toile|lienzo
telefonata|prank call|canular téléphonique|broma telefónica
telefono controllato|checking his phone|téléphone fouillé|mirar el móvil ajeno
telegiornale|TV news|journal télévisé|telediario
telepatia|telepathy|télépathie|telepatía
tema di maturità|essay question|sujet de dissertation|tema de examen
temperatura|temperature|température|temperatura
temperino|pencil sharpener|taille-crayon|sacapuntas
temporale|thunderstorm|orage|tormenta eléctrica
tendone|big top|chapiteau|carpa
tentacolo|tentacle|tentacule|tentáculo
teoria|theory|théorie|teoría
terapia|therapy|thérapie|terapia
terme|spa|thermes|balneario
termosifone|radiator|radiateur|radiador
terra rossa|clay court|terre battue|tierra batida
terracotta|terracotta|terre cuite|terracota
terrorista|terrorist|terroriste|terrorista
terzo posto|third place|troisième place|tercer puesto
terzo tipo|third kind|troisième type|tercera fase
teschio|skull|tête de mort|calavera
tesi|thesis|mémoire de fin d'études|tesis
tessera|membership card|carte de membre|carné
test|test|test|test
testa o croce|heads or tails|pile ou face|cara o cruz
testimone|witness|témoin|testigo
testimone di nozze|best man|témoin de mariage|padrino de boda
testimoni di Geova|Jehovah's Witnesses|témoins de Jéhovah|testigos de Jehová
testo|lyrics|paroles|letra
the pen is on the table|the pen is on the table|Brian is in the kitchen|my tailor is rich
tifoso|fan|supporter|hincha
timbro|ink stamp|tampon|sello de caucho
tinta|hair dye|teinture|tinte
tiro|tug of war|tir à la corde|sogatira
tisana|herbal tea|tisane|infusión
titoli di coda|end credits|générique de fin|títulos de crédito
titolo|headline|gros titre|titular
toga|gown|toge|toga
tomba|grave|tombe|tumba
tonaca|cassock|soutane|sotana
toner|toner|toner|tóner
topolino|tooth fairy|petite souris|ratoncito Pérez
topolino dei denti|tooth fairy|petite souris|ratoncito Pérez
torcicollo|stiff neck|torticolis|tortícolis
tornello|turnstile|tourniquet|torniquete
torneo|tournament|tournoi|torneo
toro|bull|taureau|toro
torta in faccia|pie in the face|tarte à la crème|tartazo en la cara
tortelli|pumpkin pie|tourte|pastel de calabaza
totocalcio|football pools|loto foot|quiniela
tournée|tour|tournée|gira
tracolla|shoulder strap|bandoulière|bandolera
tradimento|betrayal|trahison|traición
traduttore|translator|traducteur|traductor
traduzione|translation|traduction|traducción
traguardo|finish line|ligne d'arrivée|meta
trailer|trailer|bande-annonce|tráiler
trama|plot|intrigue|trama
trampolino|diving board|plongeoir|trampolín
transenna|crowd barrier|barrière|valla de seguridad
trapezio|trapeze|trapèze|trapecio
trappola|trap|piège|trampa
trasloco|moving house|déménagement|mudanza
trasparente|transparent|transparent|transparente
trasporto|transport|transport|transporte
travestimento|disguise|déguisement|disfraz
tre|three|trois|tres
tre desideri|three wishes|trois vœux|tres deseos
tre porcellini|three little pigs|trois petits cochons|tres cerditos
trecce|plaits|tresses|trenzas
tredici|thirteen|treize|trece
tremare|trembling|trembler|temblar
trenino|toy train|petit train|trenecito
treno che parte alle nove|train leaving at nine|train qui part à neuf heures|tren que sale a las nueve
trenta|thirty|trente|treinta
trentotto|thirty-eight|trente-huit|treinta y ocho
treppiede|tripod|trépied|trípode
tribù|tribe|tribu|tribu
tricolore|tricolour|tricolore|tricolor
trincea|trench|tranchée|trinchera
trionfo|triumph|triomphe|triunfo
trivella|drill rig|forage|torre de perforación
trofeo|trophy|trophée|trofeo
troll|troll|troll|trol
tropici|tropics|tropiques|trópicos
trova|spot the|cherchez|encuentra
truffa|scam|arnaque|estafa
tubero|tuber|tubercule|tubérculo
tubetto|tube|tube de crème|tubo de crema
tunnel|tunnel|tunnel|túnel
tuorlo|yolk|jaune d'œuf|yema
turbolenza|turbulence|turbulences|turbulencias
turchina|blue hair|cheveux bleus|hada azul
turistico|holiday resort|touristique|turístico
turno|shift|roulement|turno
tuta|overalls|combinaison|mono de trabajo
tutù|tutu|tutu|tutú
ubriaco|drunk|ivre|borracho
uguaglianza|equality|égalité|igualdad
uguale|equal|égal|igual
ulcera|ulcer|ulcère|úlcera
ulivo|olive tree|olivier|olivo
ultima a morire|last to die|dernière à mourir|lo último que se pierde
ultimo posto|last place|dernière place|último puesto
ululato|howl|hurlement de loup|aullido
umano|human|humain|humano
umidità|humidity|humidité|humedad
umore|mood|humeur|humor
una donna in ogni porto|a girl in every port|une femme dans chaque port|un amor en cada puerto
uncinetto|crochet|crochet (tricot)|ganchillo
uncino|pirate's hook|crochet de pirate|garfio
undici|eleven|onze|once
unione|unity|union|unión
universo|universe|univers|universo
uovo di Pasqua|Easter egg|œuf de Pâques|huevo de Pascua
urgente|urgent|urgent|urgente
urna|ballot box|urne|urna
usuraio|loan shark|usurier|usurero
vacanza estiva|summer holidays|grandes vacances|vacaciones de verano
valzer|waltz|valse|vals
vaniglia|vanilla|vanille|vainilla
vanità|vanity|vanité|vanidad
vapore|steam|vapeur|vapor
vecchi|old people|personnes âgées|viejos
vecchiaia|old age|vieillesse|vejez
vecchio|old|vieux|viejo
vegano|vegan|végan|vegano
vegetariano|vegetarian|végétarien|vegetariano
vela|sail|voile|vela
veleno|venom|venin|veneno
velenoso|poisonous|vénéneux|venenoso
velina|WAG|femme de footballeur|novia famosa
velluto|velvet|velours|terciopelo
velo|veil|voile (tissu)|velo
vena|vein|veine|vena
vendemmia|grape harvest|vendanges|vendimia
vendetta|revenge|vengeance|venganza
venerdì|Friday|vendredi|viernes
ventaglio|hand fan|éventail|abanico
ventilatore|electric fan|ventilateur|ventilador
ventiquattro|twenty-four|vingt-quatre|veinticuatro
ventisei|twenty-six|vingt-six|veintiséis
ventosa|suction cup|ventouse|ventosa
verbale|minutes of the meeting|compte rendu|acta
verbo|verb|verbe|verbo
vergine|virgin|vierge|virgen
verme|worm|ver|gusano
verruca|wart|verrue|verruga
verso|verse|vers|verso
vertigini|vertigo|vertige|vértigo
vescica|blister|ampoule au pied|ampolla
vespa|wasp|guêpe|avispa
vestirsi|getting dressed|s'habiller|vestirse
vestito prestato|borrowed dress|robe empruntée|vestido prestado
vetrina|shop window|vitrine|escaparate
vetrino|glass slide|lamelle|portaobjetos
vetro|glass|vitre|vidrio
vetro rotto|broken glass|verre brisé|cristal roto
vetta|summit|sommet|cima
via|starting line|départ|salida
vichingo|Viking|Viking|vikingo
video|video|vidéo|vídeo
vigile|traffic warden|agent de circulation|guardia urbano
vigna|vineyard|vignoble|viñedo
vignetta|comic panel|case de BD|viñeta
villa|villa|villa|chalé
vimini|wicker|osier|mimbre
vincere|winning|gagner|ganar
vinile|vinyl|vinyle|vinilo
viola|purple|violet|violeta
vischio|mistletoe|gui|muérdago
visibilità|visibility|visibilité|visibilidad
vista|eyesight|vue|vista
visto|visa|visa|visado
vitamina|vitamin|vitamine|vitamina
vitamina C|vitamin C|vitamine C|vitamina C
vizio|vice|vice|vicio
voglie|cravings|envies|antojos
volante non identificato|unidentified flying|volant non identifié|volador no identificado
volantino|flyer|prospectus|folleto
volare|flying|voler|volar
volontario|volunteer|bénévole|voluntario
voltare|turning over|tourner la page|pasar página
volume|volume|volume|volumen
vudù|voodoo|vaudou|vudú
vuoto|empty|vide|vacío
weekend|weekend|week-end|finde
yacht|yacht|yacht|yate
yogurt|yoghurt|yaourt|yogur
youtuber|YouTuber|youtubeur|youtuber
zampa|paw|patte|pata
zampirone|mosquito coil|spirale anti-moustiques|espiral antimosquitos
zapping|channel hopping|zapping|zapping
zecca|tick|tique|garrapata
zenzero|ginger|gingembre|jengibre
zero|zero|zéro|cero
zoccolo|hoof|sabot|pezuña
zodiaco|zodiac|zodiaque|zodiaco
zolletta|sugar cube|morceau de sucre|terrón
zucchero in prestito|borrowing sugar|emprunter du sucre|pedir azúcar
! Affari tuoi; Al Bano e Romina; Alberto Angela; Amici miei; Archimede Pitagorico; Ascoli; Attak; Baci Perugina; Barilla; Belén; Benvenuti; Brontolo; Caporetto; Carla Fracci; Cinghiale; Collina; Collina; De Filippi; Don Abbondio; Don Matteo; Einaudi; Fabrizio; Fantozzi; Ferragosto; Forum; Gabbani; Gaber; Gastone; Gazzetta dello Sport; Gazzè; Gerry Scotti; Giona; Gronchi rosa; I promessi sposi; Invicta; Iva Zanicchi; L'Aquila; Lega; Leopardi; Lucia; Made in Italy; Manzoni; Maria De Filippi; Marmore; Mediaset; Miss Italia; Modugno; Moira Orfei; Moravia; Morricone; Natale aziendale; Palazzo Chigi; Pausini; Peppone; Perugina; Piero Angela; Politecnico; Porta Portese; Quirinale; Renato Zero; Rodari; Rosita; Salgari; Samantha Cristoforetti; San Gennaro; Sanremo; Settimana Enigmistica; Sgarbi; Tardelli; Tata Lucia; Termini; Tex; Tomba; Totò; Troisi; Tropea; Ungaretti; Uomini e donne; Vercelli; Zingarelli; cinepanettone; nonna del Sud; sant'Antonio; nomi città; nostra
Adamo|Adam|Adam|Adán
Achille|Achilles|Achille|Aquiles
Aladino|Aladdin|Aladdin|Aladdín
Alessandria|Alexandria|Alexandrie|Alejandría
Ali Babà|Ali Baba|Ali Baba|Alí Babá
Alì Babà|open sesame|sésame ouvre-toi|ábrete sésamo
Amazzonia|Amazon rainforest|Amazonie|Amazonia
Amleto|Hamlet|Hamlet|Hamlet
Anna Frank|Anne Frank|Anne Frank|Ana Frank
Annibale|Hannibal|Hannibal|Aníbal
Aosta|Aosta|Aoste|Aosta
Apocalisse|Book of Revelation|Apocalypse|Apocalipsis
Arabia Saudita|Saudi Arabia|Arabie saoudite|Arabia Saudí
Archimede|Archimedes|Archimède|Arquímedes
Arianna|Ariadne|Ariane|Ariadna
Aristotele|Aristotle|Aristote|Aristóteles
Arlecchino|Harlequin|Arlequin|Arlequín
Artù|King Arthur|roi Arthur|rey Arturo
Atene|Athens|Athènes|Atenas
Atlantide|Atlantis|Atlantide|Atlántida
Avignone|Avignon|Avignon|Aviñón
Babbo Natale|Father Christmas|père Noël|Papá Noel
Babele|Babel|Babel|Babel
Bacco|Bacchus|Bacchus|Baco
Barbablù|Bluebeard|Barbe-Bleue|Barba Azul
Beatrice|Dante's Beatrice|Béatrice|Beatriz
Befana|Epiphany witch|sorcière de l'Épiphanie|bruja Befana
Belgio|Belgium|Belgique|Bélgica
Bella Addormentata|Sleeping Beauty|Belle au bois dormant|Bella Durmiente
Berlino|Berlin|Berlin|Berlín
Biancaneve|Snow White|Blanche-Neige|Blancanieves
Bologna|Bologna|Bologne|Bolonia
Bora|gale|mistral|cierzo
Brasile|Brazil|Brésil|Brasil
Cappella Sistina|Sistine Chapel|chapelle Sixtine|Capilla Sixtina
Caino|Cain|Caïn|Caín
Capitan Uncino|Captain Hook|Capitaine Crochet|Capitán Garfio
Capodanno|New Year's Eve|nouvel an|Nochevieja
Cappellaio Matto|Mad Hatter|Chapelier fou|Sombrerero Loco
Cappuccetto Rosso|Little Red Riding Hood|Petit Chaperon rouge|Caperucita Roja
Caronte|Charon|Charon|Caronte
Cartesio|Descartes|Descartes|Descartes
Casa Bianca|White House|Maison-Blanche|Casa Blanca
Cechov|Chekhov|Tchekhov|Chéjov
Cenerentola|Cinderella|Cendrillon|Cenicienta
Charlie|Charlie's Angels|Drôles de dames|Los ángeles de Charlie
Cina|China|Chine|China
Cleopatra|Cleopatra|Cléopâtre|Cleopatra
Clio|Clio the muse|Clio|Clío
Colombo|Columbus|Christophe Colomb|Colón
Colosseo|Colosseum|Colisée|Coliseo
Como|Como|Côme|Como
Copenaghen|Copenhagen|Copenhague|Copenhague
Copernico|Copernicus|Copernic|Copérnico
Corea|Korea|Corée|Corea
Cupido|Cupid|Cupidon|Cupido
Damocle|Damocles|Damoclès|Damocles
Diogene|Diogenes|Diogène|Diógenes
Dolomiti|Dolomites|Dolomites|Dolomitas
Don Chisciotte|Don Quixote|Don Quichotte|Don Quijote
Donald|Donald Duck|Donald|Pato Donald
Dostoevskij|Dostoevsky|Dostoïevski|Dostoyevski
Dracula|Dracula|Dracula|Drácula
Edipo|Oedipus|Œdipe|Edipo
Edward mani di forbice|Edward Scissorhands|Edward aux mains d'argent|Eduardo Manostijeras
Egitto|Egypt|Égypte|Egipto
Elena di Troia|Helen of Troy|Hélène de Troie|Helena de Troya
Elisabetta|Elizabeth|Élisabeth|Isabel II
Enrico VIII|Henry VIII|Henri VIII|Enrique VIII
Eolo|Aeolus|Éole|Eolo
Ercole|Hercules|Hercule|Hércules
Eva|Eve|Ève|Eva
Fantasma dell'Opera|Phantom of the Opera|Fantôme de l'Opéra|Fantasma de la Ópera
Fantastici Quattro|Fantastic Four|Quatre Fantastiques|Cuatro Fantásticos
Fenice|Order of the Phoenix|Ordre du Phénix|Orden del Fénix
Forza|the Force|la Force|la Fuerza
Flanders|Ned Flanders|Ned Flanders|Ned Flanders
Francesco|Pope Francis|François|Francisco
Francia|France|France|Francia
Galileo|Galileo|Galilée|Galileo
Galizia|Galicia|Galice|Galicia
Galline in fuga|Chicken Run|Chicken Run|Chicken Run
Garcia Marquez|García Márquez|García Márquez|García Márquez
Garda|Lake Garda|lac de Garde|lago de Garda
Gattopardo|The Leopard|Le Guépard|El gatopardo
Genesi|Genesis|Genèse|Génesis
Genova|Genoa|Gênes|Génova
Germania|Germany|Allemagne|Alemania
Gesù|Jesus|Jésus|Jesús
Giappone|Japan|Japon|Japón
Giro d'Italia|Giro d'Italia|Tour de France|Vuelta a España
Giuda|Judas|Judas|Judas
Giulietta|Juliet|Juliette|Julieta
Giulio Cesare|Julius Caesar|Jules César|Julio César
Gli Incredibili|The Incredibles|Les Indestructibles|Los Increíbles
Gogol|Gogol|Gogol|Gógol
Golia|Goliath|Goliath|Goliat
Gordio|Gordian|gordien|gordiano
Grande Fratello|Big Brother|Big Brother|Gran Hermano
Grande Gatsby|Great Gatsby|Gatsby le Magnifique|El gran Gatsby
Greci|the Greeks|Grecs|griegos
Grecia|Greece|Grèce|Grecia
Guerra Fredda|Cold War|guerre froide|Guerra Fría
Guglielmo Tell|William Tell|Guillaume Tell|Guillermo Tell
Hansel e Gretel|Hansel and Gretel|Hansel et Gretel|Hansel y Gretel
Hercules|Hercules|Hercule|Hércules
Hugo|Victor Hugo|Victor Hugo|Victor Hugo
Icaro|Icarus|Icare|Ícaro
Il gladiatore|Gladiator|Gladiator|Gladiator
Il padrino|The Godfather|Le Parrain|El padrino
Il re leone|The Lion King|Le Roi lion|El rey león
Il trono di spade|Game of Thrones|Game of Thrones|Juego de tronos
Inghilterra|England|Angleterre|Inglaterra
Inside Out|Inside Out|Vice-versa|Del revés
Ippocrate|Hippocrates|Hippocrate|Hipócrates
Irlanda|Ireland|Irlande|Irlanda
Islanda|Iceland|Islande|Islandia
Italia|Italy|Italie|Italia
Jack|Jack and the Beanstalk|Jack et le Haricot magique|Jack y las habichuelas
John Travolta|John Travolta|John Travolta|John Travolta
Jobs|Steve Jobs|Steve Jobs|Steve Jobs
Kandinskij|Kandinsky|Kandinsky|Kandinski
L'attimo fuggente|Dead Poets Society|Le Cercle des poètes disparus|El club de los poetas muertos
L'enigmista|Saw|Jigsaw|Puzle
La Mummia|The Mummy|La Momie|La momia
La bella e la bestia|Beauty and the Beast|La Belle et la Bête|La Bella y la Bestia
La casa di carta|Money Heist|La Casa de papel|La casa de papel
La piccola bottega degli orrori|Little Shop of Horrors|La Petite Boutique des horreurs|La tienda de los horrores
La regina degli scacchi|The Queen's Gambit|Le Jeu de la dame|Gambito de dama
Latino|Latin Quarter|Quartier latin|Barrio Latino
Lawrence d'Arabia|Lawrence of Arabia|Lawrence d'Arabie|Lawrence de Arabia
Leonardo da Vinci|Leonardo da Vinci|Léonard de Vinci|Leonardo da Vinci
Lepanto|Lepanto|Lépante|Lepanto
Libertà|Statue of Liberty|statue de la Liberté|estatua de la Libertad
Loira|Loire|Loire|Loira
Londra|London|Londres|Londres
Lucifero|Lucifer|Lucifer|Lucifer
Machiavelli|Machiavelli|Machiavel|Maquiavelo
Maia|Maya the Bee|Maya l'abeille|abeja Maya
Malandrino|Marauder's Map|carte du Maraudeur|Mapa del Merodeador
Malevič|Malevich|Malevitch|Malévich
Mamma ho perso l'aereo|Home Alone|Maman j'ai raté l'avion|Solo en casa
Manica|English Channel|la Manche|canal de la Mancha
Mantova|Mantua|Mantoue|Mantua
Maometto|Muhammad|Mahomet|Mahoma
Marsiglia|Marseille|Marseille|Marsella
Marte|Mars|Mars|Marte
Mecca|Mecca|La Mecque|La Meca
Medioevo|Middle Ages|Moyen Âge|Edad Media
Medusa|Medusa|Méduse|Medusa
Merlino|Merlin|Merlin|Merlín
Messico|Mexico|Mexique|México
Michelangelo|Michelangelo|Michel-Ange|Miguel Ángel
Mickey|Mickey Mouse|Mickey|Mickey Mouse
Milano|Milan|Milan|Milán
Minotauro|Minotaur|Minotaure|Minotauro
Mondiali|World Cup|Coupe du monde|Mundial
Monna Lisa|Mona Lisa|la Joconde|la Gioconda
Monopoli|Monopoly|Monopoly|Monopoly
Monsters & Co.|Monsters Inc.|Monstres & Cie|Monstruos S.A.
Monte Bianco|Mont Blanc|mont Blanc|Mont Blanc
Mosè|Moses|Moïse|Moisés
Napoleone|Napoleon|Napoléon|Napoleón
Napoli|Naples|Naples|Nápoles
Navona|Piazza Navona|place Navone|Piazza Navona
Nicolas|Nicolas Cage|Nicolas Cage|Nicolas Cage
Nilo|Nile|Nil|Nilo
Norvegia|Norway|Norvège|Noruega
Novecento|20th century|XXe siècle|siglo XX
Noè|Noah|Noé|Noé
ONU|UN|ONU|ONU
Olanda|Holland|Pays-Bas|Holanda
Olimpiadi|Olympics|Jeux olympiques|Juegos Olímpicos
Olimpo|Olympus|Olympe|Olimpo
Orione|Orion|Orion|Orión
Otello|Othello|Othello|Otelo
Pacifico|Pacific|Pacifique|Pacífico
Pandora|Pandora|Pandore|Pandora
Pantera Rosa|Pink Panther|Panthère rose|Pantera Rosa
Paperino|Donald Duck|Donald Duck|Pato Donald
Paperone|Scrooge McDuck|Picsou|Tío Gilito
Parigi|Paris|Paris|París
Parma|Parma|Parme|Parma
Paul|Paul the Octopus|Paul le poulpe|pulpo Paul
Pechino|Beijing|Pékin|Pekín
Pericle|Pericles|Périclès|Pericles
Persia|Persia|Perse|Persia
Perugia|Perugia|Pérouse|Perugia
Pianura Padana|Po Valley|plaine du Pô|llanura padana
Piccolo Principe|The Little Prince|Le Petit Prince|El principito
Pisa|Pisa|Pise|Pisa
Pitagora|Pythagoras|Pythagore|Pitágoras
Platone|Plato|Platon|Platón
Plutone|Pluto|Pluton|Plutón
Po|Thames|Seine|Ebro
Ponzio Pilato|Pontius Pilate|Ponce Pilate|Poncio Pilato
Potëmkin|Battleship Potemkin|cuirassé Potemkine|acorazado Potemkin
Praga|Prague|Prague|Praga
Prometeo|Prometheus|Prométhée|Prometeo
Psycho|Psycho|Psychose|Psicosis
Puffi|Smurfs|Schtroumpfs|Pitufos
Puglia|Apulia|Pouilles|Apulia
Pulcinella|Punch|Polichinelle|Polichinela
Rapunzel|Rapunzel|Raiponce|Rapunzel
Re Mida|King Midas|roi Midas|rey Midas
Regina di cuori|Queen of Hearts|Reine de cœur|Reina de corazones
Ribelle|Brave|Rebelle|Brave
Rinascimento|Renaissance|Renaissance|Renacimiento
Risiko|Risk board game|Risk|Risk
Rivoluzione francese|French Revolution|Révolution française|Revolución francesa
Roger|Roger Rabbit|Roger Rabbit|Roger Rabbit
Roma|Rome|Rome|Roma
Romani|the Romans|Romains|romanos
Romolo|Romulus|Romulus|Rómulo
Rossella O'Hara|Scarlett O'Hara|Scarlett O'Hara|Escarlata O'Hara
Russia|Russia|Russie|Rusia
San Francesco|Saint Francis|saint François|san Francisco de Asís
San Giorgio|Saint George|saint Georges|san Jorge
San Marco|St Mark's|Saint-Marc|San Marcos
San Pietro|Saint Peter|saint Pierre|san Pedro
San Tommaso|Doubting Thomas|saint Thomas|santo Tomás
San Valentino|Valentine's Day|Saint-Valentin|San Valentín
Sansone|Samson|Samson|Sansón
Santiago|Camino de Santiago|Compostelle|Camino de Santiago
Saturno|Saturn|Saturne|Saturno
Scarabeo|Scrabble|Scrabble|Scrabble
Scozia|Scotland|Écosse|Escocia
Sei Nazioni|Six Nations|Tournoi des Six Nations|Seis Naciones
Settimo sigillo|The Seventh Seal|Le Septième Sceau|El séptimo sello
Sheherazade|Scheherazade|Shéhérazade|Sherezade
Sicilia|Sicily|Sicile|Sicilia
Silicon|Silicon Valley|Silicon Valley|Silicon Valley
Silly Walks|Silly Walks|marches ridicules|andares tontos
Simpson|The Simpsons|Les Simpson|Los Simpson
Sindbad|Sinbad|Sinbad|Simbad
Sirenetta|The Little Mermaid|La Petite Sirène|La Sirenita
Socrate|Socrates|Socrate|Sócrates
Spagna|Spain|Espagne|España
Spartani|Spartans|Spartiates|espartanos
Stanislavskij|Stanislavski|Stanislavski|Stanislavski
Stanlio e Ollio|Laurel and Hardy|Laurel et Hardy|el Gordo y el Flaco
Stato|the State|l'État|el Estado
Svezia|Sweden|Suède|Suecia
Svizzera|Switzerland|Suisse|Suiza
Tata|Nanny McPhee|Super Nanny|Supernanny
Tempo|Kleenex|Kleenex|Kleenex
Teresa di Calcutta|Mother Teresa|Mère Teresa|Teresa de Calcuta
Terra|Earth|Terre|la Tierra
Themis|Themis|Thémis|Temis
Tolstoj|Tolstoy|Tolstoï|Tolstói
Tom e Jerry|Tom and Jerry|Tom et Jerry|Tom y Jerry
Topolino|Mickey Mouse|Mickey|Mickey Mouse
Torre Eiffel|Eiffel Tower|tour Eiffel|torre Eiffel
Toscana|Tuscany|Toscane|Toscana
Transilvania|Transylvania|Transylvanie|Transilvania
Travolta|John Travolta|John Travolta|John Travolta
Trilli|Tinker Bell|Fée Clochette|Campanilla
Troia|Troy|Troie|Troya
Truman|The Truman Show|The Truman Show|El show de Truman
Ucraina|Ukraine|Ukraine|Ucrania
Ulisse|Ulysses|Ulysse|Ulises
Vaiana|Moana|Vaiana|Vaiana
Vangelo|Gospel|Évangile|Evangelio
Vanja|Uncle Vanya|Oncle Vania|Tío Vania
Vaticano|Vatican|Vatican|Vaticano
Venere|Venus|Vénus|Venus
Venere di Milo|Venus de Milo|Vénus de Milo|Venus de Milo
Venezia|Venice|Venise|Venecia
Vesuvio|Vesuvius|Vésuve|Vesubio
Via col vento|Gone with the Wind|Autant en emporte le vent|Lo que el viento se llevó
Vichingo|Viking|Viking|vikingo
Violinista sul tetto|Fiddler on the Roof|Un violon sur le toit|El violinista en el tejado
Virgilio|Virgil|Virgile|Virgilio
Vita di Pi|Life of Pi|L'Odyssée de Pi|La vida de Pi
Vitruvio|Vitruvian|Vitruve|Vitruvio
Winnie the Pooh|Winnie the Pooh|Winnie l'ourson|Winnie the Pooh
Yoghi|Yogi Bear|Yogi l'ours|Oso Yogui
Zazie|mind the gap|Zazie|próxima estación
Zodiaco|Knights of the Zodiac|Chevaliers du Zodiaque|Caballeros del Zodiaco
= 3D; ABC; stalker; techno; tapas; tacos; takoyaki; taekwondo; tie-break; tiki-taka; tram; tuk-tuk; twisties; vlog; waffle; western; wicket; arepas; asado; badminton; barocco; batik; bayou; bin Salman; blues; body; burek; buzzer beater; ceviche; champagne; colchoneros; coming out; cricket; currywurst; da Luz; dab; decathlon; derby; dim sum; doping; dribbling; energy drink; fado; funk; futsal; gangster; grunge; gyros; halma; harissa; heavy metal; hockey; ippon; jacaranda; jeepney; jet lag; judo; kasbah; casbah; kata; keirin; kimchi; kimono; kitsch; kiwi; kung-fu; lord; lunchbox; magpies; mate; meme; milkshake; mod; movida; muay thai; musical; neon; pad thai; paella; papaya; papinade; pho; piscinin; pisco; pit stop; playboy; pole position; promenade; promoter; rakija; rambla; reggae; ruin bar; rugby; serve and volley; showman; sir; siuuu; slum; snooker; sombrero; step back; street art; street food; tatami; the Rock; toffees; triathlon; zeru tituli; o monstro; mano de Dios; ego; fax; hotel; panda; bulldog; ghetto; art déco; art nouveau; azulejos; bouillabaisse; couscous; foie gras; geyser; halloumi; lob; bandana; crêpe; salade; pressing; stop; coast to coast; coffee shop; cross; smash; qualche volta maybe good; ten Hag
105 milioni|105 million|105 millions|105 millones
11 settembre|9/11|11 septembre|11 de septiembre
12000 calorie|12,000 calories|12 000 calories|12.000 calorías
12000 punti|12,000 runs|12 000 points|12.000 carreras
13000 punti|13,000 runs|13 000 points|13.000 carreras
1500 metri|1500 metres|1500 mètres|1500 metros
200 metri|200 metres|200 mètres|200 metros
222 milioni|222 million|222 millions|222 millones
23 Slam|23 Slams|23 Grands Chelems|23 Grand Slams
23 ori|23 golds|23 médailles d'or|23 oros
24 Slam|24 Slams|24 Grands Chelems|24 Grand Slams
260 gol|260 goals|260 buts|260 goles
28 battiti|28 beats per minute|28 battements|28 pulsaciones
35 gol|35 goals|35 buts|35 goles
35 tappe|35 stages|35 étapes|35 etapas
36 gol|36 goals|36 buts|36 goles
37 anni|37 years old|37 ans|37 años
400 metri|400 metres|400 mètres|400 metros
40000 punti|40,000 points|40 000 points|40.000 puntos
5 maggio|May 5th|5 mai|5 de mayo
5-4 al Barcellona|5-4 against Barcelona|5-4 contre Barcelone|5-4 al Barcelona
5-4 col Liverpool|5-4 against Liverpool|5-4 contre Liverpool|5-4 con el Liverpool
50 metri|50 metres|50 mètres|50 metros
5000 a 1|5000-1|5000 contre 1|5000 a 1
59 titoli|59 titles|59 titres|59 títulos
800 metri|800 metres|800 mètres|800 metros
81 punti|81 points|81 points|81 puntos
a sua insaputa|without his knowledge|à l'insu de mon plein gré|sin saberlo
a torso nudo|shirtless|torse nu|sin camiseta
abbracci|hugs|accolades|abrazos
abbraccio di Wembley|Wembley embrace|accolade de Wembley|abrazo de Wembley
accademia|academy|académie|academia
accappatoio|bathrobe|peignoir|albornoz
accordi|agreements|accords|acuerdos
account falso|burner account|faux compte|cuenta falsa
acqua alta|high tide flooding|acqua alta|agua alta
aculei|spines|piquants|púas
addio al celibato|stag party|enterrement de vie de garçon|despedida de soltero
aeroplano|aeroplane|plan en avion|aeroplano
affonda|sinking|s'enfonce|se hunde
affumicato|smoked|fumé|ahumado
afidi|aphids|pucerons|pulgones
agghiacciante|chilling|glaçant|escalofriante
aggressivo|aggressive|agressif|agresivo
agile|agile|agile|ágil
albiceleste|sky blue and white|albiceleste|albiceleste
ali di pollo|chicken wings|ailes de poulet|alitas de pollo
allenatori cambiati|changing coaches|changements d'entraîneur|cambios de entrenador
allenatrice|female coach|entraîneuse|entrenadora
ambidestro|two-footed|ambidextre|ambidiestro
ambra|amber|ambre|ámbar
ammonizione|yellow card|carton jaune|tarjeta amarilla
anca di metallo|metal hip|hanche en métal|cadera de metal
anelli|rings|anneaux|aros
anello lanciato|thrown ring|bague jetée|anillo lanzado
anfibio|amphibian|amphibien|anfibio
anni Cinquanta|the fifties|années cinquante|años cincuenta
anni Novanta|the nineties|années quatre-vingt-dix|años noventa
anni Ottanta|the eighties|années quatre-vingt|años ochenta
anni Sessanta|the sixties|années soixante|años sesenta
anni Settanta|the seventies|années soixante-dix|años setenta
antidoping dimenticato|missed drug test|contrôle antidopage oublié|control antidopaje olvidado
antirazzismo|anti-racism|antiracisme|antirracismo
apartheid|apartheid|apartheid|apartheid
apertura alare|wingspan|envergure|envergadura
api|bees|abeilles|abejas
apparecchio|braces|appareil dentaire|aparato dental
appendicite|appendicitis|appendicite|apendicitis
aragosta|lobster|homard|langosta
arancina|rice ball|boulette de riz|bola de arroz
arancioneroverde|orange, black and green|orange, noir et vert|naranja, negro y verde
arazzo|tapestry|tapisserie|tapiz
arbitri|referees|arbitres|árbitros
arcivescovo|archbishop|archevêque|arzobispo
arco|bow|arc|arco
area di rigore|penalty area|surface de réparation|área de penalti
artigli|claws|griffes|garras
asino|donkey|âne|burro
asma|asthma|asthme|asma
assassina|killer|tueuse|asesina
assedio|siege|siège|asedio
assist|assist|passe décisive|asistencia
asticella|bar|barre|listón
atletica|athletics|athlétisme|atletismo
attaccante|striker|attaquant|delantero
aurora boreale|northern lights|aurore boréale|aurora boreal
autobus rosso|red bus|bus rouge|autobús rojo
autodromo|race track|circuit automobile|autódromo
automobilismo|motor racing|sport automobile|automovilismo
avvoltoio|vulture|vautour|buitre
baby fenomeno|teenage prodigy|jeune prodige|niño prodigio
baccalà|salt cod|morue|bacalao
bacchetta magica|magic wand|baguette magique|varita mágica
bacio a Barthez|kissing Barthez|baiser à Barthez|beso a Barthez
bacio all'anello|kissing the ring|baiser à l'alliance|beso al anillo
bacio alla coppa|kissing the trophy|baiser à la coupe|beso a la copa
bacio in diretta|kiss live on TV|baiser en direct|beso en directo
bagnetto con Messi|bathed by Messi|bain avec Messi|baño con Messi
baia|bay|baie|bahía
balletto|ballet|ballet|ballet
balletto con Yamal|dance with Yamal|danse avec Yamal|baile con Yamal
bambù|bamboo|bambou|bambú
bancarotta|bankruptcy|faillite|bancarrota
banche|banks|banques|bancos
banchisa|pack ice|banquise|banquisa
barca a vela|sailing boat|voilier|velero
bare strane|fantasy coffins|cercueils fantaisie|ataúdes de fantasía
bargiglio|wattle|caroncule|moco
barocco|Baroque|baroque|barroco
barzellette|jokes|blagues|chistes
basette|sideburns|rouflaquettes|patillas
bastioni|ramparts|bastions|bastiones
battuta|serve|service|saque
battuta da sotto|underarm serve|service à la cuillère|saque de cuchara
bava|slime|bave|baba
bavaglino|bib|bavoir|babero
bazar|bazaar|bazar|bazar
beduino|Bedouin|bédouin|beduino
belare|bleating|bêler|balar
bello|handsome|beau gosse|guapo
beneficenza|charity|caritatif|beneficencia
berretto|cap|bonnet|gorra
bianco e azzurro|white and sky blue|blanc et bleu ciel|blanco y celeste
bianco e blu|white and blue|blanc et bleu|blanco y azul
biancoceleste|white and sky blue|blanc et bleu ciel|blanquiceleste
biancorosso|red and white|rouge et blanc|rojiblanco
biathlon|biathlon|biathlon|biatlón
bicchiere di latte|glass of milk|verre de lait|vaso de leche
bilanciere|barbell|haltère|haltera
bio|organic|bio|ecológico
bionda|blonde|blonde|rubia
biscione|grass snake|serpent|culebra
bistecca d'oro|golden steak|steak en or|chuletón de oro
blaugrana|blue and claret|blaugrana|azulgrana
blucerchiato|blue-ringed shirt|bleu cerclé|camiseta con franjas
boeri|Boers|Boers|bóeres
bolle di sapone|soap bubbles|bulles de savon|pompas de jabón
borsetta|handbag|sac à main|bolsito
bottigliette|lined-up bottles|bouteilles alignées|botellas alineadas
bozzolo|cocoon|cocon|capullo
braccia aperte|open arms|bras ouverts|brazos abiertos
braccia corte|short arms|bras courts|brazos cortos
braccia lunghe|long arms|longs bras|brazos largos
braccio al collo|arm in a sling|bras en écharpe|brazo en cabestrillo
braccio alzato|raised arm|bras levé|brazo en alto
bracconiere|poacher|braconnier|cazador furtivo
braciere di Parigi|Paris cauldron|vasque de Paris|pebetero de París
branchie|gills|branchies|branquias
bravo ragazzo|nice boy|gentil garçon|buen chico
brividi|shivering|frissons|escalofríos
bronzo a Parigi|bronze in Paris|bronze à Paris|bronce en París
brutta|ugly|laide|fea
brutto anatroccolo|ugly duckling|vilain petit canard|patito feo
buddismo|Buddhism|bouddhisme|budismo
bunker|bunker|bunker|búnker
cacca a cubetti|cube-shaped poo|crottes cubiques|caca en cubos
caduta ad Armentières|crash at Armentières|chute à Armentières|caída en Armentières
cadute|crashes|chutes|caídas
caffè all'uovo|egg coffee|café à l'œuf|café con huevo
calci|goal kicks|coups de pied|patadas
calcio di drop|drop goal|drop|drop
calcio femminile|women's football|football féminin|fútbol femenino
calcio totale|total football|football total|fútbol total
calcioscommesse|betting scandal|matchs truqués|amaños
calcoli renali|kidney stones|calculs rénaux|cálculos renales
calzettoni bassi|low socks|chaussettes baissées|medias bajadas
canali|canals|canaux|canales
canestro|basket hoop|panier|canasta
cannibale moderno|modern cannibal|cannibale moderne|caníbal moderno
canotta|sleeveless shirt|débardeur|camiseta sin mangas
canzone sul ring|singing in the ring|chanson sur le ring|canción en el ring
capelli biondi|bleached hair|cheveux blonds|pelo rubio
capelli colorati|dyed hair|cheveux colorés|pelo de colores
capelli dritti|spiky hair|cheveux dressés|pelo de punta
capelli lunghi|long hair|cheveux longs|pelo largo
capelli ricci|curly hair|cheveux bouclés|pelo rizado
capitan Futuro|captain in waiting|futur capitaine|futuro capitán
capitana|female captain|capitaine de l'équipe|capitana
capitano 1998|captain in 1998|capitaine 1998|capitán en 1998
capitano 2003|captain in 2003|capitaine 2003|capitán en 2003
capitano 2018|captain in 2018|capitaine 2018|capitán en 2018
capitano 2024|captain in 2024|capitaine 2024|capitán en 2024
cappellino|baseball cap|casquette|gorra de béisbol
cappellino in faccia|cap in the face|casquette au visage|gorra a la cara
cappellino rosso|red cap|casquette rouge|gorra roja
cappello a cono|conical hat|chapeau conique|sombrero cónico
cappotto lanciato|thrown coat|manteau jeté|abrigo lanzado
cappuccio|hood|capuchon|capucha
capre|goats|chèvres|cabras
capriola|somersault|galipette|voltereta
capriola sulle corde|flip over the ropes|salto par-dessus les cordes|voltereta sobre las cuerdas
carabina|rifle|carabine|carabina
carabiniere|policeman|gendarme|carabinero
caramelle|sweets|bonbons|caramelos
cardigan|cardigan|cardigan|rebeca
cardigan rosa|pink cardigan|gilet rose|rebeca rosa
carica|charge|charge|embestida
carino|cute|mignon|mono
caro|expensive|cher|caro
carogna|carcass|charogne|carroña
carovana|caravan of traders|caravane du désert|caravana del desierto
carte sull'aereo|cards on the plane|cartes dans l'avion|cartas en el avión
cartellino rosso|red card|carton rouge|tarjeta roja
cartello stradale|road sign|panneau routier|señal de tráfico
casa bruciata|house fire|maison brûlée|casa quemada
casa in spalla|house on its back|maison sur le dos|casa a cuestas
caschetto|protective headgear|casque souple|casquete
casco giallo|yellow helmet|casque jaune|casco amarillo
castoro|beaver|castor|castor
catalano|Catalan|catalan|catalán
cattedrale|cathedral|cathédrale|catedral
cattedrale bianca|white cathedral|cathédrale blanche|catedral blanca
cavalieri|knights|chevaliers|caballeros
cavalli|horses|chevaux|caballos
caviglia|ankle|cheville|tobillo
cavolini|sprouts|choux|coles
celeste|sky blue|bleu ciel|celeste
cento all'ora|sixty miles an hour|cent à l'heure|cien por hora
cento metri|hundred metres|cent mètres|cien metros
cento milioni|hundred million|cent millions|cien millones
cento stile libero|100m freestyle|cent mètres nage libre|cien libres
centrale|middle blocker|central|central
centravanti improvvisato|makeshift striker|avant-centre improvisé|delantero improvisado
centro commerciale|shopping mall|centre commercial|centro comercial
centrocampista|midfielder|milieu de terrain|centrocampista
centrocampo|midfield|milieu|centro del campo
chele|pincers|pinces|pinzas
chewing gum|chewing gum|chewing-gum|chicle
chiese|churches|églises|iglesias
ciclismo|cycling|cyclisme|ciclismo
cieca|blind|aveugle|ciega
cielo sopra|Wings of Desire|Les Ailes du désir|cielo sobre
cigno di Utrecht|swan of Utrecht|cygne d'Utrecht|cisne de Utrecht
ciliegio|cherry blossom|cerisier|cerezo
cinquanta punti|fifty points|cinquante points|cincuenta puntos
cinque Champions|five Champions Leagues|cinq Ligues des champions|cinco Champions
cinque Coppe dei Campioni|five European Cups|cinq Coupes d'Europe|cinco Copas de Europa
cinque Giri|five Giros|cinq Giros|cinco Giros
cinque Tour|five Tours|cinq Tours|cinco Tours
cinque gol in nove minuti|five goals in nine minutes|cinq buts en neuf minutes|cinco goles en nueve minutos
cinque ori|five golds|cinq médailles d'or|cinco oros
cinque titoli|five titles|cinq titres|cinco títulos
cintura nera|black belt|ceinture noire|cinturón negro
cioccolato al pistacchio|pistachio chocolate|chocolat à la pistache|chocolate con pistacho
circuito|circuit|circuit|circuito
cirillico|Cyrillic|cyrillique|cirílico
ciuccio|donkey mascot|âne mascotte|burro mascota
ciuffi|tufts|touffes|mechones
ciuffo|quiff|mèche|mechón
classe '92|Class of '92|génération 92|quinta del 92
clavicola|collarbone|clavicule|clavícula
clostebol|clostebol|clostébol|clostebol
coccodè|cluck|cot cot|coc coc
coccole|cuddles|câlins|mimos
coda a righe|ringed tail|queue rayée|cola a rayas
coda arricciata|curly tail|queue en tire-bouchon|rabo rizado
coda corta|short tail|queue courte|cola corta
coda piatta|flat tail|queue plate|cola plana
coda staccata|detached tail|queue détachée|cola que se suelta
codino|ponytail|queue de cheval|coleta
colbacco|fur hat|chapka|gorro ruso
collane|gold chains|chaînes en or|collares
collaudatore|test rider|pilote d'essai|probador
colletto alzato|turned-up collar|col relevé|cuello levantado
colonia|colony|colonie|colonia
colori|colours|couleurs|colores
colosso|colossus|colosse|coloso
colpi spettacolari|trick shots|coups spectaculaires|golpes espectaculares
colpo di testa|header|coup de tête (foot)|cabezazo
colpo di testa in volo|diving header|tête plongeante|cabezazo en plancha
coltellata|stabbing|coup de couteau|puñalada
combattimento|fight|combat|pelea de gallos
combinata|combined event|combiné|combinada
commentatore|commentator|commentateur|comentarista
compagnia aerea|airline|compagnie aérienne|aerolínea
compleanno della sorella|sister's birthday|anniversaire de sa sœur|cumpleaños de su hermana
compromesso|compromise|compromis|compromiso
conferenza stampa|press conference|conférence de presse|rueda de prensa
controcorrente|upstream|à contre-courant|contracorriente
coppettazione|cupping|ventouses|ventosas terapéuticas
corazza|shell armour|carapace|coraza
corner rapido|quick corner|corner rapide|córner rápido
corner sbagliato|botched corner|corner raté|córner fallado
corpo libero|floor exercise|sol|suelo
corsa a piedi|running up a mountain|course à pied|carrera a pie
corsa strana|odd running style|course étrange|forma rara de correr
corto muso|winning by a nose|d'un nez|por una cabeza
cosce|thighs|cuisses|muslos
costruita da zero|built from scratch|bâtie de zéro|construida de cero
costume|swimsuit|maillot|traje de baño
costume intero|full-body swimsuit|combinaison intégrale|bañador integral
cova|brooding|couver|empollar
crauti|sauerkraut|choucroute|chucrut
cremonese|from Cremona|de Crémone|de Cremona
croccantini|dry pet food|croquettes|pienso
crocchette|chicken nuggets|nuggets|nuggets
crociato|cruciate ligament|ligament croisé|cruzado
cucchiaio alla Spagna|Panenka against Spain|panenka contre l'Espagne|penalti a lo Panenka contra España
cuccioli sulla schiena|babies on its back|petits sur le dos|crías a la espalda
cucciolo|cub|petit|cachorro
cucù|peekaboo|coucou caché|cucú
cuore con le mani|heart with hands|cœur avec les mains|corazón con las manos
cupola|dome|coupole|cúpula
cupole d'oro|golden domes|coupoles dorées|cúpulas doradas
dati|data analytics|données|datos
datteri|dates|dattes|dátiles
depressione|depression|dépression|depresión
destro|right foot|pied droit|diestro
di lato|sideways|de côté|de lado
diciassette anni|seventeen years old|dix-sept ans|diecisiete años
dieci anni|ten years|dix ans|diez años
dieci perfetto|perfect ten|dix parfait|diez perfecto
dieci squadre|ten clubs|dix clubs|diez equipos
dieci titoli|ten titles|dix titres|diez títulos
diecimila metri|ten thousand metres|dix mille mètres|diez mil metros
difensore|defender|défenseur|defensa
diga|dam|barrage|presa
digitale|digital|numérique|digital
dinamite|dynamite|dynamite|dinamita
dinaro|dinar|dinar|dinar
dio|god|dieu|dios
diplomazia|diplomacy|diplomatie|diplomacia
direttrice|director|directrice|directora
dirigente|club executive|dirigeant|directivo
discarica|landfill|décharge|vertedero
discesa libera|downhill race|descente à ski|descenso
disciplina|discipline|discipline|disciplina
discreta|discreet|discrète|discreta
discreto|discreet|discret|discreto
dislessia|dyslexia|dyslexie|dislexia
dispettosa|cheeky|espiègle|traviesa
distruggere|destroying|détruire|destruir
dito alla tempia|finger to temple|doigt sur la tempe|dedo en la sien
divisa completa|full kit|tenue complète|uniforme completo
divisa in due|split in two|coupée en deux|dividida en dos
donne|women|femmes|mujeres
donne al volante|women driving|femmes au volant|mujeres al volante
doping altrui|rivals' doping|dopage des autres|dopaje ajeno
doping del marito|husband's doping|dopage du mari|dopaje del marido
doppietta alla Croazia|brace against Croatia|doublé contre la Croatie|doblete a Croacia
doppietta alla Svizzera|brace against Switzerland|doublé contre la Suisse|doblete a Suiza
doppio|doubles|double|dobles
doppio fallo|double fault|double faute|doble falta
dormire|sleeping|dormir|dormir
dorso|back|dos|espalda (nado)
dritto|forehand|coup droit|derecha
due Coppe dei Campioni|two European Cups|deux Coupes d'Europe|dos Copas de Europa
due città|two cities|deux villes|dos ciudades
due continenti|two continents|deux continents|dos continentes
due mani|two-handed|deux mains|dos manos
due volte capocannoniere|two-time top scorer|deux fois meilleur buteur|dos veces máximo goleador
duecento metri|two hundred metres|deux cents mètres|doscientos metros
duecento stile libero|200m freestyle|deux cents nage libre|doscientos libres
ebrei salvati|saving Jews|Juifs sauvés|judíos salvados
elefante meccanico|mechanical elephant|éléphant mécanique|elefante mecánico
eleganza|elegance|élégance|elegancia
elicotteri|helicopters|hélicoptères|helicópteros
eliminazione|elimination|élimination|eliminación
emiro|emir|émir|emir
emisfero sud|southern hemisphere|hémisphère sud|hemisferio sur
enorme|huge|énorme|enorme
eptathlon|heptathlon|heptathlon|heptatlón
equatore|equator|équateur|ecuador
erba mangiata|eating grass|herbe mangée|comer hierba
ermellino|ermine|hermine|armiño
esame di italiano|Italian language exam|examen d'italien|examen de italiano
esposizione universale|Great Exhibition|exposition universelle|exposición universal
est|east|est|este
esterno|outside of the foot|extérieur du pied|exterior del pie
estinzione|extinction|extinction|extinción
eterno perdente|eternal loser|éternel perdant|eterno perdedor
eterno secondo|eternal runner-up|éternel second|eterno segundo
eucalipto|eucalyptus|eucalyptus|eucalipto
falli|fouls|fautes|faltas
falsa partenza|false start|faux départ|salida nula
falso nome|false name|faux nom|nombre falso
faraone|pharaoh|pharaon|faraón
fascia da capitano|captain's armband|brassard|brazalete
fascia rossa|red sash|bande rouge|franja roja
fascia tolta|stripped of captaincy|brassard retiré|brazalete retirado
fascia tra i capelli|headband|bandeau dans les cheveux|cinta en el pelo
favela|favela|favela|favela
favola|fairytale|conte de fées|cuento de hadas
fede nuziale|wedding ring|alliance|alianza
federazione|federation|fédération|federación
fenice|phoenix|phénix|fénix
fermo in aria|hovering|vol sur place|quieto en el aire
feste|parties|fêtes|fiestas
figli|children|enfants|hijos
figlio Bronny|son Bronny|fils Bronny|hijo Bronny
figlio Marcus|son Marcus|fils Marcus|hijo Marcus
figlio Mick|son Mick|fils Mick|hijo Mick
figlio d'arte|footballer's son|fils de footballeur|hijo de futbolista
figlio del vento|son of the wind|fils du vent|hijo del viento
finale 2001|2001 final|finale 2001|final de 2001
finale di Wimbledon|Wimbledon final|finale de Wimbledon|final de Wimbledon
finale in Australia|Australian final|finale en Australie|final en Australia
finale persa|lost final|finale perdue|final perdida
finanza|finance|finance|finanzas
finta|dummy|feinte|finta
fiocco nei capelli|hair ribbon|ruban dans les cheveux|lazo en el pelo
fiordo|fjord|fjord|fiordo
fioretto|foil|fleuret|florete
fischi|booing|sifflets|pitos
fischi a Rio|booed in Rio|sifflets à Rio|pitos en Río
fischiettare|whistling|siffloter|silbar
fiuto|sense of smell|flair|olfato
focaccia|focaccia|focaccia|focaccia
foglia d'acero|maple leaf|feuille d'érable|hoja de arce
fogna|sewer|égout|alcantarilla
fogne|sewers|égouts|alcantarillas
foresta|forest|forêt|bosque
formichiere|anteater|fourmilier|oso hormiguero
forte|strong|fort|fuerte
foto di Roma|Roma team photo|photo de la Roma|foto de la Roma
fotofinish|photo finish|photo-finish|foto finish
frac|tailcoat|queue-de-pie|frac
francese|French|français|francés
fratelli|brothers|frères|hermanos
fratello Emilio|brother Emilio|frère Emilio|hermano Emilio
fratello Florent|brother Florent|frère Florent|hermano Florent
fratello Iñaki|brother Iñaki|frère Iñaki|hermano Iñaki
fratello Jack|brother Jack|frère Jack|hermano Jack
fratello Miguel|brother Miguel|frère Miguel|hermano Miguel
fratello Phil|brother Phil|frère Phil|hermano Phil
fratello Simone|brother Simone|frère Simone|hermano Simone
freccette|darts|fléchettes|dardos
fritto|fried|frit|frito
frullatore|egg whisk pedalling|mixeur|molinillo
fuga da Sydney|fleeing Sydney|fuite de Sydney|huida de Sídney
funicolare|funicular|funiculaire|funicular
fusa|purring|ronronnement|ronroneo
gabbiani|seagulls|mouettes|gaviotas
gabbiano|seagull|mouette|gaviota
galletto|cockerel|coquelet|gallito
gamba rotta|broken leg|jambe cassée|pierna rota
gambe|legs|pattes|patas
gambe lunghe|long legs|longues jambes|piernas largas
gambe storte|bow legs|jambes arquées|piernas arqueadas
gamberetto|shrimp|crevette|gambita
gazzella|gazelle|gazelle|gacela
gelato in cima|ice cream at the summit|glace au sommet|helado en la cima
gelsomini|jasmine|jasmin|jazmines
generazione di fenomeni|golden generation|génération dorée|generación de fenómenos
genero di Maradona|Maradona's son-in-law|gendre de Maradona|yerno de Maradona
gesto|gesture|geste|gesto
ghianda|acorn|gland|bellota
giallo e nero|yellow and black|jaune et noir|amarillo y negro
giallo e verde|yellow and green|jaune et vert|amarillo y verde
gialloblù|yellow and blue|jaune et bleu|amarillo y azul
giallorosso|yellow and red|jaune et rouge|amarillo y rojo
giavellotto|javelin|javelot|jabalina
giglio|lily|fleur de lys|lirio
ginnastica|gymnastics|gymnastique|gimnasia
ginocchio a terra|knee down|genou à terre|rodilla al suelo
giocherellona|playful|joueuse|juguetona
gioco di parole|John, Paul, George and Ringo|quatre garçons dans le vent|coche antiguo
giovane|young|jeune|joven
girarsi|turning on the ball|se retourner|girarse
girino|tadpole|têtard|renacuajo
giro della bandierina|running round the corner flag|tour du poteau de corner|vuelta al banderín
giubileo|Silver Jubilee|jubilé|jubileo
giuoco da tavolo|board game|jeu de plateau|juego de mesa
gladiatore|gladiator|gladiateur|gladiador
gobbe|humps|bosses|jorobas
gol a Wembley|goal at Wembley|but à Wembley|gol en Wembley
gol a giro|curled goal|but enroulé|gol con rosca
gol al Leicester|goal against Leicester|but contre Leicester|gol al Leicester
gol al Real Madrid|goal against Real Madrid|but contre le Real Madrid|gol al Real Madrid
gol all'Argentina|goal against Argentina|but contre l'Argentine|gol a Argentina
gol all'Inghilterra|goal against England|but contre l'Angleterre|gol a Inglaterra
gol alla Francia|goal against France|but contre la France|gol a Francia
gol alla Juventus|goal against Juventus|but contre la Juventus|gol a la Juventus
gol da centrocampo|goal from halfway|but du milieu de terrain|gol desde el centro del campo
gol da difensore|goals from defence|buts de défenseur|goles de defensa
gol di anca|goal off the hip|but de la hanche|gol con la cadera
gol di testa|headed goal|but de la tête|gol de cabeza
gol fantasma|ghost goal|but fantôme|gol fantasma
gol impossibili|impossible goals|buts impossibles|goles imposibles
gol in finale|goal in the final|but en finale|gol en la final
gol in finale 2010|goal in the 2010 final|but en finale 2010|gol en la final de 2010
gol in finale 2024|goal in the 2024 final|but en finale 2024|gol en la final de 2024
golden gol|golden goal|but en or|gol de oro
golden gol 2000|golden goal 2000|but en or 2000|gol de oro 2000
golfo di Guinea|Gulf of Guinea|golfe de Guinée|golfo de Guinea
gomma da masticare vietata|chewing gum ban|chewing-gum interdit|chicle prohibido
gomma scoppiata|blown tyre|pneu éclaté|reventón
gondola|gondola|gondole|góndola
gonfiabile|inflatable|gonflable|inflable
gran premio|Grand Prix|Grand Prix|Gran Premio
granata|maroon|grenat|granate
granducato|grand duchy|grand-duché|gran ducado
grifone|griffin|griffon|grifo
grigliata|mixed grill|viande grillée|parrillada
grinta|grit|hargne|garra
grondaia|gutter|gouttière|canalón
grotte|caves|grottes|cuevas
guance rosse|red cheeks|joues roses|mejillas coloradas
guerra civile|civil war|guerre civile|guerra civil
guerra mondiale|world war|guerre mondiale|guerra mundial
guerrieri|warriors|guerriers|guerreros
gufetto|little owl|petit hibou|buhíto
gulasch|goulash|goulash|gulash
hotel a vela|sail-shaped hotel|hôtel en forme de voile|hotel con forma de vela
imbattuta|unbeaten|invaincue|invicta
imbattuto|unbeaten|invaincu|invicto
imitazioni|impressions|imitations|imitaciones
in piedi|standing upright|debout|de pie
inalatore|inhaler|inhalateur|inhalador
incantatore|snake charmer|charmeur|encantador
incenso|incense|encens|incienso
incidente al Nürburgring|Nürburgring crash|accident au Nürburgring|accidente en Nürburgring
incidente di sci|skiing accident|accident de ski|accidente de esquí
incidente in moto|motorbike accident|accident de moto|accidente de moto
indice al cielo|pointing to the sky|index vers le ciel|dedo al cielo
inghiottire|swallowing|avaler|tragar
inglese|English|anglais|inglés
inserimento|late runs|projection|llegada desde atrás
insetti|insects|insectes|insectos
insetto|insect|insecte|insecto
intelligente|intelligent|intelligent|inteligente
intensità|intensity|intensité|intensidad
interprete|interpreter|interprète|intérprete
invasione|invasion|invasion|invasión
invincibili|Invincibles|Invincibles|Invencibles
ippodromo|racecourse|hippodrome|hipódromo
irlandesi|the Irish|Irlandais|irlandeses
isola di Man|Isle of Man|île de Man|isla de Man
isolata|isolated|isolée|aislada
isole|islands|îles|islas
italiani|Italians|Italiens|italianos
jeans corti|denim shorts|short en jean|vaqueros cortos
la Bomba|the Bomb|la Bombe|la Bomba
lago artificiale|artificial lake|lac artificiel|lago artificial
laguna|lagoon|lagune|laguna
lancio lungo|long throw|longue relance|saque largo
latino|Latin|latin|latín
leader calmo|quiet leader|leader tranquille|líder tranquilo
lecca-lecca|lollipop|sucette|piruleta
legamento|ligament|ligament|ligamento
leggera|light|légère|ligera
lenta|slow|lente|lenta
lentiggini|freckles|taches de rousseur|pecas
leonessa|lioness|lionne|leona
leoni|lions|lions|leones
leopardato|leopard print|léopard (motif)|estampado de leopardo
lettere|letters|lettres|letras
libero|sweeper|libéro|líbero
libri|books|livres|libros
linea verde|green line|ligne verte|línea verde
lingua biforcuta|forked tongue|langue fourchue|lengua bífida
lingua blu|blue tongue|langue bleue|lengua azul
lingua fuori|tongue out|langue tirée|lengua fuera
linguaccia|sticking tongue out|tirer la langue|sacar la lengua
locali notturni|nightclubs|boîtes de nuit|clubes nocturnos
longevità|longevity|longévité|longevidad
lontano dalla riga|far behind the baseline|loin de la ligne|lejos de la línea
lucido da scarpe|shoe polish|cirage|betún
lupa|she-wolf|louve|loba
lusso|luxury|luxe|lujo
macchie|spots|taches|manchas
maestro|maestro|maestro|maestro
maglia a pois|polka dot jersey|maillot à pois|maillot de lunares
maglia bella|beautiful shirt|beau maillot|camiseta bonita
maglia gialla|yellow jersey|maillot jaune|maillot amarillo
maglia verde|green jersey|maillot vert|maillot verde
magliette rosse|red shirts|t-shirts rouges|camisetas rojas
magnesio|chalk powder|magnésie|magnesia
magro|skinny|maigre|flaco
mai ammonito|never booked|jamais averti|nunca amonestado
mai espulso|never sent off|jamais expulsé|nunca expulsado
malaugurio|bad omen|mauvais présage|mal agüero
maledizione|curse|malédiction|maldición
mamma Judy|mum Judy|maman Judy|mamá Judy
mamma Ninna|mum Ninna|maman Ninna|mamá Ninna
mamma donna delle pulizie|cleaner mum|maman femme de ménage|madre limpiadora
mamma malata|sick mother|mère malade|madre enferma
mammifero|mammal|mammifère|mamífero
mancina|left-handed|gauchère|zurda
mancino|left-hander|gaucher|zurdo
mandarina|mandarin shot|mandarine|mandarina
mandorle|almonds|amandes|almendras
mandria|herd|troupeau|manada
mangusta|mongoose|mangouste|mangosta
mani enormi|huge hands|mains énormes|manos enormes
maniche corte|short sleeves|manches courtes|mangas cortas
mano col Ghana|handball against Ghana|main contre le Ghana|mano contra Ghana
mano con l'Irlanda|handball against Ireland|main contre l'Irlande|mano contra Irlanda
mano fasciata|bandaged hand|main bandée|mano vendada
mano nella mano|holding hands|main dans la main|de la mano
manzo|beef|bœuf|ternera
marcatura|marking|marquage|marcaje
mare aperto|open water|eau libre|aguas abiertas
marina|navy|marine|marina
marito allenatore|husband as coach|mari entraîneur|marido entrenador
marrone|brown|marron|marrón
marsupio|pouch|poche ventrale|marsupio
mascherine|face masks|masques|mascarillas
massimi|heavyweight|poids lourds|pesos pesados
mastino|mastiff|dogue|mastín
maternità|motherhood|maternité|maternidad
mattoni rosa|pink bricks|briques roses|ladrillos rosas
mazza|bat|batte|bate
medaglie in ritardo|late medals|médailles tardives|medallas con retraso
medievale|medieval|médiéval|medieval
meditazione|meditation|méditation|meditación
melagrana|pomegranate|grenade|granada (fruta)
meldonium|meldonium|meldonium|meldonium
menagramo|jinx|porte-malheur|gafe
mense scolastiche|free school meals|cantines scolaires|comedores escolares
mercatini di Natale|Christmas markets|marchés de Noël|mercadillos navideños
mercato del formaggio|cheese market|marché au fromage|mercado del queso
mercato galleggiante|floating market|marché flottant|mercado flotante
meta|try|essai|ensayo
metropoli|metropolis|métropole|metrópolis
metà del mondo|middle of the world|milieu du monde|mitad del mundo
mezza barba|half beard|demi-barbe|media barba
microfoni|microphones|micros|micrófonos
migliore al mondo|best in the world|meilleur du monde|mejor del mundo
migrazione|migration|migration|migración
milanese|from Milan|milanais|milanés
mille gol|thousand goals|mille buts|mil goles
mille partite|thousand matches|mille matchs|mil partidos
mimetismo|camouflage|mimétisme|mimetismo
minareto|minaret|minaret|minarete
minatore|miner|mineur|minero
minatori|miners|mineurs|mineros
minuto 93|93rd minute|93e minute|minuto 93
mischia|scrum|mêlée|melé
missile|missile|missile|misil
misti|medley|quatre nages|estilos
mitologia|mythology|mythologie|mitología
modernista|modernist|moderniste|modernista
moglie nutrizionista|nutritionist wife|femme nutritionniste|mujer nutricionista
molla in testa|spring to the head|ressort dans la tête|muelle en la cabeza
molo|pier|jetée|muelle del puerto
monarchia|monarchy|monarchie|monarquía
monetine gialle|small change charity|pièces jaunes|monedas amarillas
mongolfiera|hot air balloon|montgolfière|globo aerostático
mononucleosi|glandular fever|mononucléose|mononucleosis
monsone|monsoon|mousson|monzón
montagne|mountains|montagnes|montañas
montagne nere|black mountains|montagnes noires|montañas negras
morso|bite|morsure|mordisco
morso di Suárez|Suárez bite|morsure de Suárez|mordisco de Suárez
morto finto|playing dead|faire le mort|hacerse el muerto
moschea dorata|golden mosque|mosquée dorée|mezquita dorada
muggito|mooing|meuglement|mugido
mura|city walls|remparts|murallas
murales|mural|fresque murale|mural
muro giallo|Yellow Wall|mur jaune|muro amarillo
muscoli|muscles|muscles|músculos
museo dell'oro|gold museum|musée de l'or|museo del oro
musicanti|town musicians|musiciens|músicos
muso|muzzle|museau|hocico
mutande in tv|underpants on TV|en slip à la télé|en calzoncillos en la tele
naso rotto|broken nose|nez cassé|nariz rota
naso triste|sad nose|nez triste|nariz triste
naturalizzato|naturalised|naturalisé|nacionalizado
nerazzurro|black and blue|noir et bleu|negro y azul
neroverde|black and green|noir et vert|negro y verde
nettare|nectar|nectar|néctar
neutralità|neutrality|neutralité|neutralidad
neve a Liegi|snow in Liège|neige à Liège|nieve en Lieja
niente social|no social media|pas de réseaux sociaux|sin redes sociales
no alla Juventus|no to Juventus|non à la Juventus|no a la Juventus
no alla NBA|no to the NBA|non à la NBA|no a la NBA
noiosa|boring|ennuyeuse|aburrida
noioso|boring|ennuyeux|aburrido
nome impronunciabile|unpronounceable name|nom imprononçable|nombre impronunciable
non Casablanca|not Casablanca|pas Casablanca|no es Casablanca
non Lagos|not Lagos|pas Lagos|no es Lagos
non Rio|not Rio|pas Rio|no es Río
non Sydney|not Sydney|pas Sydney|no es Sídney
non Toronto|not Toronto|pas Toronto|no es Toronto
non Zurigo|not Zurich|pas Zurich|no es Zúrich
notte notte|night night|bonne nuit|buenas noches
novanta milioni|ninety million|quatre-vingt-dix millions|noventa millones
nove|nine|neuf|nueve
nove ori|nine golds|neuf médailles d'or|nueve oros
numero 1|number 1|numéro 1|número 1
numero 5|number 5|numéro 5|número 5
numero 6 ritirato|retired number 6|numéro 6 retiré|dorsal 6 retirado
numero 9|number 9|numéro 9|número 9
numero otto|number eight|numéro huit|número ocho
numero uno|world number one|numéro un mondial|número uno
nuotare|swimming|nager|nadar
nuovo fiore|new flower|nouvelle fleur|nueva flor
obelisco|obelisk|obélisque|obelisco
occhi|eyes|yeux|ojos
occhi azzurri|blue eyes|yeux bleus|ojos azules
occhi della tigre|eye of the tiger|œil du tigre|ojos de tigre
occhiaie|dark circles|cernes|ojeras
occhialini|goggles|lunettes de natation|gafas de natación
oceano Pacifico|Pacific Ocean|océan Pacifique|océano Pacífico
olio di palma|palm oil|huile de palme|aceite de palma
ombrelli|umbrellas|parapluies|paraguas
omega 3|omega-3|oméga 3|omega 3
operai|workers|ouvriers|obreros
opinionista|pundit|consultant télé|tertuliano
opportunista|opportunist|opportuniste|oportunista
opposto|opposite hitter|pointu|opuesto
orca|orca|orque|orca
origini italiane|Italian roots|origines italiennes|orígenes italianos
oro 2018|2018 gold|or 2018|oro 2018
oro a Parigi|gold in Paris|or à Paris|oro en París
orologio astronomico|astronomical clock|horloge astronomique|reloj astronómico
ospedale donato|donated hospital|hôpital offert|hospital donado
ossessione|obsession|obsession|obsesión
ostacoli|hurdles|haies|vallas
ostrica|oyster|huître|ostra
ottanta milioni|eighty million|quatre-vingts millions|ochenta millones
otto categorie|eight weight classes|huit catégories|ocho categorías
otto zampe|eight legs|huit pattes|ocho patas
padre Andy|father Andy|père Andy|padre Andy
padre Giorgio|father Giorgio|père Giorgio|padre Giorgio
padre Jos|father Jos|père Jos|padre Jos
padre Keke|father Keke|père Keke|padre Keke
padre Riccardo|father Riccardo|père Riccardo|padre Riccardo
padre Richard|father Richard|père Richard|padre Richard
padre di Joakim|Joakim's father|père de Joakim|padre de Joakim
padre medico|doctor father|père médecin|padre médico
padre rally|rally driver father|père pilote de rallye|padre de los rallies
padre Éric|father Éric|père Éric|padre Éric
palazzetto|sports hall|gymnase|pabellón
palazzi colorati|colourful buildings|immeubles colorés|edificios de colores
pali quadrati|square goalposts|poteaux carrés|postes cuadrados
palla ovale|oval ball|ballon ovale|balón ovalado
pallavolo|volleyball|volley-ball|voleibol
palleggiatore|setter|passeur|colocador
palleggiatrice|setter|passeuse|colocadora
palline nella schiena|balls on her back|balles dans le dos|pelotas en la espalda
palma artificiale|artificial palm|palmier artificiel|palmera artificial
palo in finale 2016|post in 2016 final|poteau en finale 2016|poste en la final de 2016
pannolini|nappies|couches|pañales
pantaloncini a scacchi|checked shorts|short à carreaux|pantalón a cuadros
papa Francesco|Pope Francis|pape François|papa Francisco
papera con la Croazia|howler against Croatia|boulette contre la Croatie|cantada contra Croacia
papera in finale|howler in the final|boulette en finale|cantada en la final
pappagallo blu|blue macaw|perroquet bleu|guacamayo azul
pappardelle|wild boar pasta|pâtes au sanglier|pasta con jabalí
papà giovane|young dad|jeune papa|padre joven
parallele|uneven bars|barres asymétriques|barras asimétricas
parata|save|arrêt|parada (portero)
parete|cliff face|paroi|pared de roca
parrucchino|toupee|moumoute|peluquín
passaggio no look|no-look pass|passe aveugle|pase sin mirar
patatine|crisps|chips|patatas fritas
pattinare sul canale|skating on the canal|patiner sur le canal|patinar en el canal
patto|pact|pacte|pacto
paura dell'acqua|fear of water|peur de l'eau|miedo al agua
pecore|sheep|moutons|ovejas
pedalò|pedalo|pédalo|patín acuático
pedana|piste|piste d'escrime|pista de esgrima
pelle spessa|thick skin|peau épaisse|piel gruesa
peluche|cuddly toy|peluche|peluche
peluche in campo|teddies on the pitch|peluches sur le terrain|peluches en el campo
pensionati|pensioners|retraités|jubilados
perfezionista|perfectionist|perfectionniste|perfeccionista
perle|pearls|perles|perlas
perline|beads|perles dans les cheveux|cuentas en el pelo
peste|plague|peste|peste negra
pettegola|gossip|langue de vipère|cotilla
piaga|plague of Egypt|plaie|plaga
pianificata|planned|planifiée|planificada
piattaforma|platform|plateforme|plataforma
piazza Rossa|Red Square|place Rouge|plaza Roja
piazza Skanderbeg|Skanderbeg Square|place Skanderbeg|plaza Skanderbeg
picchiata|nosedive|piqué|vuelo en picado
piccioni|pigeons|pigeons|palomas
piccola|small|petite|pequeña
piccola Parigi|little Paris|petit Paris|pequeño París
piccola città|small town|petite ville|ciudad pequeña
piccolo stadio|small stadium|petit stade|estadio pequeño
piede 57|size 22 shoe|pointure 57|pie del 57
piede enorme|huge feet|pied énorme|pie enorme
piedi|feet|pieds|pies
piedi nudi|barefoot|pieds nus|descalzo
piscina sul tetto|rooftop pool|piscine sur le toit|piscina en la azotea
piumino|long padded coat|doudoune|plumífero
pizza alta|deep-dish pizza|pizza épaisse|pizza gruesa
più antica|the oldest|le plus ancien|el más antiguo
placcaggio|tackle|plaquage|placaje
placcaggio alto|high tackle|plaquage haut|placaje alto
placenta|placenta|placenta|placenta
poche parole|few words|peu bavard|pocas palabras
pollice in bocca|thumb in mouth|pouce dans la bouche|pulgar en la boca
polmoni|lungs|poumons|pulmones
polpacci|calves|mollets|gemelos (piernas)
polpaccio|calf|mollet|gemelo (pierna)
ponte Carlo|Charles Bridge|pont Charles|puente de Carlos
ponte di Rialto|Rialto Bridge|pont du Rialto|puente de Rialto
porta a porta|talk show guest|plateau télé|plató de televisión
porta inviolata|clean sheet|cage inviolée|portería a cero
portabandiera|flag bearer|porte-drapeau|abanderado
portafortuna|lucky charm|porte-bonheur|amuleto
portatore d'acqua|water carrier|porteur d'eau|aguador
portici|arcades|arcades|soportales
portiere|goalkeeper|gardien|guardameta
portiere per un giorno|goalkeeper for a day|gardien d'un jour|portero por un día
portiere volante|sweeper keeper|gardien-libéro|portero líbero
portoghesi|the Portuguese|Portugais|portugueses
potenza|power|puissance|potencia
precisione|precision|précision|precisión
predatore|predator|prédateur|depredador
predestinato|the chosen one|prédestiné|predestinado
prematura|premature birth|prématurée|prematura
presepe|nativity scene|crèche de Noël|belén
prigione in Paraguay|prison in Paraguay|prison au Paraguay|cárcel en Paraguay
prima pietra|laying the first stone|première pierre|primera piedra
programmazione|programming|programmation|programación
provincia|provincial side|province|provincia
provocatore|wind-up merchant|provocateur|provocador
psicologa|female psychologist|psychologue|psicóloga
pugilato|boxing|noble art|pugilismo
pugno a Navarro|punch on Navarro|coup à Navarro|golpe a Navarro
pugno ai manifestanti|punching protesters|coup de poing aux manifestants|puñetazo a manifestantes
pulcino|chick|poussin|pollito
pulita|clean|propre|limpia
punizione|free kick|coup franc|tiro libre
punizione impossibile|impossible free kick|coup franc impossible|falta imposible
punizioni al Real Madrid|free kicks against Real Madrid|coups francs contre le Real|faltas al Real Madrid
puntini|dots|points noirs|puntitos
puntura|sting|piqûre|picadura
qualificazioni|qualifiers|qualifications|fase previa
quarant'anni di carriera|forty-year career|quarante ans de carrière|cuarenta años de carrera
quarantatré trofei|forty-three trophies|quarante-trois trophées|cuarenta y tres títulos
quarantenne|forty-something|quadragénaire|cuarentón
quartiere a luci rosse|red-light district|quartier rouge|barrio rojo
quartiere operaio|working-class district|quartier ouvrier|barrio obrero
quattordici|fourteen|quatorze|catorce
quattordici Slam|fourteen Slams|quatorze Grands Chelems|catorce Grand Slams
quattordici anni|fourteen years old|quatorze ans|catorce años
quattro Champions|four Champions Leagues|quatre Ligues des champions|cuatro Champions
quattro Tour|four Tours|quatre Tours|cuatro Tours
quattro figli|four children|quatre enfants|cuatro hijos
quattro gemelli|two sets of twins|deux paires de jumeaux|dos pares de gemelos
quattro gol|four goals|quatre buts|cuatro goles
quattro gol al Milan|four goals against Milan|quatre buts contre Milan|cuatro goles al Milan
quattro gol alla Danimarca|four goals against Denmark|quatre buts contre le Danemark|cuatro goles a Dinamarca
quattro lauree|four degrees|quatre diplômes|cuatro carreras
quattro medaglie olimpiche|four Olympic medals|quatre médailles olympiques|cuatro medallas olímpicas
quattro mori|Four Moors|quatre Maures|cuatro moros
quattro ori|four golds|quatre médailles d'or|cuatro oros
quattro semifinali|four semi-finals|quatre demi-finales|cuatro semifinales
quattro titoli|four titles|quatre titres|cuatro títulos
quattrocento metri|four hundred metres|quatre cents mètres|cuatrocientos metros
quindici titoli|fifteen titles|quinze titres|quince títulos
quinto Beatle|fifth Beatle|cinquième Beatle|quinto Beatle
raglio|braying|braiment|rebuzno
rapimento|kidnapping|enlèvement|secuestro
rapimento a Cuba|kidnapped in Cuba|enlèvement à Cuba|secuestro en Cuba
raro|rare|rare|raro
razzismo|racism|racisme|racismo
re Magno|King Magno|roi Magno|rey Magno
record dell'ora|hour record|record de l'heure|récord de la hora
record di presenze|record caps|record de sélections|récord de partidos
regia|playmaking|mise en jeu|dirección de juego
regina Elisabetta|Queen Elizabeth|reine Élisabeth|reina Isabel
regione|region|région|región
relazioni finite|broken relationships|relations brisées|relaciones rotas
resistenza|endurance|endurance|resistencia
rete|net|filet|red
rettile|reptile|reptile|reptil
ricezione|serve reception|réception de service|recepción de saque
ricostruita|rebuilt|reconstruite|reconstruida
ricresce|grows back|repousse|vuelve a crecer
riflessi|reflexes|réflexes|reflejos
rifugiato|refugee|réfugié|refugiado
rigore a cucchiaio|Panenka penalty|panenka|penalti a lo Panenka
rigore decisivo|decisive penalty|penalty décisif|penalti decisivo
rigore di Djukić|Djukić's penalty|penalty de Djukić|penalti de Djukić
rigore di Manchester|penalty in Manchester|penalty de Manchester|penalti de Mánchester
rigore di Pasadena|Pasadena penalty|penalty de Pasadena|penalti de Pasadena
rigore di Wembley|Wembley penalty|penalty de Wembley|penalti de Wembley
rigore sbagliato|missed penalty|penalty raté|penalti fallado
rigore sbagliato con la Svizzera|missed penalty against Switzerland|penalty raté contre la Suisse|penalti fallado contra Suiza
rigorista|penalty taker|tireur de penalty|lanzador de penaltis
rilanci|goal kicks downfield|longs dégagements|saques largos
ripetere|repeating|répéter|repetir
ripieno|stuffing|farce|relleno
riporto|comb-over|mèche rabattue|cortinilla
risaia|rice paddy|rizière|arrozal
riscaldamento globale|global warming|réchauffement climatique|calentamiento global
riserva di Neuer|Neuer's understudy|doublure de Neuer|suplente de Neuer
rissa a Bristol|brawl in Bristol|bagarre à Bristol|pelea en Bristol
ritardo al prologo|late for the prologue|retard au prologue|tarde al prólogo
ritiro|retirement|retraite sportive|retirada
ritiro a ventisette anni|retired at twenty-seven|retraite à vingt-sept ans|retirado a los veintisiete
ritiro a ventotto anni|retired at twenty-eight|retraite à vingt-huit ans|retirado a los veintiocho
ritiro immediato|immediate retirement|retraite immédiate|retirada inmediata
ritiro precoce|early retirement|retraite précoce|retirada temprana
ritorno dal ritiro|out of retirement|retour de retraite|vuelta de la retirada
roditore|rodent|rongeur|roedor
rosanero|pink and black|rose et noir|rosa y negro
rosso di capelli|redhead|roux|pelirrojo
rosso e nero|red and black|rouge et noir|rojo y negro
rosso in finale 1998|sent off in 1998 final|rouge en finale 1998|roja en la final de 1998
rossoblù|red and blue|rouge et bleu|rojo y azul
rossonero|red and black|rouge et noir|rojinegro
rotolarsi|rolling around|roulades|rodar por el suelo
rovesciata|overhead kick|retourné acrobatique|chilena
rovesciata al Valencia|overhead kick against Valencia|retourné contre Valence|chilena al Valencia
rovescio|backhand|revers|revés
rovescio a una mano|one-handed backhand|revers à une main|revés a una mano
sacca|throat pouch|poche|bolsa del pico
saggezza|wisdom|sagesse|sabiduría
salame|salami|saucisson|salami
salita|climb|montée|subida
saliva|saliva|salive|saliva
salmì|jugged hare|civet|civet
saltelli|hopping|sautillements|saltitos
saltello|hop before a penalty|petit saut|saltito
salto con l'asta|pole vault|saut à la perche|salto con pértiga
salto in alto|high jump|saut en hauteur|salto de altura
salto in lungo|long jump|saut en longueur|salto de longitud
salto mortale|backflip|salto arrière|salto mortal
salute mentale|mental health|santé mentale|salud mental
saluto con Aubameyang|handshake with Aubameyang|salut avec Aubameyang|saludo con Aubameyang
salvataggio sulla linea|goal-line clearance|sauvetage sur la ligne|salvada en la línea
salvezza|avoiding relegation|maintien|permanencia
sangue e oro|red and gold|sang et or|rojo y oro
sangue freddo|cold-blooded|sang froid|sangre fría
santi|saints|saints|santos
sbirro|moose test|test de l'élan|test del alce
scalatore|climber|grimpeur|escalador
scalo aereo|layover|escale|escala
scambio clamoroso|shock trade|échange choc|traspaso bomba
scappare|running away|s'enfuir|escapar
scarpa di champagne|drinking from a shoe|boire dans sa chaussure|beber de la bota
scarpe bianche|white boots|chaussures blanches|botas blancas
scarpe chiodate|running spikes|pointes d'athlétisme|zapatillas de clavos
scarpe in prestito|borrowed boots|chaussures prêtées|botas prestadas
scarpe proprie|her own shoe brand|sa marque de chaussures|marca propia de zapatillas
scarpe slacciate|untied laces|lacets défaits|cordones desatados
scarpino a Beckham|boot at Beckham|chaussure sur Beckham|bota a Beckham
scatoletta|tin|boîte de conserve|lata
scatto|sprint attack|accélération|demarraje
scavare|digging|creuser|excavar
sceicchi|sheikhs|cheikhs|jeques
sceicco|sheikh|cheikh|jeque
scherma|fencing|escrime|esgrima
schiacciata|spike|smash|remate
schiacciatore|outside hitter|réceptionneur-attaquant|receptor atacante
schiacciatrice|outside hitter|réceptionneuse-attaquante|receptora atacante
schifo|disgust|dégoût|asco
sci di fondo|cross-country skiing|ski de fond|esquí de fondo
sciacquatevi la bocca|rinse your mouth|rincez-vous la bouche|lavaos la boca
scivolata|sliding tackle|tacle glissé|entrada deslizante
scivolone|the slip|glissade|resbalón
scivolone di Mosca|slip in Moscow|glissade de Moscou|resbalón de Moscú
scodinzolare|wagging tail|remuer la queue|mover la cola
scommesse|betting|paris|apuestas
sconosciuta|unknown|inconnue|desconocida
scorpione|scorpion|scorpion|escorpión
scudetto|league title|titre de champion|título de liga
scudetto 2022|2022 title|titre 2022|título de 2022
scudetto 2023|2023 title|titre 2023|título de 2023
sdraiato sull'erba|lying on the grass|allongé sur la pelouse|tumbado en el césped
seconda linea|second row|deuxième ligne|segunda línea
sedere rosso|red bottom|derrière rouge|culo rojo
sedici anni|sixteen years old|seize ans|dieciséis años
sedici titoli|sixteen titles|seize titres|dieciséis títulos
seduttrice|coquette|aguicheuse|coqueta
sei Champions|six Champions Leagues|six Ligues des champions|seis Champions
sei Mondiali|six world titles|six titres mondiaux|seis Mundiales
sei ori|six golds|six médailles d'or|seis oros
sei titoli|six titles|six titres|seis títulos
sei zampe|six legs|six pattes|seis patas
selfie con un tifoso|selfie with a fan|selfie avec un fan|selfi con un fan
sellino|bike seat|selle de vélo|sillín
selvatico|wild|sauvage|salvaje
semi di girasole|sunflower seeds|graines de tournesol|pipas de girasol
semifinale 2010|2010 semi-final|demi-finale 2010|semifinal de 2010
senatore|senator|sénateur|senador
sentiero|trail|sentier|sendero
sentinella|sentry|sentinelle|centinela
senza glutine|gluten-free|sans gluten|sin gluten
senza ossa|boneless|sans os|sin huesos
servizio militare|military service|service militaire|servicio militar
settanta chili|seventy kilos|soixante-dix kilos|setenta kilos
sette colli|seven hills|sept collines|siete colinas
sette scudetti|seven league titles|sept titres de champion|siete ligas
sette titoli|seven titles|sept titres|siete títulos
sette volte|seven times|sept fois|siete veces
siero|antidote|sérum|antídoto
sigarette|cigarettes|cigarettes|cigarrillos
sigaro|cigar|cigare|puro
signore|gentleman|gentleman|señor
signorile|gentlemanly|distingué|señorial
silenzioso|silent|silencieux|silencioso
simpatica|friendly|sympathique|simpática
simulatore|racing simulator|simulateur|simulador
sincronizzato|synchronised|synchronisé|sincronizado
sindrome|syndrome|syndrome|síndrome
sindrome di Sjögren|Sjögren's syndrome|syndrome de Sjögren|síndrome de Sjögren
sinistro|left foot|pied gauche|zurda
sinistro a giro|curling left foot|frappe enroulée du gauche|zurdazo con rosca
smorfie|funny faces|grimaces|muecas
smorzata|drop shot|amortie|dejada
solitario|solitary|solitaire|solitario
sollevamento pesi|weightlifting|haltérophilie|halterofilia
solo baschi|only Basques|uniquement des Basques|solo vascos
soma|pack load|bête de somme|carga
sopracciglia|eyebrows|sourcils|cejas
sopracciglio|eyebrow|sourcil|ceja
sorpresa 2024|2024 surprise|surprise 2024|sorpresa de 2024
sorriso alla Haka|smirk at the Haka|sourire face au haka|sonrisa ante la haka
sovraffollata|overcrowded|surpeuplée|superpoblada
sovrapposizione|overlapping run|dédoublement|desdoblamiento
spaccata|the splits|grand écart|espagat
spagnolo|Spanish|espagnol|español
spezie|spices|épices|especias
spulciare|picking fleas|épouiller|despiojar
sputo|spitting|crachat|escupitajo
squalifica|ban|suspension|sanción
squame|scales|écailles|escamas
stadio nella roccia|stadium in the rock|stade dans la roche|estadio en la roca
stadio olimpico|Olympic Stadium|stade olympique|estadio olímpico
staffetta|relay|relais|relevo
staffetta persa|lost relay|relais perdu|relevo perdido
stalla|stable|étable|establo
stampelle|crutches|béquilles|muletas
stelle e strisce|Stars and Stripes|bannière étoilée|barras y estrellas
stivali|wellies|bottes|botas de agua
stoppata|block|contre|tapón de baloncesto
stoppata alla Slovenia|block against Slovenia|contre face à la Slovénie|tapón a Eslovenia
strano|strange|étrange|extraño
stritolare|squeezing prey|étouffer sa proie|estrangular
sultano|sultan|sultan|sultán
tabellone rotto|shattered backboard|panneau brisé|tablero roto
tacchi a spillo|high heels|talons aiguilles|tacones de aguja
tagliare con un grissino|so tender|tendre|tan tierno
taglio a mezzaluna|half-moon haircut|coupe en demi-lune|peinado de media luna
talco|chalk toss|talc en l'air|polvo de talco
talento|talent|talent|talento
tana|burrow|terrier|madriguera
tappeto rosso di Dublino|Dublin red carpet row|tapis rouge de Dublin|alfombra roja de Dublín
tappeto volante|flying carpet|tapis volant|alfombra voladora
tasso|badger|blaireau|tejón
tatuaggio del fucile|gun tattoo|tatouage de fusil|tatuaje del fusil
tatuaggio in faccia|face tattoo|tatouage au visage|tatuaje en la cara
tavolo verde|green baize|tapis vert|tapete verde
tedeschi|Germans|Allemands|alemanes
teleferica|cable car|téléphérique|teleférico
telefono rotto|broken phone|téléphone cassé|teléfono roto
tempio|temple|temple|templo
tendine|Achilles tendon|tendon|tendón
terrario|terrarium|terrarium|terrario
terzino|full-back|latéral|lateral
tesseramento|player registration|inscription bloquée|inscripción en la Liga
testa baciata|kissed head|crâne embrassé|cabeza besada
testa di maiale|pig's head|tête de cochon|cabeza de cochinillo
testa girevole|swivelling head|tête pivotante|cabeza giratoria
testa grande|big head|grosse tête|cabeza grande
testa in giù|upside down|tête en bas|cabeza abajo
testa nascosta|head in the sand|tête cachée|cabeza escondida
testardo|stubborn|têtu|terco
testata|headbutt|coup de boule|cabezazo a Materazzi
tetto colorato|colourful roof|toit coloré|tejado de colores
tibia|shin|tibia|tibia
tifone|typhoon|typhon|tifón
tifosi|fans|supporters|aficionados
tigre sul casco|tiger on the helmet|tigre sur le casque|tigre en el casco
timida|shy|timide|tímida
timido|shy|timide|tímido
tiraggiro|curler|enroulé|tiro con efecto
tiri liberi|free throws|lancers francs|tiros libres
tiro da fuori|long-range shot|frappe de loin|disparo lejano
tiro da metà campo|half-court shot|tir du milieu de terrain|tiro desde medio campo
tiro da tre|three-pointer|tir à trois points|triple
tiro in sospensione|jump shot|tir en suspension|tiro en suspensión
titano|titan|titan|titán
tondo|round|rond|redondito
tori|bulls|taureaux|toros
torre delle perle|Pearl Tower|tour de la Perle|torre de la Perla
torre di Tandil|Tower of Tandil|tour de Tandil|torre de Tandil
torri|towers|tours|torres
torri gemelle|twin towers|tours jumelles|torres gemelas
tozzo|stocky|trapu|rechoncho
traghetto|ferry|ferry|ferri
tram 28|tram 28|tramway 28|tranvía 28
tranquilla|quiet|tranquille|tranquila
trapianto di capelli|hair transplant|greffe de cheveux|trasplante de pelo
trasporti gratuiti|free transport|transports gratuits|transporte gratuito
trattato|treaty|traité|tratado
trave|balance beam|poutre|barra de equilibrio
traversa|crossbar|barre transversale|larguero
traversa di Berlino|crossbar in Berlin|transversale de Berlin|larguero de Berlín
tre Champions|three Champions Leagues|trois Ligues des champions|tres Champions
tre Mondiali|three World Cups|trois Coupes du monde|tres Mundiales
tre Palloni d'oro|three Ballons d'Or|trois Ballons d'or|tres Balones de Oro
tre Parigi|three French Opens|trois Roland-Garros|tres Roland Garros
tre Slam|three Slams|trois Grands Chelems|tres Grand Slams
tre capitali|three capitals|trois capitales|tres capitales
tre dita|outside-of-the-boot|extérieur|tres dedos
tre finali|three finals|trois finales|tres finales
tre giorni|three days|trois jours|tres días
tre nomi|three names|trois noms|tres nombres
tre ori|three golds|trois médailles d'or|tres oros
tre ponti|triple bridge|trois ponts|tres puentes
tre sagge|three wise monkeys|singes de la sagesse|tres sabios
tre volte MVP|three-time MVP|triple MVP|tres veces MVP
tredici gol|thirteen goals|treize buts|trece goles
treni|trains|trains|trenes
treno veloce|high-speed train|train à grande vitesse|tren bala
trentanove anni|thirty-nine years old|trente-neuf ans|treinta y nueve años
trespolo|perch|perchoir|percha
trifoglio|clover|trèfle|trébol
triplete|treble|triplé historique|triplete
tripletta in finale|hat-trick in the final|triplé en finale|triplete en la final
triplo venti|treble twenty|triple vingt|triple veinte
triste|sad|triste|triste
trofeo rotto|broken trophy|trophée cassé|trofeo roto
trofeo rubato|stolen trophy|trophée volé|trofeo robado
tuffi|diving|plongeon acrobatique|saltos de trampolín
tuffo|dive|plongeon|zambullida
tulipano|tulip|tulipe|tulipán
tutte le coppe|every trophy|toutes les coupes|todas las copas
tutti e tre i Giri|all three Grand Tours|les trois grands tours|las tres grandes vueltas
tutto sbagliato|it's all wrong|tout est à refaire|todo mal
uccellino|little bird|petit oiseau|pajarito
ultima frazione|anchor leg|dernière relayeuse|última posta
ultima inglese|last English champion|dernière Anglaise|última inglesa
ultima nera|final black|dernière noire|última negra
ultimo punto|winning point|dernier point|último punto
umile|humble|humble|humilde
una gobba|one hump|une bosse|una joroba
una zampa|one leg|une patte|una pata
undici contro undici|eleven versus eleven|onze contre onze|once contra once
undici medaglie|eleven medals|onze médailles|once medallas
unicorno gonfiabile|inflatable unicorn|licorne gonflable|unicornio inflable
uovo verde|green egg|œuf vert|huevo verde
uragano|hurricane|ouragan|huracán
vedova nera|black widow|veuve noire|viuda negra
veline|showgirls|danseuses télé|azafatas de televisión
veloce|fast|rapide|rápido
velocissimo|super fast|très rapide|rapidísimo
velodromo|velodrome|vélodrome|velódromo
venditore ambulante|street vendor|vendeur à la sauvette|vendedor ambulante
venti|twenty|vingt|veinte
venti Slam|twenty Slams|vingt Grands Chelems|veinte Grand Slams
ventidue anni|twenty-two years|vingt-deux ans|veintidós años
ventisei anni|twenty-six years|vingt-six ans|veintiséis años
veronica|roulette turn|roulette|ruleta
vestiti strani|odd outfits|tenues étranges|ropa estrafalaria
vestito nero|black suit|costume noir|traje negro
via di Roma|street in Rome|rue de Rome|calle de Roma
viaggiatore|carrier|voyageur|mensajera
vicino a Vienna|near Vienna|près de Vienne|cerca de Viena
videogiochi|video games|jeux vidéo|videojuegos
violetto|violet|violet|morado
visione di gioco|vision|vision du jeu|visión de juego
viso da bambino|baby face|visage d'enfant|cara de niño
vita notturna|nightlife|vie nocturne|vida nocturna
vita stretta|tiny waist|taille de guêpe|cintura estrecha
vivaio|youth academy|centre de formation|cantera
volano|shuttlecock|volant de badminton|volante de bádminton
volata|bunch sprint|sprint massif|esprint
volo a Valencia|flying car in Valencia|envol à Valence|vuelo en Valencia
volée|volley|volée|volea
volée 1988|1988 volley|volée 1988|volea de 1988
vomito|vomit|vomi|vómito
zampa palmata|webbed foot|patte palmée|pata palmeada
zanne|tusks|défenses|colmillos
zar|tsar|tsar|zar
zebra|zebra|zèbre|cebra
zero Slam|no Slams|zéro Grand Chelem|cero Grand Slams
zero rossi|no red cards|zéro carton rouge|cero rojas
zero trofei|no trophies|zéro trophée|cero títulos
Afrodite|Aphrodite|Aphrodite|Afrodita
Alessandro Magno|Alexander the Great|Alexandre le Grand|Alejandro Magno
Alla ricerca di Nemo|Finding Nemo|Le Monde de Nemo|Buscando a Nemo
Albania|Albania|Albanie|Albania
Algeria|Algeria|Algérie|Argelia
Alpi|Alps|Alpes|Alpes
Alsazia|Alsace|Alsace|Alsacia
Alto Adige|South Tyrol|Haut-Adige|Alto Adigio
Africa|Africa|Afrique|África
America|America|Amérique|América
Ande|Andes|Andes|Andes
Andalusia|Andalusia|Andalousie|Andalucía
Antartide|Antarctica|Antarctique|Antártida
Anubi|Anubis|Anubis|Anubis
Arabia|Arabia|Arabie|Arabia
Aristogatti|The Aristocats|Les Aristochats|Los Aristogatos
Asia|Asia|Asie|Asia
Asturie|Asturias|Asturies|Asturias
Atene 2004|Athens 2004|Athènes 2004|Atenas 2004
Atene 2007|Athens 2007|Athènes 2007|Atenas 2007
Aquila di Toledo|Eagle of Toledo|Aigle de Tolède|Águila de Toledo
Ali contro Frazier|Ali vs Frazier|Ali contre Frazier|Ali contra Frazier
Australia|Australia|Australie|Australia
Austria|Austria|Autriche|Austria
Aztechi|Aztecs|Aztèques|aztecas
Bahrein|Bahrain|Bahreïn|Baréin
Balcani|Balkans|Balkans|Balcanes
Baleari|Balearics|Baléares|Baleares
Ballando con le stelle|Strictly Come Dancing|Danse avec les stars|Mira quién baila
Ballando|Strictly Come Dancing|Danse avec les stars|Mira quién baila
Baltico|Baltic|Baltique|Báltico
Baltimora|Baltimore|Baltimore|Baltimore
Baviera|Bavaria|Bavière|Baviera
Barcellona 1992|Barcelona 1992|Barcelone 1992|Barcelona 1992
Barcellona 8-2|8-2 against Barcelona|8-2 contre Barcelone|8-2 al Barcelona
Baschi|Basque Country|Pays basque|País Vasco
Berlino 2006|Berlin 2006|Berlin 2006|Berlín 2006
Betty la fea|Ugly Betty|Ugly Betty|Betty la fea
Bianca e Bernie|The Rescuers|Bernard et Bianca|Los rescatadores
Bielorussia|Belarus|Biélorussie|Bielorrusia
Bolzano|Bolzano|Bolzano|Bolzano
Borgogna|Burgundy|Bourgogne|Borgoña
Bosforo|Bosphorus|Bosphore|Bósforo
Bosnia|Bosnia|Bosnie|Bosnia
Brasile 2014|Brazil 2014|Brésil 2014|Brasil 2014
Brasile 3-2|3-2 against Brazil|3-2 contre le Brésil|3-2 a Brasil
Bretagna|Brittany|Bretagne|Bretaña
Bulgaria|Bulgaria|Bulgarie|Bulgaria
Camerun|Cameroon|Cameroun|Camerún
Campidoglio|Capitoline Hill|Capitole|Capitolio
Canarie|Canary Islands|Canaries|Canarias
Cannibale|the Cannibal|le Cannibale|el Caníbal
Cartagine|Carthage|Carthage|Cartago
Catalogna|Catalonia|Catalogne|Cataluña
Champions League|Champions League|Ligue des champions|Champions League
Cip e Ciop|Chip 'n' Dale|Tic et Tac|Chip y Chop
Cile|Chile|Chili|Chile
Cipro|Cyprus|Chypre|Chipre
Città Proibita|Forbidden City|Cité interdite|Ciudad Prohibita
Città del Messico|Mexico City|Mexico|Ciudad de México
Colombia|Colombia|Colombie|Colombia
Coppa Davis|Davis Cup|Coupe Davis|Copa Davis
Coppa Davis 1976|Davis Cup 1976|Coupe Davis 1976|Copa Davis 1976
Coppa Italia|Italian Cup|Coupe d'Italie|Copa de Italia
Coppa UEFA|UEFA Cup|Coupe UEFA|Copa de la UEFA
Coppa d'Africa|Africa Cup of Nations|Coupe d'Afrique|Copa África
Coppa del Mondo|World Cup title|Coupe du monde de ski|Copa del Mundo
Coppa del Mondo 1997|1997 World Cup|Coupe du monde 1997|Copa del Mundo 1997
Coppa del Mondo 2021|2021 World Cup|Coupe du monde 2021|Copa del Mundo 2021
Corea 2002|Korea 2002|Corée 2002|Corea 2002
Corea del Sud|South Korea|Corée du Sud|Corea del Sur
Corte di giustizia|Court of Justice|Cour de justice|Tribunal de Justicia
Costa Azzurra|French Riviera|Côte d'Azur|Costa Azul
Costa d'Avorio|Ivory Coast|Côte d'Ivoire|Costa de Marfil
Costantinopoli|Constantinople|Constantinople|Constantinopla
Cremlino|Kremlin|Kremlin|Kremlin
Cristo Redentore|Christ the Redeemer|Christ rédempteur|Cristo Redentor
Croazia|Croatia|Croatie|Croacia
Dama Bianca|White Lady|Dame blanche|Dama Blanca
Danimarca|Denmark|Danemark|Dinamarca
Danubio|Danube|Danube|Danubio
Dea|the Goddess|la Déesse|la Diosa
Diavoli Rossi|Red Devils|Diables Rouges|Diablos Rojos
Divin Codino|Divine Ponytail|Divine queue de cheval|Divina Coleta
Emirati|Emirates|Émirats|Emiratos
Etiopia|Ethiopia|Éthiopie|Etiopía
Estonia|Estonia|Estonie|Estonia
Est|East|Est|Este
Europa occidentale|Western Europe|Europe occidentale|Europa occidental
Europeo 2007|Euro 2007|Euro 2007|Europeo 2007
Europeo 2021|Euro 2021|Euro 2021|Europeo 2021
Fenomeno|the Phenomenon|il Fenomeno|el Fenómeno
Filippine|Philippines|Philippines|Filipinas
Finlandia|Finland|Finlande|Finlandia
Fiore|Flower from Bambi|Fleur de Bambi|Flor de Bambi
Francesco Ferdinando|Franz Ferdinand|François-Ferdinand|Francisco Fernando
Francia 1997|France 1997|France 1997|Francia 1997
Freccia del Sud|Arrow of the South|Flèche du Sud|Flecha del Sur
Fuga per la vittoria|Escape to Victory|À nous la victoire|Evasión o victoria
Furia Ceca|Czech Cannon|Fusée tchèque|Furia Checa
Furie Rosse|La Roja|La Roja|La Roja
Galles|Wales|pays de Galles|Gales
Garonna|Garonne|Garonne|Garona
Germania 2006|Germany 2006|Allemagne 2006|Alemania 2006
Germania 2010|Germany 2010|Allemagne 2010|Alemania 2010
Giamaica|Jamaica|Jamaïque|Jamaica
Giappone 2002|Japan 2002|Japon 2002|Japón 2002
Giava|Java|Java|Java
Golfo Persico|Persian Gulf|golfe Persique|golfo Pérsico
Gorgone|Gorgon|Gorgone|Gorgona
Gran Bretagna|Great Britain|Grande-Bretagne|Gran Bretaña
Grande Muraglia|Great Wall|Grande Muraille|Gran Muralla
Guadalupa|Guadeloupe|Guadeloupe|Guadalupe
Guerra del Golfo|Gulf War|guerre du Golfe|guerra del Golfo
Guyana|French Guiana|Guyane|Guayana Francesa
Il pianista|The Pianist|Le Pianiste|El pianista
Illusionista|Illusionist|Illusionniste|Ilusionista
India|India|Inde|India
Indonesia|Indonesia|Indonésie|Indonesia
Irlanda del Nord|Northern Ireland|Irlande du Nord|Irlanda del Norte
Isola di Pasqua|Easter Island|île de Pâques|Isla de Pascua
Isole Vergini|Virgin Islands|îles Vierges|Islas Vírgenes
Italia 1990|Italy 1990|Italie 1990|Italia 1990
Jugoslavia|Yugoslavia|Yougoslavie|Yugoslavia
L invertita|backwards L|L à l'envers|L al revés
L'era glaciale|Ice Age|L'Âge de glace|Ice Age
La mia Africa|Out of Africa|Out of Africa|Memorias de África
Lanterna|lighthouse of Genoa|phare de Gênes|faro de Génova
Lapponia|Lapland|Laponie|Laponia
Leone|Lion|Lion|León
Lettonia|Latvia|Lettonie|Letonia
Libro della giungla|The Jungle Book|Le Livre de la jungle|El libro de la selva
Liegi|Liège|Liège|Lieja
Lituania|Lithuania|Lituanie|Lituania
Lombardia|Lombardy|Lombardie|Lombardía
Londra 2012|London 2012|Londres 2012|Londres 2012
Londra 2017|London 2017|Londres 2017|Londres 2017
Macedonia|Macedonia|Macédoine|Macedonia
Maiorca|Mallorca|Majorque|Mallorca
Malesia|Malaysia|Malaisie|Malasia
Manchester United eliminato|knocking out Manchester United|Manchester United éliminé|eliminar al Manchester United
Marocco|Morocco|Maroc|Marruecos
Mediterraneo|Mediterranean|Méditerranée|Mediterráneo
Messico 1970|Mexico 1970|Mexique 1970|México 1970
Messico 1986|Mexico 1986|Mexique 1986|México 1986
Minerva|Minerva|Minerve|Minerva
Minorca|Menorca|Minorque|Menorca
Miss Universo|Miss Universe|Miss Univers|Miss Universo
Mister Secolo|Player of the Century|joueur du siècle|jugador del siglo
Mitteleuropa|Central Europe|Europe centrale|Europa Central
Moldava|Vltava|Vltava|Moldava
Monaco 1958|Munich 1958|Munich 1958|Múnich 1958
Monaco 2012|Munich 2012|Munich 2012|Múnich 2012
Mondiale 1990|1990 World Championship|Mondial 1990|Mundial 1990
Mondiale 2003|2003 World Cup|Coupe du monde 2003|Mundial 2003
Mondiale 2018|2018 World Championship|Mondial 2018|Mundial 2018
Mondiale 2019|2019 World Cup|Mondial 2019|Mundial 2019
Mondiale 2022|2022 World Championship|Mondial 2022|Mundial 2022
Mondiali 2022|2022 World Cup|Coupe du monde 2022|Mundial 2022
Montecarlo|Monte Carlo|Monte-Carlo|Montecarlo
Mosca 1980|Moscow 1980|Moscou 1980|Moscú 1980
Mosca 2008|Moscow 2008|Moscou 2008|Moscú 2008
Mosca|Moscow|Moscou|Moscú
Mostra del cinema|film festival|Mostra de cinéma|festival de cine
Montenegro|Montenegro|Monténégro|Montenegro
Navarra|Navarre|Navarre|Navarra
Nobel per la pace|Nobel Peace Prize|prix Nobel de la paix|Nobel de la Paz
Nord-Est|north-east Italy|nord-est de l'Italie|noreste de Italia
Nordamerica|North America|Amérique du Nord|Norteamérica
Normandia|Normandy|Normandie|Normandía
Nuova Zelanda|New Zealand|Nouvelle-Zélande|Nueva Zelanda
Oceania|Oceania|Océanie|Oceanía
Olimpiadi 1984|1984 Olympics|JO 1984|Juegos de 1984
Olimpiadi 1988|1988 Olympics|JO 1988|Juegos de 1988
Olimpiadi 1992|1992 Olympics|JO 1992|Juegos de 1992
Olimpiadi 2000|2000 Olympics|JO 2000|Juegos de 2000
Olimpiadi 2004|2004 Olympics|JO 2004|Juegos de 2004
Olimpiadi 2016|2016 Olympics|JO 2016|Juegos de 2016
Olimpico|Stadio Olimpico|stade olympique de Rome|Olímpico de Roma
Palazzo del Parlamento|Palace of the Parliament|palais du Parlement|Palacio del Parlamento
Pallone d'oro|Ballon d'Or|Ballon d'or|Balón de Oro
Pallone d'oro sfiorato|nearly won the Ballon d'Or|Ballon d'or manqué|Balón de Oro rozado
Pallone d'oro 1958|Ballon d'Or 1958|Ballon d'or 1958|Balón de Oro 1958
Pallone d'oro 1982|Ballon d'Or 1982|Ballon d'or 1982|Balón de Oro 1982
Pallone d'oro 1991|Ballon d'Or 1991|Ballon d'or 1991|Balón de Oro 1991
Pallone d'oro 1999|Ballon d'Or 1999|Ballon d'or 1999|Balón de Oro 1999
Pallone d'oro 2000|Ballon d'Or 2000|Ballon d'or 2000|Balón de Oro 2000
Pallone d'oro 2001|Ballon d'Or 2001|Ballon d'or 2001|Balón de Oro 2001
Pallone d'oro 2003|Ballon d'Or 2003|Ballon d'or 2003|Balón de Oro 2003
Pallone d'oro 2004|Ballon d'Or 2004|Ballon d'or 2004|Balón de Oro 2004
Pallone d'oro 2006|Ballon d'Or 2006|Ballon d'or 2006|Balón de Oro 2006
Pallone d'oro 2007|Ballon d'Or 2007|Ballon d'or 2007|Balón de Oro 2007
Pallone d'oro 2018|Ballon d'Or 2018|Ballon d'or 2018|Balón de Oro 2018
Pallone d'oro 2022|Ballon d'Or 2022|Ballon d'or 2022|Balón de Oro 2022
Pallone d'oro 2024|Ballon d'Or 2024|Ballon d'or 2024|Balón de Oro 2024
Pallone d'oro 2025|Ballon d'Or 2025|Ballon d'or 2025|Balón de Oro 2025
Parco dei Principi|Parc des Princes|Parc des Princes|Parque de los Príncipes
Parigi 2003|Paris 2003|Paris 2003|París 2003
Parigi 2006|Paris 2006|Paris 2006|París 2006
Parigi 2016|Paris 2016|Paris 2016|París 2016
Parigi 2018|Paris 2018|Paris 2018|París 2018
Parigi 2024|Paris 2024|Paris 2024|París 2024
Parlamento europeo|European Parliament|Parlement européen|Parlamento Europeo
Partenone|Parthenon|Parthénon|Partenón
Patrick|Patrick Star|Patrick l'étoile de mer|Patricio Estrella
Pechino 2008|Beijing 2008|Pékin 2008|Pekín 2008
Pentagono|Pentagon|Pentagone|Pentágono
Perù|Peru|Pérou|Perú
Pippo|Goofy|Dingo|Goofy
Pirata|the Pirate|le Pirate|el Pirata
Pirenei|Pyrenees|Pyrénées|Pirineos
Polonia|Poland|Pologne|Polonia
Polonia 2022|Poland 2022|Pologne 2022|Polonia 2022
Portogallo|Portugal|Portugal|Portugal
Poseidone|Poseidon|Poséidon|Poseidón
Principato|the Principality|Principauté|el Principado
Ramadan|Ramadan|ramadan|Ramadán
Re Julien|King Julien|roi Julien|rey Julien
Re Leone|the Lion King|Roi lion|Rey León
Re Luigi|King Louie|roi Louie|rey Louie
Re Magi|Three Wise Men|Rois mages|Reyes Magos
Repubblica Ceca|Czech Republic|Tchéquie|República Checa
Resistenza|the Resistance|Résistance|Resistencia
Ringraziamento|Thanksgiving|Thanksgiving|Acción de Gracias
Romania|Romania|Roumanie|Rumanía
Russia 2018|Russia 2018|Russie 2018|Rusia 2018
Rodano|Rhône|Rhône|Ródano
San Patrizio|Saint Patrick|saint Patrick|san Patricio
San Basilio|Saint Basil's|Saint-Basile|San Basilio
Santa Sofia|Hagia Sophia|Sainte-Sophie|Santa Sofía
Sardegna|Sardinia|Sardaigne|Cerdeña
Sassonia|Saxony|Saxe|Sajonia
Scandinavia|Scandinavia|Scandinavie|Escandinavia
Scarpa d'oro|Golden Boot|Soulier d'or|Bota de Oro
Serbia|Serbia|Serbie|Serbia
Sfinge|Sphinx|Sphinx|Esfinge
Silvia|Silvia|Silvia|Silvia
Slovacchia|Slovakia|Slovaquie|Eslovaquia
Slovenia|Slovenia|Slovénie|Eslovenia
Spagna 1982|Spain 1982|Espagne 1982|España 1982
Squalo|the Shark|le Requin|el Tiburón
Star Wars|Star Wars|Star Wars|Star Wars
Stati Uniti|United States|États-Unis|Estados Unidos
Statua della Libertà|Statue of Liberty|statue de la Liberté|estatua de la Libertad
Stella Rossa|Red Star|Étoile rouge|Estrella Roja
Sudafrica|South Africa|Afrique du Sud|Sudáfrica
Sudafrica 2010|South Africa 2010|Afrique du Sud 2010|Sudáfrica 2010
Sudamerica|South America|Amérique du Sud|Sudamérica
Svezia 1958|Sweden 1958|Suède 1958|Suecia 1958
Tamigi|Thames|Tamise|Támesis
Tartaruga Ninja|Ninja Turtle|Tortue Ninja|Tortuga Ninja
Tassorosso|Hufflepuff|Poufsouffle|Hufflepuff
Tasso|the Badger|le Blaireau|el Tejón
Thailandia|Thailand|Thaïlande|Tailandia
Tolone|Toulon|Toulon|Tolón
Tolosa|Toulouse|Toulouse|Toulouse
Topo Gigio|Topo Gigio|Topo Gigio|Topo Gigio
Toro|the Bull|le Taureau|el Toro
Toro Seduto|Sitting Bull|Sitting Bull|Toro Sentado
Tunisia|Tunisia|Tunisie|Túnez
Turchia|Turkey|Turquie|Turquía
Una famiglia vincente|King Richard|La Méthode Williams|El método Williams
Una notte da leoni|The Hangover|Very Bad Trip|Resacón en Las Vegas
Una notte da leoni 2|The Hangover 2|Very Bad Trip 2|Resacón 2
Ungheria|Hungary|Hongrie|Hungría
Unione Africana|African Union|Union africaine|Unión Africana
Unione Europea|European Union|Union européenne|Unión Europea
Unione Sovietica|Soviet Union|Union soviétique|Unión Soviética
Uomo Ragno|Spider-Man|Spider-Man|Spider-Man
Vacanze romane|Roman Holiday|Vacances romaines|Vacaciones en Roma
Valle d'Aosta|Aosta Valley|Vallée d'Aoste|Valle de Aosta
Vecchia Signora|Old Lady|Vieille Dame|Vieja Señora
Vienna 2008|Vienna 2008|Vienne 2008|Viena 2008
Vistola|Vistula|Vistule|Vístula
Vosgi|Vosges|Vosges|Vosgos
Willy|Wile E. Coyote|Vil Coyote|Wile E. Coyote
Zootropolis|Zootopia|Zootopie|Zootrópolis
Čajkovskij|Tchaikovsky|Tchaïkovski|Chaikovski
Čechov|Chekhov|Tchekhov|Chéjov
prateria|prairie|prairie|pradera
ricamo|embroidery|broderie|bordado
foto di gruppo|group photo|photo de groupe|foto de grupo
furto|theft|larcin|hurto
ghiaia|gravel|gravier|grava
rene|kidney|rein|riñón
barbabietola|beetroot|betterave|remolacha
corso|evening class|cours du soir|curso
dodici mesi|twelve months|douze mois|doce meses
anguilla|eel|anguille|anguila
arrivo|arrival|arrivée|llegada
Giocattolo|toy|jouet|juguete
treccia|braid|tresse|trenza
identità|identity|identité|identidad
Sud|the South|le Sud|el Sur
Nord|the North|le Nord|el Norte
`
};

/* ------------------------------------------------------------------ motore */

var LANGS = ['it', 'en', 'fr', 'es'];
var CATEGORIES = ['football', 'cities', 'animals', 'sports', 'nouns'];

/* Un indizio usato non torna finché la stessa parola non è uscita altre volte:
   dopo l'apparizione n, può ricomparire solo dalla n+5 in poi. */
var HINT_COOLDOWN = 4;

var BANK = (function () {
  var dict = {}, itOnly = {}, words = [];
  function list(s, sep) { return s.split(sep).map(function (x) { return x.trim(); }).filter(Boolean); }
  function lines(s) { return list(s, '\n'); }

  lines(RAW.dict).forEach(function (l) {
    if (l[0] === '=') return;
    if (l[0] === '!') { list(l.slice(1), ';').forEach(function (x) { itOnly[x] = true; }); return; }
    var k = list(l, '|');
    dict[k[0]] = k;
  });

  function add(cat, pool, labels, hints) {
    if (labels.length === 1) labels = [labels[0], labels[0], labels[0], labels[0]];
    words.push({ cat: cat, pool: pool, labels: labels, hints: hints });
  }

  var theme = [], byNoun = {};
  lines(RAW.nouns).forEach(function (l) {
    if (l[0] === '*') { theme = list(l.slice(1), ','); return; }
    var i = l.indexOf(':');
    add('nouns', 'base', list(l.slice(0, i), '|'), list(l.slice(i + 1), ',').concat(theme));
    var w = words[words.length - 1];
    byNoun[w.labels[0]] = w;
    if (!dict[w.labels[0]]) dict[w.labels[0]] = w.labels;
  });
  /* i nomi comuni si richiamano a vicenda: se "tetto" è indizio di "casa",
     anche "casa" lo diventa di "tetto" */
  var own = {};
  Object.keys(byNoun).forEach(function (k) { own[k] = byNoun[k].hints.slice(0, 8); });
  Object.keys(own).forEach(function (k) {
    own[k].forEach(function (h) { if (byNoun[h] && byNoun[h].hints.indexOf(k) < 0) byNoun[h].hints.push(k); });
  });

  ['animals', 'cities', 'football', 'sports'].forEach(function (cat) {
    var packs = {}, pool = 'base', rows = lines(RAW[cat]);
    rows.forEach(function (l) {
      if (l[0] === '@') { var i = l.indexOf(':'); packs[l.slice(1, i).trim()] = list(l.slice(i + 1), ','); }
    });
    rows.forEach(function (l) {
      if (l[0] === '@') return;
      if (l[0] === '#') { pool = l.slice(1).trim(); return; }
      var i = l.indexOf(':'), head = list(l.slice(0, i), ' @');
      var hints = list(l.slice(i + 1), ',');
      head.slice(1).forEach(function (p) { hints = hints.concat(packs[p] || []); });
      add(cat, pool, list(head[0], '|'), hints);
      var w = words[words.length - 1];
      if (!dict[w.labels[0]]) dict[w.labels[0]] = w.labels;
    });
  });
  return { dict: dict, itOnly: itOnly, words: words };
})();

function norm(s) {
  return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
}

/* toglie le note fra parentesi e mette la maiuscola iniziale */
function display(s) {
  s = s.replace(/\s*\([^)]*\)/g, '');
  return /^[^A-Z]+(\s|$)/.test(s) ? s.charAt(0).toUpperCase() + s.slice(1) : s;
}

function langIndex(lang) { var i = LANGS.indexOf(lang); return i < 0 ? 1 : i; }
function wordLabel(labels, lang) { return display(labels[langIndex(lang)]); }
function hintLabel(id, lang) { var d = BANK.dict[id]; return display(d ? d[langIndex(lang)] : id); }
function langObject(fn) { var o = {}; LANGS.forEach(function (l) { o[l] = fn(l); }); return o; }

/* vero se l'indizio svelerebbe la parola ("Milano" per "Milan") */
function givesAway(word, hint) {
  var w = norm(word), h = norm(hint);
  if (!h || w === h) return true;
  var ws = w.split(' '), hs = h.split(' ');
  return hs.some(function (a) {
    return ws.some(function (b) {
      if (a === b) return a.length > 3 || (ws.length === 1 && hs.length === 1);
      var s = a.length < b.length ? a : b, l = s === a ? b : a;
      return s.length >= 4 && l.indexOf(s) === 0;
    });
  });
}

/* indizi utilizzabili per una parola in una lingua */
function hintsFor(word, lang) {
  var seen = {}, label = word.labels[langIndex(lang)];
  return word.hints.filter(function (id) {
    if (lang !== 'it' && BANK.itOnly[id]) return false;
    var text = hintLabel(id, lang), n = norm(text) || text;
    if (seen[n] || givesAway(label, text)) return false;
    seen[n] = true;
    return true;
  });
}

function wordKey(w) { return norm(w.labels[1]).replace(/ /g, '_') || 'x'; }

var _pools = {};
function poolFor(cat, nation) {
  var id = cat + '/' + nation;
  if (_pools[id]) return _pools[id];
  var out = {};
  ['base', nation].forEach(function (p) {
    BANK.words.forEach(function (w) { if (w.cat === cat && w.pool === p) out[wordKey(w)] = w; });
  });
  return (_pools[id] = out);
}

function randomOf(a) { return a[Math.floor(Math.random() * a.length)]; }

/* pesca una parola evitando le ultime uscite nella stanza */
function pickWord(cat, nation, recent) {
  var pool = poolFor(CATEGORIES.indexOf(cat) < 0 ? 'animals' : cat, nation);
  var keys = Object.keys(pool), avoid = {};
  (recent || []).forEach(function (k) { avoid[k] = true; });
  var free = keys.filter(function (k) { return !avoid[cat + ':' + k]; });
  var key = randomOf(free.length ? free : keys);
  return { key: key, id: cat + ':' + key, word: pool[key] };
}

/* Sceglie un indizio per ogni impostore. "history" contiene gli indizi delle
   apparizioni precedenti di questa parola (la più recente in fondo).
   Se gli impostori sono tanti e gli indizi freschi finiscono, li condividono:
   la regola delle cinque apparizioni non si rompe mai. */
function pickClues(word, langs, history) {
  var blocked = {};
  (history || []).slice(-HINT_COOLDOWN).forEach(function (turn) { (turn || []).forEach(function (h) { blocked[h] = true; }); });
  /* quanti indizi diversi si possono dare in un giro senza restare a secco dopo */
  var room = Math.max(1, Math.min.apply(null, langs.map(function (l) {
    return Math.floor(hintsFor(word, l).length / (HINT_COOLDOWN + 1));
  })));
  var used = [];
  var clues = langs.map(function (lang) {
    var all = hintsFor(word, lang);
    var fresh = all.filter(function (h) { return !blocked[h]; });
    var unused = fresh.filter(function (h) { return used.indexOf(h) < 0; });
    var shared = fresh.filter(function (h) { return used.indexOf(h) >= 0; });
    var id = randomOf(used.length >= room && shared.length ? shared : unused.length ? unused : fresh.length ? fresh : all);
    if (used.indexOf(id) < 0) used.push(id);
    return id;
  });
  return { clues: clues, history: (history || []).concat([used]).slice(-HINT_COOLDOWN) };
}

if (typeof module !== 'undefined') {
  module.exports = { BANK: BANK, CATEGORIES: CATEGORIES, LANGS: LANGS, poolFor: poolFor, hintsFor: hintsFor, hintLabel: hintLabel,
    wordLabel: wordLabel, pickWord: pickWord, pickClues: pickClues, wordKey: wordKey, givesAway: givesAway };
}
