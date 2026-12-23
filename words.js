/* Cattivissimo Impostor: vocabolario e indizi.

   FORMATO (una parola per riga, si può modificare a mano)
     Nome: indizio, indizio, ... ~ indizi di riserva
                           Nome può essere "italiano|inglese|francese|spagnolo"
                           gli indizi dopo ~ escono solo quando gli altri sono finiti
     #it, #en, #fr, #es    parole usate solo con quella nazione
     dict                  traduzione degli indizi (italiano|inglese|francese|spagnolo)
                           un indizio assente da dict resta uguale in tutte le lingue
                           la riga ! elenca gli indizi mostrati solo a chi gioca in italiano
   Un buon indizio fa pensare a poche parole, non a tutta la categoria. */

var RAW = {
nouns: `
casa|house|maison|casa:tetto,mutuo,indirizzo,chiave,giardino,affitto,nido,proprietario,padrone,abitante,divorzio,porta,cancello,elicottero,finestra,debito,banca
porta|door|porte|puerta:maniglia,chiave,ingresso,serratura,campanello,legno,aprire,bussare,possibilità,corridoio,saluto,casa,cancello,finestra,cassetto,tetto,biglietto
finestra|window|fenêtre|ventana:vetro,tenda,panorama,luce,balcone,aria,persiana,spiffero,porta,tetto,lampadina,casa,muro~papa,vaso,pianta,pavimento
tetto|roof|toit|tejado:tegola,camino,pioggia,soffitta,antenna,gatto,neve,altezza,casa,elicottero,stivale,finestra,muro,scala,porta,pavimento,televisione
muro|wall|mur|pared:mattone,vernice,quadro,chiodo,cemento,confine,Berlino,graffiti,martello,pietra,frontiera,pianto,trapano,interruttore,calendario,muratore,tetto
pavimento|floor|sol|suelo:piastrella,tappeto,scopa,parquet,piede,marmo,lavare,polvere,superficie,bagno,muro,scala,aspirapolvere,statua,tetto,cucina,strega
scala|stairs|escalier|escalera:gradino,piano,salire,corrimano,ascensore,altezza,fatica,pompiere,successo,passo,sfortuna,cantina,palazzo,pavimento,cucina,appartamento,tetto
cucina|kitchen|cuisine|cocina:forno,pentola,cena,fornello,cuoco,odore,ricetta,frigorifero,madre,scala,bagno,torta,pavimento,camera~marmellata,pasta,zuppa
bagno|bathroom|salle de bain|baño:doccia,specchio,sapone,acqua,asciugamano,privacy,piastrella,rubinetto,spazzola,idraulico,carta igienica,trono,bilancia,pavimento,tenda,cucina,camera
camera|bedroom|chambre|dormitorio:letto,armadio,sonno,cuscino,notte,comodino,albergo,pigiama,sorella,fratello,bagno,salotto,mostro,sogno,materasso,lampada,sera
salotto|living room|salon|salón:divano,televisione,ospite,tappeto,relax,poltrona,camino,conversazione,camera,giardino,telecomando,bagno,balcone,cena,campanello~aspirapolvere,pavimento
giardino|garden|jardin|jardín:erba,fiore,siepe,altalena,albero,annaffiare,nano,cancello,frutta,casa,giardiniere,balcone,salotto,parco,camera,garage~vicino
balcone|balcony|balcon|balcón:ringhiera,vaso,panorama,Giulietta,piano,stendino,fiore,sigaretta,finestra,pianta,papa,giardino,garage,salotto,cantina~terra,accendino
garage|garage|garage|garaje:automobile,saracinesca,attrezzo,officina,bicicletta,olio,parcheggio,benzina,telecomando,meccanico,balcone,cantina,giardino,corridoio~ora,litigio,tosaerba
cantina|cellar|cave|sótano:vino,buio,umidità,botte,scala,topo,bottiglia,freddo,garage,corridoio,foresta pluviale,balcone,soffitto~messaggio,olio,collo,pompiere
corridoio|hallway|couloir|pasillo:porta,lungo,passaggio,albergo,scuola,ospedale,attesa,tappeto,cantina,soffitto,cappotto,garage,ascensore~lista,momento,semaforo,salotto
soffitto|ceiling|plafond|techo:lampadario,altezza,ragno,affresco,crepa,lampadina,ventilatore,bianco,corridoio,ascensore,schermo,caldo,cantina,appartamento~mosca,paura,filo
ascensore|elevator|ascenseur|ascensor:pulsante,piano,grattacielo,silenzio imbarazzante,condominio,claustrofobia,salire,specchio,appartamento,scala,palazzo,conversazione,maniglia,soffitto,interruttore,folla,corridoio
appartamento|apartment|appartement|apartamento:affitto,condominio,vicino,piano,coinquilino,ascensore,città,agenzia,palazzo,camino,scala,soffitto,cancello~casa,mese,stipendio,riscaldamento
camino|fireplace|cheminée|chimenea:fuoco,legna,cenere,Babbo Natale,fumo,inverno,calore,calza,salotto,tetto,poltrona,appartamento,cancello,coperta,ascia,ascensore,polvere
cancello|gate|portail|verja:ferro,ingresso,giardino,chiave,villa,telecomando,cane,recinto,porta,casa,camino,ricco,appartamento,biglietto~braccio,magnete,salute
tavolo|table|table|mesa:sedia,cena,tovaglia,quattro gambe,riunione,ping pong,ristorante,apparecchiare,superficie,puzzle,pugno,gamba,legno,scrivania,letto~ordine,cameriere
sedia|chair|chaise|silla:quattro gambe,schienale,sedersi,tavolo,ufficio,scuola,musica,dondolo,scrivania,letto,cassetto,divano~radio,festa,cuffie,armadio,tovaglia
letto|bed|lit|cama:sonno,cuscino,materasso,lenzuolo,sogno,pigrizia,notte,castello,camera,schiena,pigiama,lato,incubo,malattia,coperta,divano,fantasma
divano|sofa|canapé|sofá:televisione,cuscino,relax,pigrizia,coperta,telecomando,popcorn,salotto,fine settimana,famiglia,marito,serie,ospite,partita,letto,armadio,sedia
armadio|wardrobe|armoire|armario:vestito,gruccia,scheletro,anta,cassetto,ordine,naftalina,mostro,cosa,camera,divano,letto,specchio,giacca,morte,osso,buio
cassetto|drawer|tiroir|cajón:calzino,segreto,maniglia,scrivania,posata,sogno,disordine,ufficio,armadio,mutande,specchio,letto,porta,sedia,divano,lampada,caos
specchio|mirror|miroir|espejo:riflesso,vanità,Biancaneve,sfortuna,trucco,bagno,vampiro,vetro,faccia,spazzola,bellezza,rossetto,parrucchiere,ascensore,palestra,cassetto,lampada
lampada|lamp|lampe|lámpara:luce,genio,lampadina,buio,Aladino,comodino,interruttore,lettura,tappeto,specchio,invenzione,idea,elettricista,camera,cassetto,cuscino,libro
tappeto|carpet|tapis|alfombra:Persia,volare,polvere,Aladino,pavimento,rosso,aspirapolvere,yoga,corridoio,salotto,lampada,scopa,cuscino,robot,stress,specchio,coperta
cuscino|pillow|oreiller|almohada:piuma,sonno,battaglia,testa,letto,morbido,federa,divano,camera,sogno,materasso,coperta,tappeto,pigiama,cappello,lampada,uccello
coperta|blanket|couverture|manta:freddo,lana,letto,inverno,Linus,divano,picnic,calore,prato,rifugio,cuscino,materasso,cappotto,sciarpa,maglione,camino,ghiaccio
materasso|mattress|matelas|colchón:molla,sonno,schiena,soldi nascosti,letto,morbido,acaro,rimbalzare,cuscino,coperta,scrivania,camera,pigiama,polvere,palla,tenda~asciugamano
scrivania|desk|bureau|escritorio:computer,ufficio,compito,cassetto,penna,studio,sedia,capo,materasso,tenda,segretaria,azienda,biblioteca,tavolo,collega,coperta,quadro
tenda|curtain|rideau|cortina:finestra,teatro,luce,privacy,sipario,doccia,stoffa,gatto,bagno,scrivania,quadro,spettacolo,applauso,materasso,scaffale,sarto,tovaglia
quadro|painting|tableau|cuadro:pittore,museo,cornice,chiodo,Monna Lisa,asta,ladro,colore,muro,capolavoro,tenda,scaffale,bandiera,oggetto,scrivania,poltrona,pennello
scaffale|shelf|étagère|estante:libro,polvere,supermercato,ordine,biblioteca,mensola,Svezia,vite,bibliotecario,prodotto,commesso,quadro,poltrona,tenda,vaso,silenzio,cacciavite
poltrona|armchair|fauteuil|sillón:nonno,relax,lettura,velluto,camino,cinema,potere,massaggio,salotto,ministro,pubblico,dentista,scaffale,vaso,quadro,candela,libro
vaso|vase|vase|jarrón:fiore,ceramica,acqua,fragile,Cina,terra,balcone,regalo,pianta,poltrona,candela,riso,profumo,attenzione,scaffale,orologio,piatto
candela|candle|bougie|vela:cera,fiamma,compleanno,romantico,chiesa,blackout,torta,profumo,accendino,preghiera,anno,vasca,età,cena,luce,vaso,orologio
orologio|clock|horloge|reloj:ora,lancetta,Svizzera,ritardo,polso,sveglia,puntualità,pendolo,stazione,minuto,tempo,appuntamento,noia,candela,profumo,vaso~squillo
sveglia|alarm clock|réveil|despertador:mattina,suono,ritardo,odio,lunedì,sonno,rimandare,telefono,orologio,colazione,squillo,orecchio,domani,candela~nemico,stampante,tassa
frigorifero|fridge|réfrigérateur|frigorífico:freddo,latte,calamita,spuntino di notte,luce,yogurt,congelatore,avanzi,cucina,spesa,magnete,fame,forno,souvenir,spazzatura,lavatrice~doccia
forno|oven|four|horno:pizza,torta,calore,teglia,pane,arrosto,Hansel e Gretel,temperatura,panettiere,cucina,biscotto,farina,frigorifero,lavatrice,pollo,doccia,strega
lavatrice|washing machine|machine à laver|lavadora:calzino,detersivo,centrifuga,oblò,macchia,bianco,rumore,acqua,maglietta,doccia,forno,vasca,rubinetto,riso,cascata,frigorifero~buco
doccia|shower|douche|ducha:acqua,shampoo,cantare,vapore,mattina,Psycho,vetro,sudore,spazzolino,asciugamano,cascata,bagno,canzone,spazzola,idea,lavatrice,vasca
vasca|bathtub|baignoire|bañera:schiuma,paperella,acqua,relax,Archimede,tappo,rubinetto,candela,bolla,doccia,sapone,lavatrice,bottiglia,bagno,vite,matematica,penna
rubinetto|tap|robinet|grifo:goccia,acqua,idraulico,caldo,lavandino,spreco,perdita,bere,vasca,bagno,tubo,bicchiere,sapone,doccia,lavatrice,asciugamano~sole
sapone|soap|savon|jabón:schiuma,mano,pulito,Marsiglia,igiene,scivoloso,bolla,profumo,bagno,asciugamano,spazzolino,vasca,rubinetto,dentifricio,porto,gomma da masticare~doccia
asciugamano|towel|serviette|toalla:bagnato,spiaggia,doccia,mare,pugile,albergo,morbido,mano,bagno,borsone,sapone,spazzolino,guanto,pioggia,crema,secchio,vacanza
spazzolino|toothbrush|brosse à dents|cepillo de dientes:dente,dentista,dentifricio,setola,mattina,igiene,bicchiere,viaggio,doccia,valigia,sorriso,asciugamano,sapone,scopa,spazzola,bocca,bianco
dentifricio|toothpaste|dentifrice|pasta de dientes:menta,dente,tubetto,dentista,alito,bianco,sorriso,schiuma,spazzolino,gomma da masticare,scopa,sapone,bocca,crema,asciugamano,secchio~cipolla
scopa|broom|balai|escoba:strega,polvere,volare,Harry Potter,pavimento,Befana,setola,paletta,tappeto,spazzolino,dentifricio,secchio,magia,spazzatura,superficie,carbone,calzino
secchio|bucket|seau|cubo:acqua,sabbia,manico,pozzo,vernice,spiaggia,lavare,mungere,scopa,spazzatura,asciugamano,anguria,dentifricio,lampadina,muro,pennello,piatto
spazzatura|trash|poubelle|basura:puzza,riciclo,sacco,camion,topo,bidone,plastica,avanzi,secchio,lampadina,formaggio,pompiere,frigorifero,scopa,interruttore~bottiglia,righello
lampadina|light bulb|ampoule|bombilla:Edison,idea,luce,vetro,interruttore,filamento,buio,fumetto,lampada,invenzione,elettricista,pera,elettricità,soffitto,spazzatura,finestra,secchio
interruttore|light switch|interrupteur|interruptor:luce,dito,muro,buio,accendere,pulsante,elettricista,clic,lampadina,lampada,chiave,ascensore,cacciavite,spazzatura,ombrello~secchio,ferro da stiro
chiave|key|clé|llave:serratura,porta,portachiavi,ladro,automobile,segreto,mazzo,San Pietro,cancello,casa,albergo,tasca,interruttore,ombrello,souvenir,carta da gioco,lampadina
ombrello|umbrella|parapluie|paraguas:pioggia,vento,Mary Poppins,Londra,manico,dimenticare,cocktail,nuvola,chiave,ferro da stiro,aquilone,password,interruttore,aspirapolvere,ananas,barista~bambinaia
ferro da stiro|iron|fer à repasser|plancha:vapore,camicia,piega,calore,asse,bruciatura,Monopoli,vestito,ombrello,aspirapolvere,pantaloni,padella,chiave,pentola,doccia~albergo,gioco
aspirapolvere|vacuum cleaner|aspirateur|aspiradora:polvere,rumore,tappeto,sacchetto,gatto,robot,filo,briciola,ferro da stiro,pavimento,ragnatela,trapano,allergia,ombrello,macchina,futuro~salotto
piatto|plate|assiette|plato:ceramica,rompere,forchetta,Grecia,lavare,pasta,rotondo,porzione,servizio,tazza,bicchiere,pezzo,vaso,secchio,pavimento,conchiglia,pentola
bicchiere|glass|verre|vaso:vetro,acqua,brindisi,bere,sete,mezzo pieno,cristallo,bar,spazzolino,bottiglia,rubinetto,salute,piatto,tazza,deserto,doccia,cornetto
tazza|cup|tasse|taza:caffè,tè,manico,colazione,cappuccino,ufficio,ceramica,latte,servizio,piatto,bicchiere,bottiglia,biscotto,mattina,cornetto,panna,forchetta
bottiglia|bottle|bouteille|botella:vino,tappo,messaggio,mare,acqua,vetro,plastica,cantina,collo,olio,bicchiere,tazza,forchetta,vasca,doccia,coltello,penna
forchetta|fork|fourchette|tenedor:spaghetti,denti,posata,metallo,infilzare,Sirenetta,argento,tovagliolo,piatto,pasta,cucchiaio,pettine,bottiglia,coltello,tazza,sega,vassoio
coltello|knife|couteau|cuchillo:lama,tagliare,bistecca,affilato,delitto,macellaio,Svizzera,pane,carne,assassino,anguria,cuoco,forchetta,cucchiaio,mucca,bottiglia,pentola
cucchiaio|spoon|cuillère|cuchara:zuppa,Uri Geller,minestra,gelato,posata,zucchero,neonato,misura,budino,salsa,pentola,forchetta,coltello,righello,padella,mosca,cipolla
pentola|pot|casserole|olla:coperchio,pasta,arcobaleno,bollire,fornello,minestra,vapore,strega,cucina,marmellata,zuppa,cucchiaio,padella,barattolo,coltello,tovaglia,conchiglia
padella|frying pan|poêle|sartén:uovo,friggere,Rapunzel,olio,antiaderente,bruciatura,frittata,manico,cuoco,pentola,tovaglia,ferro da stiro,cucchiaio,tovagliolo~patata,patatina,spazzola
tovaglia|tablecloth|nappe|mantel:macchia,tavolo,quadretti,picnic,mago,stoffa,briciola,festa,ricamo,vino,domenica,tovagliolo,padella,alcol,quaderno,pentola,vassoio
tovagliolo|napkin|serviette de table|servilleta:bocca,macchia,carta,ginocchia,educazione,barba,piegare,cameriere,forchetta,vassoio,tovaglia,persona,padella,parola,labbra~ristorante,conto
vassoio|tray|plateau|bandeja:cameriere,colazione a letto,mensa,equilibrio,aperitivo,aereo,argento,maggiordomo,tovagliolo,tovaglia,povero,pranzo,forchetta,proiettile,assassino,ricco~ristorante
pane|bread|pain|pan:forno,farina,panettiere,crosta,briciola,lievito,Gesù,baguette,grano,burro,marmellata,panino,coltello,pasta,pizza,biscotto,gambero
pasta|pasta|pâtes|pasta:Italia,sugo,forchetta,pentola,carboidrato,al dente,Barilla,farina,piatto,conchiglia,pane,riso,pizza,macchia,pomodoro~marmellata,zuppa
riso|rice|riz|arroz:Cina,sushi,matrimonio,bacchette,risotto,Vercelli,mondina,chicco,bianco,acqua,India,pesce,pasta,pizza,vaso,tamburo,uva
pizza|pizza|pizza|pizza:Napoli,forno,mozzarella,cartone,sabato sera,rotondo,ananas,pomodoro,gruppo di amici,cerchio,farina,riso,carne,pane,scatola,pasta,pesce
carne|meat|viande|carne:macellaio,bistecca,griglia,vegetariano,proteina,sangue,mucca,coltello,pizza,pesce,verdura,latte,riso,pollo,carbone,salsiccia,muscolo
pesce|fish|poisson|pescado:mare,lisca,amo,venerdì,aprile,acquario,rete da pesca,sushi,limone,giornale,fiume,mercato,pescatore,riso,delfino,carne,pollo
pollo|chicken|poulet|pollo:arrosto,uovo,gallina,KFC,coscia,piuma,strada,patatina,petto,ala,pesce,fattoria,forno,hamburger,carne,latte,uccello
uovo|egg|œuf|huevo:gallina,Pasqua,frittata,guscio,tuorlo,Colombo,sodo,carbonara,pollo,padella,fattoria,dinosauro,nido,drago,latte,pepe,pesce
latte|milk|lait|leche:mucca,neonato,bianco,colazione,formaggio,calcio (minerale),gatto,cereali,panna,burro,tazza,baffi,biscotto,frigorifero,dente,uovo,sale
formaggio|cheese|fromage|queso:topo,Francia,latte,buco,puzza,mucca,grattugia,fotografia,odore,pezzo,pera,capra,pecora,luna,burro,spazzatura,calzino
burro|butter|beurre|mantequilla:pane,marmellata,grasso,panetto,Parigi,latte,cornetto,sciogliere,formaggio,olio,colazione,moda,sale,fragola,barattolo,hamburger,patatina
olio|oil|huile|aceite:oliva,insalata,friggere,macchia,frantoio,Grecia,motore,bottiglia,meccanico,padella,macchina,garage,girasole,sale,burro,cocktail,formaggio
sale|salt|sel|sal:mare,sfortuna,insalata,pressione,strada ghiacciata,pizzico,bianco,ferita,cuoco,patatina,sete,olio,pepe,farina,latte,specchio,burro
pepe|pepper|poivre|pimienta:starnuto,macinare,carbonara,spezia,nero,India,piccante,bistecca,sale,zucchero,mucca,uovo,olio,farina~tigre,riso,coltello
zucchero|sugar|sucre|azúcar:dolce,caffè,diabete,canna,velo,zolletta,carie,torta,formica,medicina,cucchiaio,farina,pepe,suora,panna,sale,insalata
farina|flour|farine|harina:mulino,pane,pizza,bianco,grano,polvere,torta,panettiere,sacco,pasta,zucchero,forno,insalata,panino,sale,campo,panna
insalata|salad|salade|ensalada:dieta,verde,olio,lattuga,pomodoro,Caesar,lumaca,contorno,sale,verdura,farina,zuppa,zucchero,panino,salsa,pizza~pepe
zuppa|soup|soupe|sopa:cucchiaio,calda,Andy Warhol,inverno,malattia,verdura,mosca,pentola,cipolla,minestra,insalata,panino,medico,farina,prosciutto,salute~salsa
panino|sandwich|sandwich|bocadillo:prosciutto,picnic,maionese,pausa,scuola,McDonald's,pane,autogrill,hamburger,pranzo,zuppa,farina,maiale,salsa,insalata,salsiccia,sigaretta
prosciutto|ham|jambon|jamón:Parma,maiale,melone,affettato,crudo,panino,Spagna,osso,salsiccia,cane,zuppa,patata,fango,hamburger,pranzo~insalata,patatina
salsiccia|sausage|saucisse|salchicha:maiale,griglia,Germania,senape,hot dog,polenta,sagra,cane,prosciutto,patata,tradizione,panino,patatina,fango,carbone,carne,campeggio
patata|potato|pomme de terre|patata:friggere,terra,purè,sbucciare,Belgio,America,gnocchi,tubero,polpo,sacco,patatina,salsiccia,hamburger,prosciutto,salsa~olio,padella
patatina|chip|chips|patata frita:sale,sacchetto,aperitivo,croccante,film,friggere,grasso,ketchup,hamburger,pollo,patata,salsa,salsiccia,burro~negozio,spesa,aspirapolvere
salsa|sauce|sauce|salsa:ketchup,pomodoro,maionese,scarpetta,macchia,barbecue,cucchiaio,kebab,gambero,hamburger,patatina,minestra,panino,patata,insalata,pizza~zuppa
hamburger|hamburger|hamburger|hamburguesa:McDonald's,ketchup,America,patatina,grasso,panino,mucca,ciccione,salsa,minestra,patata,pollo,spezia,burro,prosciutto,pranzo~pomodoro
minestra|broth|bouillon|caldo:cucchiaio,ospedale,nonna,inverno,verdura,calda,dado,influenza,pentola,zuppa,salsa,hamburger,spezia,budino,visita,maglione,aglio
spezia|spice|épice|especia:India,curry,Marco Polo,piccante,profumo,mercato,Dune,cannella,pepe,minestra,aglio,viaggio,hamburger~tigre,riso,mucca,salsa
aglio|garlic|ail|ajo:vampiro,alito,spicchio,bruschetta,puzza,peperoncino,pesto,cipolla,spezia,arancia,minestra,pianto,lacrima~gomma da masticare,dentifricio,hamburger,odore
frutta|fruit|fruit|fruta:albero,macedonia,succo,buccia,cesto,maturo,dessert,colore,colazione,giardino,banana,tropici,carrello,mercato,pera,scimmia,verdura
verdura|vegetable|légume|verdura:orto,minestra,bambino capriccioso,verde,vegetariano,contorno,contadino,fibra,salute,zuppa,insalata,frutta,mela,pera,campagna,carne,cucchiaio
mela|apple|pomme|manzana:Newton,Biancaneve,Eva,iPhone,Beatles,verme,medico,New York,salute,conoscenza,metà,cestino,paradiso,succo,verdura,pera,albero
pera|pear|poire|pera:formaggio,verde,albero,lampadina,Williams,succo,forma,autunno,frutta,foglia,arancia,mela,banana,verdura,ombra,nuvola~pesca
banana|banana|banane|plátano:scimmia,buccia,giallo,scivolare,potassio,Andy Warhol,tropici,Minions,frutta,pera,arancia,limone,ananas,mela,ghiaccio,fango~zuppa
arancia|orange|orange|naranja:Sicilia,succo,inverno,vitamina C,Olanda,spicchio,raffreddore,carnevale,anatra,pera,banana,limone,freddo,isola,bicicletta,aglio,fragola
limone|lemon|citron|limón:acido,giallo,tè,Sorrento,pesce,smorfia,tequila,Beyoncé,arancia,fragola,banana,pesca,stomaco,uva~foglia,biscotto,tazza
fragola|strawberry|fraise|fresa:rosso,panna,primavera,Wimbledon,gelato,bosco,Beatles,marmellata,limone,uva,ciliegia,torta,anguria,arancia,erba,tennis,burro
uva|grapes|raisin|uva:vino,vendemmia,grappolo,volpe,Capodanno,Bacco,settembre,chicco,fragola,ciliegia,autunno,scuola,riso,limone,pesca,intelligenza,principe
ciliegia|cherry|cerise|cereza:rosso,torta,Giappone,coppia,nocciolo,giugno,slot machine,albero,pesca,uva,fragola,anguria,pomodoro,noce,oliva~ballo,crisi
pesca|peach|pêche|melocotón:nocciolo,succo,velluto,emoji,tè,Georgia,Super Mario,guancia,ciliegia,anguria,limone,uva,ananas,oliva,sipario,poltrona~pera
anguria|watermelon|pastèque|sandía:rosso,seme,Ferragosto,fetta,acqua,pesante,Messico,verde,spiaggia,coltello,luglio,pesca,ananas,ciliegia,pomodoro,torta,caldo
ananas|pineapple|ananas|piña:pizza,Hawaii,SpongeBob,tropici,spina,giallo,cocktail,corona,pomodoro,anguria,banana,collana,rosa,pesca,carota,fantasia,quadrato
pomodoro|tomato|tomate|tomate:rosso,sugo,pizza,ketchup,insalata,Napoli,teatro,tecnica di studio,salsa,ananas,carota,anguria,ciliegia,sipario,cipolla,macchia,pasta
carota|carrot|carotte|zanahoria:coniglio,arancione,vista,pupazzo di neve,bastone,cavallo,Bugs Bunny,radice,zucca,pomodoro,cipolla,spazzola,nonno,ananas,quadrato,albero~aquila
cipolla|onion|oignon|cebolla:lacrima,strato,alito,soffritto,Shrek,Tropea,affettare,zuppa,aglio,pianto,carota,zucca,verde,pomodoro,fungo,mosca,cucchiaio
zucca|pumpkin|citrouille|calabaza:Halloween,Cenerentola,arancione,autunno,carrozza,Mantova,seme,tortelli,fungo,carota,cipolla,oliva~pera,foglia,anguria,girasole,inizio
fungo|mushroom|champignon|seta:bosco,velenoso,autunno,Super Mario,porcino,Puffi,cappello,pioggia,cestino,zucca,oliva,cipolla,fagiolo,villaggio,blu~fragola,cacciatore
oliva|olive|olive|aceituna:olio,Grecia,Martini,nocciolo,Ascoli,ramo,aperitivo,Popeye,cocktail,fungo,fagiolo,zucca,mais,ciliegia,pesca,braccio,marinaio
fagiolo|bean|haricot|judía:Jack,Messico,gas,Bud Spencer,chili,legume,Mr. Bean,barattolo,gigante,mais,oliva,fungo,noce,pugno,camion~accendino,tubo
mais|corn|maïs|maíz:popcorn,Messico,pannocchia,polenta,giallo,campo,spaventapasseri,gallina,fagiolo,noce,girasole,grano,oliva,rifugio,salsiccia~sedile,cinema
noce|walnut|noix|nuez:guscio,scoiattolo,schiaccianoci,cervello,Natale,albero,torta,inverno,mais,bosco,maglione,ciliegia,fagiolo,uovo,tartaruga~zombie,testa
torta|cake|gâteau|tarta:candela,compleanno,forno,panna,fetta,matrimonio,desiderio,ricetta,pezzo,metà,ciliegia,noce,forma,zucchero,farina,gelato,biscotto
gelato|ice cream|glace|helado:cono,estate,freddo,cioccolato,coppetta,Italia,sciogliere,fidanzato lasciato,gusto,panna,tristezza,felicità,fragola,lingua,cucchiaio,torta,ghiaccio
cioccolato|chocolate|chocolat|chocolate:cacao,Svizzera,Pasqua,Willy Wonka,San Valentino,nero,brufolo,Perugia,gelato,budino,biscotto,torta,caramella,biglietto,fabbrica,ragazzo,pelle
biscotto|cookie|biscuit|galleta:latte,nonna,Babbo Natale,briciola,scatola,forno,tè,mostro blu,barattolo,mostro,forma,cioccolato,caramella,marmellata,torta,pane,tazza
caramella|candy|bonbon|caramelo:Halloween,carie,carta,sconosciuto,gomma,dentista,Hansel e Gretel,tosse,bambino,miele,strega,biscotto,marmellata,dente,cioccolato,forno~zucchero
marmellata|jam|confiture|mermelada:pane,barattolo,fragola,burro,Paddington,crostata,appiccicoso,nonna,colazione,pentola,orso,miele,panna,cornetto,caramella,biscotto,colla
miele|honey|miel|miel:ape,orso,Winnie the Pooh,tosse,giallo,barattolo,luna,alveare,marmellata,caramella,panna,cornetto,budino~fiore,primavera,regina,bianco
panna|cream|crème|nata:fragola,montare,torta,bianco,caffè,tortellini,latte,spray,mucca,gelato,spruzzo,marmellata,miele,budino,biscotto,profumo,farina
budino|pudding|pudding|pudin:tremare,cucchiaio,cioccolato,vaniglia,ospedale,Inghilterra,stampo,morbido,panna,cornetto,minestra,terremoto,tè,forma,miele,Pasqua,gelato
cornetto|croissant|croissant|cruasán:Francia,burro,bar,cappuccino,luna,crema,mattina,sfoglia,colazione,marmellata,budino,miele,tazza,pelle,panna,incontro,bicchiere
acqua|water|eau|agua:mare,H2O,fiume,rubinetto,deserto,vita,ghiaccio,trasparente,vasca,bagno,borraccia,sete,bottiglia,anguria,cascata,vino,birra
vino|wine|vin|vino:uva,Francia,rosso,cantina,ubriaco,Bacco,sommelier,Gesù,bottiglia,alcol,qualità,barile,tovaglia,etichetta,macchia,birra,volpe
birra|beer|bière|cerveza:schiuma,Germania,luppolo,Homer Simpson,pub,ubriaco,Oktoberfest,partita,amicizia,barile,pancia,amico,vino,barista,caffè,alcol,acqua
caffè|coffee|café|café:mattina,tazza,Napoli,zucchero,George Clooney,insonnia,nero,Brasile,abitudine,colazione,giorno,macchina,conversazione,barista,panna,tè,birra
tè|tea|thé|té:Inghilterra,limone,Cina,bustina,cinque del pomeriggio,biscotto,Cappellaio Matto,tazza,pesca,foglia,caffè,succo,budino,giallo,birra,alcol,servizio
succo|juice|jus|zumo:arancia,cannuccia,frutta,colazione,vitamina,bambino,spremere,mela,pera,pesca,salute,tè,alcol,carrello,anatra,caffè,cocktail
alcol|alcohol|alcool|alcohol:ubriaco,discoteca,patente,vino,disinfettante,festa,vodka,proibizionismo,succo,cocktail,birra,tovaglia,tè,ghiaccio,cerotto,ferita~barista
cocktail|cocktail|cocktail|cóctel:James Bond,ombrello,aperitivo,shaker,ghiaccio,spiaggia,oliva,mojito,barista,ananas,alcol,olio,succo,colazione,spia,pistola,pioggia
ghiaccio|ice|glace|hielo:freddo,scivolare,pattino,Titanic,polo,inverno,pinguino,sciogliere,cocktail,superficie,età,acqua,sud,colazione,gelato,nord,cappotto
colazione|breakfast|petit déjeuner|desayuno:mattina,cornetto,caffè,cereali,Tiffany,albergo,latte,sveglia,tazza,succo,marmellata,frutta,ghiaccio,pranzo,burro,bar,abitudine
pranzo|lunch|déjeuner|almuerzo:mezzogiorno,domenica,nonna,mensa,pausa,tavola,panino,ufficio,famiglia,cena,colazione,ricetta,ghiaccio,fame,vassoio,povero,sigaretta
cena|dinner|dîner|cena:sera,ristorante,appuntamento,Leonardo da Vinci,candela,delitto,tavola,ospite,tavolo,conversazione,cucina,invito,pranzo,fame,tramonto,colazione,sete
fame|hunger|faim|hambre:stomaco,lupo,digiuno,brontolare,Africa,spuntino,frigorifero,povertà,pancia,sciopero,dieta,cena,sete,farfalla,pranzo,ricetta~diamante
sete|thirst|soif|sed:deserto,acqua,sale,estate,vampiro,sport,cammello,gola,bicchiere,salute,fame,ricetta,caldo,borraccia,mare,cena~urlo
ricetta|recipe|recette|receta:nonna,ingrediente,libro,medico,segreto,dose,farmacia,televisione,medicina,tradizione,metodo,farmacista,gusto,cucina,cuoco,sete,visita
testa|head|tête|cabeza:cappello,cervello,collo,ghigliottina,capelli,mal di testa,moneta,calcio (sport),cuscino,faccia,rivoluzione,scusa,occhio~strega,fungo,cuoco,sciarpa
faccia|face|visage|cara:trucco,sorriso,maschera,ruga,schiaffo,specchio,espressione,Facebook,testa,occhio,naso,teatro,attore,amicizia,amico~pennello,ragazza
occhio|eye|œil|ojo:lacrima,occhiali,vista,pirata,ciclope,blu,ciglia,Sauron,lente,faccia,naso,tristezza,torre,testa,bocca~aquila,carota
naso|nose|nez|nariz:Pinocchio,odore,raffreddore,fazzoletto,pagliaccio,Cleopatra,dito,starnuto,bugia,profumo,occhio,bocca,faccia,orecchio,serpente,regina~benzina
bocca|mouth|bouche|boca:bacio,dente,lingua,rossetto,parlare,Roma,dentista,Rolling Stones,labbra,tovagliolo,parola,naso,orecchio,spazzolino,dentifricio,sorriso,occhio
orecchio|ear|oreille|oreja:Van Gogh,suono,orecchino,Dumbo,elfo,cerume,cuffia,sordo,cuffie,conchiglia,bocca,dente,sveglia,bosco,naso,lingua~notte
dente|tooth|dent|diente:dentista,topolino,carie,vampiro,squalo,sorriso,dentifricio,latte,spazzolino,bocca,coccodrillo,radice,corona,orecchio,lingua,bianco,caramella
lingua|tongue|langue|lengua:Einstein,gelato,parlare,serpente,Rolling Stones,straniero,bacio,gusto,bocca,dizionario,dente,capelli,orecchio,barba,ambasciata,passaporto~flauto
capelli|hair|cheveux|pelo:parrucchiere,Rapunzel,shampoo,calvo,pettine,biondo,Sansone,forbici,spazzola,testa,radice,bambola,onda,vento,coda,lingua,barba
barba|beard|barbe|barba:rasoio,Babbo Natale,hipster,uomo,mento,Garibaldi,pirata,saggio,capra,padre,nano,tovagliolo,pennello,capelli,baffi,pantaloni,violino
baffi|mustache|moustache|bigote:Super Mario,gatto,Dalí,Freddie Mercury,latte,Hercule Poirot,poliziotto,Messico,barba,collo,dente,capelli,spalla,rapina,maschera~microfono,regina
collo|neck|cou|cuello:giraffa,vampiro,collana,cravatta,sciarpa,camicia,bottiglia,torcicollo,testa,medaglia,baffi,spalla,altezza,conchiglia,aria condizionata,barba,braccio
spalla|shoulder|épaule|hombro:zaino,pappagallo,piangere,nuoto,braccio,comico,alzata,massaggio,borsone,collo,farfalla,risata,baffi,mano,pirata,gabbia,crema
braccio|arm|bras|brazo:muscolo,abbraccio,tatuaggio,gomito,Popeye,vaccino,Venere di Milo,ferro,spalla,siringa,marinaio,mano,tosse,collo,dito,oliva,veterinario
mano|hand|main|mano:dito,guanto,anello,saluto,Maradona,matrimonio,carta,applauso,aiuto,destino,crema,asciugamano,sapone,tasca,unghia,braccio,giardiniere
dito|finger|doigt|dedo:anello,E.T.,unghia,impronta,puntare,pianoforte,dieci,naso,mano,tastiera,interruttore,lavagna,voto,braccio,petto,lezione~alieno
unghia|nail|ongle|uña:smalto,mordere,lima,gatto,dito,nervosismo,estetista,lavagna,strega,chitarra,colla,mano,petto,medaglia,traffico,bellezza,schiena
petto|chest|poitrine|pecho:gorilla,cuore,palestra,pollo,respiro,coraggio,depilazione,tosse,unghia,schiena,ala,dito,pancia,vita,aria,eroe,pericolo
schiena|back|dos|espalda:zaino,dolore,Notre-Dame,materasso,letto,pugnale,tatuaggio,peso,petto,pancia,tacco,campana,unghia,gamba~palestra,valigia,bilancia
pancia|belly|ventre|barriga:birra,gravidanza,Buddha,fame,farfalla,ombelico,Babbo Natale,digestione,risata,stomaco,schiena,gamba,religione,petto,ginocchio,madre,figlio
gamba|leg|jambe|pierna:pirata,calcio (sport),gonna,ginocchio,correre,tavolo,sci,ballerina,pantaloni,pancia,donna,schiena,piede~preghiera,cerotto,ferita,neve
ginocchio|knee|genou|rodilla:proposta di matrimonio,menisco,caduta,preghiera,cerotto,gamba,calciatore,cavaliere,ferita,piede,governo,stipendio,pancia,cuore,pantaloni,gonna,drago
piede|foot|pied|pie:scarpa,Cenerentola,Italia,calzino,puzza,Achille,sabbia,solletico,passo,pavimento,ritmo,ginocchio,cuore,odore,gamba,sangue,tartaruga
cuore|heart|cœur|corazón:amore,San Valentino,infarto,battito,Cupido,sangue,carta,ritmo,sentimento,poesia,petto,carta da gioco,regina,piede,rosa,fidanzato,coppia
sangue|blood|sang|sangre:vampiro,rosso,ferita,vena,donatore,zanzara,delitto,cuore,cerotto,vittima,omicidio,gruppo,operazione,carne,macellaio,cervello,piede
cervello|brain|cerveau|cerebro:intelligenza,zombie,pensiero,Einstein,cranio,memoria,noce,Alzheimer,idea,testa,sangue,osso,genio,elefante,cuore,pelle,virus
osso|bone|os|hueso:cane,scheletro,frattura,gesso,dinosauro,brodo,calcio (minerale),pirata,prosciutto,cervello,pelle,museo,latte,sangue,muscolo,armadio,morte
pelle|skin|peau|piel:tatuaggio,sole,crema,brufolo,serpente,ruga,giacca,abbronzatura,moto,portafoglio,borsa,stivale,osso,muscolo,cornetto,cervello,stomaco
muscolo|muscle|muscle|músculo:palestra,Hulk,proteina,crampo,forza,Schwarzenegger,braccio,stretching,riscaldamento,uomo,pelle,stomaco,osso,voce,verde,rabbia,carne
stomaco|stomach|estomac|estómago:fame,digestione,farfalla,acido,nausea,cibo,balena,ulcera,pancia,muscolo,voce,limone,gravidanza,oceano,pelle,corpo~dieta
voce|voice|voix|voz:cantante,microfono,urlo,Sirenetta,telefono,coro,Siri,mal di gola,persona,stomaco,corpo,palco,stadio,muscolo,sorriso~canzone,forchetta
corpo|body|corps|cuerpo:anima,spiaggia,morto,atleta,nudo,museo di cera,donna,salute,persona,voce,sorriso,zombie,vergogna,sport,stomaco,lacrima~muscolo
sorriso|smile|sourire|sonrisa:felicità,dente,Monna Lisa,emoji,fotografia,dentista,Joker,labbra,spazzolino,dentifricio,macchina fotografica,faccia,gioia,corpo,lacrima,bocca,voce
lacrima|tear|larme|lágrima:pianto,occhio,cipolla,tristezza,film,coccodrillo,fazzoletto,gioia,sconfitta,funerale,felicità,sentimento,sorriso,labbra,neonato,corpo,tatuaggio
labbra|lips|lèvres|labios:bacio,rossetto,bocca,silicone,balsamo,fischio,Angelina Jolie,rosso,sorriso,lacrima,tatuaggio,parola,tovagliolo~trucco,borsa,taxi,microfono
tatuaggio|tattoo|tatouage|tatuaje:ago,inchiostro,marinaio,per sempre,pelle,prigione,delfino,rockstar,frase,schiena,calciatore,braccio,labbra,bussola,amicizia,lacrima,nuoto
famiglia|family|famille|familia:domenica,mafia,litigio,cognome,pranzo,Simpson,eredità,album,amore,foto di gruppo,divano,vacanza,cane,madre,telecomando,partita,nonna
madre|mother|mère|madre:gravidanza,Freud,maggio,Teresa di Calcutta,neonato,cucina,Bohemian Rhapsody,abbraccio,figlio,famiglia,padre,sogno,suora,pancia~braccio,orso,amico
padre|father|père|padre:Darth Vader,barba,cravatta,Dio,automobile,autorità,Pinocchio,figlio,madre,uomo,famiglia,figlia,buio,lato~settimana,missione,luce
figlio|son|fils|hijo:erede,scuola,gravidanza,Gesù,capriccio,paghetta,neonato,Simba,padre,figlia,madre,bambino,culla,nonna,fratello,trono,pancia
figlia|daughter|fille|hija:principessa,bambola,gelosia,matrimonio,erede,trecce,adolescente,Elsa,figlio,fratello,fiaba,fidanzato,padre,sorella,spazzola,giocattolo,trono
fratello|brother|frère|hermano:Super Mario,litigio,gemello,Caino,Wright,camera,Grande Fratello,gioco,sorella,figlia,aereo,telecamera,figlio,nonno~differenza,anima,cugino
sorella|sister|sœur|hermana:Cenerentola,suora,vestito prestato,gemello,litigio,Kardashian,camera,segreto,fratello,nonno,missione,figlia,nonna~differenza,anima,figlio,marito
nonno|grandfather|grand-père|abuelo:Heidi,pensione,guerra,cantiere,bastone,racconto,poltrona,dentiera,sorella,nonna,carota,fratello,marito,ufficio postale,età~operaio,muratore
nonna|grandmother|grand-mère|abuela:lupo,uncinetto,ricetta,Cappuccetto Rosso,occhiali,pranzo,rughe,paghetta,fiaba,cugino,tradizione,consiglio,borsellino,maglione,infanzia,nonno,marito
marito|husband|mari|marido:anello,divano,suocera,partita,altare,tradimento,calzino,divorzio,moglie,nonna,coppia,nonno,zio,risultato,birra,chiesa~avvocato
moglie|wife|épouse|esposa:anello,altare,anniversario,Barbablù,suocera,divorzio,cognome,Enrico VIII,marito,zio,nonna,cugino,chiesa,famiglia,nome~avvocato,coppia
zio|uncle|oncle|tío:Paperone,America,cugino,barzelletta,mancia,Sam,Fester,Vanja,moglie,risata,marito,neonato,soldi,ricco~nonna,gemello,hamburger
cugino|cousin|cousin|primo:zio,vacanza,estate,gioco,matrimonio,Hazzard,nonna,coetaneo,neonato,infanzia,moglie,gemello~bambino,fratello,regola,marito,fidanzato
neonato|newborn|nouveau-né|recién nacido:pannolino,pianto,cicogna,biberon,ospedale,latte,notte insonne,culla,nascita,passeggino,madre,figlio,nome,gioia,vaccino,cugino,gemello
gemello|twin|jumeau|gemelo:uguale,zodiaco,Romolo,Shining,scambio,camicia,DNA,due,differenza,sorella,fratello,anima,neonato,fidanzato,cugino,matrimonio,risultato
fidanzato|boyfriend|petit ami|novio:bacio,San Valentino,gelosia,anello,Barbie,appuntamento,messaggio,amore,matrimonio,gemello,rosa,cuore,coppia,figlia,bambola,neonato,divorzio
matrimonio|wedding|mariage|boda:anello,riso,sposa,chiesa,torta,abito bianco,testimone,confetto,campana,cugino,promessa,mano,figlia,sindaco,data,fidanzato,divorzio
divorzio|divorce|divorce|divorcio:avvocato,Enrico VIII,litigio,tribunale,alimenti,casa,firma,tradimento,moglie,marito,coppia,matrimonio,contratto,gelosia,causa,legge,fidanzato
uomo|man|homme|hombre:barba,Adamo,cravatta,Marte,Vitruvio,luna,genere,muscolo,pantaloni,donna,padre,bambino~pianeta,curiosità,alieno,palestra,braccio
donna|woman|femme|mujer:Eva,mimosa,Venere,tacco,gonna,genere,otto marzo,Wonder Woman,diritto,corpo,borsa,rossetto,vestito,uomo,bambino,gamba,ragazzo
bambino|child|enfant|niño:gioco,scuola,capriccio,Peter Pan,caramella,disegno,parco,innocenza,altalena,fantasia,cartone animato,energia,carrello,domanda,curiosità,infanzia,ragazzo
ragazzo|boy|garçon|chico:adolescente,pallone,brufolo,scuola,skateboard,motorino,Harry Potter,gioventù,ragazza,bambino,gruppo di amici,amico,donna,cioccolato,pelle~videogioco,figlia
ragazza|girl|fille|chica:trucco,adolescente,vestito,orecchino di perla,scuola,cotta,Ipanema,gioventù,ragazzo,amico,bambino,nemico~pennello,specchio,faccia,mago,gruppo di amici
amico|friend|ami|amigo:segreto,fiducia,cane,birra,serie TV,Facebook,scuola,abbraccio,consiglio,aiuto,collega,compagnia,gruppo,scherzo,amicizia,ragazza,nemico
nemico|enemy|ennemi|enemigo:guerra,odio,battaglia,Joker,Risiko,vendetta,spia,rivale,amico,vicino,ragazza,ospite,rischio,obiettivo,giustizia~tamburo,campo
vicino|neighbor|voisin|vecino:rumore,zucchero in prestito,siepe,Totoro,condominio,litigio,pianerottolo,Flanders,tosaerba,appartamento,trapano,quartiere,curiosità,erba,nemico,ospite,amico
ospite|guest|invité|invitado:cena,divano,pesce dopo tre giorni,albergo,talk show,regalo,campanello,Lumière,salotto,vicino,straniero,nemico,turista,politico,opinione~amico,cittadino
straniero|foreigner|étranger|extranjero:passaporto,lingua,frontiera,accento,viaggio,Camus,visto,turista,ambasciata,lingua straniera,cittadino,ospite,vicino~bocca,gusto,dizionario,esperienza
turista|tourist|touriste|turista:fotografia,mappa,sandali con calzini,Venezia,guida,souvenir,vacanza,coda,straniero,monumento,cartolina,macchina fotografica,giro,cittadino,piano,magnete,ospite
cittadino|citizen|citoyen|ciudadano:voto,diritto,tasse,Rivoluzione francese,passaporto,Orson Welles,città,legge,straniero,turista,capo,collega,stipendio,governo,avvocato,giudice~ospite
capo|boss|patron|jefe:ufficio,ordine,videogioco,stipendio,mafia,licenziamento,riunione,tribù,azienda,segretaria,scrivania,decisione,collega,cittadino,lavoro,cravatta,esperienza
collega|colleague|collègue|compañero:ufficio,pausa caffè,riunione,pettegolezzo,stampante,Fantozzi,email,Natale aziendale,computer,amico,scherzo,aperitivo,capo,vittima,cravatta,azienda,campanello
vittima|victim|victime|víctima:delitto,processo,ladro,detective,sangue,bullo,truffa,gesso a terra,collega,genio,omicidio,tribunale,assicurazione,capo,eroe,gruppo di amici,odio
genio|genius|génie|genio:Einstein,Aladino,lampada,tre desideri,Leonardo da Vinci,intelligenza,scacchi,invenzione,idea,capolavoro,vittima,eroe,cervello,re,collega,gigante,tappeto
eroe|hero|héros|héroe:mantello,Ercole,coraggio,medaglia,Superman,salvataggio,fumetto,monumento,genio,gigante,mito,mutande,elicottero,piazza,vittima,nano,pericolo
gigante|giant|géant|gigante:Golia,Gulliver,alto,fagiolo,Hagrid,GGG,scarpa,basket,balena,eroe,nano,girasole,altezza,genio,re~vittima,regina
nano|dwarf|nain|enano:Biancaneve,sette,giardino,miniera,Gimli,barba,basso,Brontolo,regina,gigante,re,ascia,eroe,settimana,arcobaleno,carbone,oro
re|king|roi|rey:corona,trono,scacchi,castello,Artù,Simba,sciabola,carta,leone,popolo,regina,cavaliere,nano,principessa,torre,genio,gigante
regina|queen|reine|reina:corona,Elisabetta,ape,scacchi,Freddie Mercury,cuore,Cleopatra,Biancaneve,trono,banconota,formica,francobollo,re,nano,principe,cavaliere,principessa
principe|prince|prince|príncipe:azzurro,rospo,William,Machiavelli,cavallo,bacio,Cenerentola,volpe,rana,regina,principessa,potere,re,cavaliere,intelligenza,uva~nano
principessa|princess|princesse|princesa:Disney,pisello,torre,castello,rosa,drago,Diana,Leia,fiaba,figlia,cavaliere,principe,re,regina,pirata,altezza,pezzo
cavaliere|knight|chevalier|caballero:armatura,spada,Artù,drago,Zodiaco,Batman,torneo,scacchi,ginocchio,principessa,re,pirata,giustizia,regina,principe,ladro,leggenda
pirata|pirate|pirate|pirata:Johnny Depp,tesoro,benda,pappagallo,uncino,rum,bandiera,galeone,pala,mappa,internet,orecchino,osso,occhio,gamba,cavaliere,ladro
ladro|thief|voleur|ladrón:Lupin,banca,notte,passamontagna,polizia,gioielli,Robin Hood,Ali Babà,crimine,corsa,vittima,poliziotto,sacco,diamante,portafoglio,rapina,pirata
assassino|murderer|assassin|asesino:coltello,maggiordomo,prigione,delitto,Agatha Christie,film horror,seriale,impronta,ladro,urlo,pirata,vassoio,ricco,treno,omicidio~carne,cuoco
medico|doctor|médecin|médico:camice,ospedale,ricetta,stetoscopio,Dr. House,mela,malattia,sala d'attesa,salute,visita,infermiere,farmacista,zuppa,rivista,dentista~scienziato,avvocato
infermiere|nurse|infirmier|enfermero:siringa,ospedale,cerotto,camice,notte,Joker,termometro,paziente,ambulanza,medico,farmacista,dentista,ago,febbre,avvocato~scienziato,ferita
dentista|dentist|dentiste|dentista:trapano,carie,paura,sorriso,poltrona,anestesia,spazzolino,Nemo,dente,caramella,dentifricio,dolore,bocca,appuntamento,infermiere,avvocato,operazione
avvocato|lawyer|avocat|abogado:tribunale,toga,giudice,divorzio,legge,Saul Goodman,parcella,difesa,causa,diritto,cliente,contratto,dentista,giustizia,infermiere,poliziotto,cittadino
giudice|judge|juge|juez:martelletto,sentenza,toga,tribunale,legge,X Factor,imparziale,Dredd,avvocato,giustizia,decisione,martello,poliziotto,dentista,pompiere,cittadino~infermiere
poliziotto|police officer|policier|policía:manette,ciambella,pistola,sirena,multa,ladro,distintivo,CHiPs,baffi,polizia,pompiere,giudice,buco,avvocato,soldato~gara,rapina
pompiere|firefighter|pompier|bombero:fuoco,scala,gatto sull'albero,calendario,sirena,camion,elmetto,idrante,ascia,soldato,poliziotto,spazzatura,giudice,insegnante~sfortuna,cantina,passo
soldato|soldier|soldat|soldado:guerra,fucile,elmetto,Ryan,trincea,marcia,piombo,mimetica,esercito,missione,binocolo,coraggio,pompiere,insegnante,cacciatore,poliziotto,studente
insegnante|teacher|enseignant|profesor:scuola,lavagna,voto,compito,interrogazione,gesso,L'attimo fuggente,vacanza estiva,attenzione,esempio,soldato,studente,pompiere,cuoco,osso~unghia,allenatore
studente|student|étudiant|estudiante:esame,università,zaino,fuori sede,pasta al tonno,libro,Erasmus,tesi,insegnante,cuoco,soldato,cameriere,progetto,lingua straniera~pompiere,barista,risultato
cuoco|cook|cuisinier|cocinero:cappello,padella,Ratatouille,MasterChef,stella Michelin,coltello,ricetta,sale,cucina,studente,cameriere,topo,ristorante,insegnante,barista~strega,testa
cameriere|waiter|serveur|camarero:vassoio,mancia,ordinazione,ristorante,conto,papillon,mosca nella zuppa,taccuino,servizio,tovagliolo,barista,cuoco,studente,contadino,banca~ordine,cena
barista|bartender|barman|barman:cocktail,caffè,bancone,shaker,pub,ubriaco,confidenze,mancia,bar,cameriere,birra,contadino,cuoco,operaio,ananas,ombrello~alcol
contadino|farmer|fermier|granjero:trattore,campo,mucca,forcone,stivale,alba,raccolto,scarpe grosse cervello fino,campagna,fattoria,verdura,seme,terra,barista,operaio,pescatore,erba
operaio|worker|ouvrier|obrero:fabbrica,casco,sciopero,turno,tuta,sindacato,Charlie Chaplin,cantiere,muratore,astronauta,contadino,barista,idraulico,prodotto,macchina,farmacia~diritto
muratore|bricklayer|maçon|albañil:mattone,cemento,cantiere,casco,cazzuola,tre porcellini,fischio,canottiera,operaio,muro,idraulico,contadino,elettricista,palazzo,lupo~pala,nonno
idraulico|plumber|plombier|fontanero:Super Mario,tubo,rubinetto,perdita,chiave inglese,bagno,introvabile,sifone,meccanico,muratore,elettricista,parcheggio,operaio~acqua,vasca,contadino,autista
elettricista|electrician|électricien|electricista:filo,scossa,lampadina,cortocircuito,interruttore,cacciavite,presa,nastro isolante,elettricità,idraulico,meccanico,lampada,luce,vite,muratore,autista,attenzione
meccanico|mechanic|mécanicien|mecánico:motore,olio,officina,automobile,chiave inglese,conto salato,Formula 1,calendario,garage,idraulico,pilota,elettricista,autista,volante,ingegnere~gara,muratore
autista|driver|chauffeur|conductor:volante,autobus,limousine,patente,Lady Diana,Taxi Driver,strada,non parlare,taxi,automobile,meccanico,pilota,incidente,elettricista,marinaio~alcol,esame
pilota|pilot|pilote|piloto:aereo,Top Gun,casco,occhiali da sole,turbolenza,cielo,Formula 1,annuncio,meccanico,autista,marinaio,pescatore~gara,volante,blu,nuvola,aquilone
marinaio|sailor|marin|marinero:mare,nodo,Popeye,ancora,porto,tatuaggio,una donna in ogni porto,Sindbad,corda,bussola,promessa,nave,braccio,pilota,pescatore,delfino,autista
pescatore|fisherman|pêcheur|pescador:rete da pesca,amo,barca,pazienza,San Pietro,verme,stivale,alba,pesce,marinaio,cacciatore,gallo,contadino,panettiere,pilota,macellaio,mare
cacciatore|hunter|chasseur|cazador:fucile,Bambi,cane,Cappuccetto Rosso,preda,bosco,trofeo,cinghiale,pescatore,macellaio,soldato,marinaio,panettiere~fragola,fungo,fata,nonna
macellaio|butcher|boucher|carnicero:carne,coltello,grembiule,sangue,bistecca,mucca,gancio,vegano,cacciatore,panettiere,reggiseno,pescatore,parrucchiere~assassino,cuoco,anguria,pepe
panettiere|baker|boulanger|panadero:pane,notte,farina,forno,lievito,baguette,alba,profumo,quartiere,macellaio,parrucchiere,pescatore,grano,cacciatore,sarto~pasta,sacco
parrucchiere|hairdresser|coiffeur|peluquero:forbici,capelli,pettegolezzo,shampoo,specchio,phon,rivista,tinta,pettine,spazzola,panettiere,sarto,modella,macellaio,giardiniere,villaggio,collega
sarto|tailor|tailleur|sastre:ago,filo,abito,metro,imperatore nudo,sette in un colpo,stoffa,su misura,misura,forbici,parrucchiere,giardiniere,sera,panettiere,giornalista,altezza,tenda
giardiniere|gardener|jardinier|jardinero:rosa,cesoie,siepe,erba,annaffiare,innaffiatoio,Edward mani di forbice,guanto,tosaerba,giardino,sarto,giornalista,mano,parrucchiere,scrittore~vicino,tubo
giornalista|journalist|journaliste|periodista:notizia,intervista,Tintin,Clark Kent,scoop,microfono,fonte,edicola,giornale,giardiniere,scrittore,razzo,occhiali,sarto,poeta,radio~cartolina
scrittore|writer|écrivain|escritor:libro,penna,Shining,blocco,romanzo,Nobel,macchina da scrivere,editore,fantasia,giornalista,poeta,giardiniere,pittore~ascia,albergo,gemello,scrivania
poeta|poet|poète|poeta:Dante,rima,Leopardi,amore,malinconia,alloro,verso,estinto,sentimento,poesia,scrittore,pittore,autunno,corona,dinosauro,giornalista,fotografo
pittore|painter|peintre|pintor:tela,Picasso,pennello,modella,tavolozza,Van Gogh,imbianchino,basco,colore,quadro,fotografo,vernice,poeta,scrittore,attore,ragno,capra
fotografo|photographer|photographe|fotógrafo:flash,matrimonio,modella,obiettivo,paparazzo,cheese,treppiede,rullino,macchina fotografica,fotografia,pittore,attore,poeta,cantante~moda,calendario,rivista
attore|actor|acteur|actor:Hollywood,Oscar,copione,teatro,Leonardo DiCaprio,red carpet,controfigura,maschera,film,compagnia,sipario,palco,fotografo,cantante,pittore,ballerina,faccia
cantante|singer|chanteur|cantante:microfono,Sanremo,concerto,Adele,doccia,playback,karaoke,palco,canzone,voce,attore,ballerina,musicista,fotografo~teatro,sipario,pittore
ballerina|dancer|danseuse|bailarina:tutù,punte,cigno,Carla Fracci,scarpe,Degas,Billy Elliot,carillon,gamba,cantante,musicista,lago,attore,scienziato~fotografo,ingegnere,pittore
musicista|musician|musicien|músico:strumento,orchestra,Mozart,spartito,concerto,squattrinato,orecchio assoluto,strada,metropolitana,musica,ballerina,scienziato,cantante,gente,bacchetta,ingegnere,flauto
scienziato|scientist|scientifique|científico:laboratorio,Einstein,esperimento,camice,microscopio,pazzo,Nobel,Frankenstein,scoperta,curiosità,scienza,musicista,ingegnere,farmacista,ballerina,architetto~medico
ingegnere|engineer|ingénieur|ingeniero:ponte,calcolo,Politecnico,progetto,Wolowitz,casco,matematica,Fantozzi,motore,architetto,numero,occhiali,scienziato,problema,calcolatrice,errore,musicista
architetto|architect|architecte|arquitecto:progetto,Gaudí,Renzo Piano,occhiali tondi,nero,edificio,matita,plastico,ingegnere,palazzo,segretaria,scienziato,postino~colore,gomma,elezione,linea
segretaria|secretary|secrétaire|secretaria:telefono,agenda,capo,appuntamento,tastiera,Bond,ufficio,tailleur,computer,architetto,postino,scrivania,azienda,ingegnere,commesso~giorno,data
postino|postman|facteur|cartero:lettera,cane,Troisi,bicicletta,suona due volte,pacco,campanello,Neruda,francobollo,ufficio postale,segretaria,commesso,catena,architetto,prete~ingegnere,suora
commesso|shop assistant|vendeur|dependiente:negozio,cassa,cliente,sconto,taglia,scaffale,posso aiutarla,saldi,supermercato,postino,prete,segretaria,suora,etichetta,misura~bibliotecario,prodotto
prete|priest|prêtre|sacerdote:chiesa,messa,confessione,Don Matteo,tonaca,campana,esorcismo,celibato,Bibbia,funerale,commesso,suora,postino,papa,offerta~corda,suono
suora|nun|religieuse|monja:convento,velo,Sister Act,preghiera,scuola,Teresa di Calcutta,Lourdes,rosario,sorella,missione,prete,papa,zucchero,madre,commesso,presidente,grotta
papa|pope|pape|papa:Vaticano,bianco,fumata,San Pietro,Francesco,conclave,Avignone,balcone,religione,folla,suora,presidente,fumo,ponte,prete,ministro~chiave
presidente|president|président|presidente:Casa Bianca,elezione,Lincoln,discorso,bandiera,Quirinale,scorta,mandato,paese,elicottero,banconota,potere,papa,ministro,politico,sindaco,suora
ministro|minister|ministre|ministro:governo,auto blu,parlamento,scandalo,dimissioni,Silly Walks,poltrona,economia,crisi,presidente,politico,papa,sindaco,fiducia~politica,partito,democrazia
politico|politician|homme politique|político:elezione,promessa,bugia,comizio,partito,talk show,corruzione,stretta di mano,discorso,politica,sindaco,fiducia,ministro,presidente,candidato,spia,ospite
sindaco|mayor|maire|alcalde:città,fascia,matrimonio,elezione,buca per strada,Peppone,municipio,multa,politico,spia,presidente,ministro,detective~astronauta,gente,appartamento,abitante
spia|spy|espion|espía:James Bond,segreto,Guerra Fredda,microfono nascosto,KGB,travestimento,binocolo,Mata Hari,ambasciata,satellite,missione,nemico,sindaco,detective,distanza,politico,astronauta
detective|detective|détective|detective:Sherlock Holmes,lente,delitto,Poirot,impermeabile,indizio,Conan,pipa,prova,vittima,omicidio,spia,astronauta,sindaco,mago~soluzione,occhiali
astronauta|astronaut|astronaute|astronauta:luna,razzo,Armstrong,tuta,Houston,casco,gravità,Samantha Cristoforetti,spazio,operaio,detective,mago,problema,spia,pagliaccio,passo~centro
mago|magician|magicien|mago:coniglio,cilindro,bacchetta,Houdini,trucco,Merlino,carta,sparire,cappello,spettacolo,carta da gioco,tovaglia,sega,fazzoletto,magia,astronauta,pagliaccio
pagliaccio|clown|clown|payaso:circo,naso rosso,IT,parrucca,palloncino,Joker,torta in faccia,Leoncavallo,tristezza,trucco,naso,mago,modella,astronauta,allenatore~spettacolo,compagnia
modella|model|mannequin|modelo:passerella,dieta,Naomi Campbell,rivista,Milano,tacco,alta,fotografo,moda,pittore,calendario,pagliaccio,allenatore,parrucchiere,obiettivo,mago,arbitro
allenatore|coach|entraîneur|entrenador:panchina,tattica,spogliatoio,fischietto,Mourinho,lavagna,esonero,Pokémon,squadra,arbitro,modella,pagliaccio,calciatore,borsone,bagnino~giocatore,vernice
arbitro|referee|arbitre|árbitro:fischietto,cartellino,VAR,insulti,rigore,cornuto,Collina,monetina,decisione,regola,partita,errore,fischio,allenatore,gol,calciatore,modella
calciatore|footballer|footballeur|futbolista:pallone,velina,milioni,tatuaggio,gol,figurina,scarpini,simulazione,maglia,stadio,Ferrari,stipendio,ginocchio,arbitro,tassista,calcio,colla
tassista|taxi driver|chauffeur de taxi|taxista:tassametro,aeroporto,New York,giallo,De Niro,traffico,chiacchiera,mancia,taxi,calciatore,veterinario,arbitro,farmacista,conversazione,gente~allenatore,bibliotecario
veterinario|vet|vétérinaire|veterinario:cane,gatto,vaccino,collare elisabettiano,gabbia,animale,Dr. Dolittle,zecca,tassista,farmacista,calciatore,bibliotecario,braccio,siringa,zoo,uccello,padrone
farmacista|pharmacist|pharmacien|farmacéutico:ricetta,pillola,croce verde,camice,sciroppo,Breaking Bad,cerotto,laboratorio,farmacia,medicina,infermiere,veterinario,bibliotecario,scienziato,medico,droga,tassista
bibliotecario|librarian|bibliothécaire|bibliotecario:silenzio,libro,occhiali,scaffale,prestito,La Mummia,catalogo,polvere,biblioteca,farmacista,bagnino,veterinario~supermercato,commesso,prodotto,tassista,nonna
bagnino|lifeguard|maître-nageur|socorrista:Baywatch,spiaggia,fischietto,abbronzatura,salvagente,Rimini,annegare,costume rosso,costume da bagno,piscina,bibliotecario,farmacista,allenatore,arbitro,sole,pelle~veterinario
vestito|dress|robe|vestido:donna,festa,gruccia,Marilyn Monroe,sartoria,estate,cerniera,elegante,armadio,ragazza,ferro da stiro,etichetta,bambola,valigia,camicia,maglietta,pantaloni
camicia|shirt|chemise|camisa:bottone,colletto,cravatta,ufficio,ferro da stiro,manica,hawaiana,forza,collo,gemello,macchia,giacca,vestito,maglietta,maglione,cappotto,muscolo
maglietta|T-shirt|t-shirt|camiseta:cotone,estate,concerto,stampa,bagnata,scollo,calcio (sport),lavatrice,camicia,maglione,vestito,pantaloni,macchia,calzino~jeans,nazione,gamba
maglione|sweater|pull|jersey:lana,inverno,Natale,nonna,pizzicare,collo alto,Norvegia,infeltrito,maglietta,pantaloni,cappotto,coperta,noce,minestra,tradizione,camicia,jeans
pantaloni|trousers|pantalon|pantalones:gamba,tasca,cintura,cerniera,jeans,piega,Obelix,uomo,gonna,maglione,borsellino,vestito,giacca,ferro da stiro,barba,maglietta,ginocchio
jeans|jeans|jean|vaqueros:Levi's,strappo,blu,cowboy,Genova,tasca,America,denim,pantaloni,giacca,gonna,cappello,carta igienica,porto,maglione~maglietta,cappotto
gonna|skirt|jupe|falda:Scozia,vento,gamba,minigonna,hula,scuola,pieghe,flamenco,donna,pantaloni,jeans,giacca,cappello,unicorno,chitarra,cappotto,ginocchio
giacca|jacket|veste|chaqueta:cravatta,pelle,bottone,ufficio,tasca,Fonzie,gruccia,Michael Jackson,cappotto,camicia,jeans,gonna,pantaloni,portafoglio,zombie,cappello,pettine
cappotto|coat|manteau|abrigo:inverno,lana,freddo,attaccapanni,Matrix,Gogol,lungo,bottone,giacca,sciarpa,coperta,cappello,maglione,guanto,corridoio,ghiaccio,gonna
cappello|hat|chapeau|sombrero:testa,cilindro,sole,Indiana Jones,cowboy,Magritte,mago,vento,cuoco,fungo,strega,cappotto,sciarpa,gonna,jeans,stivale,tramonto
sciarpa|scarf|écharpe|bufanda:collo,tifoso,lana,freddo,Harry Potter,uncinetto,stadio,Isadora Duncan,cappotto,guanto,cappello,coperta,scarpa,bandierina,nonna,filo~testa
guanto|glove|gant|guante:mano,portiere (sport),freddo,pugile,ladro,O.J. Simpson,chirurgo,sfida a duello,giardiniere,sciarpa,scarpa,asciugamano,sacco,cappotto,gol,operazione,cappello
scarpa|shoe|chaussure|zapato:Cenerentola,laccio,tacco,piede,numero,suola,vetrina,Sex and the City,gigante,gomma da masticare,misura,scatola,nodo,sabbia,calzino,guanto,stivale
stivale|boot|botte|bota:Italia,gatto,cowboy,pioggia,pelle,militare,fango,neve,penisola,pescatore,contadino,tetto,scarpa,calzino,traccia,borsa,cappello
calzino|sock|chaussette|calcetín:spaiato,buco,lavatrice,piede,Dobby,sandali,puzza,Befana,odore,marito,coppia,cassetto,regalo,scarpa,stivale,cravatta,cintura
cravatta|tie|cravate|corbata:nodo,ufficio,festa del papà,camicia,Fantozzi,colloquio,seta,mafia,candidato,collo,giacca,padre,uomo,calzino,cintura,lavoro,capo
cintura|belt|ceinture|cinturón:pantaloni,karate,buco,fibbia,Orione,sicurezza,castità,cuoio,sedile,campione,cravatta,borsa,calzino,pallone,zaino~stivale,portafoglio
borsa|handbag|sac à main|bolso:rossetto,Louis Vuitton,donna,disordine,Mary Poppins,tracolla,scippo,pelle,borsellino,rischio,coccodrillo,portafoglio,cintura,zaino,stivale,cravatta,caos
zaino|backpack|sac à dos|mochila:scuola,montagna,spalla,libro,Interrail,cerniera,merenda,Invicta,studente,tenda da campeggio,schiena,viaggio,borsa,portafoglio,infanzia,conoscenza,cintura
portafoglio|wallet|portefeuille|cartera:soldi,tasca,ladro,carta di credito,pelle,vuoto,documento,compleanno,banconota,borsa,zaino,occhiali,data,giacca,anello~firma,passaporto
occhiali|glasses|lunettes|gafas:occhio,lente,Harry Potter,vista,ottico,Clark Kent,sole,secchione,bibliotecario,ingegnere,vite,nonna,portafoglio,anello,giornalista,zaino,collana
anello|ring|bague|anillo:Frodo,dito,matrimonio,diamante,Saturno,proposta,oro,Gollum,mano,catena,promessa,moglie,compagnia,marito,fidanzato,collana,tesoro
collana|necklace|collier|collar:perla,collo,oro,Titanic,Hawaii,gioielli,rapper,macaroni,conchiglia,orecchino,anello,medaglia,ananas,ladro,occhiali,costume da bagno~sciarpa
orecchino|earring|boucle d'oreille|pendiente:buco,Vermeer,orecchio,pirata,perla,perduto,oro,cerchio,collana,conchiglia,costume da bagno,anello,mutande,forma,tesoro,pala,pigiama
costume da bagno|swimsuit|maillot de bain|bañador:mare,piscina,bikini,estate,Borat,prova,crema solare,bagnino,spiaggia,orecchino,pigiama,sole,nuoto,collana,mutande,schermo~anello
pigiama|pyjamas|pyjama|pijama:letto,sonno,righe,party,domenica,lockdown,ospedale,flanella,camera,sera,costume da bagno,mutande,materasso,cuscino,quaderno,carta igienica,malattia
mutande|underpants|slip|calzoncillos:elastico,Superman,intimità,Calvin Klein,Capodanno,cassetto,rosso,buco,reggiseno,pigiama,tasca,orecchino,eroe,costume da bagno,bottone~scrivania,maniglia
reggiseno|bra|soutien-gorge|sujetador:pizzo,gancio,Madonna,seno,femminismo,Friends,coppa,elastico,mutande,bottone,macellaio,preghiera,pigiama,tasca,bar,serie~premio
bottone|button|bouton|botón:asola,ago,camicia,Coraline,merceria,perduto,Benjamin,rotondo,giacca,cappotto,reggiseno,tasca,mutande,tacco,telecomando,orecchino~pigiama
tasca|pocket|poche|bolsillo:mano,chiave,buco,jeans,canguro,moneta,Doraemon,fazzoletto,pantaloni,borsellino,squillo,cosa,giacca,portafoglio,accendino,bottone,tacco
tacco|heel|talon|tacón:altezza,donna,Louboutin,Puglia,dolore,sampietrini,rumore,spillo,modella,scarpa,tasca,uniforme,rossetto,schiena,bottone,trucco~reggiseno
uniforme|uniform|uniforme|uniforme:militare,scuola,polizia,bottoni dorati,Giappone,ordine,hostess,gradi,tacco,trucco,aereo,termometro,tasca,rossetto~servizio,stivale,saluto
trucco|makeup|maquillage|maquillaje:rossetto,specchio,mascara,pagliaccio,Kiss,youtuber,ragazza,struccante,faccia,pennello,mago,uniforme,tacco,profumo~bocca,labbra,borsa
rossetto|lipstick|rouge à lèvres|pintalabios:labbra,bacio,rosso,specchio,colletto della camicia,Chanel,macchia,donna,trucco,borsa,bocca,profumo,tacco,uniforme~sorriso,fischio,vestito
profumo|perfume|parfum|perfume:Chanel,naso,fiore,Francia,regalo,spruzzo,Süskind,polso,odore,spezia,sapone,panettiere,candela,rossetto,vaso,panna,orologio
città|city|ville|ciudad:traffico,sindaco,metropolitana,grattacielo,smog,Gotham,Batman,abitante,gente,centro,appartamento,cittadino,strada,crimine,piazza,ascensore,cemento
strada|street|rue|calle:asfalto,traffico,semaforo,buca,Kerouac,marciapiede,Roma,indirizzo,povero,angolo,gente,musicista,pollo,autista,città,piazza,passeggino
piazza|square|place|plaza:fontana,mercato,piccione,Navona,campanile,comizio,San Marco,monumento,folla,gente,popolo,sciopero,strada,ponte,villaggio,eroe,città
ponte|bridge|pont|puente:fiume,Londra,Avignone,Brooklyn,Rialto,troll,lucchetto,ingegnere,cemento,piazza,parco,papa,gomma da masticare,strada,marciapiede~valle,acqua
parco|park|parc|parque:altalena,panchina,Jurassic,cane,jogging,anatra,New York,picnic,passeggino,corsa,bambinaia,pallone,bambino,ponte,marciapiede,giardino,piazza
marciapiede|sidewalk|trottoir|acera:pedone,cacca di cane,strada,gradino,Hollywood,bordo,passeggiata,parcheggio abusivo,passeggino,parco,semaforo,puzzle,ponte,incrocio,scala,attenzione~attore
semaforo|traffic light|feu tricolore|semáforo:rosso,verde,incrocio,attesa,multa,lavavetri,giallo,automobile,freno,strada,colore,traffico,marciapiede,parcheggio,anguria,parco,palazzo
incrocio|crossroads|carrefour|cruce:semaforo,precedenza,diavolo,stop,incidente,quattro,scelta,vigile,freno,traffico,palazzo,possibilità,marciapiede,grattacielo,ambulanza,assicurazione,quadrato
palazzo|building|immeuble|edificio:piano,ascensore,portinaio,facciata,condominio,architetto,cemento,altezza,grattacielo,appartamento,scala,incrocio,semaforo,torre,ingegnere,progetto,muro
grattacielo|skyscraper|gratte-ciel|rascacielos:New York,King Kong,Dubai,vertigini,ascensore,vetro,Spider-Man,altezza,cemento,città,palazzo,torre,scala,scimmia,ricco,incrocio,castello
torre|tower|tour|torre:Pisa,Eiffel,Rapunzel,scacchi,Babele,Sauron,castello,due,principessa,pezzo,altezza,grattacielo,re,occhio,palazzo,chiesa,lingua straniera
castello|castle|château|castillo:re,fossato,Dracula,sabbia,Disney,Kafka,Loira,fantasma,torre,principessa,spiaggia,ragnatela,ala,letto,cimitero,chiesa,valle
chiesa|church|église|iglesia:prete,campana,matrimonio,messa,altare,domenica,croce,silenzio,religione,Dio,preghiera,candela,cimitero,castello,torre,museo,funerale
cimitero|cemetery|cimetière|cementerio:tomba,fiore,novembre,zombie,silenzio,croce,fantasma,Père-Lachaise,funerale,morte,chiesa,castello,museo,biblioteca,pioggia,teatro,virus
museo|museum|musée|museo:Louvre,quadro,dinosauro,guida,noia,gita scolastica,statua,custode,capolavoro,fila,arte,visita,secolo,cultura,oggetto,lezione,cimitero
teatro|theater|théâtre|teatro:sipario,palco,Shakespeare,attore,applauso,opera,maschera,Fantasma dell'Opera,compagnia,spettacolo,tenda,pubblico,cultura,programma,binocolo,museo,cinema
cinema|cinema|cinéma|cine:popcorn,film,buio,Hollywood,biglietto,Tarantino,primo bacio,schermo,sedile,squillo,effetto,poltrona,teatro,biblioteca,lista,museo,scuola
biblioteca|library|bibliothèque|biblioteca:silenzio,libro,Alessandria,studio,scaffale,prestito,tessera,Borges,bibliotecario,cinema,scuola,cimitero,faro,scrivania,partito,teatro,università
scuola|school|école|escuela:campanella,compito,lavagna,Hogwarts,zaino,insegnante,settembre,ricreazione,anno,squillo,conoscenza,ragazzo,borraccia,uniforme,corridoio,biblioteca,università
università|university|université|universidad:laurea,esame,Harvard,Bologna,studente,aula,tesi,fuori corso,scuola,ospedale,biblioteca,farmacia~cinema,banca,risultato,patente,stress
ospedale|hospital|hôpital|hospital:medico,ambulanza,Grey's Anatomy,flebo,visita,corsia,operazione,neonato,nascita,corridoio,budino,malattia,pigiama,infermiere,minestra,università,farmacia
farmacia|pharmacy|pharmacie|farmacia:croce verde,aspirina,ricetta,cerotto,turno,preservativo,sciroppo,medicina,bilancia,farmacista,ospedale,banca,malattia,università,ufficio postale,febbre,dolore
banca|bank|banque|banco:soldi,rapina,cassaforte,mutuo,La casa di carta,sportello,conto,Svizzera,debito,fiducia,ladro,farmacia,ufficio postale,segreto,ospedale,negozio,piano
ufficio postale|post office|bureau de poste|oficina de correos:lettera,coda,francobollo,pensione,numeretto,pacco,raccomandata,giallo,postino,banca,negozio,supermercato,busta,fila,farmacia,età,nonno
negozio|shop|magasin|tienda:vetrina,saldi,cassa,commesso,orario,insegna,sacchetto,scontrino,camerino,regalo,furto,cliente,supermercato,spesa,ufficio postale,scarpa,prova
supermercato|supermarket|supermarché|supermercado:carrello,cassa,sconto,scaffale,lista della spesa,codice a barre,coda,surgelato,spesa,prodotto,fila,parcheggio,negozio,commesso,mercato,ufficio postale,cliente
mercato|market|marché|mercado:bancarella,frutta,sabato,contrattare,pesce,urlo,Porta Portese,borsa valori,folla,borsellino,spezia,bilancia,piazza,supermercato,ristorante,negozio,bar
ristorante|restaurant|restaurant|restaurante:cameriere,menù,prenotazione,conto,mancia,stella Michelin,appuntamento,Gordon Ramsay,cena,ordine,tavolo,mercato,bar,scelta,cuoco,supermercato,albergo
bar|café|café|bar:caffè,cornetto,bancone,aperitivo,Friends,anziani a carte,giornale,barista,incontro,bicchiere,ristorante,albergo,colazione,mattina,mercato,stazione,burro
albergo|hotel|hôtel|hotel:reception,valigia,Shining,stella,Monopoli,chiave,colazione,Budapest,vacanza,corridoio,asciugamano,camera,ospite,stazione,aeroporto,bar,ristorante
stazione|train station|gare|estación:treno,binario,ritardo,valigia,Termini,tabellone,Hogwarts,addio,orologio,bacio,metropolitana,aeroporto,albergo,linea,tempo,appuntamento,minuto
aeroporto|airport|aéroport|aeropuerto:aereo,passaporto,duty free,valigia,Tom Hanks,ritardo,metal detector,gate,tassista,taxi,carrello,abbraccio,stazione,albergo,porto,fabbrica~bar
porto|harbor|port|puerto:nave,mare,Genova,gru,marinaio,container,faro,Marsiglia,aeroporto,fabbrica,tempesta,jeans,sapone,stazione,ufficio~albergo,prigione
fabbrica|factory|usine|fábrica:operaio,fumo,Willy Wonka,catena di montaggio,sciopero,macchina,rumore,turno,prodotto,porto,ufficio,aeroporto,prigione,biglietto,cioccolato,farmacia~diritto
ufficio|office|bureau|oficina:scrivania,computer,riunione,Fantozzi,stampante,pausa caffè,capo,badge,collega,azienda,cassetto,cravatta,segretaria,aria condizionata,settimana,fabbrica,prigione
prigione|prison|prison|prisión:sbarre,Alcatraz,ladro,evasione,Monopoli,ora d'aria,saponetta,lima nella torta,gabbia,crimine,assassino,libertà,visita,sega,tatuaggio,ufficio,tribunale
tribunale|court|tribunal|tribunal:giudice,toga,avvocato,testimone,processo,martelletto,sentenza,Forum,legge,giustizia,causa,divorzio,verità,prova,prigione,fattoria,vittima
fattoria|farm|ferme|granja:mucca,Orwell,contadino,gallina,ia ia oh,uovo,trattore,letame,animale,campagna,tribunale,stadio,campo,pollo,prigione,palestra,maiale
stadio|stadium|stade|estadio:tifoso,pallone,San Siro,concerto,coro,curva,domenica,riflettori,sciarpa,calcio,calciatore,partita,pubblico,folla,onda,palco,fattoria
palestra|gym|salle de sport|gimnasio:muscolo,peso,sudore,abbonamento,gennaio,proteina,specchio,Rocky,sport,borsone,petto,borraccia,forma,autobus,stadio,piscina,fattoria
piscina|swimming pool|piscine|piscina:cloro,cuffia,trampolino,estate,Phelps,bagnino,ricchi,pipì,nuoto,costume da bagno,palestra,discoteca,salto,stadio,zoo~orecchio,musica
discoteca|nightclub|boîte de nuit|discoteca:ballare,buttafuori,Travolta,luci,Ibiza,sabato sera,alcol,DJ,fine settimana,ballo,alba,notte,festa,piscina,zoo,spettacolo,cuffie
zoo|zoo|zoo|zoo:gabbia,leone,Madagascar,scimmia,elefante,gita scolastica,noccioline,Berlino,animale,circo,discoteca,museo,piscina,fontana,veterinario,uccello,muro
circo|circus|cirque|circo:pagliaccio,tendone,leone,acrobata,Moira Orfei,trapezio,domatore,Dumbo,tenda da campeggio,compagnia,spettacolo,zoo,fontana,discoteca,statua~tristezza,trucco
fontana|fountain|fontaine|fuente:Trevi,moneta,acqua,Anita Ekberg,piccione,Bernini,piazza,desiderio,statua,monumento,circo,zoo~messaggio,oggetto,stella,torta,lista
statua|statue|statue|estatua:marmo,David,Libertà,piccione,Medusa,scultore,museo,immobile,pietra,arte,libertà,fontana,monumento,pavimento,circo,faro~messaggio
monumento|monument|monument|monumento:turista,storia,Colosseo,fotografia,piazza,cartolina,eroe,visita,fontana,statua,faro,passato,ospedale,villaggio,medaglia,coraggio~secolo
faro|lighthouse|phare|faro:luce,mare,scogli,nave,Virginia Woolf,isolamento,Alessandria,tempesta,porto,monumento,villaggio,cuffie,biblioteca,statua,campagna,rifugio,fulmine
villaggio|village|village|pueblo:campagna,piccolo,Puffi,Asterix,campanile,pettegolezzo,turistico,tribù,abitante,faro,microscopio,piazza,monumento,quartiere,fungo,blu,parrucchiere
campagna|countryside|campagne|campo:trattore,verde,contadino,silenzio,mucca,topo,letame,weekend,villaggio,fattoria,quartiere,campo,verdura,formaggio,settimana,erba,faro
quartiere|neighborhood|quartier|barrio:Spider-Man,Bronx,vicino,Latino,panettiere,periferia,parrocchia,confine,abitante,campagna,ambasciata,villaggio,farina,pane~grattacielo,potere,ragno
ambasciata|embassy|ambassade|embajada:bandiera,visto,Assange,diplomatico,passaporto,straniero,Ferrero Rocher,spia,quartiere,nazione,campagna,lingua~villaggio,binocolo,satellite,nemico,segreto
automobile|car|voiture|coche:volante,Ferrari,benzina,patente,traffico,ruota,Cars,parcheggio,garage,sedile,padre,meccanico,assicurazione,radio,chiave,autista,bicicletta
bicicletta|bicycle|vélo|bicicleta:pedale,catena,casco,Olanda,E.T.,Giro d'Italia,due ruote,campanello,freno,postino,giro,cestino,garage,moto,automobile,arancia,autobus
moto|motorcycle|moto|moto:casco,Valentino Rossi,Harley-Davidson,vento,due ruote,pelle,impennata,Ducati,bicicletta,autobus,anatra,automobile,treno~aereo,giacca,stivale,borsa
autobus|bus|bus|autobús:fermata,autista,Speed,controllore,sudore,abbonamento,scuola,ritardo,treno,palestra,moto,bicicletta,aereo,volante,taxi,biglietto~automobile
treno|train|train|tren:binario,ritardo,stazione,Agatha Christie,Harry Potter,finestrino,controllore,galleria,carbone,aria condizionata,sedile,linea,sciopero,fischio,autobus,aereo,moto
aereo|airplane|avion|avión:ala,pilota,nuvola,hostess,Wright,turbolenza,aeroporto,Lost,cielo,sedile,vassoio,viaggio,coda,treno,nave,taxi,uniforme
nave|ship|bateau|barco:mare,Titanic,capitano,ancora,crociera,porto,pirata,iceberg,faro,tempesta,marinaio,aereo,barca,squadra,treno,metropolitana~autobus
barca|rowing boat|barque|barca:remo,lago,vela,Caronte,pescatore,due,Venezia,Noè,mare,coppia,nave,metropolitana,superficie,vento,aereo,taxi,animale
metropolitana|subway|métro|metro:sotterraneo,Londra,ora di punta,linea,tornello,topo,musicista,Zazie,cuffie,gente,stazione,folla,città,barca,taxi,traffico,righello
taxi|taxi|taxi|taxi:giallo,New York,tassametro,aeroporto,fischio,De Niro,autista,mancia,tassista,metropolitana,camion,aereo,barca,elicottero,autobus,volante~microfono
camion|truck|camion|camión:rimorchio,autogrill,autostrada,Bud Spencer,merce,clacson,calendario,Optimus Prime,pompiere,spazzatura,taxi,elicottero,metropolitana,razzo,panino,fagiolo,pugno
elicottero|helicopter|hélicoptère|helicóptero:elica,rumore,salvataggio,Leonardo da Vinci,Kobe Bryant,Vietnam,tetto,presidente,camion,razzo,banconota,eroe,casa,taxi,ambulanza~paese,potere
razzo|rocket|fusée|cohete:spazio,NASA,luna,Elon Musk,conto alla rovescia,astronauta,Tintin,fumo,elicottero,ambulanza,satellite,bomba,giornalista,camion,trattore,programma~fabbrica
ambulanza|ambulance|ambulance|ambulancia:sirena,ospedale,incidente,barella,118,corsia d'emergenza,infermiere,scritta al contrario,razzo,trattore,elicottero,ruota,incrocio,assicurazione,siringa,termometro~coda
trattore|tractor|tracteur|tractor:contadino,campo,ruota,lento,fango,protesta,aratro,fieno,campagna,fattoria,ambulanza,freno,razzo,volante,tartaruga,zombie~traccia
ruota|wheel|roue|rueda:gomma,criceto,fortuna,rotondo,invenzione,panoramica,scorta,mulino,trattore,freno,passeggino,cerchio,automobile,volante,gabbia,ambulanza,genio
volante|steering wheel|volant|volante:mani,autista,clacson,Formula 1,curva,automobile,airbag,rotondo,ruota,freno,benzina,meccanico,patente,stadio,trattore,autobus,taxi
freno|brake|frein|freno:pedale,stop,ruota,emergenza,bicicletta,pastiglia,discesa,semaforo,incrocio,volante,benzina,trattore,triangolo,patente~autostrada,invenzione,fortuna
benzina|petrol|essence|gasolina:distributore,prezzo,automobile,petrolio,odore,incendio,Mad Max,tanica,garage,tosaerba,patente,freno,volante,parcheggio,autostrada,qualità,etichetta
patente|driving licence|permis de conduire|carnet de conducir:esame,diciotto anni,fototessera,foglio rosa,polizia,punti,automobile,alcol,autista,benzina,autostrada,volante,parcheggio,incidente,passaporto,freno,galleria
autostrada|highway|autoroute|autopista:casello,autogrill,AC/DC,sorpasso,corsia,limite,coda,Ferragosto,camion,patente,galleria,traffico,inferno,cielo,benzina,parcheggio,panino
galleria|tunnel|tunnel|túnel:buio,montagna,treno,Monte Bianco,luce in fondo,Manica,eco,talpa,autostrada,parcheggio,valle,buco,patente,incidente~risposta,tuono,suono
parcheggio|parking lot|parking|aparcamiento:multa,strisce,automobile,disco orario,manovra,supermercato,parchimetro,introvabile,garage,ora,litigio,galleria,incidente,patente,semaforo,benzina,idraulico
incidente|accident|accident|accidente:ambulanza,assicurazione,frenata,polizia,vetro rotto,Lady Diana,testimone,constatazione,incrocio,parcheggio,traffico,patente,ospedale,rischio,autista,galleria,valigia
traffico|traffic|circulation|tráfico:clacson,semaforo,smog,ora di punta,coda,nervosismo,vigile,Roma,strada,città,tassista,stress,caos,rabbia,scusa,incrocio,incidente
valigia|suitcase|valise|maleta:vacanza,rotelle,smarrita,vestito,albergo,sedersi sopra,Pulp Fiction,peso,spazzolino,stazione,aeroporto,traffico,passaporto,siringa,incidente,biglietto~palestra
passaporto|passport|passeport|pasaporte:frontiera,fototessera,timbro,dogana,cittadinanza,straniero,aeroporto,documento,ambasciata,cittadino,nome,nazione,valigia,biglietto,patente,traffico,mappa
biglietto|ticket|billet|entrada:controllore,concerto,teatro,Willy Wonka,lotteria,coda,strappare,ingresso,fila,spettacolo,cinema,passaporto,mappa,traffico,cerotto,gente,pubblico
mappa|map|carte|mapa:tesoro,X,Google,orientamento,turista,bussola,pirata,Malandrino,viaggio,paese,geografia,distanza,mondo,piano,biglietto,pala,internet
bussola|compass|boussole|brújula:nord,ago,magnete,Jack Sparrow,marinaio,orientamento,scout,oro,mappa,sud,nodo,vacanza,tenda da campeggio,tatuaggio,ferro,biglietto,viaggio
vacanza|holiday|vacances|vacaciones:mare,valigia,agosto,albergo,cartolina,relax,Griswold,ferie,estate,famiglia,cugino,settimana,piano,turista,bussola,viaggio,leone
viaggio|journey|voyage|viaje:Ulisse,mappa,zaino,aereo,Jules Verne,avventura,Marco Polo,partenza,esperienza,lingua straniera,cultura,spazzolino,straniero,tenda da campeggio,mondo,vacanza,frontiera
frontiera|border|frontière|frontera:muro,passaporto,dogana,Messico,filo spinato,nazione,guardia,contrabbando,straniero,viaggio,tenda da campeggio,vacanza,campeggio,bandiera,popolo~bussola,cartolina
tenda da campeggio|tent|tente|tienda de campaña:zaino,picchetti,sacco a pelo,zanzara,scout,circo,montagna,Decathlon,campeggio,viaggio,frontiera,bussola,cartolina,nodo~estate,sangue,spettacolo
campeggio|camping|camping|camping:roulotte,fuoco,zanzara,doccia comune,marshmallow,torcia,natura,Germania,tenda da campeggio,cartolina,buio,frontiera,souvenir,salsiccia,birra~estate,sangue
cartolina|postcard|carte postale|postal:francobollo,saluti,turista,mare,edicola,vacanza,collezione,nostalgia,monumento,saluto,souvenir,campeggio,estate,tenda da campeggio,oggetto~giornalista,fumetto
souvenir|souvenir|souvenir|recuerdo:calamita,palla di neve,turista,ricordo,Torre Eiffel,Cina,polvere,portachiavi,magnete,cartolina,frigorifero,ferro,chiave,campeggio~fotografia,momento,passato
mare|sea|mer|mar:onda,sale,pesce,spiaggia,blu,barca,estate,Mosè,tempesta,isola,conchiglia,asciugamano,costume da bagno,sud,gambero,oceano,fiume
oceano|ocean|océan|océano:Pacifico,balena,profondità,squalo,Vaiana,isola,continente,onda,mare,spiaggia,stomaco,radice~solitudine,abitante,tesoro,dente,martello
spiaggia|beach|plage|playa:sabbia,ombrellone,mare,Baywatch,bikini,castello,conchiglia,sole,bagnino,secchio,crema,tramonto,asciugamano,anguria,gente,isola,costume da bagno
isola|island|île|isla:Robinson Crusoe,Sicilia,mare,palma,naufrago,Lost,tesoro,famosi,solitudine,oceano,abitante,spiaggia,fiume,arancia,speranza,aereo,lago
fiume|river|rivière|río:ponte,Po,Nilo,corrente,argine,pesce,canoa,piena,valle,geografia,acqua,isola,lago,mare,coccodrillo,elettricità,cascata
lago|lake|lac|lago:Garda,Loch Ness,cigno,barca,calma,ghiacciato,Como,Svizzera,superficie,fiume,montagna,ballerina,tempesta,isola,collina,mostro,leggenda
montagna|mountain|montagne|montaña:neve,sci,Everest,Heidi,vetta,Maometto,altitudine,rifugio,altezza,capra,tenda da campeggio,gruppo,valle,aquila,borraccia,lago,collina
collina|hill|colline|colina:Toscana,verde,Beverly Hills,Roma,Teletubbies,vigna,Hobbit,dolce salita,montagna,bosco,misura,lago,giungla~lupo,strada,traffico,bocca
bosco|forest|forêt|bosque:albero,lupo,fungo,Cappuccetto Rosso,Robin Hood,scoiattolo,buio,elfo,cacciatore,fata,fragola,cestino,collina,giungla,nonna,noce,orecchio
giungla|jungle|jungle|selva:Tarzan,Mowgli,scimmia,liana,serpente,Amazzonia,Jumanji,tigre,animale,foresta pluviale,bosco,deserto,tamburo,gabbia,collina,sabbia,urlo
deserto|desert|désert|desierto:sabbia,cammello,Sahara,oasi,miraggio,sete,Lawrence d'Arabia,cactus,borraccia,caldo,acqua,giungla,bicchiere,bosco,onda~collina,vulcano
sabbia|sand|sable|arena:spiaggia,castello,deserto,clessidra,secchio,scarpa,vetro,granello,piede,pala,onda,tempo,giungla,vulcano~caldo,acqua,borraccia
onda|wave|vague|ola:surf,mare,Hokusai,tsunami,capelli,stadio,schiuma,radio,tempesta,oceano,suono,sabbia,vulcano,shampoo,squalo,deserto,grotta
vulcano|volcano|volcan|volcán:Vesuvio,lava,Pompei,Etna,eruzione,cenere,cratere,Islanda,onda,grotta,luna,sabbia,cascata,camino,polvere~deserto,valle
grotta|cave|grotte|cueva:pipistrello,preistoria,Lascaux,Batman,buio,Lourdes,stalattite,Platone,torcia,vulcano,cascata,pietra,vampiro,onda,valle,fuoco,suora
cascata|waterfall|cascade|cascada:Niagara,acqua,rumore,arcobaleno,Marmore,salto,Iguazú,doccia,canoa,rana,fotografia,grotta,valle,barile,fiume,bagno,lavatrice
valle|valley|vallée|valle:fiume,montagna,Aosta,verde,Silicon,Loira,eco,lacrime,cascata,campo,geografia,galleria,roccia,castello,grotta,pietra~ponte
campo|field|champ|campo de cultivo:grano,contadino,calcio (sport),trattore,papavero,spaventapasseri,battaglia,Il gladiatore,mais,girasole,erba,valle,pietra,fattoria,campagna,farina,cascata
pietra|stone|pierre|piedra:Rolling Stones,scolpire,filosofale,muro,duro,Medusa,Stonehenge,preistoria,ghiaia,statua,rene,roccia,campo,grotta,cemento,valle,ferro
roccia|rock|rocher|roca:montagna,arrampicata,duro,Dwayne Johnson,scoglio,Prometeo,geologo,Uluru,spada,pietra,ferro,diamante,valle,corda,sirena,fuoco,campo
ferro|iron metal|fer|hierro:ruggine,magnete,martello,cavallo,Tony Stark,spinaci,Torre Eiffel,età,cancello,salute,braccio,chiodo,roccia,oro,bussola,souvenir,pietra
oro|gold|or|oro:medaglia,anello,Re Mida,lingotto,miniera,pirata,giallo,Klondike,orecchino,catena,tesoro,corsa,collana,bussola,corona,ferro,argento
argento|silver|argent|plata:secondo posto,lupo mannaro,moneta,posata,Argentina,grigio,proiettile,luna,forchetta,vassoio,oro,diamante,pistola,ferro,legno,cemento,nebbia
diamante|diamond|diamant|diamante:anello,Marilyn Monroe,duro,Pantera Rosa,Africa,ladro,carbonio,baseball,carbone,argento,legno,oro,roccia,vestito~pietra,cemento,fame
legno|wood|bois|madera:Pinocchio,falegname,albero,sega,fuoco,tarlo,tavolo,Ikea,matita,barile,culla,porta,ramo,diamante,carbone,argento,petrolio
carbone|coal|charbon|carbón:Befana,miniera,treno,nero,griglia,inquinamento,diamante,Mary Poppins,petrolio,legno,oro,aria,anello,fango,scopa,calzino,nano
petrolio|petroleum|pétrole|petróleo:Arabia Saudita,benzina,nero,Dallas,barile,guerra,plastica,trivella,energia,carbone,fango,legno,polvere~automobile,tosaerba,garage,bottiglia
fango|mud|boue|barro:maiale,pioggia,stivale,terme,Glastonbury,Peppa Pig,macchia,scivolare,traccia,trattore,petrolio,polvere,carbone,prosciutto,salsiccia,banana,ghiaccio
polvere|dust|poussière|polvo:starnuto,scopa,allergia,soffitta,stella,mobile,acaro,cenere,pavimento,ragnatela,bibliotecario,aspirapolvere,souvenir,trapano,tappeto,fango,materasso
albero|tree|arbre|árbol:foglia,Natale,ramo,Newton,genealogia,radice,ombra,scoiattolo,noce,bosco,ascia,pera,ciliegia,foglio,altalena,fiore,mela
fiore|flower|fleur|flor:petalo,ape,primavera,profumo,San Valentino,vaso,nome di donna,allergia,balcone,odore,funerale,cimitero,scusa,giardino,appuntamento,rosa,albero
rosa|rose|rose|rosa:spina,rosso,amore,La bella e la bestia,Titanic,petalo,Piccolo Principe,San Valentino,romanzo,gambero,giardiniere,nome,principessa,unicorno,linea,fiore,erba
erba|grass|herbe|hierba:verde,mucca,tagliaerba,campo,Wimbledon,rugiada,Bob Marley,vicino,prato,giardiniere,giardino,foglia,rosa,contadino,campagna,fiore,ramo
foglia|leaf|feuille|hoja:autunno,albero,Adamo,verde,Canada,tè,vento,rastrello,ramo,erba,pera,radice,rosa~zucca,fungo,vergogna,paradiso
ramo|branch|branche|rama:albero,uccello,ulivo,nido,scimmia,sega,foglia,lago di Como,oliva,radice,legno,seme,foresta pluviale,erba,casa,autunno~rosa
radice|root|racine|raíz:albero,terra,carota,quadrato,dente,origine,profondità,zenzero,numero,capelli,barbabietola,seme,ramo,foglia,lato,oceano,pianta
seme|seed|graine|semilla:pianta,terra,uccello,girasole,frutto,carta,contadino,inizio,anguria,zucca,radice,ramo,giallo,foresta pluviale,alba,fine~foglia
pianta|plant|plante|planta:vaso,acqua,clorofilla,annaffiare,La piccola bottega degli orrori,balcone,ossigeno,medicinale,seme,foresta pluviale,tubo,aria,radice,girasole~fiore,terra,giardiniere
foresta pluviale|rainforest|forêt tropicale|selva tropical:Amazzonia,umidità,scimmia,polmone,tribù,rana velenosa,deforestazione,Sting,giungla,pianta,girasole,ramo,cantina,polizia,seme,grano,fumo
girasole|sunflower|tournesol|girasol:Van Gogh,giallo,sole,seme,olio,campo,alto,Ucraina,grano,foresta pluviale,mais,gigante,pianta,prato~orecchio,notte,pittore
grano|wheat|blé|trigo:farina,campo,Il gladiatore,spiga,pane,giallo,estate,mulino,girasole,prato,panettiere,mais,sole,foresta pluviale~vento,ruota,pasta
prato|meadow|pré|prado:picnic,mucca,erba,margherita,coperta,pecora,Heidi,Windows XP,tosaerba,grano,girasole,divano,rifugio~lupo,sonno,fischio,giardiniere
sole|sun|soleil|sol:giallo,stella,estate,crema solare,Icaro,tramonto,abbronzatura,caldo,pelle,ombra,girasole,giorno,domani,energia,crema,luna,costume da bagno
luna|moon|lune|luna:notte,Armstrong,lupo mannaro,marea,miele,Pink Floyd,formaggio,cratere,argento,astronauta,satellite,mese,telescopio,razzo,uomo,stella,sole
stella|star|étoile|estrella:notte,Hollywood,comete,desiderio,Natale,mare,astronomo,cinque punte,telescopio,sole,nord,destino,albergo,polvere,luna,cielo,neve
cielo|sky|ciel|cielo:blu,nuvola,aereo,uccello,paradiso,infinito,limite,angelo,pilota,aquilone,Dio,ala,stella,anima,autostrada,luna,pioggia
nuvola|cloud|nuage|nube:pioggia,bianco,forma,cielo,Heidi,backup,ovatta,Goku,ombrello,paradiso,sfortuna,aereo,neve,stella,pera,ombra~blu
pioggia|rain|pluie|lluvia:ombrello,Gene Kelly,pozzanghera,Londra,novembre,arcobaleno,danza,bagnato,nuvola,tetto,tristezza,fungo,noia,fango,autunno,vento,neve
neve|snow|neige|nieve:bianco,sci,pupazzo,Natale,Olaf,freddo,palla,slitta,inverno,montagna,traccia,pala,tetto,catena,stivale,pioggia,vento
vento|wind|vent|viento:aquilone,vela,ombrello,Via col vento,mulino,Bora,capelli,Eolo,tempesta,moto,bandierina,aria,gonna,foglia,cappello,pioggia,neve
tempesta|storm|tempête|tormenta:fulmine,mare,Shakespeare,vento,onda,nave,Thor,calma,faro,rifugio,tuono,porto,lago,neve,elettricità,martello~nome
fulmine|lightning|éclair|rayo:Zeus,Harry Potter,tuono,elettricità,Bolt,Franklin,tempesta,Flash,velocità,mito,vento,arcobaleno,corsa,faro,rifugio~neve,nebbia
tuono|thunder|tonnerre|trueno:fulmine,rumore,Thor,paura,temporale,cane sotto il letto,eco,Imagine Dragons,tempesta,arcobaleno,suono,nebbia,elettricità,martello~risposta,valle,galleria
arcobaleno|rainbow|arc-en-ciel|arcoíris:sette,pioggia,pentola d'oro,colore,pace,Dorothy,sole,Rihanna,orgoglio,cascata,fantasia,unicorno,pentola,tuono,nebbia,tramonto,alba
nebbia|fog|brouillard|niebla:Milano,Londra,grigio,fari,Stephen King,Pianura Padana,mistero,visibilità,fumo,arcobaleno,tramonto,leggenda,tuono,alba,argento,cemento~borsa valori
tramonto|sunset|coucher de soleil|atardecer:romantico,arancione,sole,spiaggia,Piccolo Principe,cowboy,Instagram,sera,alba,nebbia,arcobaleno,cappello,candela,fotografia,cena,crema,terremoto
alba|sunrise|lever du soleil|amanecer:gallo,mattina,rosa,sole,inizio,vampiro,discoteca,Spartani,pescatore,panettiere,contadino,tramonto,terremoto,giorno,arcobaleno,ombra,nebbia
terremoto|earthquake|tremblement de terre|terremoto:Richter,macerie,faglia,Giappone,tremare,L'Aquila,San Francisco,sfollati,alba,fuoco,budino,tramonto,fumo~uniforme,robot,ciliegia,balena
fuoco|fire|feu|fuego:calore,pompiere,fumo,Prometeo,accendino,drago,camino,preistoria,prova,campeggio,inferno,cerchio,legno,sigaretta,terremoto,roccia,alba
fumo|smoke|fumée|humo:sigaretta,fuoco,indiani,camino,polmone,nebbia,Vaticano,allarme,razzo,fabbrica,ombra,papa,terremoto,luce,foresta pluviale~accendino,balcone
ombra|shadow|ombre|sombra:Peter Pan,sole,albero,nero,estate,forma,Platone,teatro cinese,luce,caldo,fumo,pera,bambino,alba,fuoco,buio,nuvola
luce|light|lumière|luz:lampadina,sole,velocità,interruttore,tunnel,Dio,candela,bolletta,lampada,anno,giorno,faro,finestra,speranza,distanza,ombra,buio
buio|darkness|obscurité|oscuridad:notte,paura,torcia,cinema,mostro,Darth Vader,blackout,gatto,grotta,lampada,galleria,cantina,bosco,interruttore,lampadina,luce,caldo
caldo|heat|chaleur|calor:estate,sudore,ventilatore,sole,sauna,luglio,deserto,ventaglio,sud,inferno,rubinetto,ombra,buio,freddo,luce,sete,soffitto
freddo|cold|froid|frío:inverno,brivido,cappotto,neve,Siberia,frigorifero,pinguino,raffreddore,ghiaccio,coperta,aria condizionata,sciarpa,nord,cantina,guanto,caldo,estate
estate|summer|été|verano:mare,sole,gelato,zanzara,vacanza,Olivia Newton-John,Ferragosto,Vivaldi,caldo,cugino,ombra,costume da bagno,aria condizionata,maglietta,termometro,inverno,primavera
inverno|winter|hiver|invierno:neve,freddo,Natale,sci,letargo,Il trono di spade,cappotto,Vivaldi,maglione,noce,coperta,ghiaccio,riscaldamento,arancia,minestra,estate,primavera
primavera|spring|printemps|primavera:fiore,rondine,allergia,Botticelli,marzo,Praga,ape,Vivaldi,fragola,Pasqua,inverno,autunno,estate,nido,aria,polvere~miele
autunno|autumn|automne|otoño:foglia,castagna,pioggia,arancione,malinconia,vendemmia,scuola,Vivaldi,zucca,fungo,pera,primavera,inverno,aria,estate,poeta,uva
aria|air|air|aire:respiro,ossigeno,palloncino,montagna,vento,invisibile,Michael Jordan,inquinamento,finestra,autunno,spazio,pianta,carbone,primavera,pianeta,vita,petto
spazio|space|espace|espacio:astronauta,buco nero,Star Wars,razzo,infinito,silenzio,NASA,alieno,satellite,programma,aria,pianeta,autunno,speranza,guerra,numero,cielo
pianeta|planet|planète|planeta:Marte,Saturno,orbita,Terra,Piccolo Principe,Plutone,scimmie,telescopio,mondo,terra,spazio,anello,satellite,abitante,aria~uomo,curiosità
tempo|time|temps|tiempo:orologio,clessidra,Einstein,denaro,ritardo,DeLorean,ruga,guarigione,macchina,giorno,stazione,appuntamento,minuto,sabbia,passato,notte~noia
giorno|day|jour|día:sole,ventiquattro,calendario,marmotta,notte,settimana,agenda,luce,lavoro,caffè,gallo,mattina,tempo,alba,data,anno,stress
notte|night|nuit|noche:luna,sonno,buio,Van Gogh,stella,civetta,discoteca,Sheherazade,giorno,camera,letto,infermiere,panettiere,zanzara,tosse,mattina,telescopio
mattina|morning|matin|mañana:caffè,sveglia,gallo,colazione,alba,oro in bocca,giornale,doccia,spazzolino,abitudine,rasoio,cornetto,giorno,notte,sera,bar,tazza
sera|evening|soir|tarde-noche:cena,tramonto,televisione,aperitivo,abito,pigiama,Maria De Filippi,stanchezza,mattina,settimana,sole,sarto,camera,busta,notte,mese~giorno
settimana|week|semaine|semana:sette,lunedì,weekend,calendario,santa,ufficio,programma,bianca,lista,corso,vacanza,Dio,giorno,mese,computer,anno,sera
mese|month|mois|mes:trenta,affitto,stipendio,calendario,luna,febbraio,dodici,oroscopo,settimana,anno,righello,notte,sera,secolo,capo,lavoro~casa
anno|year|année|año:compleanno,365,Capodanno,bisestile,calendario,zodiaco,luce,scuola,gennaio,candela,dodici mesi,mese,settimana,secolo,data,torta,giorno
secolo|century|siècle|siglo:cento,storia,Hugo,romano,passato,XXI,Novecento,vecchio,Medioevo,anziano,Victor Hugo,museo,anno,ora,data,età,mese
ora|hour|heure|hora:sessanta,lancetta,legale,minuto,punta,parcheggio,lezione,ritardo,orologio,secolo,noia,anno,momento~automobile,litigio,garage,matita
minuto|minute|minute|minuto:sessanta,secondo,microonde,recupero,Andy Warhol,orologio,ritardo,silenzio,ora,momento,stazione,tempo,appuntamento,secolo,data~banana,zuppa
momento|moment|moment|momento:attimo,Polaroid,giusto,attesa,presente,ricordo,adesso,Faust,minuto,data,diavolo,ora,compleanno~lista,semaforo,corridoio,souvenir
data|date|date|fecha:calendario,compleanno,scadenza,storia,agenda,numero,1492,documento,matrimonio,Colombo,scoperta,momento,portafoglio,secolo,giorno,anno,torta
compleanno|birthday|anniversaire|cumpleaños:torta,candela,regalo,palloncino,festa,auguri,ruga,sorpresa,data,anno,nascita,portafoglio,Natale,età,momento,Pasqua~pagliaccio
Natale|Christmas|Noël|Navidad:albero,regalo,Gesù,panettone,dicembre,Mamma ho perso l'aereo,renna,Mariah Carey,tradizione,noce,giocattolo,maglione,palla,pacco,angelo,compleanno,Pasqua
Pasqua|Easter|Pâques|Pascua:uovo,agnello,coniglio,colomba,cioccolato,risurrezione,primavera,lunedì,campana,fine settimana,Natale,festa,silenzio,pace,compleanno,budino,gelato
festa|party|fête|fiesta:musica,palloncino,ballare,invito,alcol,Grande Gatsby,sabato sera,coriandoli,compleanno,bandierina,gente,tovaglia,gioia,sorpresa,vestito,discoteca,Pasqua
fine settimana|weekend|week-end|fin de semana:sabato,riposo,The Weeknd,discoteca,gita,lunedì,venerdì,divano,Pasqua,festa,domani,passato,spesa,mercato,pesce,sciopero~alcol
domani|tomorrow|lendemain|mañana (día):pigrizia,futuro,promessa,Rossella O'Hara,dieta,oggi,sole,rimandare,fine settimana,passato,sveglia,festa,divano,letto,possibilità,progetto~Pasqua
passato|past|passé|pasado:storia,ricordo,nostalgia,DeLorean,museo,fotografia,verbo,ex,secolo,futuro,infanzia,domani,monumento,tempo,gelosia,fine settimana,frase
futuro|future|avenir|futuro:robot,sfera di cristallo,Marty McFly,oroscopo,sogno,incertezza,fantascienza,verbo,domani,possibilità,progetto,passato,infanzia,scienza,età,aspirapolvere,macchina
infanzia|childhood|enfance|infancia:gioco,nostalgia,scuola,cartone animato,nonna,album,innocenza,merenda,ricordo,bambino,passato,futuro,età,zaino,cugino,regola,calendario
età|age|âge|edad:candela,ruga,carta d'identità,bugia,ghiaccio,pensione,numero,Medioevo,ferro,infanzia,calendario,compleanno,documento,secolo,futuro,ufficio postale,nonno
calendario|calendar|calendrier|calendario:mese,avvento,santo,Maya,modella,muro,camionista,domenica,anno,giorno,meccanico,settimana,data,camion,pompiere,età,miracolo
libro|book|livre|libro:pagina,scrittore,biblioteca,copertina,Harry Potter,lettura,segnalibro,Gutenberg,scaffale,conoscenza,bibliotecario,cultura,studente,zaino,ricetta,quaderno,penna
quaderno|notebook|cahier|cuaderno:righe,penna,quadretti,copertina,appunti,spirale,elementari,calligrafia,libro,foglio,pigiama,tovaglia,alfabeto,matita,rivista,lezione~scrivania
penna|pen|stylo|bolígrafo:inchiostro,firma,Bic,taschino,blu,spada,scrittore,tappo,quaderno,contratto,scrivania,libro,matita,foglio,bottiglia,vasca~romanzo
matita|pencil|crayon|lápiz:gomma,temperino,disegno,legno,Ikea,grafite,John Wick,punta,linea,architetto,colore,elezione,penna,foglio,cacciavite,quaderno,pagina
foglio|sheet of paper|feuille de papier|hoja de papel:bianco,stampante,origami,A4,aeroplanino,albero,appunti,taglio,quaderno,matita,pagina,rasoio,penna,lavagna,ufficio,collega,lezione
pagina|page|page|página:libro,numero,angolo piegato,voltare,Google,giornale,bianca,capitolo,sito web,foglio,lavagna,settimana,romanzo,matita,gomma~mattina,opinione
lavagna|blackboard|tableau noir|pizarra:gesso,Bart Simpson,cancellino,interrogazione,nero,matematica,unghia,Einstein,insegnante,allenatore,scuola,pagina,gomma,noia,dito,foglio,forbici
gomma|eraser|gomme|goma de borrar:matita,errore,cancellare,briciola,astuccio,rosa,cattivo odore,disegno,caramella,ruota,lavagna,forbici,linea,pagina,righello,esperienza,vergogna
forbici|scissors|ciseaux|tijeras:tagliare,carta,parrucchiere,sasso,Edward,sarto,punta arrotondata,due lame,capelli,gomma,righello,colla,lavagna,misura,filo~coltello,sega
righello|ruler|règle|regla:centimetro,linea,geometria,retta,trenta,plastica,suora severa,misura,forbici,colla,metropolitana,mese,cucchiaio,gomma,lezione~bottiglia,petrolio
colla|glue|colle|pegamento:appiccicoso,carta,riparare,cavallo,Attak,figurina,bastoncino,slime,unghia,righello,lezione,forbici,marmellata,calciatore,esame~gomma,voto
lezione|lesson|leçon|lección:noia,campanella,Piaget,appunti,guida,pianoforte,vita,Socrate,ora,museo,colla,esame,scuola,conoscenza,righello,voto,fila
esame|exam|examen|examen:ansia,voto,università,patente,maturità,bocciatura,notte prima,suggerimento,studente,risultato,stress,incubo,lezione,palco,colla,domanda~autista
voto|grade|note|nota:dieci,pagella,insufficienza,registro,premio,delusione,genitori,Fonzie,esame,opinione,democrazia,cittadino,diritto,insegnante,domanda,dito,sconfitta
domanda|question|question|pregunta:risposta,punto interrogativo,quiz,curiosità,Amleto,bambino,polizia,Google,offerta,dubbio,voto,soluzione,conoscenza,esame,parola~internet,pagina
risposta|answer|réponse|respuesta:domanda,quiz,42,Gerry Scotti,soluzione,eco,silenzio,dizionario,parola,offerta,problema,voto,lettera,dubbio,esempio~valle,galleria
parola|word|mot|palabra:dizionario,Scarabeo,lettera,promessa,magica,cruciverba,silenzio,bocca,frase,linguaggio,risposta,rivista,domanda,esempio,labbra,tovagliolo~voto
lettera|letter|lettre|carta:busta,francobollo,postino,amore,alfabeto,Hogwarts,Babbo Natale,scarlatta,parola,ufficio postale,sentimento,tastiera,frase,ordine,risposta,storia,invito
frase|sentence|phrase|frase:verbo,punto,Baci Perugina,grammatica,parola,tatuaggio,celebre,soggetto,linguaggio,lettera,storia,geografia,passato,futuro,fine,gol,lingua straniera
storia|history|histoire|historia:passato,Napoleone,guerra,data,Romani,Clio,bugia del bambino,museo,secolo,monumento,frase,geografia,esercito,aquila,arte,arma,lettera
geografia|geography|géographie|geografía:mappa,capitale,fiume,atlante,mondo,bandiera,montagna,nomi cose città,penisola,paese,storia,matematica,valle,giro,frase,scienza~ponte
matematica|mathematics|mathématiques|matemáticas:numero,Pitagora,calcolatrice,equazione,odio,Archimede,Beautiful Mind,quattro,ingegnere,esempio,risultato,problema,conto,lavagna,geografia,scienza,storia
scienza|science|science|ciencia:laboratorio,Galileo,esperimento,microscopio,Nobel,fantascienza,teoria,Frankenstein,metodo,scienziato,matematica,arte,futuro,geografia,numero~telescopio,lente
arte|art|art|arte:museo,Leonardo da Vinci,pennello,Rinascimento,banana con nastro adesivo,bellezza,Banksy,statua,scienza,numero,capolavoro,palloncino,storia,matematica,alfabeto~colore,vernice
numero|number|nombre|número:matematica,tredici,Pitagora,telefono,lotteria,maglia,Fibonacci,infinito,giocatore,ingegnere,calcolatrice,età,data,pagina,radice,fortuna,arte
alfabeto|alphabet|alphabet|alfabeto:lettera,ABC,ventisei,Morse,Grecia,elementari,ordine,Ouija,numero,dizionario,messaggio,quaderno,arte,linguaggio~scienza,debito,olio
dizionario|dictionary|dictionnaire|diccionario:parola,lingua,Zingarelli,significato,pesante,sinonimo,traduzione,Scarabeo,esempio,risposta,linguaggio,alfabeto,numero,frase,anguria,pianoforte~bocca
linguaggio|language|langage|lenguaje:parola,traduzione,grammatica,Babele,gesti,Duolingo,madrelingua,emoji,dizionario,lingua straniera,frase,alfabeto,torre~messaggio,sorriso,pesca,numero
telefono|phone|téléphone|teléfono:chiamata,numero,iPhone,E.T.,cornetta,suoneria,Meucci,messaggio,squillo,satellite,segretaria,schermo,conversazione,problema,voce,computer,mela
computer|computer|ordinateur|ordenador:tastiera,Bill Gates,virus,mouse,ufficio,programma,scacchi,gatto sulla tastiera,collega,scrivania,sistema,topo,segretaria,settimana,telefono,televisione,ricco
televisione|television|télévision|televisión:telecomando,divano,telegiornale,pubblicità,canale,Netflix,antenna,Poltergeist,salotto,sera,programma,ricetta,radio,computer,schermo,serie,sito web
radio|radio|radio|radio:musica,Marconi,automobile,frequenza,Queen,notizia,antenna,onda,canzone,televisione,tastiera,campione,computer,schermo,giornalista,giornale,tetto
tastiera|keyboard|clavier|teclado:lettera,dito,computer,QWERTY,pianoforte,briciola,password,hacker,segretaria,radio,schermo,televisione,macchina fotografica,lezione~segreto,fiducia,internet
schermo|screen|écran|pantalla:cinema,vetro,crepa,luce blu,telefono,pixel,Netflix,crema solare,tastiera,macchina fotografica,televisione,film,squillo,soffitto,radio,fotografia,sole
macchina fotografica|camera|appareil photo|cámara de fotos:flash,obiettivo,Kodak,turista,sorriso,rullino,treppiede,paparazzo,fotografo,fotografia,schermo,tastiera,robot~radio,internet,cartolina,souvenir
fotografia|photograph|photo|fotografía:album,cornice,ricordo,selfie,cheese,Instagram,matrimonio,flash,passato,cascata,monumento,turista,sorriso,formaggio,fotografo,macchina fotografica,robot
robot|robot|robot|robot:metallo,Asimov,WALL-E,Terminator,intelligenza,Giappone,aspirapolvere,captcha,macchina,futuro,fotografia,internet,tappeto,macchina fotografica,messaggio~genio,delfino
internet|internet|internet|internet:Google,wifi,gattini,password,sito,social network,pirata,video,robot,messaggio,sito web,mappa,fotografia,odio,opinione~tastiera,segreto
messaggio|message|message|mensaje:WhatsApp,bottiglia,spunta blu,telefono,Morse,piccione,emoji,segreteria,squillo,fidanzato,internet,password,gruppo,alfabeto,robot,sito web~olio
password|password|mot de passe|contraseña:segreto,123456,dimenticare,asterisco,Alì Babà,hacker,data di nascita,accesso,tastiera,internet,fiducia,messaggio,sito web,ombrello,videogioco~robot,batteria
sito web|website|site web|sitio web:Google,browser,cookie,indirizzo,link,pagina,Amazon,pubblicità,password,videogioco,internet,libro,televisione,messaggio,batteria,casa,strada
videogioco|video game|jeu vidéo|videojuego:Super Mario,joystick,PlayStation,Fortnite,adolescente,livello,Pac-Man,vite,esperienza,capo,sito web,batteria,giocatore,fantasma,password,macchina,cacciavite
batteria|battery|pile|pila:Duracell,scarica,telecomando,polo,energia,coniglio rosa,caricatore,Volta,torcia,videogioco,macchina,sito web,motore~televisione,aria condizionata,cancello,divano
macchina|machine|machine|máquina:ingranaggio,fabbrica,Turing,olio,caffè,tempo,rivoluzione industriale,robot,motore,batteria,videogioco,satellite,prodotto,operaio,aspirapolvere,futuro~sito web
motore|engine|moteur|motor:Ferrari,rombo,olio,pistone,meccanico,cavallo,cofano,ricerca,ingegnere,macchina,satellite,felicità,batteria,telecamera~calciatore,rosso,velocità
satellite|satellite|satellite|satélite:orbita,Sputnik,GPS,luna,parabola,spazio,telefono,spia,motore,telecamera,razzo,pianeta,macchina,microfono,programma~batteria,cuffie
telecamera|video camera|caméra|videocámara:regista,film,sorveglianza,Grande Fratello,microfono,reality,ciak,candid,satellite,fratello,motore,cuffie~macchina,stampante,palco,giornalista,cantante
microfono|microphone|micro|micrófono:cantante,Sanremo,voce,karaoke,discorso,fischio,podcast,Freddie Mercury,palco,telecamera,giornalista,canzone,cuffie,persona,satellite,stampante,premio
cuffie|headphones|casque|auriculares:musica,orecchio,DJ,metropolitana,Bluetooth,isolamento,groviglio,gaming,nodo,microfono,stampante,discoteca,faro,telecamera,telecomando~radio,festa
stampante|printer|imprimante|impresora:inchiostro,carta inceppata,ufficio,toner,odio,foglio,3D,colore,collega,cuffie,telecomando,microfono,elettricità~piuma,penna,tatuaggio,polpo
telecomando|remote control|télécommande|mando a distancia:televisione,divano,batteria,zapping,litigio,canale,perduto,garage,aria condizionata,cancello,energia,stampante,elettricità,salotto,famiglia,cuffie,torcia
elettricità|electricity|électricité|electricidad:fulmine,scossa,bolletta,Tesla,filo,presa,blackout,Frankenstein,lampadina,anguilla,corrente,elettricista,telecomando,energia,luce,fiume,stampante
energia|energy|énergie|energía:sole,Red Bull,nucleare,petrolio,Einstein,batteria,bambino,crisi,telecomando,elettricità,filo,ala,barile,benzina,torcia,povero,governo
filo|thread|fil|hilo:ago,Arianna,ragno,cucire,uncinetto,gatto,sarto,aquilone,elettricità,aspirapolvere,ragnatela,elettricista,palloncino,energia,vento,nonna,sciarpa
martello|hammer|marteau|martillo:chiodo,Thor,falce,dito schiacciato,giudice,colpo,squalo,muro,ferro,morte,vite,quadro,tempesta,tuono~oceano,dente,pericolo
chiodo|metal nail|clou|clavo:martello,croce,quadro,fisso,fachiro,ruggine,gomma bucata,punta,muro,cacciavite,ferro,vite,trapano,museo~vampiro,chiesa,cimitero
vite|screw|vis|tornillo:cacciavite,Ikea,Archimede,girare,filetto,bullone,trapano,occhiali,videogioco,scaffale,chiodo,elettricista,martello,sega,vasca,matematica,maniglia
cacciavite|screwdriver|tournevis|destornillador:vite,croce,Ikea,elettricista,girare,manico,Doctor Who,punta,chiodo,trapano,sega,matita,interruttore,videogioco,scaffale,maniglia~vampiro
sega|saw|scie|sierra:legno,falegname,L'enigmista,mago,denti,tagliare,albero,prigione,ramo,ascia,cacciavite,trapano,vite,forchetta,pettine~coltello,forbici
trapano|drill|perceuse|taladro:buco,rumore,dentista,muro,domenica mattina,vicino,punta,polvere,vite,tosaerba,cacciavite,sega,ascia,pala,chiodo,aspirapolvere~matita
ascia|axe|hache|hacha:legna,Shining,boia,pompiere,vichingo,albero,Gimli,tagliare,sega,trapano,pala,camino,corno,nano,corda,fuoco,scala
pala|shovel|pelle|pala:buco,neve,tesoro,tomba,sabbia,cantiere,terra,pirata,ascia,corda,trapano,catena,mappa,orecchino~isola,operaio,muratore
corda|rope|corde|cuerda:nodo,arrampicata,saltare,marinaio,cowboy,campana,tiro,legare,violino,chitarra,aquilone,salto,pala,catena,roccia,gioia,ascia
catena|chain|chaîne|cadena:bicicletta,prigioniero,anello,cane,neve,fantasma,sant'Antonio,oro,altalena,corda,tubo,pala,bianco,silenzio,campanello,postino,palla
tubo|pipe|tuyau|tubo:idraulico,acqua,Super Mario,gas,perdita,YouTube,annaffiare,topo,rubinetto,catena,mattone,pianta,pubblicità,corda,cemento~fagiolo,accendino
mattone|brick|brique|ladrillo:muro,rosso,LEGO,tre porcellini,Pink Floyd,muratore,Tetris,libro noioso,cemento,tubo,vernice,luna,forma,catena,giocattolo,pezzo,lupo
cemento|concrete|béton|hormigón:grigio,betoniera,grattacielo,mafia,muro,duro,ponte,impronta,palazzo,muratore,mattone,vernice,pietra,tubo,pennello,argento,nebbia
vernice|paint|peinture|pintura:pennello,colore,imbianchino,muro,odore,fresca,panchina,rullo,secchio,cemento,pittore,mattone,tamburo,ago~arte,naso,benzina
pennello|brush|pinceau|pincel:pittore,vernice,Cinghiale,trucco,setola,tela,barba,Bob Ross,colore,arte,ago,cemento,torcia,quadro,muro,secchio,ragno
ago|needle|aiguille|aguja:pagliaio,filo,siringa,Bella Addormentata,sarta,agopuntura,cruna,tatuaggio,sarto,vaccino,bottone,punto,bussola,pennello,torcia,infermiere,sonno
torcia|flashlight|lampe torche|linterna:buio,batteria,campeggio,blackout,grotta,statua della Libertà,storia di paura,Olimpiadi,ago,accendino,pennello,scatola,telecomando,energia,delfino,cerchio~elettricità
accendino|lighter|briquet|mechero:sigaretta,fiamma,gas,concerto,Zippo,tasca,rubato,candela,fuoco,torcia,scatola,ago,sacco~balcone,fumo,abitudine,fagiolo
scatola|box|boîte|caja:trasloco,Pandora,scarpa,cioccolatini,cartone,gatto,sorpresa,Schrödinger,cosa,biscotto,accendino,sacco,curiosità,pizza,torcia,cestino,caos
sacco|sack|sac|saco:Babbo Natale,pugile,patata,pelo,farina,ladro,spazzatura,juta,scatola,cestino,guanto,polpo,accendino,barile,asciugamano~pane,pasta
cestino|basket|panier|cesta:Cappuccetto Rosso,picnic,mela,bicicletta,carta,vimini,fungo,Yoghi,bosco,sacco,barile,orso,scatola~nonna,lupo,cacciatore,accendino
barile|barrel|tonneau|barril:petrolio,vino,Donkey Kong,birra,Diogene,rum,Niagara,legno,cestino,pirata,cascata,sacco,energia,benzina~pancia,amicizia,amico
musica|music|musique|música:cuffia,ballare,Mozart,Spotify,ritmo,strumento,radio,festa,cuffie,sedia,canzone,musicista,chitarra,discoteca,flauto,tamburo,cuore
canzone|song|chanson|canción:ritornello,cantante,Sanremo,radio,amore,testo,karaoke,doccia,microfono,musica,palco,chitarra,pianoforte,onda~voce,violino,tamburo
chitarra|guitar|guitare|guitarra:corda,Jimi Hendrix,flamenco,falò,plettro,rock,elettrica,Coco,unghia,violino,canzone,pianoforte,esperienza,gonna,musica~salto,aquilone
pianoforte|piano|piano|piano:tasto,bianco e nero,Chopin,coda,Einaudi,sgabello,Beethoven,pesante,lezione,tastiera,dito,chitarra,violino,calcolatrice,gioia,canzone,tamburo
violino|violin|violon|violín:Stradivari,archetto,Paganini,Einstein,Vivaldi,Titanic,mento,corda,chitarra,pianoforte,tamburo,barba,flauto~estate,inverno,primavera,autunno
tamburo|drum|tambour|tambor:ritmo,bacchette,Ringo Starr,rumore,tribù,battaglia,Jumanji,rullo,violino,flauto,riso,giungla,vernice,pianoforte,tromba,cuore,musica
flauto|flute|flûte|flauta:Mozart,topo,Hamelin,soffio,scuola media,buco,Pan,serpente,tamburo,tromba,formaggio,violino,campana,musicista,musica~lingua,giungla
tromba|trumpet|trompette|trompeta:jazz,Louis Armstrong,ottone,Apocalisse,guance,esercito,sordina,Miles Davis,flauto,campana,fine,tamburo,fischio,battaglia,nazione~violino,concerto
campana|bell|cloche|campana:chiesa,Notre-Dame,domenica,mucca,matrimonio,bronzo,Hemingway,Pasqua,prete,suono,corda,tromba,fischio,schiena,flauto,concerto~uovo
fischio|whistle|sifflet|silbato:arbitro,treno,pecora,labbra,cane,vigile,gol,Morricone,partita,muratore,taxi,microfono,campana,concerto,tromba,ballo,incrocio
concerto|concert|concert|concierto:palco,Coldplay,biglietto,folla,San Siro,transenna,bis,accendino,applauso,stadio,gente,cantante,fila,maglietta,musicista,fischio,ballo
ballo|dance|danse|baile:tango,Cenerentola,discoteca,coppia,TikTok,valzer,piedi pestati,John Travolta,ritmo,passo,invito,concerto,suono,fischio,rumore~crisi,litigio
suono|sound|son|sonido:orecchio,velocità,volume,onda,campana,eco,rumore,cassa,sveglia,ballo,tuono,concerto,silenzio~cuffie,orecchino,conchiglia,gara
rumore|noise|bruit|ruido:trapano,vicino,traffico,Shakespeare,tappi,bambino,fastidio,decibel,suono,tosaerba,elicottero,cascata,tamburo,tuono,aspirapolvere,silenzio,curiosità
silenzio|silence|silence|silencio:biblioteca,oro,agnello,notte,mimo,neve,imbarazzo,dito sulle labbra,bibliotecario,solitudine,conversazione,campagna,minuto,risposta,pubblico,rumore,ritmo
ritmo|rhythm|rythme|ritmo:tamburo,cuore,ballo,samba,piede,rap,metronomo,Brasile,musica,passo,silenzio,caffè,rumore~invito,coppia,pavimento,scarpa
film|movie|film|película:popcorn,regista,Oscar,cinema,Netflix,attore,trailer,sottotitoli,telecamera,capolavoro,patatina,pianto,bacio,lacrima,cartone animato,sedile,schermo
cartone animato|cartoon|dessin animé|dibujos animados:Disney,bambino,Topolino,Simpson,sabato mattina,colore,sigla,merenda,infanzia,fumetto,film,fantasia,romanzo,famiglia,giallo~zaino,bambinaia
fumetto|comic|bande dessinée|cómic:Topolino,Marvel,nuvoletta,edicola,Tex,vignetta,supereroe,manga,bolla,eroe,lampadina,cartone animato,romanzo,formica,pensiero,aiuto,film
romanzo|novel|roman|novela:scrittore,amore,capitolo,I promessi sposi,spiaggia,rosa,trama,giallo,poesia,fumetto,pagina,promessa,cartone animato,fiaba~libro,penna,fantasia
poesia|poem|poème|poema:rima,Leopardi,verso,imparare a memoria,amore,Ungaretti,Dante,cuore,memoria,poeta,romanzo,fiaba,sentimento,fumetto,leggenda,dolore~paura
fiaba|fairy tale|conte de fées|cuento de hadas:c'era una volta,Grimm,principessa,lupo,morale,nonna,lieto fine,fata,poesia,leggenda,figlia,bacchetta,romanzo,giornale~pecora,bosco,fame
leggenda|legend|légende|leyenda:Artù,Atlantide,mito,Loch Ness,Will Smith,Zelda,mistero,anziano,fiaba,giornale,felicità,nebbia,poesia,rivista,cavaliere,re,mostro
giornale|newspaper|journal|periódico:notizia,edicola,caffè,titolo,pesce,strillone,Gazzetta dello Sport,quarto potere,bar,mattina,opinione,pagina,giornalista,leggenda,rivista,fiaba,radio
rivista|magazine|magazine|revista:Vogue,parrucchiere,copertina,gossip,sala d'attesa,oroscopo,modella,cruciverba,moda,giornale,notizia,medico,parola,leggenda,pubblicità,libro,quaderno
notizia|news|nouvelle|noticia:telegiornale,falsa,giornalista,urgente,buona,edizione straordinaria,Twitter,colpo di scena,giornale,radio,rivista,pubblicità,uccello,sorpresa,spettacolo,televisione,servizio
pubblicità|advertisement|publicité|publicidad:televisione,Coca-Cola,cartellone,interruzione,slogan,YouTube,persuasione,Mad Men,sito web,notizia,spettacolo,tubo,rivista,gioco~giornale,giocattolo,salotto
spettacolo|show|spectacle|espectáculo:sipario,applauso,Truman,fuochi d'artificio,Broadway,luci,biglietto,Freddie Mercury,circo,teatro,mago,pubblicità,gioco,compagnia,tenda,pubblico,discoteca
gioco|game|jeu|juego:regola,dado,bambino,Monopoli,vincere,trono,calamaro,squadra,cugino,fratello,infanzia,spettacolo,giocattolo,scommessa,pubblicità,bambola,progetto
giocattolo|toy|jouet|juguete:Toy Story,LEGO,Natale,bambola,rotto,soffitta,trenino,batteria non inclusa,gioco,palla,spettacolo,mattone,pezzo,spazzola,figlia~pubblicità,pallone
bambola|doll|poupée|muñeca:Barbie,Chucky,vudù,porcellana,vestito,Russia,capelli,Lars,giocattolo,spazzola,figlia,palla,fidanzato,mosca,gioco,pallone~spettacolo
palla|ball|balle|pelota:rimbalzare,cane,tennis,rotondo,cannone,neve,Natale,bowling,bambola,pallone,giocattolo,materasso,servizio,inverno,catena,carta da gioco~gioco
pallone|football|ballon|balón:calcio (sport),gol,Maradona,cuoio,cortile,parco,bucato,rigore,calcio,calciatore,ragazzo,sport,stadio,palla,carta da gioco,cintura,bullo
carta da gioco|playing card|carte à jouer|naipe:asso,poker,briscola,cuore,Las Vegas,mago,mazzo,Regina di cuori,pallone,dado,coppia,chiave,palla,scacchi~bambola,puzzle,poesia
dado|dice|dé|dado:sei,Giulio Cesare,Monopoli,fortuna,cubo,brodo,Yahtzee,lanciare,gioco,possibilità,lato,quadrato,minestra,carta da gioco,scacchi,pallone,puzzle
scacchi|chess|échecs|ajedrez:re,Kasparov,cavallo,regina,strategia,La regina degli scacchi,morte,64,pezzo,quadrato,cavaliere,torre,intelligenza,genio,bandiera,dado,puzzle
puzzle|jigsaw puzzle|puzzle|rompecabezas:pezzo mancante,pazienza,mille,bordo,Ravensburger,cornice,tavolo,vecchi,pezzo,scacchi,aquilone,marciapiede,dado,altalena,pescatore,fila,quadro
aquilone|kite|cerf-volant|cometa:vento,corda,Afghanistan,spiaggia,cielo,coda,Mary Poppins,volare,filo,puzzle,altalena,ombrello,gente,scacchi,regalo~salto,chitarra
altalena|swing|balançoire|columpio:parco,spinta,dondolare,bambino,catena,ginocchia sbucciate,umore,albero,giardino,aquilone,regalo,bullo,culla,puzzle,palloncino,fantasma,bicicletta
regalo|gift|cadeau|regalo:Natale,fiocco,compleanno,sorpresa,carta,riciclato,Babbo Natale,calzino,cosa,negozio,ospite,vaso,profumo,palloncino,altalena,nascita,pacco
palloncino|balloon|ballon de baudruche|globo:elio,compleanno,Up,Banksy,scoppiare,IT,filo,Nena,pagliaccio,aria,festa,regalo,scommessa,arte,bolla,altalena,lotteria
scommessa|bet|pari|apuesta:cavallo,quota,vincere,Pascal,bookmaker,azzardo,fortuna,debito,sistema,lotteria,palloncino,gioco,calcolatrice,rischio,regalo,sogno~dado
lotteria|lottery|loterie|lotería:numero,milionario,biglietto,fortuna,sogno,Capodanno,gratta e vinci,Napoli,possibilità,premio,scommessa,palloncino,incubo~dado,ruota,spettacolo,concerto
sogno|dream|rêve|sueño:Freud,letto,Martin Luther King,Inception,incubo,cassetto,volare,cuscino,lotteria,fantasia,futuro,camera,sonno,madre,discorso,scommessa~mutande
incubo|nightmare|cauchemar|pesadilla:Freddy Krueger,sudore,urlo,mostro,letto,cadere,Tim Burton,esame,sogno,lotteria,buio,armadio~scommessa,risultato,studente,patente,stress
sport|sport|sport|deporte:palestra,sudore,medaglia,pallone,salute,scarpe da ginnastica,doping,record,sete,borsone,squadra,corpo,partita,corsa~calciatore,calcio,ragazzo
squadra|team|équipe|equipo:maglia,capitano,allenatore,unione,undici,spogliatoio,A-Team,geometria,gruppo,progetto,gioco,giocatore,sport,partita,nave,calcio,piano
partita|match|match|partido:novanta minuti,domenica,arbitro,birra,stadio,risultato,divano,fischio,marito,squadra,giocatore,famiglia,sport,gol~decisione,errore,regola
giocatore|player|joueur|jugador:maglia,numero,Ready Player One,panchina,contratto,infortunio,casinò,joystick,squadra,partita,gol,firma,rischio,videogioco,medaglia~calciatore,vernice
gol|goal|but|gol:rete da calcio,portiere (sport),esultanza,urlo,rigore,VAR,punto,fuorigioco,pallone,calciatore,fischio,arbitro,calcio,giocatore,medaglia,vittoria,guanto
medaglia|medal|médaille|medalla:oro,podio,collo,inno,guerra,mordere,eroe,terzo posto,campione,coraggio,orgoglio,sport,vittoria,gol,gara,collana,unghia
gara|race|course|carrera:traguardo,velocità,cronometro,partenza,tartaruga,pistola,sudore,Formula 1,proiettile,medaglia,premio,viaggio,gol,vittoria,fine,obiettivo~suono
premio|prize|prix|premio:Oscar,Nobel,busta,discorso,lotteria,coppa,produzione,applauso,voto,vittoria,gara,campione,medaglia,sconfitta,invito,lettera,microfono
vittoria|victory|victoire|victoria:podio,Nike,coppa,due dita,esultanza,Churchill,trionfo,spumante,successo,campione,premio,medaglia,sconfitta,gol,bolla,gara,gioia
sconfitta|defeat|défaite|derrota:Waterloo,lacrima,Caporetto,perdere,delusione,scusa,Napoleone,ultimo posto,vittoria,campione,battaglia,voto,premio,corsa,storia,esercito~bugia
campione|champion|champion|campeón:Queen,coppa,medaglia,Rocky,cintura,podio,gratuito,Ali,esempio,vittoria,boxe,sconfitta,corsa,premio,radio,salto,sedile
corsa|running|course à pied|carrera a pie:Forrest Gump,fiatone,maratona,scarpe da ginnastica,Bolt,parco,ladro,oro,campione,salto,sconfitta,calcio,piuma,gambero,distanza,serie,sport
salto|jump|saut|salto:canguro,asta,Super Mario,trampolino,corda,rana,cavalletta,paracadute,cascata,delfino,corsa,calcio,tasca,piscina,rischio,campione,nuoto
calcio|soccer|football|fútbol:pallone,rigore,Maradona,undici,stadio,fuorigioco,Mondiali,FIFA,gol,salto,nuoto,calciatore,squadra,corsa,sci,mano,regola
nuoto|swimming|natation|natación:piscina,cuffia,Phelps,stile libero,delfino,cloro,spalla,corsia,farfalla,calcio,sci,costume da bagno,salto,tennis,intelligenza,tatuaggio,zaino
sci|skiing|ski|esquí:neve,Tomba,montagna,settimana bianca,scarponi,slalom,seggiovia,gesso alla gamba,inverno,gamba,nuoto,tennis,bandierina,calcio,boxe~salto,pugno
tennis|tennis|tennis|tenis:racchetta,Federer,Wimbledon,rete da tennis,pallina gialla,Sinner,terra rossa,ace,servizio,palla,sci,boxe,nuoto,pugno,erba,fragola~calcio
boxe|boxing|boxe|boxeo:guantoni,Rocky,ring,Ali,pugno,KO,paradenti,Tyson,incontro,campione,tennis,quadrato,rabbia,sci~palestra,tigre,nuoto
pugno|fist|poing|puño:boxe,mano chiusa,rissa,Bud Spencer,occhio nero,Tyson,tavolo,Hokuto,rabbia,incontro,tennis,fagiolo,camion~sci,tovaglia,gamba,puzzle
soldi|money|argent|dinero:portafoglio,banca,ricco,Paperone,felicità,ABBA,dollaro,mazzetta,successo,potere,banconota,moneta,zio,sentimento,sorriso~ladro,debito
moneta|coin|pièce de monnaie|moneda:testa o croce,fontana di Trevi,euro,Super Mario,salvadanaio,metallo,Giuda,cambio,borsellino,decisione,fontana,carrello,scelta,testa,argento,banconota,soldi
banconota|banknote|billet de banque|billete:euro,falsario,carta,portafoglio,filigrana,Totò,bancomat,La casa di carta,Leonardo da Vinci,presidente,mancia,regina,moneta,soldi,prezzo,elicottero,stipendio
prezzo|price|prix|precio:sconto,etichetta,inflazione,cartellino,Iva Zanicchi,contrattare,zero,99 centesimi,qualità,benzina,banconota,stipendio,prodotto,moneta,tassa,arbitro,mercato
stipendio|salary|salaire|sueldo:fine mese,busta paga,aumento,capo,sciopero,tasse,affitto,calciatore,mese,lavoro,prezzo,tassa,azienda,ginocchio,banconota,debito,cittadino
tassa|tax|impôt|impuesto:Stato,evasione,Robin Hood,commercialista,IVA,Al Capone,morte,odio,stipendio,debito,prigione,calcolatrice,prezzo,conto~povero,bosco,ladro
debito|debt|dette|deuda:mutuo,Grecia,Lannister,rata,banca,Squid Game,usuraio,pubblico,scommessa,tassa,conto,servizio,stipendio,azienda,casa~ladro,soldi
conto|bill|addition|cuenta:cameriere,ristorante,dividere,scontrino,mancia,matematica,Dracula,sorpresa,banca,debito,azienda,metà,tassa,lavoro,negozio,spesa,vampiro
azienda|company|entreprise|empresa:capo,ufficio,fatturato,Apple,dipendente,logo,fallimento,riunione,padrone,lavoro,conto,stipendio,collega,scrivania,segretaria,debito~tassa
lavoro|job|travail|trabajo:stipendio,ufficio,colloquio,Jobs,curriculum,fatica,lunedì,repubblica,giorno,stress,azienda,esperienza,candidato,riunione,capo,cravatta,settimana
riunione|meeting|réunion|reunión:Zoom,poteva essere una email,sbadiglio,tavolo,PowerPoint,capo,caffè,verbale,azienda,noia,ufficio,collega,lavoro,cliente,sonno,progetto,prodotto
cliente|customer|client|cliente:sempre ragione,negozio,cassa,recensione,avvocato,sconto,fedeltà,reclamo,commesso,affare,riunione,prodotto,supermercato,contratto,opinione,cane,lavoro
prodotto|product|produit|producto:scaffale,etichetta,marca,fabbrica,moltiplicazione,Amazon,scadenza,supermercato,contratto,cliente,affare,carrello,prezzo,riunione,operaio,macchina~bibliotecario
affare|deal|affaire|negocio:stretta di mano,Trump,sconto,firma,Wall Street,occasione,mercatino,diavolo,contratto,cliente,prodotto,documento,elezione,oggetto,lupo,borsa valori~fiducia
contratto|contract|contrat|contrato:firma,clausola,avvocato,diavolo,penna,indeterminato,scadenza,Sirenetta,giocatore,affare,prodotto,documento,cliente,divorzio~forchetta,voce,pettine
firma|signature|signature|firma:penna,contratto,autografo,assegno,falsificare,documento,Zorro,scarabocchio,affare,decisione,divorzio,giocatore,ricco,maschera,spada~portafoglio,data
documento|document|document|documento:carta d'identità,firma,fotocopia,archivio,PDF,passaporto,cartella,polizia,data,portafoglio,contratto,ricco,affare,età,povero~crisi,penna
ricco|rich person|riche|rico:Paperone,yacht,Bill Gates,villa,cammello nella cruna,maggiordomo,Dubai,caviale,soldi,documento,povero,computer,cancello,grattacielo,firma,crisi,zio
povero|poor person|pauvre|pobre:elemosina,Robin Hood,Cenerentola,strada,San Francesco,mensa,Oliver Twist,crisi,ricco,documento,borsa valori,vassoio,pranzo,governo,energia~bosco,ladro
crisi|crisis|crise|crisis:1929,economia,nervi,governo,coppia,Lehman Brothers,mezza età,astinenza,povero,energia,ministro,borsa valori,ricco,assicurazione,fiducia~ballo,litigio
borsa valori|stock market|bourse|bolsa de valores:Wall Street,azioni,toro,grafico,crollo,DiCaprio,rischio,Milano,mercato,crisi,assicurazione,orso,povero,lupo,affare,corno,rosso
assicurazione|insurance|assurance|seguro:incidente,polizza,automobile,vita,truffa,agente,Gli Incredibili,grandine,rischio,borsa valori,vittima,crisi,incrocio,ambulanza,lezione,acqua~povero
paese|country|pays|país:bandiera,inno,confine,Alice,nazionale,mappa,presidente,capitale,nazione,geografia,mondo,governo,medaglia,coniglio,curiosità~elicottero,banconota
nazione|nation|nation|nación:bandiera,inno,ONU,popolo,Sei Nazioni,esercito,confine,patria,Italia,Francia,passaporto,calcio (sport),frontiera,paese,governo,ambasciata,legge
governo|government|gouvernement|gobierno:ministro,crisi,Palazzo Chigi,tasse,ladro,elezione,opposizione,caduta,fiducia,nazione,legge,ginocchio,paese,diritto,povero,energia,stipendio
legge|law|loi|ley:giudice,Murphy,avvocato,tribunale,gravità,infrangere,Hammurabi,codice,cittadino,diritto,governo,giustizia,causa,divorzio,regola,nazione,elezione
diritto|right|droit|derecho:costituzione,dovere,avvocato,donna,sciopero,voto,Beastie Boys,uguaglianza,cittadino,legge,elezione,governo,politica~fabbrica,operaio,stipendio,nazione
elezione|election|élection|elección:scheda,urna,matita,candidato,comizio,sondaggio,Trump,domenica,partito,politico,governo,democrazia,risultato,sindaco,programma,diritto,politica
politica|politics|politique|política:partito,destra e sinistra,parlamento,promessa,litigio a tavola,Aristotele,potere,corruzione,politico,elezione,diritto,bandiera,conoscenza,poltrona~ministro,democrazia,legge
partito|political party|parti|partido político:elezione,tessera,simbolo,comunista,comizio,segretario,parlamento,sinistra,politica,politico,bandiera,democrazia,biblioteca,polizia~piazza,ministro,diritto
bandiera|flag|drapeau|bandera:colore,pirata,vento,luna,tricolore,scacchi,nazione,asta,ambasciata,paese,geografia,mondo,presidente,partito,polizia,quadro,politica
polizia|police|police|policía (cuerpo):sirena,manette,Sting,pistola,multa,ladro,distintivo,113,crimine,uniforme,arma,domanda,incidente,patente,documento,poliziotto,bandiera
esercito|army|armée|ejército:soldato,carro armato,terracotta,generale,mimetica,guerra,marcia,Napoleone,battaglia,tromba,nazione,polizia,pace,storia,bandiera,funerale,sconfitta
guerra|war|guerre|guerra:pace,Tolstoj,soldato,bomba,Troia,trincea,Star Wars,mondiale,esercito,nemico,arma,nonno,petrolio,ferita,storia,rifugio,cavallo
pace|peace|paix|paz:colomba,guerra,John Lennon,hippie,Gandhi,Nobel,arcobaleno,ramo d'ulivo,litigio,battaglia,esercito,Pasqua,rivoluzione~premio,scrittore,scienziato,scienza
battaglia|battle|bataille|batalla:Waterloo,spada,navale,cuscino,esercito,Braveheart,Lepanto,generale,tamburo,nemico,campo,pace,rivoluzione,giustizia,sconfitta,guerra,libertà
rivoluzione|revolution|révolution|revolución:Francia,Che Guevara,ghigliottina,1789,Lenin,barricata,Copernico,industriale,popolo,battaglia,libertà,testa,pace,giustizia~guerra,democrazia,cornetto
libertà|freedom|liberté|libertad:statua,New York,prigione,Mandela,uccello,William Wallace,Delacroix,farfalla,democrazia,rivoluzione,giustizia,gabbia,ala,battaglia~arte,pietra,museo
giustizia|justice|justice|justicia:bilancia,tribunale,Batman,benda,giudice,Themis,spada,vendetta,libertà,democrazia,battaglia,cavaliere,legge,avvocato,pirata,rivoluzione,potere
democrazia|democracy|démocratie|democracia:voto,Atene,dittatura,parlamento,popolo,elezione,Pericle,libertà,giustizia,potere,partito,sciopero,abitante,nazione~politica,ministro,rivoluzione
potere|power|pouvoir|poder:trono,Spider-Man,anello,Machiavelli,presidente,soldi,Voldemort,corruzione,politica,conoscenza,poltrona,democrazia,sciopero,principe,giustizia,crimine,morte
sciopero|strike|grève|huelga:treno,venerdì,sindacato,operaio,Francia,piazza,fame,cartello,fabbrica,diritto,stipendio,potere,crimine,democrazia,omicidio,fine settimana,pesce
crimine|crime|crime|crimen:prigione,CSI,ladro,Gotham,indizio,polizia,mafia,castigo,sciopero,omicidio,pistola,microscopio,città,angolo,potere,rapina~prova
omicidio|murder|meurtre|asesinato:arma,Cluedo,detective,sangue,movente,alibi,Agatha Christie,Orient Express,indizio,crimine,rapina,vittima,sciopero,pistola,treno,assassino~prova
rapina|robbery|braquage|atraco:banca,passamontagna,pistola,La casa di carta,ostaggio,Dalí,gioielleria,fuga,borsone,piano,ladro,omicidio,crimine,fucile,banconota,baffi,maschera
pistola|gun|pistolet|pistola:proiettile,James Bond,cowboy,acqua,duello,polizia,roulette russa,grilletto,rapina,gara,poliziotto,spada,fucile,arma,crimine,argento,omicidio
fucile|rifle|fusil|fusil:cacciatore,cecchino,soldato,Cechov,Garibaldi,doppietta,safari,mirino,binocolo,pistola,spada,barba,rapina,bomba~omicidio,proiettile,coraggio
spada|sword|épée|espada:Excalibur,cavaliere,Zorro,laser,duello,samurai,roccia,Damocle,giustizia,battaglia,trono,penna,pistola,arma,fucile,bomba,proiettile
bomba|bomb|bombe|bomba:Hiroshima,esplosione,filo rosso,conto alla rovescia,Oppenheimer,calorie,artificieri,terrorista,rifugio,guerra,spada,proiettile,esperimento,razzo,dieta,fucile,arma
proiettile|bullet|balle de fusil|bala:pistola,Matrix,argento,foro,giubbotto,sceriffo,velocità,Kennedy,gara,bomba,arma,spada,vassoio,forchetta~suono,luce,poliziotto
arma|weapon|arme|arma:Cluedo,guerra,delitto,porto d'armi,duello,museo,polizia,letale,omicidio,spada,proiettile,pistola,storia,bomba,indizio~coltello,assassino
malattia|illness|maladie|enfermedad:febbre,letto,virus,ospedale,Molière,medicina,contagio,certificato,medico,zuppa,termometro,computer,farmacia,qualità,pigiama,raffreddore~tosse
febbre|fever|fièvre|fiebre:termometro,trentotto,sudore,sabato sera,brivido,scuola saltata,aspirina,delirio,malattia,dolore,raffreddore,infermiere,tosse,freddo,paura,farmacia~gruppo di amici
raffreddore|cold (illness)|rhume|resfriado:naso,fazzoletto,starnuto,inverno,tosse,tisana,Rudolph,vitamina C,arancia,freddo,febbre,malattia,dolore~miele,petto,caramella,tasca
tosse|cough|toux|tos:sciroppo,gola,fumatore,teatro,miele,notte,gomito,caramella,raffreddore,petto,dolore,medicina,luna,braccio,bambino,febbre,ferita
dolore|pain|douleur|dolor:aspirina,ferita,urlo,dentista,parto,cuore spezzato,Leopardi,mignolo contro lo spigolo,schiena,tacco,febbre,tosse,raffreddore,medicina,farmacia,poesia,poeta
ferita|wound|blessure|herida:cerotto,sangue,sale,cicatrice,guerra,disinfettante,ginocchio,Harry Potter,dolore,operazione,medicina,siringa,tosse,pillola,alcol~gamba,preghiera
medicina|medicine|médicament|medicina:pillola,sciroppo,foglietto illustrativo,ricetta,amara,zucchero,Ippocrate,dose,farmacia,malattia,farmacista,ferita,tosse,dolore,siringa~caffè,cucchiaio
pillola|pill|pilule|pastilla:Matrix,acqua,blu,anticoncezionale,blister,dose,amara,Morpheus,medicina,farmacista,siringa,metodo,ferita,vaccino,ricetta~sistema,cappotto
siringa|syringe|seringue|jeringuilla:ago,vaccino,paura,braccio,infermiere,sangue,Pulp Fiction,insulina,pillola,ferita,operazione,valigia,medicina,virus,veterinario,ambulanza,termometro
vaccino|vaccine|vaccin|vacuna:Covid,braccio,ago,mucca,Pasteur,no vax,influenza,neonato,siringa,veterinario,virus,latte,pillola,operazione,maschera,minestra~spalla
virus|virus|virus|virus:Covid,computer,mascherina,contagio,influenza,laboratorio,Wuhan,zombie,malattia,vaccino,operazione,carta igienica,siringa,allergia,maschera,minestra,cervello
operazione|surgery|opération|operación:chirurgo,bisturi,anestesia,cicatrice,allegro chirurgo,sala,Grey's Anatomy,sangue,ospedale,ferita,virus,allergia,cerotto,siringa,guanto,dentista,vaccino
allergia|allergy|allergie|alergia:primavera,polline,starnuto,arachide,gatto,polvere,prurito,occhi rossi,fiore,operazione,cerotto,zanzara,aspirapolvere,virus,gravidanza~Pasqua,fragola
cerotto|plaster|pansement|tirita:ferita,ginocchio,strappare,sangue,bambino,vescica,nicotina,disinfettante,farmacista,farmacia,infermiere,allergia,gravidanza,operazione,biglietto,nascita,alcol
gravidanza|pregnancy|grossesse|embarazo:nove mesi,pancia,voglie,cicogna,test,nausea,ecografia,Juno,madre,figlio,nascita,cerotto,risata,stomaco,allergia,morte,neonato
nascita|birth|naissance|nacimiento:neonato,cicogna,Venere,ospedale,compleanno,cometa,fiocco,cordone,vita,gravidanza,morte,regalo,cerotto,funerale,pacco~donna,conchiglia
morte|death|mort|muerte:falce,cimitero,Settimo sigillo,funerale,scheletro,nero,Venezia,Voldemort,vita,tassa,fine,scacchi,nascita,martello,applauso,gravidanza,croce
funerale|funeral|enterrement|funeral:bara,nero,fiore,lacrima,prete,cimitero,marcia,quattro matrimoni,morte,applauso,vita,vampiro,nascita,salute,Bibbia,chiesa,croce
vita|life|vie|vida:morte,Benigni,nascita,DNA,respiro,cellula,Monty Python,linea della mano,lezione,assicurazione,acqua,funerale,salute,microscopio,sonno,petto,aria
salute|health|santé|salud:mela,medico,brindisi,starnuto,sport,dieta,ferro,desiderio di Capodanno,vitamina,acqua,sonno,verdura,corpo,succo,bicchiere,sete,vita
sonno|sleep|sommeil|sueño (dormir):letto,Bella Addormentata,russare,pecora,cuscino,sbadiglio,otto ore,caffè,salute,camera,materasso,pigiama,culla,sveglia,notte,dieta,riunione
dieta|diet|régime|dieta (alimentaria):bilancia,insalata,lunedì,mediterranea,fame,prova costume,calorie,Dukan,salute,peso,domani,linea,modella,sonno,sigaretta,bomba,droga
sigaretta|cigarette|cigarette|cigarrillo:accendino,fumo,polmone,Marlboro,pausa,vizio,Humphrey Bogart,posacenere,abitudine,balcone,fuoco,dieta,droga,sonno,concerto,foresta pluviale,panino
droga|drug|drogue|droga:Breaking Bad,Pablo Escobar,spacciatore,dipendenza,Trainspotting,cane antidroga,Amsterdam,overdose,sigaretta,farmacista,dieta~sonno,salute
amore|love|amour|amor:San Valentino,bacio,Romeo,Cupido,farfalla,cieco,matrimonio,Beatles,cuore,odio,fidanzato,coppia,rosa,canzone,metà,felicità~mela
odio|hate|haine|odio:nemico,amore,rabbia,vendetta,guerra,social network,suocera,bullo,tassa,stampante,sveglia,matematica,opinione,felicità,tristezza,giustizia,internet
felicità|happiness|bonheur|felicidad:sorriso,Al Bano e Romina,Will Smith,gelato,lacrima,soldi,ricerca,Pharrell Williams,sentimento,tristezza,gioia,odio,leggenda,motore,amore,paura~potere
tristezza|sadness|tristesse|tristeza:lacrima,pioggia,Inside Out,gelato,blu,pagliaccio,addio,lunedì,sentimento,felicità,gioia,paura,occhio,odio,rabbia~circo,trucco
paura|fear|peur|miedo:buio,ragno,urlo,brivido,Halloween,fantasma,Dante,novanta,tuono,siringa,coraggio,dentista,rabbia,tristezza,felicità,gioia,febbre
rabbia|anger|colère|ira:Hulk,rosso,urlo,cane,pugno,Achille,peccato capitale,traffico,odio,paura,gioia,boxe,orgoglio,tristezza,sorpresa,muscolo,verde
gioia|joy|joie|alegría:sorriso,Beethoven,lacrima,Inside Out,esultanza,neonato,saltare,festa,sentimento,tristezza,sorpresa,felicità,rabbia,pianoforte,corda,pianto,paura
sorpresa|surprise|surprise|sorpresa:uovo di Pasqua,Kinder,compleanno,regalo,bocca aperta,festa,colpo di scena,scatola,conto,gioia,cosa,speranza,notizia,rabbia,sentimento,biscotto~paura
speranza|hope|espoir|esperanza:verde,ultima a morire,Pandora,Obama,Star Wars,naufrago,preghiera,luce,sorpresa,sentimento,cambiamento,isola,gelosia,gioia,bacio,scatola,curiosità
sentimento|feeling|sentiment|sentimiento:cuore,amore,romanticismo,poeta,diario,nostalgia,Morris Albert,confuso,felicità,tristezza,lettera,gioia,lacrima,ricordo,speranza,bacio,poesia
bacio|kiss|baiser|beso:labbra,Perugina,Klimt,rospo,vischio,Giuda,San Valentino,film,principe,rossetto,fidanzato,amore,stazione,bocca,lingua,sentimento,abbraccio
abbraccio|hug|étreinte|abrazo:braccio,orso,amico,koala,gratis,addio,aeroporto,calore,madre,consiglio,bacio,gelosia,sentimento,vergogna~marmellata,miele,bianco
gelosia|jealousy|jalousie|celos:Otello,fidanzato,verde,telefono controllato,ex,tradimento,fratello minore,litigio,figlia,abbraccio,vergogna,divorzio,fazzoletto,passato,speranza,bacio,orgoglio
vergogna|shame|honte|vergüenza:guancia rossa,foglia di fico,Game of Thrones,nascondersi,Cersei,errore,nudo,Adamo,rosso,gelosia,orgoglio,corpo,abbraccio,coraggio,esperienza,gomma~foglia
orgoglio|pride|fierté|orgullo:pregiudizio,leone,pavone,Jane Austen,peccato capitale,arcobaleno,medaglia,genitori,coraggio,vergogna,rabbia,gelosia,solitudine,esempio,voto~zoo,circo
coraggio|courage|courage|valor:leone,eroe,cane fifone,soldato,Don Abbondio,Ribelle,medaglia,paura,pericolo,petto,orgoglio,solitudine,vergogna,amicizia,monumento~zoo,circo
solitudine|loneliness|solitude|soledad:Garcia Marquez,cent'anni,isola,gatto,Robinson Crusoe,vecchiaia,silenzio,Pausini,coraggio,amicizia,orgoglio,ricordo~abitante,oceano,tesoro,vergogna,fortuna
amicizia|friendship|amitié|amistad:cane,braccialetto,Frodo e Sam,fiducia,segreto,Facebook,birra,per sempre,amico,solitudine,ricordo,tatuaggio,coraggio,fortuna,faccia~pancia,barile
ricordo|memory|souvenir (mémoire)|recuerdo (memoria):fotografia,elefante,nostalgia,Proust,Alzheimer,diario,infanzia,Dory,passato,momento,souvenir,memoria,sentimento,amicizia,fortuna,solitudine,sfortuna
fortuna|luck|chance|suerte:quadrifoglio,ruota,coccinella,tredici,ferro di cavallo,lotteria,Gastone,bendata,scommessa,dado,numero,ricordo,sfortuna,borsellino,amicizia,noia~premio
sfortuna|bad luck|malchance|mala suerte:gatto nero,specchio rotto,diciassette,Paperino,scala,Fantozzi,sale,nuvola,specchio,fortuna,noia,strega,anatra,ricordo,scherzo~pompiere,cantina
noia|boredom|ennui|aburrimiento:sbadiglio,Moravia,riunione,domenica pomeriggio,pioggia,orologio,lezione,Bart Simpson,fila,museo,sfortuna,scherzo,ora,lavagna,fortuna,risata,sonno
scherzo|joke|blague|broma:aprile,telefonata,risata,Amici miei,carnevale,cuscino rumoroso,Joker,amico,collega,campanello,noia,pesce,sfortuna,pianto,arancia,maschera~fortuna
risata|laugh|rire|risa:barzelletta,iena,solletico,Joker,comico,pancia,contagiosa,Stanlio e Ollio,scherzo,pianto,zio,spalla,gravidanza,noia,urlo,piuma,piede
pianto|crying|pleurs|llanto:lacrima,neonato,cipolla,fazzoletto,film,Titanic,muro,coccodrillo,risata,urlo,gioia,scherzo,stress,aglio~tasca,raffreddore,naso
urlo|scream|cri|grito:Munch,paura,Tarzan,Tardelli,stadio,film horror,gola,mercato,folla,aiuto,rabbia,incubo,voce,dolore,gol,pianto,stress
stress|stress|stress|estrés:lavoro,esame,traffico,yoga,capelli bianchi,pallina antistress,scadenza,cortisolo,problema,urlo,fiducia,giorno,tappeto,pianto~progetto,data,prodotto
fiducia|trust|confiance|confianza:amico,banca,governo,segreto,bugia,cadere all'indietro,stretta di mano,password,amicizia,politico,stress,urlo,crisi,ministro~affare,incontro,tastiera
idea|idea|idée|idea:lampadina,Platone,genio,invenzione,cervello,Eureka,Ikea,doccia,pensiero,lampada,scoperta,problema,ruota~grotta,metà,ombra,capolavoro
pensiero|thought|pensée|pensamiento:Rodin,Cartesio,cervello,filosofo,nuvoletta,insonnia,viola,telepatia,idea,problema,dubbio,fumetto,soluzione,caffè,pecora~zombie,testa
problema|problem|problème|problema:matematica,soluzione,Houston,compito,treno che parte alle nove,Fantozzi,telefono,stress,pensiero,ingegnere,numero,risposta,astronauta,idea,verità~scrivania,scuola
soluzione|solution|solution|solución:problema,enigma,chimica,lente a contatto,Settimana Enigmistica,risposta,Sherlock Holmes,cubo di Rubik,verità,differenza,domanda,pensiero,bugia~detective,lente,indizio,idea
verità|truth|vérité|verdad:bugia,giuramento,tribunale,X-Files,nuda,Pinocchio,obbligo,Jim Carrey,soluzione,Bibbia,maschera,problema,segreto~età,scusa,fiducia,politico
bugia|lie|mensonge|mentira:naso,Pinocchio,gambe corte,politico,poligrafo,curriculum,scusa,tradimento,verità,età,fiducia,errore,segreto,motivo,soluzione,discorso,promessa
segreto|secret|secret|secreto:diario,spia,cassaforte,Pulcinella,sussurro,password,Victoria,tomba,fiducia,amicizia,sorella,cosa,chiave,cassetto,amico,bugia,errore
errore|mistake|erreur|error:gomma,matita rossa,404,scusa,umano,imparare,calcolo,arbitro,esperienza,vergogna,bugia,motivo,segreto,scelta,regola,ingegnere~ruota
scelta|choice|choix|elección (opción):bivio,Matrix,Sophie,menù,dubbio,moneta,Hercules,cavo rosso o blu,possibilità,incrocio,decisione,errore,motivo,ristorante,segreto,regola~sistema
motivo|reason|raison|motivo:perché,scusa,delitto,ragione,causa,melodia,ricorso,tappezzeria,errore,scelta,regola,bugia,effetto,ordine~sconfitta,segreto,caos
regola|rule|règle (norme)|regla (norma):arbitro,Fight Club,gioco,scuola,eccezione,infrangere,fuorigioco,cartello,motivo,ordine,errore,infanzia,bambino,legge,scelta,caos,calcio
ordine|order|ordre|orden:armadio,alfabeto,generale,Marie Kondo,caos,ristorante,Amazon,Fenice,metodo,uniforme,scaffale,capo,regola,lettera,motivo,cambiamento~camera
caos|chaos|chaos|caos:disordine,farfalla,traffico,Joker,camera di un adolescente,universo,trasloco,greco antico,ordine,cambiamento,regola,inizio,cassetto,borsa,scatola~motivo,fine
cambiamento|change|changement|cambio:bruco,Obama,trasloco,Gattopardo,camaleonte,climatico,taglio di capelli,Bowie,caos,inizio,farfalla,speranza,colore,ordine,fine,scatola~regola
inizio|beginning|début|principio:alba,fine,via,Genesi,gennaio,prima pagina,Batman,seme,cambiamento,Bibbia,caos,causa,punto,sipario,palestra,anno~anguria
fine|end|fin|fin:titoli di coda,morte,traguardo,The Doors,addio,punto,Apocalisse,inizio,sipario,causa,tromba,cambiamento,risultato,gara,obiettivo,frase,gol
causa|cause|cause|causa:effetto,tribunale,avvocato,scintilla,domino,perché,ribelle senza,motivo,fine,risultato,legge,divorzio,farfalla,bacchetta,inizio,esempio~cambiamento
risultato|result|résultat|resultado:partita,matematica,analisi del sangue,elezione,uguale,esame,totocalcio,somma,esempio,differenza,calcolatrice,causa,fine,marito,birra,gemello~inizio
esempio|example|exemple|ejemplo:dizionario,imitare,genitori,insegnante,modello,campione,matematica,caso,risultato,differenza,incontro,causa,progetto,risposta,parola,orgoglio,voto
differenza|difference|différence|diferencia:Settimana Enigmistica,sottrazione,gemello,resto,uguale,confronto,trova,raccolta,risultato,esempio,progetto,soluzione,piano~anima,fratello,sorella,causa
progetto|project|projet|proyecto:architetto,Erasmus,Manhattan,scadenza,squadra,PowerPoint,futuro,strega di Blair,ingegnere,differenza,piano,riunione,esempio,consiglio,palazzo,lingua straniera,studente
piano|plan|plan|plan:strategia,B,A-Team,rapina,professore,mappa,vacanza,Marshall,appartamento,palazzo,balcone,scala,ascensore,progetto,consiglio,turista,scacchi
consiglio|advice|conseil|consejo:nonna,amico,oroscopo,non richiesto,psicologo,saggio,gratis,TripAdvisor,aiuto,abbraccio,piano,barba,progetto,promessa~rivista,mese,destino
aiuto|help|aide|ayuda:SOS,Beatles,112,urlo,mano,amico,volontario,supereroe,consiglio,promessa,gruppo,fumetto,piano,decisione~mela,fragola,amore
promessa|promise|promesse|promesa:mignolo,politico,anello,matrimonio,marinaio,I promessi sposi,dito incrociato,Capodanno,politica,domani,candidato,parola,terra,aiuto,decisione,romanzo,mano
decisione|decision|décision|decisión:moneta,giudice,capo,bivio,dubbio,firma,arbitro,Ponzio Pilato,scelta,promessa,opinione,aiuto,esperienza~fischio,errore,partita,regola
opinione|opinion|avis|opinión:sondaggio,social network,suocera,talk show,recensione,litigio,voto,giornale,odio,decisione,esperienza,elezione,cliente,promessa,conoscenza,internet,ospite
esperienza|experience|expérience|experiencia:curriculum,colloquio,barba bianca,Jimi Hendrix,errore,viaggio,anziano,videogioco,candidato,lavoro,opinione,conoscenza,Dio,chitarra,capo,decisione,intelligenza
conoscenza|knowledge|connaissance|conocimiento:libro,mela,Adamo,scuola,Wikipedia,potere,Socrate,curiosità,esperienza,intelligenza,paradiso,lezione,domanda,zaino,opinione,politica,poltrona
intelligenza|intelligence|intelligence|inteligencia:Einstein,artificiale,quoziente,ChatGPT,delfino,scacchi,volpe,secchione,genio,cervello,robot,conoscenza,curiosità,esperienza,fantasia,nuoto,tatuaggio
curiosità|curiosity|curiosité|curiosidad:gatto,bambino,serratura,Marte,Alice,scienziato,Pandora,vicino,conoscenza,domanda,fantasia,intelligenza,scatola,rumore,memoria,coniglio,paese
fantasia|imagination|imagination|imaginación:bambino,unicorno,Rodari,Disney,scrittore,sogno,SpongeBob,arcobaleno,curiosità,memoria,cartone animato,corno,intelligenza,attenzione,ananas,quadrato~romanzo
memoria|memory (mind)|mémoire|memoria:elefante,Memento,Dory,chiavetta USB,post-it,poesia,Alzheimer,gioco delle coppie,cervello,ricordo,fantasia,attenzione,lista,curiosità,dubbio~passo,zoo
attenzione|attention|attention|atención:cartello,cane,pavimento bagnato,insegnante,gradino,like,scossa,fragile,memoria,dubbio,pericolo,vaso,fantasia,possibilità,scuola,esempio,marciapiede
dubbio|doubt|doute|duda:Amleto,Cartesio,punto interrogativo,bivio,San Tommaso,quiz,indizio,sopracciglio alzato,decisione,scelta,domanda,attenzione,possibilità,pensiero,memoria,rischio,risposta
possibilità|possibility|possibilité|posibilità:porta,probabilità,futuro,seconda,dado,scelta,lotteria,Eminem,dubbio,rischio,incrocio,attenzione,pericolo,progetto,domani~minestra,gioco
rischio|risk|risque|riesgo:casinò,Risiko,equilibrista,paracadute,assicurazione,azzardo,casco,borsa,borsa valori,obiettivo,possibilità,pericolo,giocatore,salto,incidente,scommessa,dubbio
pericolo|danger|danger|peligro:cartello,teschio,squalo,alta tensione,burrone,rosso,Dangerous,coraggio,rischio,successo,attenzione,possibilità,obiettivo,eroe,petto~regola,sciopero
successo|success|succès|éxito:fama,tappeto rosso,vittoria,scala,Hollywood,invidia,applauso,soldi,pericolo,obiettivo,rischio,missione~pompiere,sfortuna,cantina,passo,attore
obiettivo|goal (aim)|objectif|objetivo:bersaglio,fotografo,traguardo,Capodanno,missione,freccia,Risiko,lista,macchina fotografica,centro,rischio,successo,modella,pericolo,abitudine,gara,fine
missione|mission|mission|misión:Tom Cruise,Apollo 13,Africa,suora,spia,impossibile,soldato,Dio,obiettivo,abitudine,binocolo,sorella,successo~fame,diamante,corno,padre
abitudine|habit|habitude|costumbre:caffè,monaco,routine,mordersi le unghie,Svizzera,ripetizione,sigaretta,mattina,missione,colazione,obiettivo~accendino,balcone,fumo,successo,coltello,croce
Dio|God|Dieu|Dios:chiesa,barba bianca,Bibbia,Morgan Freeman,preghiera,creazione,Michelangelo,cielo,padre,missione,settimana,luce,religione,croce,esperienza~speranza,ginocchio
religione|religion|religion|religión:chiesa,papa,Bibbia,moschea,Marx,preghiera,Buddha,ora alternativa,Dio,croce,folla,pancia~speranza,ginocchio,suora,candela,matrimonio
preghiera|prayer|prière|oración:mani giunte,ginocchio,Madonna,chiesa,rosario,Mecca,candela,Amen,religione,Dio,suora,speranza,croce,Bibbia,reggiseno~gamba,cerotto
Bibbia|Bible|Bible|Biblia:Mosè,comodino d'albergo,Vangelo,Gutenberg,Genesi,prete,apostolo,giuramento,religione,Dio,preghiera,croce,libro,inizio,verità,angelo,mare
croce|cross|croix|cruz:Gesù,chiesa,vampiro,pronto soccorso,Svizzera,tomba,cimitero,X,cacciavite,chiodo,preghiera,Bibbia,angelo,religione,Dio,diavolo,morte
angelo|angel|ange|ángel:ala,aureola,Natale,Lucifero,Charlie,Victoria's Secret,custode,arpa,paradiso,cielo,croce,diavolo,museo,Bibbia,inferno~aereo,uccello
diavolo|devil|diable|diablo:corna,Prada,inferno,Milan,forcone,Faust,coda,Tasmania,affare,incrocio,anima,contratto,angelo,capra,moda,contadino,momento
inferno|hell|enfer|infierno:Dante,fuoco,diavolo,AC/DC,peccato,caldo,Virgilio,girone,paradiso,autostrada,angelo,fantasma~poesia,poeta,paura,sole,sud
paradiso|paradise|paradis|paraíso:Adamo,angelo,Beatrice,nuvola,mela,spiaggia tropicale,Coolio,fiscale,cielo,anima,inferno,fantasma,conoscenza,diavolo,mostro,ala~foglia
fantasma|ghost|fantôme|fantasma:lenzuolo,Ghostbusters,castello,catena,Casper,Pac-Man,Canterville,Patrick Swayze,cimitero,paura,bianco,letto,paradiso,mostro,videogioco,inferno,strega
mostro|monster|monstre|monstruo:Loch Ness,Frankenstein,armadio,Halloween,biscotto,Monsters & Co.,letto,Medusa,incubo,buio,strega,fantasma,camera,paradiso,vampiro,leggenda,lago
strega|witch|sorcière|bruja:scopa,Salem,cappello,gatto nero,Halloween,calderone,Hansel e Gretel,verruca,magia,unghia,pentola,mostro,caramella,vampiro,sfortuna,fantasma,drago
vampiro|vampire|vampire|vampiro:Dracula,sangue,aglio,Twilight,pipistrello,croce,Transilvania,bara,invito,sete,collo,alba,dente,specchio,strega,drago,grotta
drago|dragon|dragon|dragón:fuoco,San Giorgio,Il trono di spade,Cina,cavaliere,Smaug,uovo,Dragon Ball,principessa,vampiro,zombie,strega,alieno,inverno,nord,ginocchio,spada
zombie|zombie|zombie|zombi:The Walking Dead,cervello,Michael Jackson,morto,apocalisse,Romero,lento,tomba,cimitero,virus,drago,alieno,giacca,corpo,vampiro,fata,tartaruga
alieno|alien|extraterrestre|extraterrestre:E.T.,Area 51,UFO,Marte,verde,Sigourney Weaver,Roswell,cerchi nel grano,spazio,zombie,fata,drago,unicorno~dito,bicicletta,telefono,pianeta
fata|fairy|fée|hada:bacchetta,Trilli,ali,Cenerentola,Pinocchio,topolino dei denti,bosco,turchina,fiaba,magia,alieno,unicorno,zombie,sirena,mago~fragola,cacciatore
unicorno|unicorn|licorne|unicornio:corno,arcobaleno,cavallo,vergine,bambina,Scozia,rosa,start-up,fantasia,fata,sirena,gonna,alieno,magia~zombie,miracolo,pentola
sirena|mermaid|sirène|sirena:Ariel,Ulisse,coda,Copenaghen,canto,Starbucks,scoglio,Andersen,poliziotto,ambulanza,pompiere,polizia,unicorno,magia,viaggio,balena,roccia
magia|magic|magie|magia:Harry Potter,bacchetta,coniglio,Disney,Merlino,abracadabra,illusione,strega,mago,fata,sirena,miracolo,scopa,unicorno,tesoro~unghia,pentola
miracolo|miracle|miracle|milagro:Lourdes,San Gennaro,pani e pesci,Gesù,Padre Pio,34ª strada,santo,acqua in vino,magia,tesoro,calendario,sirena,corona,grotta,suora~unicorno,trono
tesoro|treasure|trésor|tesoro:pirata,mappa,Gollum,forziere,isola,oro,caccia,X,pala,corona,anello,miracolo,volpe,orecchino,magia,trono,croce
corona|crown|couronne|corona:re,trono,oro,Elisabetta,dente,Netflix,Fabrizio,alloro,regina,ananas,tesoro,poeta,miracolo,maschera~gioco,potere,televisione
trono|throne|trône|trono:re,spada,corona,bagno,Westeros,Uomini e donne,regina,erede,potere,gioco,maschera,scacchi,tesoro,destino,figlio,figlia~ananas
maschera|mask|masque|máscara:carnevale,Venezia,Zorro,Batman,Jim Carrey,Covid,teatro,Dalí,attore,faccia,trono,destino,verità,corona,anima,arancia,scherzo
destino|fate|destin|destino:oroscopo,Edipo,stella,Forza,mano,tarocchi,lettera nella bottiglia,moira,incontro,maschera,anima,trono,mito~rivista,consiglio,mese,futuro
anima|soul|âme|alma:diavolo,corpo,gemello,21 grammi,musica nera,paradiso,Pixar,Dorian Gray,persona,destino,mito,cielo,maschera~differenza,fratello,sorella,trono
mito|myth|mythe|mito:Zeus,Grecia,Ercole,Icaro,Minotauro,dei,James Dean,Olimpo,leggenda,anima,fulmine,eroe,destino,sole,ala~maschera,debito
cane|dog|chien|perro:abbaiare,osso,guinzaglio,Lassie,fedeltà,pulce,cuccia,postino,padrone,campanello,amicizia,salsiccia,veterinario,attenzione,carta igienica,gatto,prosciutto
gatto|cat|chat|gato:miagolare,sette vite,topo,Garfield,lettiera,Egitto,baffi,stivale,veterinario,padrone,solitudine,animale,tenda,aspirapolvere,unghia,cane,cavallo
cavallo|horse|cheval|caballo:sella,Troia,cowboy,zoccolo,scacchi,Spirit,scommessa,carota,spazzola,colla,principe,binocolo,unicorno,motore,ferro,gatto,mucca
mucca|cow|vache|vaca:latte,Milka,India,campanaccio,erba,bistecca,Svizzera,macchia,prato,carne,macellaio,panna,formaggio,hamburger,campagna,cavallo,maiale
maiale|pig|cochon|cerdo:prosciutto,fango,Peppa Pig,rosa,salvadanaio,Orwell,grugnito,tre,salsiccia,mucca,pecora,panino,moneta,triangolo,cavallo,capra,animale
pecora|sheep|mouton|oveja:lana,insonnia,Dolly,pastore,nera,lupo,formaggio,gregge,prato,fischio,sonno,capra,topo,maiale,mucca,caffè,pensiero
capra|goat|chèvre|cabra:Sgarbi,Heidi,formaggio,corna,montagna,barba,Messi,Picasso,pecora,topo,diavolo,maiale,coniglio,pittore,blu~prato,nuvola
topo|mouse (animal)|souris|ratón:formaggio,gatto,Mickey,buco,trappola,Ratatouille,Tom e Jerry,computer,elefante,flauto,campagna,spazzatura,tubo,cantina,metropolitana,capra,pecora
coniglio|rabbit|lapin|conejo:carota,Pasqua,Alice,mago,Bugs Bunny,Playboy,orecchie,Roger,magia,spazzola,topo,leone,capra,tigre,cavallo,radice,curiosità
leone|lion|lion|león:criniera,re,Simba,savana,Venezia,ruggito,Metro-Goldwyn-Mayer,agosto,orgoglio,zoo,coraggio,gabbia,circo,coniglio,tigre,vacanza,topo
tigre|tiger|tigre|tigre:strisce,Shere Khan,India,Vita di Pi,arancione,Rocky,Salgari,cereali,giungla,gabbia,leone,elefante,coniglio,orso,parcheggio,ape,latte
elefante|elephant|éléphant|elefante:proboscide,Dumbo,avorio,Annibale,memoria,topo,cristalleria,Babar,passo,zoo,ricordo,peso,tigre,orso,cervello,leone,lupo
orso|bear|ours|oso:miele,letargo,Yoghi,Berlino,Baloo,abbraccio,salmone,DiCaprio,marmellata,bianco,elefante,lupo,inverno,cestino,borsa valori,tigre,volpe
lupo|wolf|loup|lobo:Cappuccetto Rosso,luna,Roma,tre porcellini,ululato,branco,pecora,Wall Street,bosco,nonna,fiaba,fame,orso,volpe,elefante,scimmia,mattone
volpe|fox|renard|zorro:furbizia,uva,Piccolo Principe,rosso,Pinocchio,gallina,caccia,pelliccia,principe,intelligenza,vino,lupo,scimmia,rosa,tesoro,orso,serpente
scimmia|monkey|singe|mono:banana,Darwin,King Kong,albero,Gazzè,Tarzan,Gabbani,dispettoso,giungla,ramo,foresta pluviale,zoo,coda,frutta,volpe,serpente,grattacielo
serpente|snake|serpent|serpiente:Eva,veleno,Voldemort,strisciare,Kaa,Cleopatra,muta,Medusa,flauto,giungla,lingua,pelle,scimmia,rana,volpe,uccello,donna
rana|frog|grenouille|rana:stagno,principe,Kermit,salto,verde,Francia,mosca,gracidare,cascata,anatra,serpente,uccello,gallo,scimmia,gallina,delfino~ragno
uccello|bird|oiseau|pájaro:ala,nido,Hitchcock,volare,piuma,gabbia,Twitter,ramo,binocolo,libertà,seme,cielo,rana,gallina,notizia,serpente,gallo
gallina|hen|poule|gallina:uovo,pollaio,Rosita,fattoria,cresta,Banderas,brodo,Galline in fuga,pollo,mais,volpe,gallo,uccello,animale,rana,anatra,dado
gallo|rooster|coq|gallo:alba,Francia,chicchirichì,cresta,San Pietro,pollaio,Tottenham,banderuola,mattina,giorno,gallina,anatra,pescatore,rana,uccello,aquila~papa
anatra|duck|canard|pato:Paperino,stagno,arancia,Donald,brutto,becco,Ducati,quack,parco,rana,gallo,aquila,sfortuna,succo,moto,gallina,squalo
aquila|eagle|aigle|águila:Lazio,America,rapace,Gandalf,montagna,Romani,vista,Hogwarts,anatra,squalo,storia,gallo,balena~occhiali,carota,occhio,lettera
squalo|shark|requin|tiburón:pinna,Spielberg,dente,surf,Australia,sangue,Baby Shark,oceano,pericolo,martello,gabbia,balena,coccodrillo,aquila,onda,anatra,delfino
balena|whale|baleine|ballena:Moby Dick,Pinocchio,Giona,oceano,gigante,plancton,Giappone,canto,stomaco,squalo,delfino,bianco,sirena,aquila,ape~uniforme,robot
delfino|dolphin|dauphin|delfín:Flipper,intelligenza,acquario,salto,tatuaggio,mare,Olimpiadi,sonar,nuoto,pesce,balena,ape,marinaio,squalo,formica,cascata,rana
ape|bee|abeille|abeja:miele,Maia,fiore,pungiglione,alveare,regina,Piaggio,strisce,primavera,formica,delfino,farfalla,balena,parcheggio,tigre~tosse,luna
formica|ant|fourmi|hormiga:cicala,briciola,fila,zucchero,laboriosità,regina,Marvel,formicaio,ape,farfalla,linea,fumetto,delfino,ragno~caffè,cucchiaio,medicina
farfalla|butterfly|papillon|mariposa:bruco,stomaco,ala,Belén,effetto,nuoto,Puccini,fiore,libertà,caos,pancia,amore,formica,ragno,ape,cambiamento,fame
ragno|spider|araignée|araña:tela,Spider-Man,otto,paura,Aragog,mosca,soffitto,Lucia,filo,ragnatela,farfalla,polpo,formica,zanzara,pittore,pennello~zuppa
mosca|fly|mouche|mosca:cacca,ronzio,Russia,Cronenberg,zuppa,ragno,cavallo,tazzina,ragnatela,rana,zanzara,pannolino,bambola,farfalla,tartaruga,cucchiaio,cipolla
zanzara|mosquito|moustique|mosquito:estate,sangue,prurito,ronzio,malaria,notte,zampirone,Jurassic Park,tenda da campeggio,campeggio,mosca,dinosauro,tartaruga,allergia,ragno,coccodrillo~farfalla
tartaruga|turtle|tortue|tortuga:guscio,Ninja,lento,Achille,lepre,cento anni,addominali,Momo,gara,zanzara,coccodrillo,mosca,dinosauro,uovo,noce,trattore,zombie
coccodrillo|crocodile|crocodile|cocodrilo:lacrima,Capitan Uncino,Lacoste,Nilo,borsa,Australia,dente,palude,pianto,squalo,tartaruga,dinosauro,fiume,zanzara,animale,rischio,borsellino
dinosauro|dinosaur|dinosaure|dinosaurio:Jurassic Park,meteorite,fossile,estinto,T-Rex,uovo,Barney,museo,osso,zanzara,coccodrillo,animale,nido,poeta,tartaruga,gabbia~padella
animale|animal|animal|animal:zoo,Noè,fattoria,Orwell,istinto,Piero Angela,cane,domestico,gatto,giungla,cucciolo,zampa,veterinario,gabbia,dinosauro,gallina,coccodrillo
gabbia|cage|cage|jaula:uccello,criceto,sbarre,zoo,Nicolas,prigione,canarino,matto,tigre,leone,pappagallo,squalo,veterinario,animale,nido,piuma,ala
nido|nest|nid|nido:uovo,uccello,ramo,rondine,cuculo,vespa,Pechino,culla,casa,piuma,gabbia,ala,dinosauro,primavera,neonato,animale~albero
piuma|feather|plume|pluma:uccello,cuscino,leggero,Forrest Gump,indiano,Dumbo,solletico,inchiostro,pollo,nido,ala,gabbia,coda,gambero,corsa,risata,piede
ala|wing|aile|ala:aereo,uccello,Icaro,angelo,Red Bull,pollo,castello,farfalla,coda,cielo,piuma,nido,gabbia,libertà,energia,petto,corno
coda|tail|queue|cola:scimmia,cane,capelli,diavolo,lucertola,cavallo,sirena,aereo,ufficio postale,gente,autostrada,aquilone,pianoforte,biglietto,supermercato,ala,corno
corno|horn|corne|cuerno:toro,Napoli,rinoceronte,vichingo,unicorno,scaramanzia,Africa,tradimento,coda,ascia,fantasia,ala,borsa valori,rosso~fame,diamante,missione
colore|colour|couleur|color:arcobaleno,pennello,semaforo,pittore,matita,Pantone,camaleonte,daltonico,quadro,vernice,cartone animato,stampante,frutta,bandiera,rosso,verde,cambiamento
rosso|red|rouge|rojo:sangue,Ferrari,semaforo,fragola,toro,Taylor Swift,vino,vergogna,mutande,pericolo,anguria,ciliegia,rabbia,mattone,pomodoro,colore,blu
blu|blue|bleu|azul:mare,Puffi,Avatar,cielo,Picasso,Modugno,sangue,jeans,pillola,tristezza,occhio,penna,terra,rosso,verde,colore,giallo
verde|green|vert|verde:erba,Hulk,Irlanda,speranza,Shrek,semaforo,ecologia,rana,valle,collina,pera,anguria,alieno,campagna,gelosia,rosso,blu
giallo|yellow|jaune|amarillo:sole,limone,Simpson,Pikachu,taxi,Coldplay,girasole,sottomarino,ufficio postale,mais,tassista,ananas,romanzo,grano,banana,verde,nero
nero|black|noir|negro:notte,Batman,lutto,gatto,buco,caffè,Rolling Stones,pantera,carbone,pepe,ombra,funerale,petrolio,architetto,cioccolato,giallo,bianco
bianco|white|blanc|blanco:neve,sposa,latte,Juventus,Moby Dick,dentifricio,orso,fantasma,panna,riso,foglio,soffitto,papa,lavatrice,farina,nero,forma
forma|shape|forme|forma:cerchio,nuvola,torta,biscotto,geometria,palestra,Tetris,stampo,pera,ombra,bianco,linea,orecchino,mattone,budino,nero,quadrato
cerchio|circle|cercle|círculo:compasso,ruota,Giotto,pi greco,Olimpiadi,fuoco,pizza,Il re leone,forma,orecchino,quadrato,bianco,triangolo,torcia,delfino~nero,linea
quadrato|square (shape)|carré|cuadrato:quattro,SpongeBob,dado,scacchi,radice,ring,Kandinskij,Malevič,lato,punto,cerchio,triangolo,boxe,forma,linea,incrocio,matematica
triangolo|triangle|triangle|triángulo:Pitagora,piramide,Bermuda,Renato Zero,Toblerone,tre,emergenza,amanti,lato,quadrato,linea,maiale,freno,cerchio,punto,numero,matematica
linea|line|ligne|línea:righello,retta,metropolitana,dieta,telefono,rosa,geometria,confine,treno,matita,fila,arrivo,angolo,triangolo,punto,forma,gomma
punto|dot|point|punto:finale,fine,G,esclamativo,ago,sutura,classifica,Kandinskij,frase,gol,quadrato,linea,angolo,triangolo,altezza,inizio,sipario
angolo|corner|coin|esquina:novanta gradi,strada,castigo,calcio (sport),Dirty Dancing,geometria,ragnatela,cottura,linea,punto,altezza,crimine,peso~righello,forma,squadra,triangolo
altezza|height|hauteur|altura:vertigini,basket,metro,torre,montagna,tacco,giraffa,Everest,grattacielo,palazzo,soffitto,tetto,scala,angolo,peso,misura,gigante
peso|weight|poids|peso:bilancia,dieta,palestra,Messico,elefante,chilo,gravità,valigia,schiena,misura,altezza,velocità,centro,linea,angolo,distanza~giustizia
velocità|speed|vitesse|velocidad:autovelox,Ferrari,Bolt,Flash,luce,Sonic,ghepardo,multa,gara,proiettile,suono,distanza,fulmine,peso,altezza,misura,corsa
distanza|distance|distance|distancia:chilometro,mappa,sociale,relazione,Skype,maratona,luce,binocolo,misura,velocità,centro,spia,peso,serie,corsa~altezza,lato
misura|size|taille|tamaño:metro,scarpa,sarto,righello,XL,litro,Hobbit,taglia,chilo,distanza,bilancia,cucchiaio,peso,centro,altezza,linea,collina
centro|centre|centre|centro:bersaglio,freccia,commerciale,città,Guglielmo Tell,gravità,sociale,terra,obiettivo,distanza,misura,lato,peso,superficie~astronauta,legge,velocità
lato|side|côté|lado:oscuro,triangolo,Darth Vader,dado,letto,quadrato,B,forza,centro,superficie,radice,piano,misura,metà,buio,padre,muscolo
superficie|surface|surface|superficie:lago,tavolo,area,sottomarino,ghiaccio,liscia,pavimento,Microsoft,lato,metà,barca,giallo,centro,pezzo,scopa,tappeto~età
metà|half|moitié|mitad:cinquanta percento,mela,amore,Thanos,torta,due,Platone,dividere,pezzo,superficie,coppia,conto,lato,gruppo~grotta,idea,ombra
pezzo|piece|morceau|trozzo:puzzle,torta,LEGO,scacchi,formaggio,ricambio,torre,rompere,metà,gruppo,piatto,superficie,lista,giocattolo,mattone,principessa,altezza
gruppo|group|groupe|grupo:WhatsApp,sangue,Beatles,amico,montagna,Mondiali,squadra,terapia,pezzo,lista,aiuto,messaggio,metà,bellezza,calcio,mondo,progetto
lista|list|liste|lista:spesa,Schindler,Babbo Natale,Tarantino,invitato,desiderio,post-it,attesa,carrello,settimana,obiettivo,gruppo,bellezza,cinema,memoria,pezzo,moda
bellezza|beauty|beauté|belleza:Miss Italia,Venere,specchio,Dostoevskij,estetista,grande,bestia,Elena di Troia,arte,lista,moda,unghia,gruppo,odore~nascita,donna,conchiglia
moda|fashion|mode|moda:Milano,passerella,Armani,Prada,Vogue,Parigi,influencer,modella,rivista,bellezza,odore,diavolo,burro,lista,gusto~nebbia,borsa valori
odore|smell|odeur|olor:naso,profumo,puzza,formaggio,cane,calzino,fiore,pioggia,cucina,vernice,benzina,moda,gusto,piede,buco,bellezza~lista
gusto|taste|goût|gusto:gelato,lingua,amaro,ricetta,pistacchio,cinque,palato,cattivo,odore,moda~bocca,straniero,dizionario,bellezza,panna,cucchiaio,estate
oggetto|object|objet|objeto:smarrito,museo,soffitta,mercatino,collezione,asta,desiderio,volante non identificato,cosa,quadro,capolavoro,affare,borraccia,cartolina,francobollo~salto,bandiera
cosa|thing|chose|cosa:Fantastici Quattro,nomi città,nostra,oggetto,Addams,indovinello,soffitta,qualcosa,scatola,tasca,regalo,segreto,armadio,sorpresa,borraccia,fazzoletto,biscotto
borraccia|water bottle|gourde|cantimplora:montagna,acqua,palestra,Greta Thunberg,ciclista,scuola,deserto,alluminio,cosa,fazzoletto,sete,oggetto,pettine,zaino~caldo,sabbia,spazzola
fazzoletto|tissue|mouchoir|pañuelo:naso,raffreddore,lacrima,Otello,addio al treno,starnuto,mago,Tempo,pianto,tasca,borraccia,pettine,gelosia,cosa,spazzola~arancia,freddo
pettine|comb|peigne|peine:capelli,denti,Fonzie,pidocchi,calvo,nodo,parrucchiere,Sirenetta,spazzola,shampoo,forchetta,fazzoletto,borraccia,rasoio,sega,giacca,voto
spazzola|hairbrush|brosse à cheveux|cepillo:capelli,cento colpi,Rapunzel,microfono finto,phon,setola,bambola,cavallo,bagno,specchio,coniglio,treccia,doccia,parrucchiere,pettine,shampoo,rasoio
rasoio|razor|rasoir|maquinilla de afeitar:barba,Gillette,Occam,schiuma,taglio,barbiere,Sweeney Todd,mattina,shampoo,spazzola,crema,foglio,pettine~fazzoletto,carta igienica,capra,pennello
crema|cream (skin)|crème pour la peau|crema:sole,ruga,mano,spiaggia,tubetto,massaggio,spalmare,Nivea,pelle,cornetto,rasoio,shampoo,dentifricio,asciugamano,tramonto,spazzola,carta igienica
shampoo|shampoo|shampooing|champú:capelli,doccia,schiuma,forfora,occhi che bruciano,flacone,parrucchiere,Gaber,pettine,spazzola,rasoio,crema,carta igienica,onda,pannolino~rivista,forbici
carta igienica|toilet paper|papier toilette|papel higiénico:bagno,rotolo,lockdown,cane,mummia,strappo,scorta,mascherina,shampoo,pannolino,spazzola,pigiama,jeans,virus,crema,passeggino,ruota
pannolino|diaper|couche|pañal:neonato,cacca,puzza,borotalco,cambio,notte insonne,papà,Pampers,bambinaia,passeggino,carta igienica,culla,mosca,moneta,shampoo~crema,busta
passeggino|stroller|poussette|carrito de bebé:neonato,parco,ruota,mamma,scale,Potëmkin,sonnellino,marciapiede,pannolino,culla,strada,carta igienica,busta~shampoo,francobollo,corsa,bambino
culla|cradle|berceau|cuna:neonato,ninna nanna,Gesù,dondolare,civiltà,sonno,legno,giostrina,nido,passeggino,busta,pannolino,figlio,bambinaia,altalena,francobollo~porta
busta|envelope|enveloppe|sobre:lettera,francobollo,Oscar,Maria De Filippi,leccare,matrimonio,paga,rossa,premio,invito,culla,ufficio postale,sera,passeggino,pacco~cartolina,lente
francobollo|stamp|timbre|sello:lettera,collezione,leccare,cartolina,Gronchi rosa,postino,regina,dentellato,busta,ufficio postale,lente,pacco,culla,borsone,oggetto~vacanza,saluto
pacco|parcel|colis|paquete:Amazon,corriere,fiocco,Affari tuoi,Natale,nonna del Sud,scotch,campanello,postino,ufficio postale,carrello,francobollo,borsone,regalo,busta,nascita~ordine
borsone|sports bag|sac de sport|bolsa de deporte:palestra,scarpe da ginnastica,calcetto,puzza,rapina,asciugamano,spalla,spogliatoio,sport,pacco,carrello,bagno,francobollo,bilancia,corsa,piano,banca
carrello|shopping cart|chariot|carrito:supermercato,moneta,ruota storta,spesa,aeroporto,bambino,Amazon,Indiana Jones,cassa,frutta,lista,pacco,borsone,bilancia,succo,prodotto,cappello
bilancia|scale|balance|balanza:dieta,peso,giustizia,zodiaco,bugiarda,farmacia,mercato,bagno,misura,carrello,termometro,ricetta,borsone,calcolatrice,anno,gemello~palestra
termometro|thermometer|thermomètre|termómetro:febbre,mercurio,gradi,Celsius,ascella,estate,infermiere,carne al forno,bilancia,calcolatrice,malattia,uniforme,carrello,lente,siringa,ambulanza~borsone
calcolatrice|calculator|calculatrice|calculadora:matematica,numero,tasto,commercialista,Casio,somma,Pascal,copiare,risultato,termometro,lente,ingegnere,pianoforte,tassa,scommessa,bilancia,magnete
lente|lens|loupe|lupa:Sherlock Holmes,formica bruciata,occhio,francobollo,detective,occhiali,Galileo,indizio,telescopio,microscopio,calcolatrice,magnete,prova,termometro,lacrima~soluzione,scienza
magnete|magnet|aimant|imán:frigorifero,ferro,polo,bussola,Magneto,attrazione,souvenir,opposti,nord,sud,lente,telescopio,turista,calcolatrice,microscopio~braccio,salute
telescopio|telescope|télescope|telescopio:stella,Galileo,Hubble,luna,astronomo,lente,James Webb,osservatorio,pianeta,microscopio,magnete,notte,binocolo~scienza,metodo,indizio,detective
microscopio|microscope|microscope|microscopio:cellula,laboratorio,batterio,vetrino,scienziato,lente,CSI,piccolo,scienza,telescopio,binocolo,esperimento,vita,crimine,villaggio,magnete,bandierina
binocolo|binoculars|jumelles|prismáticos:spia,teatro,uccello,safari,lontano,cavallo,Hitchcock,soldato,distanza,fucile,microscopio,bandierina,missione,telescopio,etichetta~magnete,nodo
bandierina|pennant|fanion|banderín:guardalinee,calcio d'angolo,golf,castello di sabbia,festa,slalom,tifoso,vento,buco,binocolo,etichetta,sci,microscopio,nodo,sciarpa,stadio~telescopio
etichetta|label|étiquette|etiqueta:prezzo,vestito,vino,galateo,lavaggio,taglia,barattolo,Made in Italy,prodotto,qualità,bandierina,nodo,macchia,binocolo,buco,benzina,commesso
nodo|knot|nœud|nudo:cravatta,scarpa,marinaio,corda,scout,Gordio,gola,cuffie,pettine,bussola,etichetta,buco,bandierina,bolla,tenda da campeggio~sete,urlo
buco|hole|trou|agujero:calzino,ozono,formaggio,nero,golf,talpa,ciambella,serratura,topo,flauto,mutande,pala,orecchino,trapano,cintura,bandierina,nodo
bolla|bubble|bulle|burbuja:sapone,spumante,gomma da masticare,scoppiare,fumetto,calciomercato,vasca,idromassaggio,buco,macchia,bagno,vittoria,palloncino,nodo,barattolo,eroe,lampadina
macchia|stain|tache|mancha:sugo,camicia,Rorschach,dalmata,vino,lavatrice,Don Chisciotte,smacchiatore,tovaglia,tovagliolo,salsa,fango,rossetto,olio,mucca,bolla,barattolo
barattolo|jar|bocal|tarro:marmellata,Nutella,coperchio,biscotto,nonna,vetro,conserva,Andy Warhol,fagiolo,etichetta,miele,macchia,gomma da masticare,pentola,bolla,burro,fragola
gomma da masticare|chewing gum|chewing-gum|chicle:bolla,sotto il banco,scarpa,alito,menta,America,mascella,Brooklyn,dentifricio,barattolo,sapone,ponte,macchia~cipolla,aglio,scatola,piede
nome|name|nom|nombre:rosa,anagrafe,battesimo,citofono,passaporto,Shakespeare,cognome,neonato,persona,campanello,gente,famiglia,moglie~compagnia,tempesta,teatro,rumore
persona|person|personne|persona:folla,corpo,carattere,Bergman,gente,individuo,educazione,anima,nome,voce,identità,tovagliolo,microfono,concerto~gruppo di amici,conversazione
gente|people|gens|gente:folla,piazza,coda,strada,metropolitana,concerto,chiacchiera,Mediaset,città,festa,spiaggia,persona,conversazione,musicista,biglietto,aquilone,nome
folla|crowd|foule|multitud:stadio,concerto,claustrofobia,metropolitana,Manzoni,transenna,Black Friday,piazza,papa,urlo,mercato,gente,persona,gruppo di amici,pubblico,litigio,ascensore
gruppo di amici|gang|bande|pandilla:adolescente,muretto,Goonies,bullo,motorino,Stand by Me,pizza,sabato sera,ragazzo,folla,conversazione,gente,discorso,vittima,odio~videogioco,ragazza
conversazione|conversation|conversation|conversación:caffè,telefono,silenzio,meteo,cena,chiacchiera,ascolto,ascensore,salotto,gente,gruppo di amici,discorso,folla,litigio,tassista~saluto,maniglia
discorso|speech|discours|discurso:microfono,re balbuziente,Oscar,politico,testimone di nozze,Martin Luther King,applauso,foglietto,premio,presidente,conversazione,litigio,sogno,gruppo di amici,saluto,bugia,promessa
litigio|argument|dispute|discusión:piatto rotto,coppia,urlo,parcheggio,fratello,pace,porta sbattuta,eredità,famiglia,aria condizionata,sorella,opinione,gelosia,divorzio,telecomando,discorso,saluto
saluto|greeting|salutation|saludo:mano,ciao,inchino,militare,bacio sulla guancia,cartolina,porta,Spock,litigio,incontro,discorso,appuntamento~servizio,stivale,uniforme,francobollo,vacanza
incontro|encounter|rencontre|encuentro:appuntamento,Tinder,boxe,stretta di mano,caso,bar,terzo tipo,destino,saluto,pugno,esempio,litigio,invito,cornetto,bicchiere~affare,fiducia
appuntamento|appointment|rendez-vous|cita:agenda,dentista,cena,fiore,ritardo,Tinder,primo,orologio,incontro,segretaria,fidanzato,ristorante,invito,scusa,stazione,tempo,minuto
invito|invitation|invitation|invitación:festa,busta,matrimonio,RSVP,ballo,gufo,cena,vampiro,appuntamento,visita,incontro,scusa,premio,lettera~coppia,passo,ritmo
visita|visit|visite|visita:museo,ospedale,nonna,medico,suocera,campanello,guida,prigione,monumento,invito,scusa,ricetta,minestra,appuntamento,lingua straniera~turista,lezione
scusa|excuse|excuse|excusa:cane che ha mangiato i compiti,ritardo,fiore,traffico,Justin Bieber,bugia,mal di testa,perdono,sconfitta,motivo,errore,appuntamento,visita,lingua straniera,testa,invito,abitante
lingua straniera|foreign language|langue étrangère|idioma extranjero:Duolingo,accento,viaggio,grammatica,Erasmus,the pen is on the table,traduttore,Babele,linguaggio,straniero,scusa,abitante,visita,popolo,frase,progetto,studente
abitante|inhabitant|habitant|habitante:città,villaggio,casa,censimento,Terra,isola,quartiere,popolo,lingua straniera,pianeta,scusa,bambinaia,padrone,divorzio,nazione,democrazia~solitudine
popolo|people (nation)|peuple|pueblo (gente):nazione,re,rivoluzione,Egitto,elezione,Mosè,piazza,sovranità,abitante,democrazia,bambinaia,gatto,lingua straniera,bullo,bandiera,frontiera,mare
bambinaia|babysitter|nounou|niñera:Mary Poppins,Tata,pannolino,Mrs. Doubtfire,ninna nanna,parco,Tata Lucia,merenda,popolo,bullo,neonato,culla,abitante,cultura~zaino,cartone animato,infanzia
bullo|bully|harceleur|matón:scuola,Nelson,merenda rubata,Biff,cortile,secchione,banda,spinta,gruppo di amici,vittima,odio,bambinaia,cultura,pallone,altalena,programma,popolo
cultura|culture|culture|cultura:museo,libro,tradizione,Greci,teatro,viaggio,Alberto Angela,generale,bullo,programma,bambinaia,servizio~ordine,battaglia,esercito,esperienza,spazzolino
tradizione|tradition|tradition|tradición:nonna,Natale,panettone,costume tipico,ricetta,processione,Violinista sul tetto,sagra,cultura,servizio,salsiccia,maglione,bullo,programma~bambinaia,giro,popolo
servizio|service|service|servicio:cameriere,tennis,telegiornale,militare,tazza,piatto,pubblico,ace,tradizione,programma,palla,debito,cultura,giro,televisione,notizia,caffè
programma|program|programme|programa:computer,televisione,scuola,agenda,codice,teatro,elezione,spazio,settimana,servizio,giro,cultura,bullo,tradizione,fila,sconto,legge
giro|tour|tour|vuelta:Italia,giostra,turista,bicicletta,pista,mondo,Jules Verne,vinile,programma,fila,geografia,servizio,serie,viaggio~tradizione,capolavoro,nazione
fila|queue|file d'attente|fila:posta,pazienza,supermercato,inglesi,furbo,numeretto,museo,formica,concerto,biglietto,noia,linea,giro,serie,capolavoro,ufficio postale,programma
serie|series|série|serie:Netflix,puntata,Friends,divano,spoiler,stagione,A,maratona,fila,capolavoro,televisione,giro,invenzione,reggiseno,bar,distanza,corsa
capolavoro|masterpiece|chef-d'œuvre|obra maestra:Monna Lisa,museo,Leonardo da Vinci,Louvre,genio,Cappella Sistina,film,asta,invenzione,quadro,serie,fila,oggetto,arte,scoperta,sorriso~lampada
invenzione|invention|invention|invento:Edison,ruota,lampadina,Archimede Pitagorico,brevetto,Leonardo da Vinci,genio,telefono,idea,capolavoro,scoperta,lampada,serie,esperimento~fila,sistema,trattore
scoperta|discovery|découverte|descubrimiento:Colombo,America,scienziato,1492,penicillina,acqua calda,canale TV,Eureka,esperimento,data,invenzione,idea,capolavoro,sistema,uovo~curiosità,microscopio
esperimento|experiment|expérience scientifique|experimento:laboratorio,cavia,Frankenstein,esplosione,scienziato,provetta,Pavlov,fagiolo nel cotone,scienza,scoperta,sistema,microscopio,bomba,invenzione,metodo~curiosità,mostro
sistema|system|système|sistema:solare,nervoso,computer,operativo,Matrix,organizzazione,scommessa,metrico,esperimento,metodo,cavallo,scoperta,qualità~pillola,cappotto,scelta,proiettile
metodo|method|méthode|método:Montessori,Galileo,scienza,Stanislavskij,ricetta,anticoncezionale,ordine,passo,sistema,qualità,pillola,esperimento,effetto~telescopio,lente,scoperta,prova
qualità|quality|qualité|calidad:prezzo,certificato,Made in Italy,controllo,difetto,marchio,vino,quantità,etichetta,metodo,effetto,malattia,sistema,prova,benzina~esperimento,indizio
effetto|effect|effet|efecto:farfalla,speciale,placebo,causa,domino,serra,biliardo,cinema,qualità,prova,motivo,metodo,indizio~sistema,traccia,caos,ala
prova|proof|preuve|prueba:indizio,tribunale,DNA,impronta,orale,camerino,detective,fuoco,costume da bagno,traccia,effetto,lente,negozio,qualità~vita,gemello,dubbio
indizio|clue|indice|pista:Sherlock Holmes,impronta,Cluedo,detective,giallo,lente,soffiata,briciola,prova,crimine,dubbio,traccia,omicidio,effetto,spesa,arma~soluzione
traccia|trace|trace|huella:impronta,neve,briciola,CD,tema di maturità,cane poliziotto,fango,DNA,indizio,prova,spesa,stivale,offerta~trattore,maiale,vita,gemello
spesa|shopping|courses|compras:supermercato,lista,carrello,sacchetto,sabato,scontrino,frigorifero,offerta,negozio,traccia,indizio,sconto,mercato,fine settimana,conto~obiettivo,settimana
offerta|special offer|promotion|oferta:3x2,Black Friday,volantino,messa,irrinunciabile,Il padrino,domanda,sconto,spesa,risposta,traccia,coppia,folla,prete,chiesa~indizio,compagnia
sconto|discount|remise|descuento:saldi,percentuale,codice,Black Friday,cartellino,pena,contrattare,outlet,offerta,prezzo,commesso,affare,cliente,supermercato,coppia,spesa,compagnia
coppia|couple|couple|pareja:due,amore,divorzio,San Valentino,Noè,poker,ballo,calzino,ciliegia,crisi,litigio,barca,sconto,compagnia,marito,metà,rosa
compagnia|theater company|troupe|compañía:teatro,attore,anello,tournée,Shakespeare,circo,pullman,amico,coppia,aria condizionata,spettacolo,sipario,sconto,riscaldamento~pagliaccio,tenda da campeggio,palco
aria condizionata|air conditioning|climatisation|aire acondicionado:estate,telecomando,torcicollo,ufficio,bolletta,freddo,litigio,treno,riscaldamento,compagnia,collo,gelato,coppia,rifugio~elettricità,luce,televisione
riscaldamento|heating|chauffage|calefacción:inverno,termosifone,bolletta,gas,globale,condominio,muscolo,pantofola,aria condizionata,rifugio,compagnia,passo~elettricità,luce,fagiolo,accendino,tubo
rifugio|shelter|refuge|refugio:montagna,cane abbandonato,polenta,bomba,tempesta,Anna Frank,alpinista,coperta,passo,riscaldamento,guerra,aria condizionata,mais,salsiccia,faro,fulmine,divano
passo|step|pas|paso:Armstrong,ballo,piede,montagna,elefante,scala,Dolomiti,orma,metodo,rifugio,ritmo,riscaldamento,astronauta,luna~invito,coppia,pavimento
mondo|world|monde|mundo:mappa,pianeta,Jules Verne,Mondiali,ottanta giorni,Sofia,bandiera,globo,geografia,giro,terra,viaggio,paese,nord,calcio,gruppo~sud
terra|earth|terre|tierra:pianeta,contadino,blu,vaso,verme,luna,piatta,promessa,seme,pala,centro,patata,radice,mondo,nord,sud,pescatore
nord|north|nord|norte:bussola,Babbo Natale,freddo,polo,stella,Vichingo,Il trono di spade,Lega,sud,magnete,terra,inverno,ghiaccio,mondo,borsellino,drago~mappa
sud|south|sud|sur:mare,pinguino,caldo,Napoli,bussola,emigrante,polo,Benvenuti,nord,ghiaccio,magnete,borsellino,gambero,terra,padrone,freddo~sole
borsellino|purse|porte-monnaie|monedero:moneta,nonna,spiccioli,cerniera,tasca,borsa,scippo,ferro di cavallo,metallo,mercato,Capodanno,sud,padrone,pantaloni,fortuna,nord,gambero
padrone|owner|maître|dueño:cane,guinzaglio,servo,Arlecchino,Django,casa,azienda,gatto,borsellino,gambero,sud,polpo,divorzio,abitante,veterinario,animale~nord
gambero|shrimp|crevette|gamba:Forrest Gump,rosa,indietro,salsa,crosta,sushi,mare,aperitivo,padrone,polpo,conchiglia,pesce,sud,pane,borsellino,piuma,corsa
polpo|octopus|pieuvre|pulpo:tentacolo,otto,inchiostro,Paul,patata,Ursula,Galizia,ventosa,gambero,conchiglia,ragno,sacco,padrone,ragnatela~piuma,penna,stampante
conchiglia|shell|coquillage|concha:mare,spiaggia,orecchio,Venere,collana,perla,Santiago,pasta,orecchino,polpo,ragnatela,gambero,collo,candidato,asciugamano,pentola,piatto
ragnatela|cobweb|toile d'araignée|telaraña:soffitta,Spider-Man,Halloween,mosca,angolo,filo,castello,polvere,ragno,conchiglia,candidato,aspirapolvere,polpo,pubblico~zuppa,rana,grattacielo
candidato|candidate|candidat|candidato:elezione,colloquio,cravatta,manifesto,promessa,curriculum,Oscar,dibattito,esperienza,lavoro,ragnatela,pubblico,politico,conchiglia,applauso~bugia,polpo
pubblico|audience|public|público:teatro,applauso,stadio,De Filippi,poltrona,silenzio,standing ovation,concerto,servizio,debito,candidato,palco,folla,sipario,spettacolo,biglietto,ragnatela
applauso|applause|applaudissements|aplauso:mano,teatro,concerto,aereo atterrato,bis,sipario,foca,funerale,pubblico,spettacolo,successo,premio,discorso,palco,tenda,morte,biglietto
palco|stage|scène|escenario:cantante,Sanremo,sipario,microfono,attore,ansia,concerto,riflettori,teatro,applauso,stadio,canzone,sedile,voce,pubblico,esame,tosaerba
sedile|seat|siège|asiento:automobile,cinema,treno,cintura,aereo,ribaltabile,cinepanettone,popcorn,palco,tosaerba,film,applauso,maniglia,pantaloni,campione~divano,mais
tosaerba|lawnmower|tondeuse|cortacésped:prato,rumore,domenica mattina,benzina,vicino,Hank Hill,siepe,giardiniere,trapano,sedile,maniglia,palco,campanello~automobile,petrolio,garage,giardino
maniglia|handle|poignée|manija:porta,scassinatore,amore,cassetto,panico,girare,ascensore,metallo,campanello,tosaerba,sedile,sipario,vite,cacciavite~mutande,scrivania,sogno
campanello|doorbell|sonnette|timbre:porta,postino,ospite,scherzo,bicicletta,testimoni di Geova,cane,citofono,pacco,visita,maniglia,sipario,collega,nome,catena,tosaerba,penisola
sipario|stage curtain|rideau de scène|telón:teatro,rosso,applauso,fine,velluto,attore,Muppets,palco,spettacolo,tenda,campanello,penisola,compagnia,pubblico,pomodoro,maniglia,bacchetta
penisola|peninsula|péninsule|península:Italia,mare,Florida,iberica,geografia,istmo,Corea,stivale,sipario,bacchetta,campanello,squillo~contadino,pescatore,gatto,fango,maniglia
bacchetta|wand|baguette magique|varita:mago,Harry Potter,fata,orchestra,Cenerentola,sambuco,scintilla,Olivander,magia,penisola,squillo,fiaba,musicista,causa,sipario~campanello,coniglio
squillo|ring tone|sonnerie|tono de llamada:telefono,cinema,Nokia,imbarazzo,sveglia,messaggio,tasca,scuola,bacchetta,schermo,silenzio,penisola~orologio,mattina,colazione,bottiglia,fidanzato
`,

animals: `
#base
Leone|Lion|Lion|León: criniera, re, Simba, zodiaco, Metro-Goldwyn-Mayer, Venezia, gazzella, Narnia, San Marco, Atlante, pigrizia, Clarence, circo, caccia, codardo, Totò, artigli, savana, Il re leone, safari ~ agile
Tigre|Tiger|Tigre|Tigre: arancione, India, Vita di Pi, giungla, cereali, Rocky, Cina, Bengala, Winnie the Pooh, circo, Sandokan, pelliccia, Hobbes, tappeto, Corea, Siberia, artigli ~ agile
Leopardo|Leopard|Léopard|Leopardo: macchie, pelliccia, moda, albero, gazzella, neve, Dolce e Gabbana, tappeto, Tarzan, iena, artigli, savana, Il re leone, safari ~ agile, notte, veloce
Ghepardo|Cheetah|Guépard|Guepardo: velocità, macchie, gazzella, magro, antilope, lacrima, Bolt, cuccioli, Namibia, coda, accelerazione, artigli, savana, Il re leone, safari ~ agile, corsa
Giaguaro|Jaguar|Jaguar|Jaguar: automobile, macchie, Maya, forte, nuotare, Aztechi, Messico, Mowgli, Brasile, Apocalypto, Jacksonville, Inghilterra, tatuaggio, carro armato, fiume, Bagheera, artigli, Ande, Amazzonia ~ agile
Puma|Cougar|Puma|Puma: scarpe, montagna, America, sport, salto, marca, solitario, Ande, Buffon, California, Germania, Pelé, Adidas, canyon, Hollywood, Bolt, artigli ~ agile
Gatto|Cat|Chat|Gato: sette vite, topo, Garfield, stivale, croccantini, tetto, strega, Egitto, Istanbul, divano, gomitolo, Aristogatti, tigre, pesce, internet, artigli, veterinario, coccole ~ agile
Lince|Lynx|Lynx|Lince: vista, orecchie, bosco, neve, coda corta, Iberia, raro, ciuffi, Spagna, occhio, Svizzera, Accademia, lepre, foresta, elicottero, artigli ~ agile
Cane|Dog|Chien|Perro: osso, Lassie, fedeltà, palla, scodinzolare, postino, Pluto, stelle, Hachiko, polizia, cieco, Laika, gatto, slitta, tartufo, pulce, veterinario, coccole
Lupo|Wolf|Loup|Lobo: Cappuccetto Rosso, luna, Roma, tre porcellini, pecora, bosco, Wall Street, fame, Jack London, mannaro, Gubbio, Balto, Hobbes, Mosè, Abruzzo, Twilight, Kevin Costner, nonna, fiuto, branco
Volpe|Fox|Renard|Zorro: furbizia, uva, Piccolo Principe, gallina, pelliccia, Pinocchio, rossa, coda, gatto, Robin Hood, caccia inglese, coda di paglia, deserto, Rommel, Esopo, polmoni, FedEx, astuzia, Zorro, autunno, cacciatore
Sciacallo|Jackal|Chacal|Chacal: carogna, Anubi, Egitto, avanzi, opportunista, terremoto, Frederick Forsyth, De Gaulle, leone, tomba, iena, deserto, Bruce Willis, fiuto, branco, savana, Il re leone, safari ~ notte
Coyote|Coyote|Coyote|Coyote: Willy, deserto, Messico, dinamite, Beep Beep, cactus, America, tequila, ululato, Texas, precipizio, Phoenix, ragazze, confine, Los Angeles, prateria, Route 66, spiaggia, cane, fiuto, branco
Dingo|Dingo|Dingo|Dingo: selvatico, cane, arancione, gallina, recinto, Uluru, Sydney, canguro, Meryl Streep, recinzione lunghissima, tenda, giallo, aborigeni, fiuto, branco, marsupio ~ muso, zampa, ululato, Australia, isola, eucalipto
Mucca|Cow|Vache|Vaca: latte, macchie, campanaccio, formaggio, India, erba, bistecca, muggito, Milka, Olanda, toro, stomaco, gas serra, Svizzera, pascolo, mozzarella, sacra, stalla, fieno
Maiale|Pig|Cochon|Cerdo: prosciutto, fango, rosa, Peppa Pig, grugnito, salvadanaio, coda arricciata, salame, George Orwell, Babe, Parma, tartufo, Porco Rosso, Circe, ghianda, Miss Piggy, stalla, fieno
Pecora|Sheep|Mouton|Oveja: lana, insonnia, Dolly, gregge, pastore, nera, lupo, belare, Scozia, tosatura, Shaun, cane, pecorino, Sardegna, Abruzzo, presepe, sonno, Nuova Zelanda, stalla, fieno
Capra|Goat|Chèvre|Cabra: barba, corna, formaggio, Heidi, latte, montagna, Messi, arrampicata, Sgarbi, cavolo, Sardegna, cashmere, tibetana, diavolo, Pan, yogurt, barattolo, stalla, fieno
Cavallo|Horse|Cheval|Caballo: sella, zoccolo, Troia, cowboy, ippodromo, carota, scacchi, Caligola, Furia, zar, Siena, Toro Seduto, biada, Ferrari, Varenne, Zorro, ferro, polo, stalla, fieno
Asino|Donkey|Âne|Burro: orecchie, testardo, Shrek, raglio, Pinocchio, scuola, soma, presepe, Buridano, Sancho Panza, Sardegna, carota, Cleopatra, latte, mulino, Winnie the Pooh, Gesù, Apuleio, volare, stalla, fieno
Gallina|Hen|Poule|Gallina: brodo, cresta, volpe, pulcino, cova, Galline in fuga, uova d'oro, dente, Cochi e Renato, strada, zampa, piuma, Padova, pollaio, uovo ~ becco, contadino, fattoria
Gallo|Rooster|Coq|Gallo: alba, Francia, cresta, sveglia, San Pietro, combattimento, Portogallo, Chianti, banderuola, pollaio, Kellogg's, Torino, vino, uova, calendario cinese, uovo ~ becco, piuma, contadino, fattoria
Oca|Goose|Oie|Ganso: Campidoglio, foie gras, giuoco da tavolo, collo, Aristogatti, Nils Holgersson, piumino, penna, Konrad Lorenz, Roma, pelle, uova d'oro, Natale, Canada, pollaio, uovo ~ becco, piuma, contadino, fattoria
Anatra|Duck|Canard|Pato: Paperino, arancia, fila, Pechino, pane, Donald, orso, bagnetto, stagno, Leonardo, Duchamp, Orlando, Parigi, muta, Daffy, richiamo, nido, zampa palmata ~ brutto
Tacchino|Turkey|Dinde|Pavo: Ringraziamento, America, Natale, ripieno, bargiglio, novembre, Mr. Bean, Stati Uniti, Casa Bianca, Messico, castagne, forno, Benjamin Franklin, panino, dieta, pellegrini, pollaio, uovo
Coniglio|Rabbit|Lapin|Conejo: carota, orecchie, Pasqua, mago, Alice, Bugs Bunny, tana, salto, Playboy, Ischia, cilindro, orologio, Roger, Donnie Darko, Australia, Monty Python, zampa portafortuna, Bianconiglio, veterinario, coccole
Criceto|Hamster|Hamster|Hámster: ruota, guance, semi di girasole, letargo, gabbia, Siria, palla, Rhino, dormire, Ebichu, gatto, tubi, regalo di compleanno, veterinario, coccole, roditore, tana ~ notte
Cavia|Guinea pig|Cochon d'Inde|Cobaya: laboratorio, esperimento, Perù, pelo, fischio, Ande, vaccino, G-Force, spiedo, insalata, scienziato, porcellino, veterinario, coccole, roditore, tana ~ domestico, cuccia, bambino, gabbia, denti, noce, coda, piccolo
Furetto|Ferret|Furet|Hurón: lungo, puzza, tubo, Draco Malfoy, caccia, dispettoso, dormire, coniglio, Tamigi, donnola, Leonardo, dama, ermellino, cavi, veterinario, coccole ~ domestico, cuccia, bambino, gabbia
Pappagallo|Parrot|Perroquet|Loro: pirata, parlare, ripetere, trespolo, giungla, gabbia, Portobello, colori, Brasile, spalla, Iago, Rio, Flaubert, cocorita, Monty Python, ospedale, nocciolina, nido ~ verde
Elefante|Elephant|Éléphant|Elefante: proboscide, zanne, avorio, memoria, Dumbo, Annibale, grigio, topo, circo, India, Catania, cristalleria, Babar, stanza, Drogba, cimitero, repubblicani, orecchie, savana, Il re leone, safari
Rinoceronte|Rhinoceros|Rhinocéros|Rinoceronte: corno, carica, Dürer, bracconiere, grigio, pelle spessa, estinzione, Ionesco, Sudafrica, Jumanji, Namibia, uccellino, safari, Fellini, unicorno, savana, Il re leone
Ippopotamo|Hippopotamus|Hippopotame|Hipopótamo: fiume, bocca, Pippo, pesante, fango, pannolini, Gloria, dorso, Pablo Escobar, Fantasia, Fiona, Egitto, Colombia, denti, balletto, Nilo, Mosca, Botswana, savana, Il re leone, safari
Bufalo|Buffalo|Buffle|Búfalo: mozzarella, corna, Toro Seduto, ali di pollo, mandria, carica, Bill, formaggio, prateria, mucca, Campania, Kevin Costner, New York, indiani, savana, Paestum, stadio, leone, borotalco, Nebraska, whisky, Il re leone, safari
Giraffa|Giraffe|Girafe|Jirafa: collo, alta, macchie, foglia, torcicollo, Melman, lingua blu, Dalí, Sophie, Medici, zoo, Namibia, acacia, Parigi, savana, Il re leone, safari
Zebra|Zebra|Zèbre|Cebra: strisce, bianco e nero, pedone, cavallo, Marty, leone, codice a barre, Juventus, Madagascar, pigiama, pianoforte, arbitro, ospedale, New York, strada, Siena, savana, Il re leone, safari
Gnu|Wildebeest|Gnou|Ñu: migrazione, corna, mandria, fiume, Mufasa, coccodrillo, polvere, Linux, Serengeti, sistema operativo, Kenya, leone, coda, Tanzania, barba, Richard Stallman, David Attenborough, savana, Il re leone, safari
Antilope|Antelope|Antilope|Antílope: corna, salto, leone, elegante, erba, fuga, Namibia, canyon, Arizona, orice, bracconiere, corna a spirale, Angola, ghepardo, savana, Il re leone, safari ~ corsa
Gazzella|Gazelle|Gazelle|Gacela: ghepardo, elegante, Adidas, salto, preda, fuga, carabinieri, scarpe, Wilma Rudolph, leone, mattino, Sahara, zampe sottili, savana, Il re leone, safari ~ occhi, corsa
Iena|Hyena|Hyène|Hiena: Tarantino, carogna, Scar, brutta, televisione, Shenzi, Le Iene, Davide Parenti, ossa, leone, Harley Quinn, branco, Simba, savana, Il re leone, safari ~ notte
Aquila|Eagle|Aigle|Águila: Romani, America, montagna, Gandalf, Napoleone, Lazio, regina, nido, Eagles, Germania, Albania, Zeus, Abruzzo, dollaro, Asterix, Polonia, Bond, Rocky, Trento, preda, vista
Falco|Hawk|Faucon|Halcón: velocità, picchiata, Egitto, guanto, cavaliere, Ladyhawke, Millennium, Maltese, Malta, Dubai, Vienna, Top Gun, Horus, Hollywood, Bogart, Atlanta, colombe, nido, preda, vista
Gufo|Owl|Hibou|Búho: Harry Potter, saggezza, menagramo, albero, testa girevole, Anacleto, posta, civetta, Winnie the Pooh, bosco, Blade Runner, Trivago, nido, preda, vista ~ occhi, notte
Civetta|Little owl|Chouette|Lechuza: Atene, sfortuna, Minerva, seduttrice, saggezza, euro, Hegel, Sciascia, Siena, locandina, cimitero, automobile, Ulisse, gufo, Duolingo, nido, preda, vista ~ occhi, notte
Avvoltoio|Vulture|Vautour|Buitre: carogna, deserto, morte, calvo, western, Libro della giungla, attesa, Raúl, Beatles, Prometeo, Zio Paperone, Tibet, Andalusia, nido, preda, vista ~ becco, piuma, ala, volare, rapace, artigli
Cigno|Swan|Cygne|Cisne: Čajkovskij, balletto, collo, bianco, nero, brutto anatroccolo, elegante, Zeus, Leda, Natalie Portman, lago, Björk, Swarovski, ultimo canto, Oscar, van Basten, Ludwig, nido, stagno, zampa palmata
Pellicano|Pelican|Pélican|Pelícano: pesce, sacca, mare, Bianca e Bernie, New Orleans, bocca, Louisiana, prua, porto, Mykonos, becco, Denzel Washington, Miami, nido, stagno, zampa palmata ~ grande
Fenicottero|Flamingo|Flamant rose|Flamenco: rosa, una zampa, gonfiabile, gamberetto, Sardegna, Alice, Camargue, Cagliari, Miami, Kenya, laguna, Las Vegas, Orbetello, yoga, nido, stagno, zampa palmata
Airone|Heron|Héron|Garza: risaia, gambe, collo, Miyazaki, grigio, immobile, pesce, Coppi, Bassani, Po, Caracciolo, compagnia aerea, stagno, Padania, nido, zampa palmata ~ becco, piuma, ala, volare, lago, acqua
Tucano|Toucan|Toucan|Tucán: colori, Brasile, frutta, cereali, giungla, Guinness, Costa Rica, Zazu, Froot Loops, becco enorme, Amazzonia, Colombia, Pantanal, Sam, nido, Ande ~ becco, piuma, ala, volare, Sudamerica, Perù, foresta
Pavone|Peacock|Paon|Pavo real: ruota, colori, vanità, coda, giardino, India, blu, zoo, NBC, Giunone, Argo, corteggiamento, corona, matrimonio, Versailles, Iran, nido ~ occhi
Colibrì|Hummingbird|Colibri|Colibrí: nettare, fiore, velocissimo, Pocahontas, fermo in aria, Messico, cuore, colori, Sandro Veronesi, Costa Rica, ali, Frida Kahlo, Favino, Nazca, zucchero, Cuba, elicottero, nido ~ piccolo
Struzzo|Ostrich|Autruche|Avestruz: sabbia, uovo, gambe, Africa, testa nascosta, bistecca, collo, savana, Einaudi, Sudafrica, omelette, Fantasia, Beep Beep, boa, Namibia, borsa, nido ~ corsa
Pinguino|Penguin|Manchot|Pingüino: Antartide, frac, Madagascar, Batman, pesce, uovo, scivolare, bianco e nero, Linux, Pingu, Happy Feet, gelato, Lego, Morgan Freeman, De'Longhi, Sudafrica, foca, ghiaccio, riscaldamento globale
Emù|Emu|Émeu|Emú: guerra, gambe, collo, uovo verde, esercito, Queensland, stemma, struzzo, canguro, olio, Rod Hull, Perth, nido, Sydney, marsupio ~ corsa, becco, piuma, ala, volare, Australia, isola, eucalipto
Kiwi|Kiwi|Kiwi|Kiwi: Nuova Zelanda, frutto, rugby, tondo, isola, vitamina, lucido da scarpe, Latina, scarpe, All Blacks, Wellington, dollaro, pavlova, Maori, macedonia, Air New Zealand, nido ~ verde, notte
Piccione|Pigeon|Pigeon|Paloma: piazza, cacca, messaggio, Venezia, statua, briciola, viaggiatore, grigio, città, Milano, Trafalgar Square, Patrick Süskind, Povia, panchina, Seconda guerra mondiale, fava, davanzale, nido
Colomba|Dove|Colombe|Paloma blanca: pace, bianca, Noè, Pasqua, Picasso, ramo d'ulivo, matrimonio, mago, sapone, San Francesco, Spirito Santo, mandorle, Medio Oriente, diluvio, falchi, cioccolato, uovo, Bauli, nido
Passero|Sparrow|Moineau|Gorrión: Édith Piaf, briciola, Jack, solitario, Leopardi, marrone, città, grondaia, Lesbia, Catullo, Johnny Depp, Parigi, Recanati, tetto, La vie en rose, Francia, gatto, nido ~ piccolo
Corvo|Crow|Corbeau|Cuervo: nero, intelligenza, cimitero, formaggio, Brandon Lee, Il trono di spade, malaugurio, noce, Torre di Londra, Vaticano, Hitchcock, La Fontaine, spaventapasseri, Odino, Palermo, Van Gogh, Baltimora, Notre-Dame, nido
Gabbiano|Seagull|Mouette|Gaviota: porto, Jonathan Livingston, patatina, spiaggia, urlo, Sepúlveda, bianco, discarica, Čechov, Roma, gatto, pesce, Alla ricerca di Nemo, Trieste, cassonetto, Brighton, traghetto, nido
Rondine|Swallow|Hirondelle|Golondrina: primavera, migrazione, coda, tetto, Pascoli, Africa, frac, cielo, San Benedetto, Oscar Wilde, 10 agosto, tatuaggio, marinaio, fienile, Cesare Cremonini, filo della luce, nido ~ insetti
Squalo|Shark|Requin|Tiburón: Spielberg, dente, surf, sangue, martello, Baby Shark, Nemo, gabbia, Discovery Channel, Sydney, Phelps, Nibali, finanza, James Bond, Damien Hirst, acquario, Alla ricerca di Nemo, rete da pesca, branchie
Orca|Orca|Orque|Orca: assassina, bianco e nero, Free Willy, foca, SeaWorld, delfino, Islanda, pinguino, Orlando, Gibilterra, yacht, salmone, Vancouver, Norvegia, matriarca, acquario, Alla ricerca di Nemo, mammifero, respiro
Barracuda|Barracuda|Barracuda|Barracuda: denti, lungo, tropici, predatore, Heart, Florida, Cuba, Nemo, immersione, Charlie's Angels, acquario, Alla ricerca di Nemo, rete da pesca, branchie ~ veloce, mare, oceano, nuotare, pinna, pescatore
Tonno|Tuna|Thon|Atún: scatoletta, sushi, insalata, olio, tagliare con un grissino, pizza, Favignana, Sicilia, Rio Mare, Giappone, Calabria, fagioli, cipolla, asta, vitello, mercurio, maionese, acquario, Alla ricerca di Nemo, rete da pesca, branchie
Pesce spada|Swordfish|Espadon|Pez espada: Messina, griglia, duello, scherma, Travolta, Modugno, Halle Berry, Hemingway, Calabria, Scilla, siciliana, Sicilia, Mediterraneo, rosmarino, acquario, Alla ricerca di Nemo ~ veloce
Delfino|Dolphin|Dauphin|Delfín: intelligenza, Flipper, salto, sonar, tatuaggio, sorriso, Miami, Francia, Pescara, Rimini, erede al trono, tonno, Delfi, militare, acquario, Alla ricerca di Nemo, mammifero, respiro
Balena|Whale|Baleine|Ballena: Moby Dick, Pinocchio, gigante, plancton, spruzzo, canto, Giona, Achab, Melville, Giappone, Islanda, cuore enorme, Greenpeace, Azzorre, bianca, Dory, Star Trek, olio, acquario, Alla ricerca di Nemo, mammifero, respiro
Foca|Seal|Phoque|Foca: baffi, palla, circo, applauso, pelliccia, orca, pesce, Sardegna, Brigitte Bardot, San Francisco, Monaco, Canada, Navy, pinguino, Groenlandia, ghiaccio, riscaldamento globale
Tricheco|Walrus|Morse|Morsa: zanne, baffi, Beatles, grasso, Alice, ostrica, dentista, Islanda, carpentiere, Paul McCartney, Svalbard, Freya, eschimese, avorio, 50 volte il primo bacio, ghiaccio, riscaldamento globale
Polpo|Octopus|Pieuvre|Pulpo: tentacolo, otto, inchiostro, patata, Paul, ventosa, intelligenza, Galizia, Polignano, Netflix, Mondiali 2010, Ursula, Octopussy, tre cuori, Pogba, James Bond, Osaka, multitasking, acquario, Alla ricerca di Nemo, scogli, ristorante
Calamaro|Squid|Calmar|Calamar: fritto, Squid Game, inchiostro, gigante, tentacolo, limone, Corea del Sud, Jules Verne, Netflix, paranza, Splatoon, seppia, ripieno, abissi, plastica, acquario, Alla ricerca di Nemo, scogli, ristorante
Granchio|Crab|Crabe|Cangrejo: chele, di lato, Sebastian, sabbia, zodiaco, rosso, guscio, Alaska, blu, Maryland, Moeche, Red Lobster, Venezia, errore, bambini in spiaggia, secchiello, acquario, Alla ricerca di Nemo, scogli, ristorante
Medusa|Jellyfish|Méduse|Medusa: puntura, trasparente, Gorgone, tentacolo, SpongeBob, serpente, Versace, Perseo, Caravaggio, urina, Géricault, specchio, zattera, Atlantide, ombrello, acquario, Alla ricerca di Nemo, scogli, ristorante ~ estate
Stella marina|Starfish|Étoile de mer|Estrella de mar: cinque, Patrick, cielo, ricresce, sabbia, collezione, arancione, Bikini Bottom, Barriera corallina, Maldive, Procida, braccia, Alla ricerca di Nemo, costume, acquario, scogli, ristorante
Aragosta|Lobster|Homard|Langosta: lusso, chele, bollire, Friends, bavaglino, rosso, Dalí, Maine, Alghero, Sardegna, telefono, Colin Farrell, Boston, Sebastian, vino bianco, Annie Hall, matrimonio, acquario, Alla ricerca di Nemo, scogli, ristorante
Coccodrillo|Crocodile|Crocodile|Cocodrilo: lacrima, Nilo, Capitan Uncino, Lacoste, borsa, palude, denti, Dundee, Peter Pan, Zecchino d'Oro, Australia, tennis, Steve Irwin, Egitto, rimorso, giornale, Sobek, dentista, sangue freddo, squame
Alligatore|Alligator|Alligator|Caimán: Florida, palude, New Orleans, fogne, denti, borsa, golf, bayou, Miami, Louis, Carlotto, Disney World, Louisiana, Mississippi, sangue freddo, squame ~ rettile, coda, terrario
Pitone|Python|Python|Pitón: stritolare, borsa, programmazione, Monty, Kaa, Delfi, codice, Apollo, Miami, Britney Spears, Birmania, Harry Potter, Guido van Rossum, sangue freddo, squame, veleno, muta, lingua biforcuta
Anaconda|Anaconda|Anaconda|Anaconda: Jennifer Lopez, gigante, Nicki Minaj, stritolare, Brasile, Ice Cube, Rio delle Amazzoni, fiume, Jack Black, giaguaro, Venezuela, Sir Mix-a-Lot, Jon Voight, Jumanji, sangue freddo, squame, veleno, muta, lingua biforcuta, Ande, Amazzonia
Varano|Monitor lizard|Varan|Varano: Komodo, Indonesia, lucertola, drago, preistoria, saliva, isola, Skyfall, Bali, veleno, dinosauro, Godzilla, zoo, Flores, James Bond, terrario, sangue freddo, squame ~ grande
Serpente|Snake|Serpent|Serpiente: Eva, mela, Nokia, Voldemort, farmacia, uovo, Adamo, Indiana Jones, tatuaggio, Mosè, stivali, Taylor Swift, Laocoonte, Texas, Il piccolo principe, Kaa, sangue freddo, squame, veleno, muta, lingua biforcuta
Cobra|Cobra|Cobra|Cobra: incantatore, India, flauto, cappuccio, Karate Kid, mangusta, Sylvester Stallone, faraone, elicottero, Indiana Jones, Rikki-Tikki-Tavi, Shelby, Marrakech, sangue freddo, squame, veleno, muta, lingua biforcuta
Vipera|Viper|Vipère|Víbora: Cleopatra, seno, montagna, siero, pettegola, automobile, Dodge, Antonio, Abruzzo, sasso, Black Mamba, Trono di spade, sangue freddo, squame, veleno, muta, lingua biforcuta
Lucertola|Lizard|Lézard|Lagarto: coda staccata, muro, sole, Jim Morrison, sasso, gatto, Doors, Los Angeles, Spider-Man, tetto, Lanzarote, abbronzatura, Pompei, sangue freddo, squame ~ estate, verde
Camaleonte|Chameleon|Caméléon|Camaleón: colori, mimetismo, lingua, politico, Rapunzel, lento, Boy George, Madagascar, Woody Allen, Zelig, Culture Club, Johnny Depp, Rango, trasformista, Kenya, David Bowie, sangue freddo, squame ~ occhi
Geco|Gecko|Gecko|Geco: soffitto, muro, ventosa, zanzara, portafortuna, casa, Hawaii, Thailandia, adesivo, Maiorca, Bali, Sardegna, sangue freddo, squame ~ estate, notte, rettile, coda, terrario
Iguana|Iguana|Iguane|Iguana: Galápagos, cresta, Messico, sole, drago, albero, vacanza, Tennessee Williams, Ecuador, Iggy Pop, terrario, Darwin, Miami, Florida, Acapulco, sangue freddo, squame ~ verde
Rana|Frog|Grenouille|Rana: principe, salto, mosca, Francia, bacio, nuoto, Esopo, Miss Piggy, risotto, Budweiser, Egitto, stagno, Magnolia, Adam Peaty, Vercelli, Tiana, girino, umidità ~ verde
Rospo|Toad|Crapaud|Sapo: principe, verruca, strega, bacio, Super Mario, gracidare, inghiottire, Paolo Sorrentino, Magnolia, Australia, Mario Kart, Umbridge, fungo, Biancaneve, Vento nei salici, girino, umidità ~ brutto
Salamandra|Salamander|Salamandre|Salamandra: fuoco, giallo e nero, bosco, coda, Harry Potter, Escher, pioggia, lucertola, Francesco I, Alpi, Ray Bradbury, alchimia, Leonardo, camino, pompieri, stufa, grotta, girino, umidità
Tritone|Newt|Triton|Tritón: Sirenetta, Poseidone, coda, fontana, Newt Scamander, lucertola, musica, Roma, Ariel, Bernini, mare, piazza, Nettuno, tre semitoni, tridente, Palazzo Barberini, girino, umidità ~ piccolo
Ape|Bee|Abeille|Abeja: miele, Maia, pungiglione, alveare, regina, fiore, giallo e nero, Einstein, Napoleone, Piaggio, Muhammad Ali, Bee Movie, Manchester, polline, cera, Winnie the Pooh, estinzione, sciame, sei zampe, antenna
Vespa|Wasp|Guêpe|Avispa: pungiglione, Piaggio, vita stretta, nido, fastidio, giallo e nero, Bruno, Vacanze romane, Pontedera, bicicletta, Lùnapop, porta a porta, Gregory Peck, picnic, calabrone, Ant-Man, sei zampe, antenna
Formica|Ant|Fourmi|Hormiga: cicala, briciola, fila, laboriosità, regina, zucchero, Z, Esopo, A Bug's Life, Ant-Man, cucina anni Sessanta, Woody Allen, picnic, elefante, Dalí, lente d'ingrandimento, sei zampe, antenna
Termite|Termite|Termite|Termita: legno, mobile, Africa, colonia, regina, distruggere, casa, formichiere, Australia, Jumanji, polvere, New Orleans, Namibia, trave, sei zampe, antenna ~ insetto, estate, ronzio, giardino
Farfalla|Butterfly|Papillon|Mariposa: stomaco, colori, ali, nuoto, Belén, effetto, bozzolo, Muhammad Ali, Puccini, caos, Papillon, Sanremo, Nabokov, pasta, ginocchio, ginnastica ritmica, sei zampe, antenna
Libellula|Dragonfly|Libellule|Libélula: stagno, elicottero, ali, colori, leggera, preistoria, tatuaggio, Trilussa, Ortigia, Miyazaki, risaia, Giappone, D'Annunzio, Bianca e Bernie, Lalique, fiume, Rio delle Amazzoni, sei zampe, antenna
Zanzara|Mosquito|Moustique|Mosquito: sangue, prurito, malaria, zampirone, orecchio, Jurassic Park, Cruciani, citronella, Ferrara, padule, Autan, Pianura Padana, Bill Gates, David Parenzo, candela, sei zampe, antenna ~ estate, notte
Mosca|Fly|Mouche|Mosca: cacca, Russia, zuppa, ragno, Cronenberg, fastidio, cavallo, vetro, David Lynch, Cremlino, William Golding, pesca, Breaking Bad, tequila, Walter White, Montale, sei zampe, antenna
Ragno|Spider|Araignée|Araña: Spider-Man, otto zampe, Aragog, soffitto, mosca, paura, vedova nera, Charlotte, Tobey Maguire, Louise Bourgeois, Bilbao, Aracne, Australia, Harry Potter, buco, Taranto, Frodo, schifo, sasso
Scorpione|Scorpion|Scorpion|Escorpión: pungiglione, veleno, zodiaco, chele, novembre, scarpa, coda, Mortal Kombat, Orione, Ryan Gosling, Messico, Germania, rana, René Higuita, Egitto, Francesco Totti, sete, Sahara, schifo, sasso
Scarabeo|Beetle|Scarabée|Escarabajo: Egitto, cacca, La Mummia, portafortuna, gioco di parole, faraone, corno, corazza, Volkswagen, parole, Kafka, D'Annunzio, Liverpool, Scrabble, Aprilia, Tutankhamon, Blue Beetle, amuleto, sei zampe, antenna
Coccinella|Ladybug|Coccinelle|Mariquita: fortuna, puntini, rossa, Miraculous, sette, foglia, afidi, desiderio, Fiat 500, Parigi, Herbie, giardino, Germania, primavera, bambina, sei zampe, antenna
Cavalletta|Grasshopper|Sauterelle|Saltamontes: salto, Egitto, piaga, prato, Karate Kid, invasione, erba, bastone, carestia, Bibbia, David Carradine, Mosè, Giovanni Battista, A Bug's Life, Marocco, sei zampe, antenna ~ verde
Lumaca|Snail|Escargot|Caracol: guscio, lenta, pioggia, Francia, aglio, lattuga, casa in spalla, Cherasco, Turbo, crema per il viso, burro, Gary, lentezza, Slow Food, Roma, posta, schifo, sasso
Cervo|Deer|Cerf|Ciervo: corna, Babbo Natale, Harry Potter, autostrada, trofeo, Miyazaki, elegante, Jägermeister, Natale, Nara, Bambi, freccia, Sant'Uberto, Michael Cimino, Abruzzo, autunno, cacciatore
Cinghiale|Wild boar|Sanglier|Jabalí: Obelix, zanne, Roma, polenta, setola, Pumbaa, pappardelle, Umbria, Asterix, Toscana, Maremma, Calabria, Porcellino di Firenze, Hakuna Matata, Grosseto, autostrada, autunno, cacciatore
Tasso|Badger|Blaireau|Tejón: Tassorosso, strisce, letargo, barba, pennello, dormire, scavare, mutuo, Gerusalemme, Vento nei salici, Hinault, Wisconsin, Sorrento, banca, Torquato, volpe, autunno, cacciatore ~ notte
Riccio|Hedgehog|Hérisson|Erizo: aculei, Sonic, letargo, castagna, palla, eleganza, strada, Muriel Barbery, Schopenhauer, castagne, SEGA, spaghetti, Germania, Beatrix Potter, Natale, autunno, cacciatore ~ notte
Lepre|Hare|Lièvre|Liebre: tartaruga, orecchie, marzo, salmì, salto, campo, Dürer, Alice, Esopo, polenta, coniglio, maratona, Joseph Beuys, cioccolato, luna, autunno, cacciatore ~ corsa
Scoiattolo|Squirrel|Écureuil|Ardilla: ghianda, Scrat, Cip e Ciop, coda, albero, parco, nocciola, Central Park, Willy Wonka, banca, Stoccolma, Gran Bretagna, New York, noce, autunno, cacciatore, roditore, tana
Stambecco|Ibex|Bouquetin|Íbice: Gran Paradiso, parete, diga, equilibrio, Alpi, barba, sale, zodiaco, Valle d'Aosta, Vittorio Emanuele, capricorno, Svizzera, corna a spirale, Lombardia, Aosta, Piemonte, altitudine, arrampicata
Camoscio|Chamois|Chamois|Rebeco: Abruzzo, pelle, scarpe, Alpi, salto, parete, branco, giacca, Gran Sasso, borsello, Tirolo, automobile, Dolomiti, cappello, Majella, stivaletto, Austria, pennello, altitudine, arrampicata
Marmotta|Marmot|Marmotte|Marmota: letargo, montagna, cioccolato, dormire, fischio, Bill Murray, prato, Alpi, giorno, 2 febbraio, Pennsylvania, Milka, Andie MacDowell, confezionare, Svizzera, Livigno, pelliccia, tana, sentinella, Gran Paradiso, roditore
Orso|Bear|Ours|Oso: miele, letargo, Yoghi, Baloo, salmone, abbraccio, Berlino, peluche, Trentino, Siberia, Canada, DiCaprio, Russia, Winnie the Pooh, Goldilocks, borsa, California, Paddington, Masha, autunno, cacciatore
Topo|Mouse|Souris|Ratón: formaggio, gatto, trappola, buco, Ratatouille, Jerry, computer, cantina, Mortimer, Walt Disney, biblioteca, Stuart Little, ballerina, Steinbeck, Geronimo Stilton, dentino, roditore, tana
Ratto|Rat|Rat|Rata: peste, fogna, Ratatouille, nave, Splinter, Hamelin, New York, laboratorio, Camus, Londra, Parigi, Sabine, metropolitana, Medioevo, Tartarughe Ninja, Banksy, Orwell, India, roditore, tana
Castoro|Beaver|Castor|Castor: diga, legno, fiume, Canada, coda piatta, ingegnere, Narnia, Mel Gibson, MIT, cappello, Toronto, palude, monetina, dentoni, roditore, tana ~ denti, noce, coda, piccolo
Lontra|Otter|Loutre|Nutria: fiume, pesce, mano nella mano, pancia, giocherellona, pelliccia, sasso, sushi, simpatica, California, Scozia, Pixar, cozza, Tarka, tane sul fiume, vibrisse, stagno, zampa palmata
Salmone|Salmon|Saumon|Salmón: Norvegia, sushi, controcorrente, orso, affumicato, fiume, Capodanno, omega 3, Scozia, Alaska, Philadelphia, New York, bagel, Yemen, canapé, Seattle, rete da pesca, branchie
Trota|Trout|Truite|Trucha: fiume, montagna, Bossi, Schubert, mosca, padella, lago, mandorle, arcobaleno, Val d'Aosta, Brad Pitt, Ernest Hemingway, Montana, Trentino, laghetto, quintetto, rete da pesca, branchie
Scimmia|Monkey|Singe|Mono: Gabbani, dispettosa, coda, tre sagge, zoo, Tarzan, spulciare, gabbia, Jumanji, King Kong, Giocattolo, Darwin, vestaglia, Bruce Willis, Frida Kahlo, Gibilterra, Bali, New York, Beatles, banana
Gorilla|Gorilla|Gorille|Gorila: King Kong, petto, forte, nebbia, Harambe, buttafuori, Donkey Kong, Ruanda, Dian Fossey, De André, Sigourney Weaver, New York, Damon Albarn, Phil Collins, Tarzan, Cadbury, Chiellini, Darwin, banana
Orango|Orangutan|Orang-outan|Orangután: arancione, Borneo, olio di palma, Re Luigi, pelo, solitario, Indonesia, Clint Eastwood, Malesia, Mowgli, Sumatra, Terry Pratchett, frutta, deforestazione, rosso di capelli, Darwin, banana
Scimpanzé|Chimpanzee|Chimpanzé|Chimpancé: Jane Goodall, Cita, intelligenza, Africa, risata, DNA, spazio, Michael Jackson, Ronald Reagan, Tarzan, Tanzania, Congo, sigaretta, linguaggio dei segni, NASA, Cesare, Banksy, Darwin, banana
Babbuino|Baboon|Babouin|Babuino: sedere rosso, Rafiki, Egitto, denti, savana, branco, via di Roma, Simba, Campo Marzio, Sudafrica, Etiopia, Namibia, Kenya, Darwin, banana ~ scimmia, albero, giungla, mani
Lemure|Lemur|Lémurien|Lémur: Madagascar, Re Julien, coda a righe, isola, ballo, antica Roma, fantasma, baobab, David Attenborough, Hugh Laurie, sole, John Cleese, Darwin, banana ~ notte, occhi, scimmia, albero, giungla, mani
Canguro|Kangaroo|Kangourou|Canguro: salto, boxe, tasca, coda, cucciolo, bandiera, Quantas, Skippy, James Cook, Perth, All Blacks, Tasmania, bistecca, Winnie the Pooh, pugile, Sydney, marsupio
Koala|Koala|Koala|Koala: dormire, albero, abbraccio, incendio, orecchie, pigrizia, peluche, Brisbane, Melbourne, foglie, Sing, San Diego, tronco, Sydney, orso, marsupio ~ Australia, isola, eucalipto
Ornitorinco|Platypus|Ornithorynque|Ornitorrinco: becco, uovo, Perry, strano, mammifero, castoro, anatra, Umberto Eco, Kant, Tasmania, Phineas e Ferb, veleno, Australia, Sydney 2000, scherzo della natura, Sydney, marsupio
Wombat|Wombat|Wombat|Wómbat: cacca a cubetti, tana, tozzo, peluche, scavare, erba, Tasmania, Australia, tunnel, cubo, talpa, Sydney, carriola, marsupio al contrario, marsupio ~ notte, isola, eucalipto
Orso polare|Polar bear|Ours polaire|Oso polar: Coca-Cola, foca, bianco, banchisa, Lost, estinzione, Svalbard, Knut, Berlino, pinguino, Greenpeace, Natale, pattinaggio, tricheco, Churchill, La bussola d'oro, Canada, ghiaccio, riscaldamento globale
Renna|Reindeer|Renne|Reno: Babbo Natale, slitta, Rudolph, corna, Lapponia, Sven, naso rosso, Finlandia, Natale, Rovaniemi, Frozen, carote, Svezia, maglione, Norvegia, Kristoff, comignolo, ghiaccio, riscaldamento globale
Volpe artica|Arctic fox|Renard polaire|Zorro ártico: bianca, pelliccia, Islanda, mimetismo, inverno, piccola, Svezia, zaino, Fjällräven, lemming, aurora boreale, Svalbard, slitta, guanti, Groenlandia, Alaska, ghiaccio, riscaldamento globale
Cammello|Camel|Chameau|Camello: gobbe, sigarette, Re Magi, cruna, oasi, sputo, carovana, Lawrence d'Arabia, cappotto, Marlboro, Egitto, Epifania, Mongolia, ago, matrimonio, Marco Polo, presepe, sete, Sahara
Dromedario|Dromedary|Dromadaire|Dromedario: una gobba, Arabia, Tunisia, carovana, beduino, sputo, turista, Marrakech, Dubai, Djerba, Sahara, Lawrence d'Arabia, latte, cammello, Pechino Express, turbante, sete ~ corsa
Suricato|Meerkat|Suricate|Suricato: Timon, in piedi, sentinella, famiglia, Africa, tana, Hakuna Matata, scorpione, Kalahari, Meerkat Manor, Pumbaa, Namibia, mangusta, Vita di Pi, Botswana, vedetta, Il re leone, sete, Sahara
Fennec|Fennec fox|Fennec|Fénec: orecchie, volpe, Piccolo Principe, Zootropolis, Algeria, Saint-Exupéry, tè nel deserto, Marocco, Tunisia, insonnia, Pokémon, nazionale algerina, duna, radar, sete, Sahara ~ carino, notte, piccolo
Panda|Panda|Panda|Panda: bambù, Cina, bianco e nero, WWF, Kung Fu, estinzione, dormire, orso, occhiaie, diplomazia, Torino, Jack Black, automobile, foresta, Sichuan, Washington, Greenpeace, Dreamworks, zoo, Pechino, 4x4 ~ carino
Tartaruga|Turtle|Tortue|Tortuga: guscio, lenta, Ninja, lepre, cento anni, lattuga, Achille, addominali, Galápagos, Michelangelo, Leonardo, Zenone, Splinter, Caretta, Lampedusa, Bernini, Momo, Esopo, legione romana, Terry Pratchett, sangue freddo, squame
Bradipo|Sloth|Paresseux|Perezoso: lento, pigrizia, dormire, Zootropolis, L'era glaciale, ramo, sorriso, tartaruga, divano, lunedì, Sid, Costa Rica, Flash, motorizzazione, Panama, alghe, Colombia, lunedì mattina, Ande, Amazzonia
Lama|Llama|Lama|Llama: sputo, lana, Dalai, Kuzco, Machu Picchu, collo, sella, Perù, Disney, Inca, Bolivia, Tibet, Tintin, Napoleon Dynamite, matrimonio, imperatore, Ande, Amazzonia
Alpaca|Alpaca|Alpaga|Alpaca: lana, maglione, ciuffo, morbido, pecora, collo, Cile, Bolivia, poncho, cappotto, Inca, Machu Picchu, sciarpa, lama, Ande, Amazzonia ~ carino
Condor|Condor|Condor|Cóndor: Simon e Garfunkel, apertura alare, carogna, tre giorni, Robert Redford, Tintin, Cile, Bolivia, Colca, dittature, Colombia, Pinochet, nido, Ande, Amazzonia ~ becco, piuma, ala, volare, Sudamerica, Perù, foresta
Armadillo|Armadillo|Tatou|Armadillo: corazza, palla, Texas, Mondiali, Aerosmith, scavare, tana, Zerocalcare, Messico, Fuleco, Brasile, pangolino, Netflix, stivali da cowboy, Ande, Amazzonia ~ Sudamerica, Perù, foresta
Procione|Raccoon|Raton laveur|Mapache: mascherina, spazzatura, Rocket, ladro, Meeko, lavare, mani, Marvel, Pocahontas, Germania, Toronto, Davy Crockett, bidone, Tom Nook, New York, cappello, Bradley Cooper, Nordamerica, Canada
Puzzola|Skunk|Mouffette|Mofeta: puzza, spray, Pepé Le Pew, bianco e nero, Fiore, pomodoro, scappare, Bambi, Chanel, Looney Tunes, Francia, innamorato, Canada, Texas, cane, riga bianca, Nordamerica
Opossum|Opossum|Opossum|Zarigüeya: coda, L'era glaciale, spazzatura, marsupio, cuccioli sulla schiena, gatto, albero, topo, Virginia, Ozzy, Alabama, cassonetto, Crash, Tennessee, Sid, Nordamerica, Canada ~ notte, brutto
Alce|Moose|Élan|Alce: corna, Svezia, enorme, neve, sbirro, cartello stradale, Alaska, lago, Ikea, Norvegia, Canada, Animal House, campeggio, birra, Theodore Roosevelt, Fratello Orso, Sarah Palin, Mercedes, Nordamerica
Pipistrello|Bat|Chauve-souris|Murciélago: grotta, vampiro, testa in giù, sonar, Halloween, Covid, ali, cieco, soffitta, Bacardi, Dracula, Transilvania, Strauss, Valencia, rum, Austin, Halle Berry, Wuhan, Ozzy Osbourne, Robin ~ notte
Talpa|Mole|Taupe|Topo: tunnel, cieca, giardino, spia, scavare, occhiali, buio, metropolitana, Le Carré, Paola Perego, KGB, giardiniere, Mercury, Seattle, Colin Firth, Il vento nei salici, Pollicina, autunno, cacciatore
`,

cities: `
#base
Stoccolma|Stockholm|Stockholm|Estocolmo: sindrome, Nobel, ABBA, isole, Ikea, Vasa, Greta Thunberg, Ibrahimović, Volvo, Pippi Calzelunghe, metropolitana, Spotify, Avicii, Bergman, Palme, Scandinavia, biondo, vichingo, Baltico, design
Oslo: Norvegia, Munch, fiordo, Nobel per la pace, caro, sci, tigre, L'urlo, Ibsen, Haaland, petrolio, salmone, Jo Nesbø, Lillehammer, A-ha, Vigeland, Scandinavia, biondo, vichingo, Baltico, design
Copenaghen|Copenhagen|Copenhague|Copenhague: Danimarca, Sirenetta, bicicletta, Tivoli, Christiania, Andersen, LEGO, Noma, Metallica, Amleto, birra Carlsberg, Mikkelsen, Malmö, porto colorato, Eriksen, hygge, Scandinavia, biondo, vichingo, Baltico, design
Helsinki: Finlandia, Nokia, Babbo Natale, La casa di carta, cattedrale bianca, renna, Räikkönen, Marimekko, design, Tallinn, tram, Olimpiadi 1952, Kaurismäki, Aalto, buio, Scandinavia, biondo, vichingo, Baltico
Reykjavík|Reykjavík|Reykjavík|Reikiavik: Islanda, vulcano, geyser, Björk, aurora boreale, terme, elfo, Sigur Rós, balene, Eyjafjallajökull, banche, scacchi, Bobby Fischer, squalo fermentato, cavalli, Trono di spade, Scandinavia, biondo, vichingo, Baltico, design
Tallinn: Estonia, torri, Skype, mura, digitale, traghetto, Finlandia, Unione Sovietica, Wise, mercatini di Natale, sauna, marzapane, Helsinki, Tenet, coro, voto elettronico, addio al celibato, Baltico, NATO, foresta, medievale
Riga: Lettonia, art nouveau, Porziņģis, Daugava, gatto nero, Bruno, Ventspils, Baryšnikov, addio al celibato, balsamo nero, Ėjzenštejn, albero di Natale, hockey, zeppelin, Baltico, Unione Sovietica, NATO, foresta, medievale ~ mercato
Vilnius|Vilnius|Vilnius|Vilna: Lituania, barocco, Užupis, basket, collina, mongolfiera, Zappa, Sabonis, Romain Gary, ghetto, Hannibal, NATO, Trakai, cattedrale, ambra, Baltico, Unione Sovietica, foresta, medievale
Vienna|Vienna|Vienne|Viena: Austria, valzer, Sissi, Sachertorte, Freud, Mozart, Klimt, psicoanalisi, Prater, Klopp, Strauss, Congresso, Capodanno, cavalli, assedio, Falco, Mitteleuropa, guerra mondiale ~ fiume, castello, birra, caffè
Praga|Prague|Prague|Praga: Repubblica Ceca, Kafka, ponte Carlo, orologio astronomico, Moldava, primavera, addio al celibato, Golem, Dvořák, Kundera, cristallo, Mozart, Nedvěd, alchimista, primavera 1968, assenzio, Mitteleuropa, guerra mondiale ~ fiume, castello, birra
Budapest: Ungheria, terme, gulasch, Danubio, Grand Hotel, ruin bar, due città, Houdini, Orbán, Puskás, bagni, Wes Anderson, parlamento, 1956, paprika, ragazzi della via Pál, Mitteleuropa, guerra mondiale ~ fiume, castello, birra
Bratislava: Slovacchia, Danubio, vicino a Vienna, UFO, Hamšík, Hostel, automobili, Vienna, Škriniar, hockey, Wizz Air, statua che esce dal tombino, Sagan, Mitteleuropa, guerra mondiale ~ fiume, birra, castello, piccola
Berlino|Berlin|Berlin|Berlín: Germania, muro, techno, currywurst, orso, Guerra Fredda, cielo sopra, Zidane, Merkel, Hitler, Bowie, Checkpoint Charlie, Christiane F., kebab, Wenders, Kennedy, Berghain, Marlene Dietrich, Mitteleuropa, guerra mondiale ~ fiume, castello, birra
Varsavia|Warsaw|Varsovie|Varsovia: Polonia, Chopin, ghetto, Il pianista, Vistola, ricostruita, patto, Lewandowski, Papa Wojtyła, Spielberg, sirena, Marie Curie, Euro 2012, pierogi, insurrezione, CD Projekt, Mitteleuropa, guerra mondiale ~ fiume, castello, birra
Lubiana|Ljubljana|Ljubljana|Liubliana: Slovenia, drago, tre ponti, Dončić, Plečnik, Oblak, Žižek, Alpi, bicicletta, miele, Bled, Handanovič, Trieste, capitale verde, Mitteleuropa, guerra mondiale ~ fiume, castello, birra, mercato, piccola, verde
Belgrado|Belgrade|Belgrade|Belgrado: Serbia, Djokovic, Stella Rossa, vita notturna, Sava, Tito, bianca, Bregović, NATO, Pantera Rosa, Jokić, Tesla, splav, Vlahović, Marina Abramović, Danubio, Balcani, Jugoslavia, grigliata, rakija
Zagabria|Zagreb|Zagreb|Zagreb: Croazia, Modrić, cravatta, mercatini di Natale, funicolare, tetto colorato, relazioni finite, Boban, Dinamo, Tesla, Olić, Plitvice, pan di zenzero, Prosinečki, tram blu, Balcani, Danubio, Jugoslavia, grigliata, rakija
Sarajevo: Bosnia, Francesco Ferdinando, assedio, ponte, Olimpiadi 1984, burek, moschea, U2, cevapi, Džeko, Kusturica, Prima guerra mondiale, cecchino, funivia, Pavarotti, Balcani, Danubio, Jugoslavia, grigliata, rakija
Skopje: Macedonia, Teresa di Calcutta, statua, Alessandro Magno, bazar, kitsch, Pandev, Kosovo, Fellaini, Elmas, ponte di pietra, fontane, Kenzō Tange, Bulgaria, ajvar, Balcani, Danubio, Jugoslavia, grigliata, rakija ~ terremoto
Tirana: Albania, aquila, bunker, piazza Skanderbeg, palazzi colorati, Hoxha, piramide, Edi Rama, Conference League, traghetto, dentista, Lamerica, De Biasi, Mourinho, Dua Lipa, Balcani, Danubio, Jugoslavia, grigliata, rakija ~ spiaggia
Sofia|Sofia|Sofia|Sofía: Bulgaria, Nevskij, rosa, yogurt, cupola, Stoichkov, Dimitrov, CSKA, Santa Sofia, monte Vitosha, Berbatov, cirillico, Loren, Balcani, Danubio, Jugoslavia, grigliata, rakija
Bucarest|Bucharest|Bucarest|Bucarest: Romania, Ceaușescu, Palazzo del Parlamento, Dracula, Hagi, Steaua, piccola Parigi, rivoluzione, Nadia Comăneci, Mutu, badante, Halep, Chivu, Cioran, cani randagi, Transilvania, Lucescu, Balcani, Danubio, Jugoslavia, grigliata, rakija
Podgorica: Titograd, Vučinić, montagne nere, Savićević, sconosciuta, Kotor, Jovetić, Adriatico, Casino Royale, euro, Balcani, Serbia, ponte Millennium, Danubio, Jugoslavia, grigliata, rakija ~ piccola
Roma|Rome|Rome|Roma: papa, lupa, carbonara, gladiatore, sette colli, Vacanze romane, Totti, Audrey Hepburn, Alberto Sordi, Sabrina Ferilli, motorino, Vaticano, Nerone, Fellini, San Pietro, La grande bellezza, Trastevere, amatriciana, ulivo ~ estate, sud, Mediterraneo
Madrid: Spagna, Prado, Real, Almodóvar, orso, tapas, movida, Gran Vía, Zidane, Guernica, Banderas, Velázquez, churros, La casa di carta, corrida, Raúl, chilometro zero, ulivo ~ estate, sud, Mediterraneo
Lisbona|Lisbon|Lisbonne|Lisboa: Portogallo, fado, tram 28, Belém, azulejos, baccalà, Pessoa, oceano, Benfica, Tabucchi, Wim Wenders, Saramago, Vasco da Gama, nomadi digitali, La casa di carta, garofani, pastel de nata, ulivo ~ estate, sud, Mediterraneo, terremoto
Atene|Athens|Athènes|Atenas: Grecia, Socrate, Olimpiadi 2004, filosofia, civetta, gyros, Pericle, maratona, sirtaki, Pireo, Zeus, Onassis, democrazia, Platone, crisi economica, Maria Callas, Antetokounmpo, ulivo ~ estate, sud, Mediterraneo
Nicosia: Cipro, muro, divisa in due, Turchia, linea verde, Afrodite, halloumi, aeroporto abbandonato, Pafos, Riccardo Cuor di Leone, APOEL, russi, Otello, Onu, Marcos Baghdatis, ulivo ~ estate, sud, Mediterraneo, isola
La Valletta|Valletta|La Valette|La Valeta: Malta, cavalieri, Caravaggio, bastioni, croce, Popeye, Troy, corso d'inglese, gatto, Il conte di Montecristo, Trono di spade, assedio, Ridley Scott, casinò, falco, ulivo ~ estate, sud, Mediterraneo, inglese, isola
Parigi|Paris|Paris|París: Francia, baguette, amore, Louvre, moda, Notre-Dame, Ratatouille, Mbappé, Amélie, Picasso, rivoluzione, Hemingway, Napoleone, croissant, Moulin Rouge, Chanel, Édith Piaf, Roland Garros, Emily, Europa occidentale, Unione Europea, monarchia, treno
Londra|London|Londres|Londres: tè, regina, Sherlock Holmes, autobus rosso, Harry Potter, Brexit, Beatles, Jack lo Squartatore, Conte, Notting Hill, metropolitana, Wembley, Mary Poppins, Shakespeare, David Bowie, curry, Europa occidentale, Unione Europea, monarchia, treno
Bruxelles|Brussels|Bruxelles|Bruselas: Belgio, cavolini, Atomium, Manneken Pis, cioccolato, waffle, Tintin, Magritte, Hazard, Audrey Hepburn, NATO, Puffi, birra trappista, Stromae, fritte, Van Damme, Europa occidentale, Unione Europea, monarchia, treno
Amsterdam: Olanda, canali, bicicletta, coffee shop, tulipano, quartiere a luci rosse, Van Gogh, Anna Frank, Cruyff, Heineken, Rembrandt, bulbo, Ajax, diamanti, Ocean's Twelve, John Lennon, addio al celibato, zoccoli, Europa occidentale, Unione Europea, monarchia, treno
Dublino|Dublin|Dublin|Dublín: Irlanda, Guinness, Joyce, San Patrizio, pub, U2, trifoglio, Temple Bar, Oscar Wilde, Sinéad O'Connor, folletto, Google, Beckett, Conor McGregor, Colin Farrell, whiskey, Robbie Keane, scogliera, Europa occidentale, Unione Europea, monarchia, treno
Lussemburgo|Luxembourg|Luxembourg|Luxemburgo: banche, granducato, Corte di giustizia, Juncker, benzina, trasporti gratuiti, Schengen, Amazon, Audi, euro, Pjanić, Mudam, evasori, tre lingue, Europa occidentale, Unione Europea, monarchia, treno ~ castello, piccola, ricco
Berna|Bern|Berne|Berna: Svizzera, orso, Einstein, Aare, portici, neutralità, orologio, non Zurigo, Toblerone, Paul Klee, relatività, fontane, Mondiali 1954, emmental, orologio a figure, Young Boys, svizzero tedesco, Europa occidentale, Unione Europea, monarchia, treno ~ fiume
Mosca|Moscow|Moscou|Moscú: Russia, Cremlino, Putin, piazza Rossa, San Basilio, KGB, Bolshoi, colbacco, Anastasia, Gagarin, Bulgakov, Tolstoj, matrioska, Napoleone, Luzhniki, circo, Lenin, Cristiano Ronaldo, Abramovich, Unione Sovietica, vodka, neve, cirillico ~ Est
Kiev|Kyiv|Kiev|Kiev: Ucraina, Zelensky, Shevchenko, Maidan, pollo, cupole d'oro, Dnipro, guerra, Chernobyl, borsch, Klitschko, Dinamo, Bulgakov, Euro 2012, Jamala, Lobanovskyi, Karius, Milla Jovovich, Unione Sovietica, vodka, neve, cirillico ~ Est
Minsk: Bielorussia, Lukashenko, accordi, trattore, hockey, dittatura, patata, isolata, Azarenka, Lee Harvey Oswald, kolchoz, bisonte, Hleb, tennis, Brest, biblioteca a diamante, Unione Sovietica, vodka, neve, cirillico ~ Est
Tokyo|Tokyo|Tokyo|Tokio: Giappone, sushi, Shibuya, manga, Godzilla, Pokémon, ciliegio, robot, Jacobs, Lost in Translation, karaoke, metropolitana, Miyazaki, Olimpiadi, samurai, Kill Bill, Senna, sumo, Harajuku, riso ~ umidità, grattacielo, tempio, Asia, terremoto
Pechino|Beijing|Pékin|Pekín: Cina, Città Proibita, Grande Muraglia, anatra, Mao, Tienanmen, smog, panda, Bolt, Phelps, Bertolucci, bicicletta, Olimpiadi 2008, Marco Polo, nido d'uccello, L'ultimo imperatore, comunismo, risciò, riso ~ umidità, grattacielo, tempio, Asia
Seul|Seoul|Séoul|Seúl: Corea del Sud, K-pop, Gangnam Style, Samsung, BTS, kimchi, Parasite, Olimpiadi 1988, Squid Game, Ahn, soju, Corea 2002, chirurgia estetica, Hyundai, confine, skincare, taekwondo, riso ~ umidità, grattacielo, tempio, Asia
Nuova Delhi|New Delhi|New Delhi|Nueva Delhi: India, Gandhi, curry, tuk-tuk, inquinamento, mucca, Bollywood, spezie, Taj Mahal, elefante, Madre Teresa, Holi, sari, cricket, Forte Rosso, yoga, Marigold Hotel, riso ~ umidità, grattacielo, tempio, Asia
Bangkok: Thailandia, tuk-tuk, Una notte da leoni 2, massaggio, Buddha, muay thai, mercato galleggiante, pad thai, Leonardo DiCaprio, Phuket, Muay thai, Khao San, ladyboy, The White Lotus, Red Bull, scorpione fritto, James Bond, riso ~ umidità, grattacielo, tempio, Asia
Hanoi|Hanoi|Hanoï|Hanói: Vietnam, Ho Chi Minh, pho, motorino, guerra, lago, cappello a cono, caffè all'uovo, Apocalypse Now, Jane Fonda, Halong, biciclette, Obama, Full Metal Jacket, tartaruga, Anthony Bourdain, banh mi, riso ~ umidità, grattacielo, tempio, Asia
Jakarta: Indonesia, Giava, affonda, Bali, vulcano, batik, sovraffollata, Obama, Lombok, Komodo, nasi goreng, Nusantara, traffico infernale, Thohir, badminton, riso ~ umidità, grattacielo, tempio, Asia, isola
Manila: Filippine, Pacquiao, Ali contro Frazier, busta, jeepney, tifone, karaoke, Imelda, Bourne, Marcos, Duterte, Papa Francesco, scarpe, call center, Boracay, basket, riso ~ umidità, grattacielo, tempio, Asia
Riad|Riyadh|Riyad|Riad: Arabia Saudita, Cristiano Ronaldo, re, donne al volante, bin Salman, Expo 2030, datteri, Benzema, WWE, La Mecca, Neymar, velo, Supercoppa, Mondiali 2034, Tyson Fury, Ritz, Golfo Persico, petrolio, sceicco, moschea ~ deserto
Abu Dhabi|Abu Dhabi|Abu Dhabi|Abu Dabi: Emirati, Formula 1, Louvre, Ferrari World, Sheikh Zayed, Verstappen, Garfield, Hamilton, petrolio, Manchester City, Alonso, falco, moschea bianca, Fast & Furious, Messi, Sex and the City 2, Golfo Persico, sceicco, moschea ~ deserto, ricco
Doha: Qatar, Mondiali 2022, Al Jazeera, Messi, perla, aria condizionata, Mbappé, Infantino, Barshim, Paris Saint-Germain, gas, Xavi, tunica, souq, Zidane, Golfo Persico, petrolio, sceicco, moschea ~ deserto, Islam, aeroporto
Kuwait City: Guerra del Golfo, Saddam Hussein, torri, 1990, emiro, invasione, dinaro, Desert Storm, pozzi in fiamme, Tornado, Jarhead, beduino, Saddam, Golfo Persico, petrolio, sceicco, moschea ~ deserto
Manama: Bahrein, Formula 1, perle, ponte, Grosjean, Verstappen, saudita, Michael Jackson, Sakhir, perla, Hamilton, Dilmun, curry, base navale americana, Golfo Persico, petrolio, sceicco, moschea ~ deserto, piccola, isola
Mascate|Muscat|Mascate|Mascate: Oman, incenso, sultano, Sindbad, montagne, bianca, Le mille e una notte, tartarughe, wadi, daga, Portogallo, Grande moschea, Hormuz, profumo, Golfo Persico, petrolio, sceicco, moschea ~ deserto, tranquilla
Washington: Lincoln, Obama, Pentagono, obelisco, Capitol Hill, D.C., Watergate, House of Cards, Kevin Spacey, Kennedy, Martin Luther King, West Wing, ciliegi, Forrest Gump, Michael Jordan, NASA, FBI, Dan Brown, Trump, bandiera, presidente ~ metropoli
Ottawa: Canada, foglia d'acero, Trudeau, pattinare sul canale, non Toronto, castoro, francese, hockey, Alanis Morissette, Justin Bieber, sciroppo d'acero, Montréal, poliziotti a cavallo, parlamento, Matthew Perry, Ryan Reynolds, Québec, tulipani, neve, bandiera, presidente ~ metropoli
Città del Messico|Mexico City|Mexico|Ciudad de México: tacos, Frida Kahlo, sombrero, Azteca, smog, Día de Muertos, Maradona, Aztechi, tequila, Speedy Gonzales, Trotsky, Italia-Germania 4-3, Pelé, lucha libre, mariachi, Coco, Hugo Sánchez, bandiera, presidente ~ metropoli, terremoto
Brasilia|Brasília|Brasilia|Brasilia: Niemeyer, costruita da zero, non Rio, Lula, modernista, Ronaldo, Bolsonaro, Kaká, 1960, Oscar, cattedrale a corona, savana, Confederations Cup, Piquet, calcio (sport), spagnolo, Ande, Libertadores ~ Sudamerica
Buenos Aires: Argentina, tango, Maradona, Boca Juniors, Evita, asado, papa Francesco, Borges, Messi, Mafalda, desaparecidos, Batistuta, bistecca, Piazza di Maggio, Che Guevara, Zanetti, Evita Perón, Madonna, La Boca, calcio (sport), spagnolo, Ande, Libertadores ~ Sudamerica
Lima: Perù, ceviche, fagiolo, oceano Pacifico, Paddington, Machu Picchu, pisco, unghia, Vargas Llosa, Inca, Farfán, lama, Pizarro, Lapadula, patata, Paddington 2, Sendero Luminoso, calcio (sport), spagnolo, Ande, Libertadores ~ Sudamerica, nebbia
Santiago del Cile|Santiago|Santiago du Chili|Santiago de Chile: Pinochet, Allende, Neruda, Vidal, Coppa Davis 1976, Isola di Pasqua, Isabel Allende, Salas, Zamorano, Ande, golpe, metropolitana, Pedro Pascal, Alexis Sánchez, Panatta, calcio (sport), spagnolo, Libertadores ~ Sudamerica, deserto, vino, terremoto
Bogotà|Bogotá|Bogota|Bogotá: Colombia, Shakira, altitudine, Escobar, Betty la fea, museo dell'oro, Botero, Narcos, Cuadrado, García Márquez, smeraldo, ciclismo, Falcao, Higuita, cocaina, Sofía Vergara, cumbia, calcio (sport), spagnolo, Ande, Libertadores ~ Sudamerica, caffè
Montevideo: Uruguay, 1930, mate, Mujica, Suárez, Centenario, Galeano, rambla, Cavani, Recoba, carne, José Mujica, Forlán, tango, Godín, marijuana, Ghiggia, calcio (sport), spagnolo, Ande, Libertadores ~ Sudamerica
Quito: Ecuador, equatore, altitudine, vulcano, metà del mondo, Galápagos, banana, chiese, Darwin, cappello Panama, colibrì, Antonio Valencia, Rafael Correa, Assange, Ande, cacao, Caicedo, calcio (sport), spagnolo, Libertadores ~ Sudamerica
Caracas: Venezuela, Chávez, Maduro, petrolio, Miss Universo, arepas, Bolívar, teleferica, Garibaldi, Carolina Herrera, baseball, italiani, Edgar Ramirez, inflazione, Homeland, Muguruza, telenovela, calcio (sport), spagnolo, Ande, Libertadores ~ Sudamerica
Il Cairo|Cairo|Le Caire|El Cairo: Egitto, Nilo, Tutankhamon, faraone, Salah, traffico, Cleopatra, Dalida, Mubarak, Agatha Christie, cammello, Khan el-Khalili, papiro, Napoleone, Indiana Jones, Giulio Regeni, minareto ~ polvere, mercato, Africa
Rabat: Marocco, re, non Casablanca, couscous, oceano, Hassan, kasbah, Hakimi, tè alla menta, Regragui, Atlante, Salé, Ziyech, corsari, tappeto, Marrakech, minareto ~ polvere, mercato, Africa
Tunisi|Tunis|Tunis|Túnez: Tunisia, Cartagine, Craxi, gelsomini, Annibale, Sidi Bou Said, Bardo, harissa, Pupi Avati, Star Wars, primavera araba, Didone, Hammamet, Claudia Cardinale, sirocco, Zaccheroni, minareto ~ polvere, mercato, Africa, deserto
Algeri|Algiers|Alger|Argel: Algeria, battaglia, Camus, casbah, Francia, Pontecorvo, Mahrez, bianca, Zidane, Lo straniero, Djemila, pieds-noirs, gas, Saint-Laurent, Mattei, Albertini, De Gaulle, Fanon, minareto ~ polvere, mercato, Africa
Nairobi: La casa di carta, La mia Africa, safari, Obama, maratona, giraffa, Masai, Meryl Streep, Karen Blixen, Hemingway, Il re leone, Kipchoge, Malindi, Lewis Hamilton, tè, leone, minareto ~ polvere, mercato, Africa
Pretoria: Sudafrica, Mandela, Pistorius, jacaranda, tre capitali, apartheid, Elon Musk, boeri, Charlize Theron, rugby, 2010, Union Buildings, diamanti, Invictus, Johannesburg, Schumacher, Kruger, minareto ~ polvere, mercato, Africa
Abuja: Nigeria, non Lagos, petrolio, Osimhen, costruita da zero, Nollywood, roccia, moschea dorata, Boko Haram, Okocha, Super Aquile, Fela Kuti, Wole Soyinka, Lookman, Afrobeats, Chimamanda, Kanu, minareto ~ polvere, mercato, Africa
Addis Abeba|Addis Ababa|Addis-Abeba|Adís Abeba: Etiopia, Lucy, Mussolini, Unione Africana, nuovo fiore, altitudine, Selassié, Bekila, rasta, Bob Marley, maratona, Italia, injera, Gebrselassie, Montanelli, Badoglio, Axum, minareto ~ polvere, mercato, Africa, caffè
Accra: Ghana, cacao, oro, bare strane, golfo di Guinea, Boateng, Essien, Black Stars, Asamoah, Balotelli, Kofi Annan, Muntari, Nkrumah, schiavi, cioccolato, Idris Elba, Abedi Pelé, minareto ~ polvere, mercato, Africa
Canberra: Australia, non Sydney, compromesso, pianificata, politica, lago artificiale, noiosa, Sydney, koala, Kevin Rudd, Kyrgios, canguri, Mick Doohan, surf, lontano, canguro ~ inglese, Oceania, università
Wellington: Nuova Zelanda, vento, Peter Jackson, manzo, Waterloo, Hobbit, stivali, Napoleone, Avatar, All Blacks, Russell Crowe, filetto, Taika Waititi, Beehive, funivia, surf, lontano, canguro ~ inglese, Oceania, terremoto
Sydney|Sydney|Sydney|Sídney: Australia, Olimpiadi 2000, baia, Nemo, Capodanno, ponte, squalo, Cathy Freeman, Kylie Minogue, Hugh Jackman, Bondi Beach, Thorpe, Mission impossible, Viduka, koala, rugby, Rosolino, James Cook, surf, lontano, canguro ~ inglese, Oceania
Melbourne: Australia, tennis, Formula 1, tram, cricket, Medibank, street art, Sinner, Djokovic, Cate Blanchett, Federer, Kylie Minogue, Ned Kelly, Albert Park, Geelong, pinguini, surf, lontano, canguro ~ inglese, Oceania, caffè
Auckland: Nuova Zelanda, vela, Sky Tower, Maori, All Blacks, America's Cup, Luna Rossa, kiwi, Lomu, Soldini, isole, vulcano, Lorde, haka, Xena, surf, Waiheke, Azzurra, lontano, canguro ~ inglese, Oceania
New York: Friends, mela, Central Park, Times Square, King Kong, Brooklyn, 11 settembre, Woody Allen, Spider-Man, Sinatra, Trump, Maradona, hot dog, metropolitana, Frank Sinatra, Broadway, Andy Warhol, Wall Street, Sex and the City, hamburger ~ metropoli, grattacielo, Stati Uniti
Los Angeles: La La Land, angelo, autostrada, Malibù, Beverly Hills, Red Hot Chili Peppers, Bukowski, Olimpiadi 1984, Tarantino, Beckham, Baywatch, Terminator, coyote, chirurgo plastico, Pretty Woman, hamburger ~ metropoli, grattacielo, Stati Uniti, spiaggia
Chicago: Al Capone, Michael Jordan, vento, musical, blues, pizza alta, gangster, fagiolo, Obama, Blues Brothers, Renée Zellweger, ER, Kanye West, Gli intoccabili, Derrick Rose, incendio, Mamma ho perso l'aereo, hamburger ~ metropoli, grattacielo, Stati Uniti
San Francisco: Alcatraz, tram, Silicon Valley, hippie, arcobaleno, Steve Jobs, Clint Eastwood, Mrs. Doubtfire, Streghe, Curry, Harvey Milk, Janis Joplin, Hitchcock, Twitter, terremoto 1906, hamburger ~ metropoli, grattacielo, Stati Uniti, terremoto, nebbia
Miami: Florida, Scarface, CSI, bikini, Messi, art déco, Dexter, Al Pacino, Versace, cubani, LeBron James, Pitbull, Don Johnson, Art Basel, pensionati, uragano, Everglades, crociera, hamburger ~ metropoli, grattacielo, Stati Uniti, spiaggia
Boston: tè, Celtics, Harvard, maratona, irlandesi, aragosta, Red Sox, rivoluzione, Kennedy, Ben Affleck, Bird, Good Will Hunting, MIT, Mark Wahlberg, massacro, Tom Brady, Aerosmith, Sacco e Vanzetti, tè in mare, hamburger ~ metropoli, grattacielo, Stati Uniti
Las Vegas: Elvis, matrimonio, Una notte da leoni, slot machine, neon, Ocean's Eleven, Céline Dion, Tyson, Mayweather, Bellagio, CSI, Nicolas Cage, Agassi, David Copperfield, mafia, buffet, Formula 1, hamburger ~ metropoli, grattacielo, Stati Uniti, deserto
Seattle: Grey's Anatomy, Starbucks, Nirvana, pioggia, Space Needle, Bill Gates, Amazon, grunge, Kurt Cobain, Jimi Hendrix, Boeing, Frasier, Insonnia d'amore, Pearl Jam, Bruce Lee, Microsoft, Macklemore, Twilight, hamburger ~ metropoli, grattacielo, Stati Uniti, caffè
Shanghai|Shanghai|Shanghai|Shanghái: Cina, Expo 2010, Bund, torre delle perle, treno veloce, Tesla, James Bond, Drogba, Marlene Dietrich, Schumacher, Mission impossible, tango, Mao, Madonna, Disneyland, tennis, ravioli, riso ~ umidità, grattacielo, tempio, Asia, metropoli, porto
Hong Kong: Bruce Lee, Cina, Inghilterra, ombrelli, Jackie Chan, borsa valori, baia, dim sum, In the Mood for Love, Batman, Soros, James Bond, Godzilla vs Kong, Wong Kar-wai, rifugiati, Snowden, tram, Rolex falso, King Kong, riso ~ umidità, grattacielo, tempio, Asia
Mumbai|Mumbai|Bombay|Bombay: India, Bollywood, The Millionaire, slum, Bombay, cricket, monsone, Shantaram, Freddie Mercury, Gandhi, Taj Mahal Palace, Danny Boyle, sari, Ambani, Salman Rushdie, lavandai, Sandokan, Kipling, elefante, riso ~ umidità, grattacielo, tempio, Asia
Osaka: Giappone, Expo 2025, polpo, takoyaki, Naomi, Kansai, baseball, Nintendo, Pokémon, Mondiali di atletica, okonomiyaki, comici, Universal Studios, samurai, Nara, Panasonic, riso ~ umidità, grattacielo, tempio, Asia, castello
Singapore|Singapore|Singapour|Singapur: gomma da masticare vietata, Formula 1, piscina sul tetto, pulita, leone, multa, finanza, Tiger Woods, Raffles, tigre, Crazy Rich Asians, Vettel, merlion, Crashgate, orchidea, colonia inglese, Trump, riso ~ umidità, grattacielo, tempio, Asia, aeroporto, isola
Kuala Lumpur: Malesia, torri gemelle, Petronas, Entrapment, giungla, scalo aereo, Sandokan, grotte, Sean Connery, Alonso, Vettel, durian, Batu, Hamilton, Catherine Zeta-Jones, Salgari, AirAsia, torri, riso ~ umidità, grattacielo, tempio, Asia
Barcellona|Barcelona|Barcelone|Barcelona: Gaudí, Sagrada Família, Messi, rambla, Catalogna, Olimpiadi 1992, paella, Erasmus, Picasso, Woody Allen, Miró, Dalí, Zafón, Freddie Mercury, tapas, ladri, Shakira, Colombo, Vicky Cristina, ulivo ~ estate, sud, Mediterraneo, spiaggia
Venezia|Venice|Venise|Venecia: carnevale, acqua alta, piccione, ponte di Rialto, Casanova, Mostra del cinema, laguna, Marco Polo, Canaletto, Thomas Mann, Shakespeare, Vivaldi, leone, grandi navi, Spider-Man, Corto Maltese, spritz, Biennale, Harry's Bar, ulivo ~ estate, sud, Mediterraneo
Istanbul|Istanbul|Istanbul|Estambul: Turchia, kebab, due continenti, Santa Sofia, Costantinopoli, gatto, bazar, trapianto di capelli, minareto, Milan, Osimhen, Agatha Christie, Orhan Pamuk, Liverpool, James Bond, Galatasaray, bisanzio, hammam, tè, Ozpetek, Orient Express, ulivo ~ estate, sud, Mediterraneo
Dubai|Dubai|Dubaï|Dubái: influencer, lusso, palma artificiale, centro commerciale, hotel a vela, Emirates, tasse, cioccolato al pistacchio, Tom Cruise, isole, Federer, calciatore in vacanza, Lamborghini, Expo 2020, sci al coperto, Maradona, autovelox, Fabrizio Corona, safari, Golfo Persico, petrolio, sceicco, moschea ~ deserto
San Paolo|São Paulo|São Paulo|São Paulo: Brasile, Senna, Interlagos, elicotteri, santo, Corinthians, italiani, Pelé, Kaká, Cafu, Hamilton, Neymar, traffico, Giappone, calcio (sport), spagnolo, Ande, Libertadores ~ Sudamerica, caffè, grattacielo, metropoli
Rio de Janeiro: carnevale, Copacabana, samba, favela, bikini, Maracanã, pappagallo blu, Olimpiadi 2016, Vasco, Blu, Bolt, Zico, James Bond, City of God, Götze, Ronaldo, Astrud Gilberto, caipirinha, Pan di Zucchero, Ipanema, Phelps, calcio (sport), spagnolo, Ande, Libertadores ~ Sudamerica
#it
Torino|Turin|Turin|Turín: Fiat, Juventus, gianduiotto, Sindone, museo egizio, prima capitale, Olimpiadi 2006, Agnelli, cioccolato, Alfieri, Levi, Piero Angela, Cavour, Subsonica, Conte, bagna cauda, Nietzsche, magia nera, Pavese, Marchisio, Piemonte, Barolo, Savoia, Alpi
Novara: gorgonzola, risaia, cupola, De Agostini, biscottini, San Gaudenzio, vicino a Milano, Vassalli, Silvio Piola, volley, Egonu, riso, Antonelli, battaglia, Piemonte, Barolo, Savoia, Alpi, bagna cauda
Alessandria: cappello Borsalino, Umberto Eco, Gianni Rivera, cittadella, Tanaro, Marengo, Coppi, Baudolino, grigi, cioccolatino, Piemonte, Barolo, Savoia, Alpi, bagna cauda ~ nebbia, tartufo, nocciola, Nord
Asti: spumante, palio, Paolo Conte, Alfieri, moscato, barbera, torri, bagna cauda, Giorgio Faletti, Monferrato, trifola, Piemonte, Barolo, Savoia, Alpi ~ teatro, tartufo, nocciola, Nord
Cuneo: Totò militare, forma a cuneo, piazza grande, Ferrero, Resistenza, partigiani, Nuto Revelli, Einaudi, sette assedi, Coppi, castagne, bagna cauda, Briatore, Langhe, Piemonte, Barolo, Savoia, Alpi ~ montagna
Genova|Genoa|Gênes|Génova: Colombo, pesto, acquario, ponte Morandi, De André, caruggi, Renzo Piano, Beppe Grillo, Paganini, farinata, G8, Paolo Villaggio, Vialli, Montale, Mameli, Gassman, Euroflora, transatlantico, Gino Paoli, Liguria, focaccia, avaro, Riviera, scogli
Savona: crociere, Pertini, Papa Sisto, Fabio Fazio, chinotto, Vado, Priamar, baci di Alassio, farinata, ceramica, carbone, Mameli, Liguria, focaccia, avaro, Riviera, scogli ~ porto
La Spezia: marina militare, Cinque Terre, arsenale, mitili, golfo dei poeti, Spalletti, aquilotti, Portovenere, mesciua, Byron, Shelley, sommergibile, Italiano, Musetti, cantiere, Lerici, Montale, Liguria, focaccia, avaro, Riviera, scogli
Imperia: olio, Oneglia, Porto Maurizio, targa, Scajola, vele d'epoca, spaghetti, Barilla, Agnesi, Riviera, De Amicis, provincia dei fiori, pasta, Liguria, focaccia, avaro, scogli
Milano|Milan|Milan|Milán: moda, panettone, aperitivo, San Siro, cotoletta, Ultima Cena, imbruttito, Inter, Manzoni, Armani, Verdi, Berlusconi, Leonardo, Totò e Peppino, tram, risotto, settimana della moda, Scala, Fedez, Bocconi, Lombardia, Pianura Padana ~ lavoro, nebbia
Bergamo: Atalanta, Città Alta, Arlecchino, polenta, muratori, Covid, Donizetti, Orio al Serio, casoncelli, Papu Gómez, Gasperini, Caravaggio, Roby Facchinetti, Papa Giovanni, Ryanair, Percassi, Manzù, Vittorio Feltri, Colleoni, Lombardia, risotto, Pianura Padana ~ lavoro, nebbia, aeroporto
Brescia: leonessa, Mille Miglia, armi, tondino, Pirlo, spiedo, Baggio, Franciacorta, piazza della Loggia, Vittoria alata, Beretta, Guardiola, casoncelli, Garda, Omar Pedrini, Fausto Leali, Francesco Renga, Capirossi, Lombardia, risotto, Pianura Padana ~ lavoro, nebbia
Como: seta, Volta, funicolare, villa, Promessi sposi, Svizzera, Fàbregas, Mussolini, Terragni, motoscafo, Bellagio, Star Wars, pila, Renzo e Lucia, Ratti, Versace, Lombardia, risotto, Pianura Padana ~ lavoro, nebbia
Varese: Lega, Svizzera, giardini, basket, lago, Sacro Monte, frontalieri, Bossi, Ganna, lago Maggiore, Maroni, Pozzetto, ciclismo, Whirlpool, Marotta, Conte, Guttuso, Lombardia, risotto, Pianura Padana ~ lavoro, nebbia
Pavia: Certosa, Ticino, ponte coperto, zuppa, Max Pezzali, collegi, Einstein, Longobardi, Carlo Magno, riso, Boezio, Visconti, 883, Sant'Agostino, Francesco I, hanno ucciso l'uomo ragno, rane, Golgi, Lombardia, risotto, Pianura Padana ~ lavoro, nebbia, università
Monza: autodromo, Formula 1, monaca, Villa Reale, corona ferrea, Berlusconi, Brianza, Marco Mengoni, Galliani, Hamilton, Manzoni, re Umberto, Teodolinda, Senna, regicidio, Ferrari, luganega, parco, ciclismo, Lombardia, risotto, Pianura Padana ~ lavoro, nebbia
Cremona: violino, torrone, Stradivari, Torrazzo, mostarda, Mina, tre T, Chiara Ferragni, Monteverdi, Tognazzi, Vialli, Amati, musica, Cabrini, orchestra, latte, Guarneri, fiume Po, bertolina, Lombardia, risotto, Pianura Padana ~ lavoro, nebbia
Mantova: tortelli di zucca, Gonzaga, Virgilio, Rigoletto, laghi, Festivaletteratura, camera degli sposi, Mantegna, Isabella d'Este, sbrisolona, Tazio Nuvolari, zucca, Shakespeare, buffone, Palazzo Te, Romeo, cigni, Boninsegna, Lombardia, risotto, Pianura Padana ~ lavoro, nebbia
Verona|Verona|Vérone|Verona: Arena, pandoro, Amarone, opera, Vinitaly, 1985, Shakespeare, Dante, Callas, Elkjær, Zanzotto, Toni, Salieri, cavalli, Aida, Bagnoli, Veneto, spritz, Nord-Est, Serenissima, polenta
Padova|Padua|Padoue|Padua: Giotto, spritz, gran dottori, Prato della Valle, Galileo, santo, Del Piero, Donatello, Zabarella, Galilei, Scrovegni, Massimo Carlotto, caffè senza porte, laurea, Veneto, Nord-Est, Serenissima, polenta ~ università
Vicenza: Palladio, magnagatti, baccalà, oro, Paolo Rossi, base americana, ville, Romario, Baggio, Lanerossi, Mariano Rumor, Ederle, Diesel, Marostica, Bassano, Guidolin, gioiello, alpini, Fogazzaro, rotonda, Veneto, spritz, Nord-Est, Serenissima, polenta
Treviso: tiramisù, radicchio, prosecco, Benetton, rugby, canali, Pinarello, Luca Zaia, Papi, volley, basket, De'Longhi, Comisso, Zanzotto, casatella, fontana delle tette, Veneto, spritz, Nord-Est, Serenissima, polenta
Rovigo: Polesine, alluvione, rugby, delta del Po, Katia Ricciarelli, Accademia dei Concordi, Matteotti, Po, zucchero, Bersaglieri, zanzare, Adige, Visconti, barbabietola, anguilla, Veneto, spritz, Nord-Est, Serenissima, polenta ~ nebbia
Belluno: Dolomiti, Cortina, occhiali, Vajont, Buzzati, neve, casunziei, Papa Luciani, cavalli, Luxottica, Piave, coltelli, diga, Marco Paolini, gelatieri, Veneto, spritz, Nord-Est, Serenissima, polenta
Trieste: bora, Svevo, Miramare, Joyce, Basaglia, piazza Unità, Barcolana, Umberto Saba, manicomio, Risiera, Illy, asburgico, Lino Banfi, Rilke, foiba, Tito, Generali, Jugoslavia, Nereo Rocco, Sissi, vento, Nord-Est, confine, Austria, grappa ~ montagna, caffè
Udine: Zoff, prosciutto di San Daniele, Tiepolo, terremoto 1976, frico, zebra, alpini, Zico, Bearzot, loggia, Caporetto, Di Natale, Capello, Pasolini, Pozzo, Far East Film, friulano, grappa, Nord-Est, confine, Austria ~ montagna
Pordenone: Zanussi, Tre Allegri Ragazzi Morti, lavatrici, libri, cinema muto, portici, Electrolux, Pasolini, Aviano, Davide Toffolo, fumetto, Zoff, Nord-Est, confine, Austria, grappa ~ montagna
Gorizia: confine, Slovenia, Capitale della Cultura 2025, Ungaretti, Isonzo, Nova Gorica, frontiera, Pahor, muro, Tito, Grande Guerra, Basaglia, D'Annunzio, Collio, rosa, transalpina, Jugoslavia, manicomio, Nord-Est, Austria, grappa ~ montagna, vino, castello
Trento: concilio, mercatini di Natale, De Gasperi, mele, festival dell'economia, autonomia, Buonconsiglio, Francesco Moser, Lavia, spumante, Battisti, Adige, asburgico, volley, Michieletto, Degasperi, canederli, orso, controriforma, Ferrari, Nord-Est, confine, Austria, grappa ~ montagna
Bolzano: Ötzi, tedesco, speck, mercatini di Natale, mele, loden, Sinner, canederli, mummia, Reinhold Messner, Alto Adige, strudel, Tania Cagnotto, bilingue, Mike Bongiorno, Giorgio Moroder, Dolomiti, Forst, vittoria, Lilli Gruber, Nord-Est, confine, Austria, grappa ~ montagna, birra
Bologna|Bologna|Bologne|Bolonia: Lucio Dalla, mortadella, grassa, Zecchino d'Oro, Gianni Morandi, Tomba, Prodi, ragù, Eco, Cremonini, Guglielmo Marconi, 2 agosto, Pasolini, Ducati, Carracci, Guccini, Emilia-Romagna, lambrusco, Pianura Padana, piadina ~ nebbia, università
Modena: Ferrari, Pavarotti, aceto balsamico, figurine, Vasco Rossi, Bottura, zampone, Ghirlandina, Velasco, Panini, tigelle, Zocca, Guccini, Lamborghini, tortellini, Luca Toni, Maserati, Emilia-Romagna, lambrusco, Pianura Padana, piadina ~ nebbia
Parma: prosciutto, Verdi, Buffon, duchessa, Barilla, violetta, Correggio, Toscanini, Bertolucci, Stendhal, Crespo, Napoleone, Maria Luigia, Parmalat, culatello, Thuram, teatro Regio, Emilia-Romagna, lambrusco, Pianura Padana, piadina ~ nebbia
Reggio Emilia: tricolore, parmigiano, Ligabue, asili, erbazzone, Calatrava, Kobe Bryant, Ariosto, Max Mara, Zucchero, Sassuolo, Prodi, Orietta Berti, Nilde Iotti, Malaguzzi, bandiera, CCCP, Ancelotti, Emilia-Romagna, lambrusco, Pianura Padana, piadina ~ nebbia
Ferrara: Estensi, bicicletta, Buskers, Bassani, coppia, Finzi-Contini, Vittorio Sgarbi, De Chirico, Ariosto, Lucrezia Borgia, Savonarola, Antonioni, cappellacci, Spal, diamanti, mongolfiere, salama, Tasso, Emilia-Romagna, lambrusco, Pianura Padana, piadina ~ nebbia, castello
Ravenna: mosaico, tomba di Dante, Teodorico, bizantini, Mirabilandia, piadina, Giustiniano, Raul Gardini, Cole Porter, Galla Placidia, Muti, Notte d'oro, ENI, Dante, Milano Marittima, Teodora, Byron, De André, volley, Emilia-Romagna, lambrusco, Pianura Padana ~ nebbia
Rimini: Fellini, discoteca, piadina, bagnino, ombrellone, tedeschi, Pantani, Tonino Guerra, Amarcord, Vacanze di Natale, Sigismondo, Paolo e Francesca, Meeting, Tiberio, Pier Vittorio Tondelli, MotoGP, Samuele Bersani, liscio, Emilia-Romagna, lambrusco, Pianura Padana ~ nebbia, spiaggia
Forlì: Mussolini, piadina, San Domenico, Caterina Sforza, Romagna, Cesena, Dovizioso, Predappio, Aurelio Saffi, zanzara, volley, Pellegrino Artusi, Melozzo, Emilia-Romagna, lambrusco, Pianura Padana ~ nebbia, aeroporto
Piacenza: Giorgio Armani, Inzaghi, coppa, cavalli in piazza, Po, pisarei e fasò, primogenita, Ligabue, Bersani, volley, Farnese, Bellocchio, salame, Emilia-Romagna, lambrusco, Pianura Padana, piadina ~ nebbia
Firenze|Florence|Florence|Florencia: David, Uffizi, bistecca, Dante, Medici, Brunelleschi, Batistuta, Botticelli, Pieraccioni, lampredotto, Hannibal, Renzi, Pinocchio, Savonarola, Gucci, 1966, Amici miei, Michelangelo, Leonardo, Toscana, Chianti, C aspirata ~ vino, colline
Pisa|Pisa|Pise|Pisa: torre, pendenza, Galileo, Normale, conte Ugolino, fotografia, Repubblica marinara, meglio un morto in casa, Galilei, Fermi, cecina, Chiellini, piazza dei Miracoli, Dante, Bocelli, Sergio Mattarella, Keith Haring, Livorno, Toscana, Chianti, C aspirata ~ vino, colline, università
Livorno: cacciucco, Modigliani, Vernacoliere, ponce, Allegri, teste false, comunismo, Protti, Virzì, Lucarelli, Ciampi, Mascagni, triglia, Chiellini, Fattori, Accademia Navale, ebrei, Toscana, Chianti, C aspirata ~ vino, colline, porto
Siena|Siena|Sienne|Siena: palio, piazza del Campo, contrade, panforte, Monte dei Paschi, cavallo, santa Caterina, James Bond, Mens Sana, Gianna Nannini, buongoverno, oca, Conte, ricciarelli, banca, fantino, Toscana, Chianti, C aspirata ~ vino, colline
Lucca: fumetti, cosplay, Puccini, mura, buccellato, anfiteatro, bicicletta, Rolling Stones, Boccherini, Lippi, torre con gli alberi, Elisa Bonaparte, Turandot, summer festival, cartiere, Games, Volto Santo, Toscana, Chianti, C aspirata ~ vino, colline
Arezzo: La vita è bella, oro, Piero della Francesca, antiquariato, Giostra del Saracino, Petrarca, Vasari, Benigni, Pupo, Licio Gelli, Sarri, oreficeria, Cimabue, Conte, Chimera, Toscana, Chianti, C aspirata ~ vino, colline
Prato: cinesi, tessuti, cantucci, Benigni, erba, stracci, Filippo Lippi, Paolo Rossi, Vieri, Curzio Malaparte, Datini, Jury Chechi, Pecci, cintola, mortadella, Francesco Nuti, lana, Toscana, Chianti, C aspirata ~ vino, colline
Grosseto: Maremma, butteri, cinghiale, Ambra, Luciano Bianciardi, mura, mare, Argentario, Morellino, Capalbio, cavalli, etruschi, malaria, minatori, Toscana, Chianti, C aspirata ~ vino, colline
Pistoia: blues, vivai, camicia sulla torre, trattato, Marini, Montecatini, pistola, Ansaldo, treni, Leonardo, Licio, pistole, orso, Mabellini, confetti, zoo, Luca Lotti, Boemondo, basket, Toscana, Chianti, C aspirata ~ vino, colline
Viterbo: terme, papi, conclave, Santa Rosa, macchina, Bonucci, peperino, Rino Gaetano, Tuscia, elezione infinita, etruschi, Bomarzo, facchini, Bolsena, nocciole, Federico Fellini, Lazio, provincia di Roma, pecorino, autostrada, pendolare
Latina: Tiziano Ferro, bonifica, fascismo, lingua morta, Littoria, grattacielo Pennacchi, mare, Pennacchi, mozzarella, kiwi, Tiziano, Canale Mussolini, Sermoneta, veneti, palude, pallanuoto, Manuela Arcuri, Calcutta, Sabaudia, Lazio, provincia di Roma, pecorino, autostrada, pendolare
Frosinone: Ciociaria, Stellone, Vittorio De Sica, Fiuggi, stadio, Manfredi, Alberto Sordi, Marcello Mastroianni, Benito Stirpe, Anagni, Cicerone, Grosso, De Sica, La ciociara, Cassino, Alatri, Lazio, provincia di Roma, pecorino, autostrada, pendolare
Rieti: centro d'Italia, Lucio Battisti, meeting di atletica, San Francesco, Terminillo, umbilicus, Amatrice, Asafa Powell, Mogol, Sabina, Vespasiano, presepe, Leonessa, amatriciana, Poggio Bustone, atletica, Velino, olio, Lazio, provincia di Roma, pecorino, autostrada, pendolare
Perugia|Perugia|Pérouse|Perugia: jazz, università per stranieri, Meredith, etruschi, minimetrò, Gaucci, Luca Ronconi, Materazzi, Umbria, Perugino, Brunello Cucinelli, Nakata, rocca Paolina, Cosmi, Buitoni, torta al testo, cuore verde, tartufo, Medioevo ~ colline
Terni: San Valentino, acciaio, cascata delle Marmore, operai, Liberati, pampepato, fabbrica, Burri, Bruce Willis, Thyssen, Fabio Fazio, armi, Tyrus, San Gemini, Umbria, Bandecchi, Danilo Petrucci, fidanzati, acciaierie, dinamite, cuore verde, tartufo, Medioevo ~ colline
Ancona: traghetto, gomito, Croazia, Conero, Tamberi, stoccafisso, Mancini, Trillini, Franco Corelli, moscioli, arco di Traiano, Virzì, faro, Papi, San Ciriaco, Marche, Adriatico, olive ascolane, verdicchio ~ colline, porto
Pesaro: Rossini, motociclette, Valentino Rossi, cucine, basket, Capitale della Cultura 2024, sfera, Magnini, Renata Tebaldi, Arnaldo Pomodoro, Benelli, Scavolini, Il barbiere di Siviglia, piadina, pizza Rossini, Urbino, Marche, Adriatico, olive ascolane, verdicchio ~ colline
Macerata: Sferisterio, Matteo Ricci, vincisgrassi, opera, Lube, Cina, Recanati, Dante Ferretti, Beniamino Gigli, ravioli, Juantorena, orologio con i Magi, Marche, Adriatico, olive ascolane, verdicchio ~ teatro, colline, università
Ascoli Piceno: olive, travertino, Quintana, anisetta, piazza del Popolo, Rozzi, fritto, Carletto Mazzone, cento torri, Mazzone, Orsolini, tombolo, calligrafia, Meletti, cavalieri, Bierhoff, Carlo Crivelli, Marche, Adriatico, olive ascolane, verdicchio ~ colline
L'Aquila: aquila, 2009, 99 cannelle, zafferano, G8, Gran Sasso, Obama, Berlusconi, Bruno Vespa, new town, perdonanza, Celestino V, Mussolini, rugby, basilica, Capitale della Cultura 2026, Clooney, Abruzzo, Appennini, arrosticini, pecora, montepulciano ~ terremoto
Pescara: D'Annunzio, Zeman, arrosticini, Verratti, trabocchi, Flaiano, Galeone, Immobile, bicicletta, ponte sul mare, Insigne, Allegri, parrozzo, Aurum, Abruzzo, Appennini, pecora, montepulciano ~ spiaggia
Chieti: guerriero di Capestrano, Achille, De Cecco, camomilla, processione, D'Annunzio, camomilla di città, Marrucino, maratona, confetti, Sergio Marchionne, treni, Majella, Abruzzo, Appennini, arrosticini, pecora, montepulciano ~ università
Teramo: mosto cotto, virtù, scrippelle, Gran Sasso, Pannella, pallottine, Campli, timballo, porchetta, handball, bocconotto, Prati di Tivo, Delfico, Abruzzo, Appennini, arrosticini, pecora, montepulciano ~ università
Campobasso: non esiste, Fred Bongusto, misteri, caciocavallo, Di Pietro, Aldo Biscardi, Tony Dallara, cavatelli, tartufo, Sepino, campane, Checco Zalone, lupi, Abruzzo, Appennini, arrosticini, pecora, montepulciano ~ castello
Napoli|Naples|Naples|Nápoles: pizza, Maradona, San Gennaro, sfogliatella, Totò, Gomorra, Troisi, Elena Ferrante, Pino Daniele, Sorrentino, De Magistris, Sophia Loren, presepe, Liberato, Mare fuori, Caravaggio, Geolier, babà, Campania, mozzarella, limone, ragù ~ caffè
Salerno: luci d'artista, sbarco, scuola medica, De Luca, Costiera, Salernitana, lungomare, Castellabate, Ribéry, Masaniello, ippocratico, Delio Rossi, Alfonso Gatto, Lotito, San Matteo, Zaha Hadid, Vietri, Amalfi, Campania, mozzarella, limone, ragù ~ caffè
Caserta: reggia, Star Wars, Vanvitelli, mozzarella, Saviano, fontana, basket, Borbone, Mission impossible, Totò, Oscar Schmidt, acquedotto, Enzo Avitabile, San Leucio, Nando Gentile, Toni Servillo, Francesco Piccolo, Campania, limone, ragù ~ caffè
Avellino: Irpinia, lupo, terremoto 1980, De Mita, Fiano, castagna, Sibilia, Juary, torrone, basket, Taurasi, Sidney Sibilia, Etna, nocciole, Montevergine, Sandra Mondaini, Dirceu, Campania, mozzarella, limone, ragù ~ caffè
Benevento: Strega, streghe, arco di Traiano, torrone, Pippo Inzaghi, sannita, Forche Caudine, Donnarumma, Brignoli, liquore, premio letterario, noce, Mastella, Milan, Gattuso, sabba, Egitto, Pirro, Padre Pio, zero punti, Campania, mozzarella, limone, ragù ~ caffè
Bari: focaccia, Lino Banfi, orecchiette, Cassano, Fiera del Levante, Petruzzelli, Checco Zalone, panzerotto, Lolita Lobosco, Gianrico Carofiglio, Aldo Moro, Renzo Piano, Babbo Natale, riso patate e cozze, Emiliano, Caparezza, Al Bano, Puglia, Salento, trulli, tacco
Lecce: barocco, pasticciotto, pizzica, Santa Croce, Negramaro, Sud Sound System, cartapesta, Carmelo Bene, Conte, Ozpetek, Emma Marrone, Alessandra Amoroso, rustico, anfiteatro, Boomdabash, caffè leccese, Mine vaganti, Puglia, Salento, trulli, tacco, orecchiette ~ università
Taranto: Ilva, due mari, cozze, spartani, ponte girevole, MArTA, acciaio, delfini, Erasmo Iacovone, raffineria, tarantella, Pitagora, Archita, Aldo Moro, Magna Grecia, acciaierie, Puglia, Salento, trulli, tacco, orecchiette
Foggia: Zeman, Tavoliere, grano, Renzo Arbore, Zemanlandia, Padre Pio, Gargano, Federico II, Signori, Baiano, Giordano, Pio e Amedeo, Rambaudi, grano duro, bombardamenti, Ralph De Palma, De Zerbi, Puglia, Salento, trulli, tacco, orecchiette
Brindisi: brindare, via Appia, Grecia, colonne, Al Bano, basket, Virgilio, Romani, aereo, capitale d'Italia, Flavia Pennetta, traghetto, carbone, carciofo, Cellino, marinaio, Puglia, Salento, trulli, tacco, orecchiette ~ porto
Barletta: disfida, Pietro Mennea, Ettore Fieramosca, Eraclio, provincia a tre, De Nittis, Annibale, francesi, Canne, Lino Banfi, colosso, tredici, Andria, scarpe, Mennea, Puglia, Salento, trulli, tacco, orecchiette ~ castello, spiaggia
Reggio Calabria: Bronzi di Riace, stretto, bergamotto, Versace, fata morgana, lungomare, Messina, Loredana Bertè, Mia Martini, Mazzarri, Amoruso, gelato, Pirlo, basket, Calabria, peperoncino, nduja, Sila, punta dello stivale
Cosenza: Alarico, tesoro, Busento, Brunori Sas, Sila, liquirizia, Lupi, Rodotà, Visigoti, Telesio, Marulla, fusilli, Rendano, confluenza, cuddruriaddru, Calabria, peperoncino, nduja, punta dello stivale
Catanzaro: Mimmo Rotella, morzello, vento, ponte, Palanca, seta, tre colli, funicolare, Jovanotti, Magna Graecia, Vivarini, Occhiuto, Calabria, peperoncino, nduja, Sila, punta dello stivale
Crotone: Pitagora, Milone, Capo Colonna, squali, Nicola, Magna Grecia, Rino Gaetano, Teorema, Simy, liceo, Vrenna, tavola pitagorica, Cutro, Dino Bidone, Calabria, peperoncino, nduja, Sila, punta dello stivale
Vibo Valentia: Tropea, cipolla, nduja, tonno, Callipo, Pizzo, tartufo gelato, Murat, volley, Lamezia, Nardodipace, Capo Vaticano, amaro del capo, sardella, Raf Vallone, Natuzza, Calabria, peperoncino, Sila, punta dello stivale
Potenza: scale mobili, Lucania, freddo, Papaleo, terremoto 1980, petrolio, Orazio, Arisa, Pino Mango, Vulcano, San Gerardo, gradinate, peperoni cruschi, Basilicata, Rocco Papaleo, peperone crusco, calanchi ~ montagna
Matera: Mel Gibson, James Bond, Imma Tataranni, pane, Capitale della Cultura 2019, grotta, presepe, Passion, Carlo Levi, Pasolini, Daniel Craig, chiese rupestri, De Gasperi, Wonder Woman, Vanessa Scalera, vergogna nazionale, Cristo si è fermato a Eboli, Basilicata, Lucania, Rocco Papaleo, peperone crusco, calanchi
Palermo|Palermo|Palerme|Palermo: Falcone e Borsellino, arancina, Vucciria, Ballarò, Teatro Massimo, Il Gattopardo, Mondello, rosanero, Cavani, Franco e Ciccio, Pif, pane e milza, Dybala, Garibaldi, Cagliostro, Totò Schillaci, Mattarella, Roberto Alajmo, cassata, Letizia Battaglia, Santa Rosalia, Pino Puglisi, Emma Dante, Sicilia, cannolo, mafia, granita, agrumi
Catania|Catania|Catane|Catania: Etna, elefante, arancino, Bellini, Sant'Agata, Carmen Consoli, pescheria, Verga, Simeone, Zenga, Franco Battiato, Vaccarella, Fiorello, seltz, Baudo, Papu Gómez, Mascara, pietra lavica, La Plaia, Federico De Roberto, Sicilia, cannolo, mafia, granita, agrumi
Messina|Messina|Messine|Mesina: stretto, ponte, terremoto 1908, Colapesce, Nibali, pesce spada, traghetto, Garibaldi, Antonello, Shakespeare, Protti, Beatrice, Maria Grazia Cucinotta, pitoni, Fata Morgana, focaccia, traghettatori, Sicilia, cannolo, mafia, granita, agrumi
Siracusa|Syracuse|Syracuse|Siracusa: Archimede, teatro greco, Ortigia, orecchio di Dionisio, papiro, Aretusa, santa Lucia, Platone, Caravaggio, Fiorello, Malena, specchi, assedio, ninfa, Elio Vittorini, Magna Grecia, Euripide, Indiana Jones, Sicilia, cannolo, mafia, granita, agrumi
Trapani: saline, couscous, Egadi, tonno, vento, Erice, pesto, mulini, Garibaldi, corallo, Renzo Arbore, San Vito lo Capo, pizza rianata, Marsala, Pantelleria, Sicilia, cannolo, mafia, granita, agrumi
Agrigento: Valle dei Templi, Pirandello, Camilleri, mandorlo, Scala dei Turchi, Capitale della Cultura 2025, Concordia, Vigata, Empedocle, Kolymbethra, Akragas, Lampedusa, Porto Empedocle, Sciascia, zolfo, vento, Sicilia, cannolo, mafia, granita, agrumi
Ragusa: Montalbano, barocco, Ibla, cioccolato di Modica, caciocavallo, scaccia, ponti, Luca Zingaretti, Vincenzo Rabito, Gesualdo Bufalino, carrubo, Punta Secca, San Giorgio, Sicilia, cannolo, mafia, granita, agrumi
Caltanissetta: torrone, zolfo, miniera, vare, amaro, centro, nissena, Averna, Leonardo, Settimana Santa, antenna, Falcone, Sciascia, cuddrireddra, Sicilia, cannolo, mafia, granita, agrumi
Enna: più alta, castello di Lombardia, Proserpina, Pergusa, ombelico, incappucciati, autodromo, Piazza Armerina, Kore, Cerere, fascismo, Federico II, freddo, mosaici, Sicilia, cannolo, mafia, granita, agrumi ~ nebbia
Cagliari|Cagliari|Cagliari|Cagliari: Gigi Riva, bastione, fregola, fenicotteri, Sant'Efisio, Barella, Zola, tre medaglie, Marco Carta, Nora, malloreddus, Tuvixeddu, sella del diavolo, Emilio Lussu, Conti, Benito Urgu, Sardegna, nuraghe, pecorino, mirto, pecora
Sassari: Cavalcata, Berlinguer, Cossiga, lumache, Dinamo, candelieri, Segni, Elisabetta Canalis, fave, Mario Segni, Stintino, basket, zimino, Pozzecco, Maria Carta, Sardegna, nuraghe, pecorino, mirto, pecora
Nuoro: Grazia Deledda, Barbagia, Redentore, Salvatore Satta, Gramsci, maschere, banditi, Costantino Nivola, Premio Nobel, Orgosolo, seadas, Canne al vento, Mamuthones, pane carasau, Marcello Fois, Sardegna, nuraghe, pecorino, mirto, pecora
Oristano: Sartiglia, bottarga, Eleonora d'Arborea, vernaccia, stagni, Tharros, Carta de Logu, muggine, giganti di Mont'e Prama, Cabras, Orro, Sinis, giostra, Arborea, fenicotteri, Gigi Riva, Sardegna, nuraghe, pecorino, mirto, pecora
Assisi: San Francesco, Giotto, basilica, santa Chiara, frate, terremoto 1997, pellegrino, pace, Zeffirelli, cantico delle creature, Bartali, stigmate, presepe, marcia, Cimabue, lupo, Carlo Acutis, povertà, Umbria, cuore verde, tartufo, Medioevo ~ colline
Urbino: Raffaello, Federico da Montefeltro, Palazzo Ducale, Rinascimento, naso, città ideale, Piero della Francesca, Carlo Bo, Bramante, Paolo Volponi, Laurana, cresce sfogliate, Marche, aquiloni, dama con unicorno, duca, Baldassarre Castiglione, Rossini, Giovanni Pascoli, Adriatico, olive ascolane, verdicchio ~ colline, università
Riccione: Thegiornalisti, viale Ceccarini, discoteca, Aquafan, adolescente, Mussolini, Samuele Bersani, Cocoricò, Tommaso Paradiso, Cartoon Club, delfino, Villa des Vergers, Emilia-Romagna, lambrusco, Pianura Padana, piadina ~ nebbia, spiaggia
Sorrento: limone, limoncello, Lucio Dalla, Torna a, sirena, noce, costiera, gnocchi, Caruso, Torquato Tasso, Pavarotti, intarsio, Ibsen, Capri, inglesi, Vesuvio, De Curtis, Julia Roberts, Immobile, Campania, mozzarella, ragù ~ caffè
Positano: costiera, case colorate, moda, scale, limone, Instagram, vip, John Steinbeck, Zeffirelli, sandali, Only You, Nureyev, Amalfi, Under the Tuscan Sun, sentiero degli dei, Massine, influencer, Campania, mozzarella, ragù ~ caffè, spiaggia
Taormina: teatro greco, Etna, G7, The White Lotus, Isola Bella, granita, festival del cinema, Nastri d'argento, Goethe, D. H. Lawrence, Woody Allen, Il padrino, Greta Garbo, Trump, funivia, Jennifer Coolidge, Naxos, Sicilia, cannolo, mafia, agrumi
Portofino: vip, yacht, piazzetta, Dolce Vita, Dolce e Gabbana, Berlusconi, caro, Rex Harrison, Ferrari, promontorio, Frederick Forsyth, Elizabeth Taylor, Camogli, faro, delfini, Fred Buscaglione, Richard Burton, Liguria, focaccia, avaro, Riviera, scogli
Alghero: catalano, corallo, aragosta, Grotte di Nettuno, bastioni, Ryanair, Barcellona, Capo Caccia, Catalogna, cannonau, Riviera del Corallo, Sella & Mosca, paella, fertilia, Sardegna, nuraghe, pecorino, mirto, pecora ~ spiaggia, aeroporto
Gallipoli: discoteca, Salento, gambero viola, Ferragosto, adolescente, città bella, Mel Gibson, Dardanelli, Samsara, Sangiorgi, Churchill, Boomdabash, olio lampante, Punta della Suina, Emma Marrone, scapece, Puglia, trulli, tacco, orecchiette ~ castello, spiaggia
#en
London: Big Ben, Thames, tea, King, Sherlock Holmes, red bus, Harry Potter, Tube ~ England, pub, rain, fish and chips, train, football club, high street, chippy
Birmingham: Peaky Blinders, Black Sabbath, canals, Bullring, Cadbury, Brummie, Aston Villa ~ England, pub, rain, fish and chips, train, football club, high street, chippy
Manchester: Oasis, United, City, rain, Coronation Street, bee, Haçienda, cotton ~ England, pub, fish and chips, train, football club, high street, chippy
Liverpool: Beatles, Anfield, Scouse, Mersey, Cilla Black, docks, Cavern Club ~ England, pub, rain, fish and chips, train, football club, high street, chippy
Leeds: Yorkshire, Kaiser Chiefs, Harvey Nichols, Elland Road, festival, Marks & Spencer, university ~ England, pub, rain, fish and chips, train, football club, high street, chippy
Sheffield: steel, The Full Monty, Arctic Monkeys, snooker, Pulp, cutlery, hills ~ England, pub, rain, fish and chips, train, football club, high street, chippy
Bristol: Banksy, suspension bridge, Massive Attack, hot air balloons, Wallace and Gromit, Brunel, cider ~ England, pub, rain, fish and chips, train, football club, high street, chippy
Newcastle: Geordie, brown ale, Tyne Bridge, Ant and Dec, Shearer, Angel of the North, Greggs ~ England, pub, rain, fish and chips, train, football club, high street, chippy
Oxford: university, Inspector Morse, dreaming spires, Tolkien, dictionary, Bullingdon Club, Radcliffe Camera ~ England, pub, rain, fish and chips, train, football club, high street, chippy
Cambridge: university, punting, Newton, Stephen Hawking, Footlights, boat race, King's College ~ England, pub, rain, fish and chips, train, football club, high street, chippy
York: Vikings, Minster, Shambles, duke, Terry's Chocolate Orange, city walls, ghosts ~ England, pub, rain, fish and chips, train, football club, high street, chippy
Bath: Romans, Jane Austen, spa, Bridgerton, Royal Crescent, tub, honey-coloured stone ~ England, pub, rain, fish and chips, train, football club, high street, chippy
Canterbury: archbishop, Chaucer, cathedral, Thomas Becket, pilgrims, Kent, tales ~ England, pub, rain, fish and chips, train, football club, high street, chippy
Durham: cathedral, miners, Harry Potter, castle, university, gala, Billy Elliot ~ England, pub, rain, fish and chips, train, football club, high street, chippy
Winchester: cathedral, King Alfred, Round Table, rifle, public school, Hampshire, watermeadows ~ England, pub, rain, fish and chips, train, football club, high street, chippy
Salisbury: spire, Stonehenge, Novichok, steak, Magna Carta, Plain, clock ~ England, pub, rain, fish and chips, train, football club, high street, chippy
Glasgow: Celtic, Rangers, Billy Connolly, Clyde, traffic cone, Taggart, shipbuilding, Scotland, kilt, whisky, bagpipes, haggis ~ Irn-Bru, William Wallace, cold
Edinburgh: Fringe, castle, Trainspotting, Hogmanay, Arthur's Seat, J.K. Rowling, Greyfriars Bobby, Scotland, kilt, whisky, bagpipes, haggis ~ Irn-Bru, William Wallace, cold
Aberdeen: oil, granite, North Sea, Annie Lennox, Ferguson, Angus, grey, Scotland, kilt, whisky, bagpipes, haggis ~ Irn-Bru, William Wallace, cold
Dundee: cake, Beano, jute, jam, journalism, V&A, penguins, Scotland, kilt, whisky, bagpipes, haggis ~ Irn-Bru, William Wallace, cold
Inverness: Loch Ness, Highlands, Macbeth, Culloden, monster, Outlander, northern, Scotland, kilt, whisky, bagpipes, haggis ~ Irn-Bru, William Wallace, cold
Cardiff: Doctor Who, Millennium Stadium, Shirley Bassey, Gavin and Stacey, bay, capital, Gareth Bale, Wales, dragon, rugby, sheep, leek ~ choir, Tom Jones, rain
Swansea: Dylan Thomas, Mumbles, Catherine Zeta-Jones, Gower, swan, cockles, Twin Town, Wales, dragon, rugby, sheep, leek ~ choir, Tom Jones, rain
Newport: Transporter Bridge, Goldie Lookin Chain, Ryder Cup, steel, Severn, Chartists, isle, Wales, dragon, rugby, sheep, leek ~ choir, Tom Jones, rain
Bangor: day trip, university, pier, Menai, Snowdonia, Fiddler's Dram, small, Wales, dragon, rugby, sheep, leek ~ choir, Tom Jones, rain
Belfast: Titanic, Troubles, George Best, murals, Kenneth Branagh, peace walls, Van Morrison, Ireland, shamrock, St Patrick, green, potato ~ fiddle, pub, rain
Londonderry: Derry Girls, Bloody Sunday, name dispute, walls, Undertones, Halloween, Foyle, Ireland, shamrock, St Patrick, green, potato ~ fiddle, pub, rain
Dublin: Guinness, U2, James Joyce, Temple Bar, Liffey, Molly Malone, Trinity College, Ireland, shamrock, St Patrick, green, potato ~ fiddle, pub, rain
Galway: Ed Sheeran, oysters, buskers, ring, Atlantic, races, hooker boat, Ireland, shamrock, St Patrick, green, potato ~ fiddle, pub, rain
Brighton: pier, Pride, rocks, The Lanes, Royal Pavilion, Fatboy Slim, seagulls ~ England, pub, rain, fish and chips, train, football club, high street, chippy
Blackpool: tower, illuminations, Strictly, stick of rock, donkeys, Pleasure Beach, stag do ~ England, pub, rain, fish and chips, train, football club, high street, chippy
Bournemouth: beach, pensioners, language schools, Beryl bikes, pier, cherries, Tolkien's grave ~ England, pub, rain, fish and chips, train, football club, high street, chippy
Margate: Tracey Emin, Turner, Dreamland, Only Fools and Horses, Chas & Dave, seaside, Kent ~ England, pub, rain, fish and chips, train, football club, high street, chippy
Scarborough: fair, Simon & Garfunkel, Anne Brontë, castle, Yorkshire, seaside, Alan Ayckbourn ~ England, pub, rain, fish and chips, train, football club, high street, chippy
Nottingham: Robin Hood, sheriff, lace, Torvill and Dean, Boots, Brian Clough, caves ~ England, pub, rain, fish and chips, train, football club, high street, chippy
Leicester: Richard III, car park, foxes, crisps, Diwali, Vardy, Red Leicester ~ England, pub, rain, fish and chips, train, football club, high street, chippy
Coventry: Lady Godiva, Blitz, cathedral, The Specials, City of Culture, ring road, cars ~ England, pub, rain, fish and chips, train, football club, high street, chippy
Derby: Rolls-Royce, horse race, ram, hat, trains, Lara Croft, porcelain ~ England, pub, rain, fish and chips, train, football club, high street, chippy
Stoke-on-Trent: pottery, Robbie Williams, oatcakes, Slash, Wedgwood, six towns, darts ~ England, pub, rain, fish and chips, train, football club, high street, chippy
Wolverhampton: wolf, Slade, Black Country, Billy Wright, orange, Goldie, locks ~ England, pub, rain, fish and chips, train, football club, high street, chippy
Southampton: Titanic, cruise ships, Craig David, Le Tissier, saints, docks, Spitfire ~ England, pub, rain, fish and chips, train, football club, high street, chippy
Portsmouth: HMS Victory, navy, Dickens, Spinnaker Tower, Mary Rose, Pompey, ferry ~ England, pub, rain, fish and chips, train, football club, high street, chippy
Plymouth: Mayflower, gin, Francis Drake, navy, Hoe, Devon, Tom Daley ~ England, pub, rain, fish and chips, train, football club, high street, chippy
Exeter: cathedral, rugby, Devon, university, Harry Potter author, cream tea, Chiefs ~ England, pub, rain, fish and chips, train, football club, high street, chippy
Norwich: Alan Partridge, Delia Smith, mustard, canary, Norfolk, cathedral, Stephen Fry ~ England, pub, rain, fish and chips, train, football club, high street, chippy
Ipswich: Ed Sheeran, tractor boys, Suffolk, Bobby Robson, port, Alf Ramsey, East Anglia ~ England, pub, rain, fish and chips, train, football club, high street, chippy
#fr
Paris: tour Eiffel, Louvre, amour, Notre-Dame, métro, Montmartre, Seine, Mbappé, Île-de-France, RER, banlieue, embouteillages, Paris ~ stress
Versailles: château, Louis XIV, jardins, traité, Marie-Antoinette, galerie des Glaces, Phoenix, bourgeois, Île-de-France, RER, banlieue, embouteillages, Paris ~ métro, stress
Créteil: lac, préfecture, choux, université, Val-de-Marne, handball, hôpital, Île-de-France, RER, banlieue, embouteillages, Paris ~ métro, stress
Nanterre: université, mai 68, La Défense, basket, Paris La Défense Arena, Hauts-de-Seine, préfecture, Île-de-France, RER, banlieue, embouteillages, Paris ~ métro, stress
Saint-Denis: Stade de France, basilique, rois, NTM, tombeaux, Grand Corps Malade, 1998, Île-de-France, RER, banlieue, embouteillages, Paris ~ métro, stress
Marseille: OM, bouillabaisse, Vieux-Port, savon, Jul, Bonne Mère, calanques, Plus belle la vie, Provence, pastis, cigale, accent, pétanque ~ mistral, lavande, soleil
Toulon: marine, rugby, rade, Raimu, porte-avions, Mayol, Var, Provence, pastis, cigale, accent, pétanque ~ mistral, lavande, soleil
Nice: promenade des Anglais, salade, socca, carnaval, Côte d'Azur, galets, aéroport, Provence, pastis, cigale, accent, pétanque ~ mistral, lavande, soleil
Aix-en-Provence: Cézanne, cours Mirabeau, calisson, fontaines, étudiants, Sainte-Victoire, festival, Provence, pastis, cigale, accent, pétanque ~ mistral, lavande, soleil
Avignon: pont, papes, théâtre, festival, on y danse, Rhône, remparts, Provence, pastis, cigale, accent, pétanque ~ mistral, lavande, soleil
Cannes: festival, tapis rouge, palme d'or, Croisette, yacht, stars, La Cité de la peur, Provence, pastis, cigale, accent, pétanque ~ mistral, lavande, soleil
Lyon: bouchon, Fête des Lumières, Bocuse, traboules, OL, Guignol, frères Lumière, quenelle, Rhône-Alpes, montagne, ski, fromage, fondue ~ Alpes, raclette, rivière
Grenoble: JO 1968, Stendhal, noix, bulles, téléphérique, Vercors, Chartreuse, Rhône-Alpes, montagne, ski, fromage, fondue ~ Alpes, raclette, rivière
Saint-Étienne: verts, Manufrance, design, mine, Lavilliers, Chaudron, Forez, Rhône-Alpes, montagne, ski, fromage, fondue ~ Alpes, raclette, rivière
Annecy: lac, Venise des Alpes, animation, pont des Amours, reblochon, vélo, vieille ville, Rhône-Alpes, montagne, ski, fromage, fondue ~ Alpes, raclette, rivière
Chambéry: éléphants, ducs de Savoie, Rousseau, handball, Opinel, truffes, Bauges, Rhône-Alpes, montagne, ski, fromage, fondue ~ Alpes, raclette, rivière
Valence: suisse (biscuit), Drôme, Anne-Sophie Pic, porte du Midi, autoroute du soleil, abricots, Rhône, Rhône-Alpes, montagne, ski, fromage, fondue ~ Alpes, raclette, rivière
Bordeaux: vin, canelé, Juppé, miroir d'eau, Garonne, Zidane, dune du Pilat, Sud-Ouest, canard, accent, rugby, pain au chocolat ~ vacances, pin, soleil
Toulouse: ville rose, Airbus, Nougaro, cassoulet, violette, rugby, Bigflo et Oli, Capitole, Sud-Ouest, canard, accent, pain au chocolat ~ vacances, pin, soleil
Montpellier: étudiants, Comédie, médecine, tramway, Nicollin, écusson, plage, Sud-Ouest, canard, accent, rugby, pain au chocolat ~ vacances, pin, soleil
Perpignan: Dalí, gare, catalan, rugby, tramontane, USAP, sang et or, Sud-Ouest, canard, accent, pain au chocolat ~ vacances, pin, soleil
Nîmes: arènes, denim, feria, crocodile, Romains, Maison carrée, corrida, Sud-Ouest, canard, accent, rugby, pain au chocolat ~ vacances, pin, soleil
Biarritz: surf, Basque, Napoléon III, casino, golf, thalasso, rugby, Sud-Ouest, canard, accent, pain au chocolat ~ vacances, pin, soleil
Pau: Henri IV, Béarn, Bayrou, Pyrénées, basket, funiculaire, jurançon, Sud-Ouest, canard, accent, rugby, pain au chocolat ~ vacances, pin, soleil
Nantes: éléphant, petit Lu, Jules Verne, ducs, Zadig, Barbara, canari, machines de l'île, Bretagne, crêpe, cidre, océan, beurre salé ~ phare, marinière, pluie
Rennes: Transmusicales, galette-saucisse, rue de la Soif, Étienne Daho, parlement, étudiants, métro, Bretagne, crêpe, cidre, océan, beurre salé ~ phare, marinière, pluie
Brest: tonnerre, Miossec, Prévert, rade, marine, téléphérique, bombardements, Bretagne, crêpe, cidre, océan, beurre salé ~ phare, marinière, pluie
Saint-Malo: corsaires, Surcouf, remparts, Étonnants Voyageurs, marée, Chateaubriand, Route du Rhum, Bretagne, crêpe, cidre, océan, beurre salé ~ phare, marinière, pluie
Quimper: faïence, bols à prénom, cathédrale penchée, Cornouaille, Max Jacob, Finistère, crêpe dentelle, Bretagne, crêpe, cidre, océan, beurre salé ~ phare, marinière, pluie
Lorient: festival interceltique, sous-marins, merlus, Compagnie des Indes, pêche, Tabarly, Gourcuff, Bretagne, crêpe, cidre, océan, beurre salé ~ phare, marinière, pluie
Lille: braderie, moules-frites, Martine Aubry, Eurostar, LOSC, ch'ti, De Gaulle, vieux, frites, brique, maroilles, beffroi, Bienvenue chez les Ch'tis ~ Nord, bière, pluie
Amiens: cathédrale, Macron, hortillonnages, Jules Verne, Somme, Ruffin, Whirlpool, frites, brique, maroilles, beffroi, Bienvenue chez les Ch'tis ~ Nord, bière, pluie
Calais: bourgeois, Rodin, tunnel, migrants, dentelle, ferry, dragon, frites, brique, maroilles, beffroi, Bienvenue chez les Ch'tis ~ Nord, bière, pluie
Dunkerque: Christopher Nolan, carnaval, harengs, port, 1940, Jean Bart, plage, frites, brique, maroilles, beffroi, Bienvenue chez les Ch'tis ~ Nord, bière, pluie
Roubaix: pavés, vélo, piscine, textile, vélodrome, Desplechin, La Redoute, frites, brique, maroilles, beffroi, Bienvenue chez les Ch'tis ~ Nord, bière, pluie
Arras: Robespierre, beffroi, places flamandes, Main Square, Vauban, tunnels, andouillette, frites, brique, maroilles, Bienvenue chez les Ch'tis ~ Nord, bière, pluie
Strasbourg: marché de Noël, cigogne, cathédrale, Parlement européen, choucroute, Petite France, Marseillaise, Allemagne, frontière, neige, mirabelle ~ Est, colombages, froid, bière
Metz: Pompidou, quiche, Moselle, Graoully, mirabelle, gare allemande, Platini, Est, Allemagne, frontière, neige ~ colombages, froid, bière
Nancy: Stanislas, bergamote, Art nouveau, macarons, Platini, Lorraine, Gallé, Allemagne, frontière, neige, mirabelle ~ Est, colombages, froid, bière
Colmar: petite Venise, colombages, Bartholdi, retable, vin, cigogne, Hansi, Allemagne, frontière, neige, mirabelle ~ Est, froid, bière
Mulhouse: automobiles, trains, textile, zoo, Bugatti, Suisse, industrie, Allemagne, frontière, neige, mirabelle ~ Est, colombages, froid, bière
Besançon: citadelle, Victor Hugo, montre, Vauban, frères Lumière, Doubs, Lip, Allemagne, frontière, neige, mirabelle ~ Est, colombages, froid, bière
Dijon: moutarde, Bourgogne, chouette, pain d'épices, kir, ducs, tuiles, Allemagne, frontière, neige, mirabelle ~ Est, colombages, froid, bière
Rouen: Jeanne d'Arc, Monet, cathédrale, bûcher, Gros-Horloge, Flaubert, Armada, Normandie, camembert, pommier, calvados, vaches ~ débarquement, falaise, pluie
Le Havre: Édouard Philippe, béton, Perret, port, Aki Kaurismäki, Monet, conteneurs, Normandie, camembert, pommier, calvados, vaches ~ débarquement, falaise, pluie
Caen: Mémorial, Guillaume le Conquérant, tripes, Orelsan, abbayes, débarquement, Malherbe, Normandie, camembert, pommier, calvados, vaches ~ falaise, pluie
Deauville: planches, festival américain, casino, chevaux, Parisiens, parasols, Un homme et une femme, Normandie, camembert, pommier, calvados, vaches ~ débarquement, falaise, pluie
Cherbourg: parapluies, Catherine Deneuve, sous-marins, Cité de la Mer, ferry, nucléaire, Jacques Demy, Normandie, camembert, pommier, calvados, vaches ~ débarquement, falaise, pluie
Tours: saint Martin, plumeau, Loire, rillettes, Balzac, accent parfait, TGV, châteaux, vin, pierre blanche ~ plaine, train, campagne, rivière
Orléans: Jeanne d'Arc, pucelle, Loire, vinaigre, La Nouvelle, duc, 1429, châteaux, vin, pierre blanche ~ plaine, train, campagne, rivière
Limoges: porcelaine, limoger, basket, gare, vache, Renoir, émaux, Loire, châteaux, vin, pierre blanche ~ plaine, train, campagne, rivière
Poitiers: Charles Martel, Futuroscope, 732, Aliénor, étudiants, Notre-Dame la Grande, Ségolène Royal, Loire, châteaux, vin, pierre blanche ~ plaine, train, campagne, rivière
La Rochelle: Francofolies, tours, île de Ré, rugby, Richelieu, Fort Boyard, voile, Loire, châteaux, vin, pierre blanche ~ plaine, train, campagne, rivière
Angers: Apocalypse, Cointreau, roi René, château, douceur, tapisserie, fouées, Loire, châteaux, vin, pierre blanche ~ plaine, train, campagne, rivière
Le Mans: 24 heures, rillettes, circuit, Steve McQueen, Plantagenêt, sarthois, Ferrari, Loire, châteaux, vin, pierre blanche ~ plaine, train, campagne, rivière
Ajaccio: Napoléon, Tino Rossi, Sanguinaires, Bonaparte, aéroport, préfet, golfe, Corse, île, Astérix, mer, charcuterie ~ sieste, maquis, polyphonie
Bastia: Furiani, port, Terra Nova, ferry, Cap Corse, rivalité, place Saint-Nicolas, Corse, île, Astérix, mer, charcuterie ~ sieste, maquis, polyphonie
Porto-Vecchio: Palombaggia, plage, sel, vedettes, Santa Giulia, paillotes, yacht, Corse, île, Astérix, mer, charcuterie ~ sieste, maquis, polyphonie
Calvi: Légion étrangère, citadelle, Christophe Colomb, On the Rocks, Balagne, plage, Jacques Higelin, Corse, île, Astérix, mer, charcuterie ~ sieste, maquis, polyphonie
#es
Madrid: Prado, Real, movida, oso y madroño, Gran Vía, Retiro, kilómetro cero, bocata de calamares, Zidane, Guernica, Banderas, Velázquez, churros, La casa di carta, corrida, Raúl, chilometro zero, Castilla, meseta, cocido, excursión, Quijote
Toledo: El Greco, espada, tres culturas, mazapán, Tajo, Alcázar, inquisición, Castilla, meseta, cocido, excursión, Quijote ~ tren, frío, interior
Segovia: acueducto, cochinillo, alcázar, Machado, romanos, castillo de Disney, sierra, Castilla, meseta, cocido, excursión, Quijote ~ tren, frío, interior
Ávila: murallas, santa Teresa, yemas, Adolfo Suárez, chuletón, frío, convento, Castilla, meseta, cocido, excursión, Quijote ~ tren, interior
Guadalajara: maratón de cuentos, México, miel, Alcarria, Infantado, corredor, Cela, Castilla, meseta, cocido, excursión, Quijote ~ tren, frío, interior
Cuenca: casas colgadas, mirando a, José Luis Perales, hoces, morteruelo, arte abstracto, puente, Castilla, meseta, cocido, excursión, Quijote ~ tren, frío, interior
Barcelona: Gaudí, Sagrada Familia, Messi, Ramblas, 1992, playa, Park Güell, Estopa, Cataluña, Costa Brava, pan con tomate, sardana, cava ~ fuet, Sant Jordi
Tarragona: romanos, anfiteatro, PortAventura, castellers, petroquímica, playa, muralla, Cataluña, Costa Brava, pan con tomate, sardana, cava ~ fuet, Sant Jordi
Girona: Juego de tronos, Celler de Can Roca, flores, Onyar, Costa Brava, catedral, murallas, Cataluña, pan con tomate, sardana, cava ~ fuet, Sant Jordi, playa
Lleida: caracoles, fruta, Seu Vella, niebla, Segre, AVE, templarios, Cataluña, Costa Brava, pan con tomate, sardana, cava ~ fuet, Sant Jordi, playa
Sitges: cine fantástico, carnaval, playa, orgullo, Bacardí, modernismo, zombis, Cataluña, Costa Brava, pan con tomate, sardana, cava ~ fuet, Sant Jordi
Valencia: Fallas, paella, horchata, Calatrava, naranja, petardos, Mestalla, Albufera, Comunidad Valenciana, arroz, naranjas, chiringuito, verano ~ ladrillo, sol, playa
Alicante: turrón, hogueras, Santa Bárbara, playa, tardeo, aeropuerto, Explanada, Comunidad Valenciana, arroz, naranjas, chiringuito, verano ~ ladrillo, sol
Castellón: aeropuerto sin aviones, azulejos, Magdalena, Peñíscola, FIB, cítricos, Plana, Comunidad Valenciana, arroz, naranjas, chiringuito, verano ~ ladrillo, sol, playa
Benidorm: rascacielos, jubilados, ingleses, sucedáneo de Manhattan, festival, buffet, Fest, Comunidad Valenciana, arroz, naranjas, chiringuito, verano ~ ladrillo, sol, playa
Elche: dama, palmeral, zapatos, dátil, Misteri, Martínez Valero, Pikolinos, Comunidad Valenciana, arroz, naranjas, chiringuito, verano ~ ladrillo, sol, playa
Sevilla: Giralda, Semana Santa, feria, Triana, 92, Betis, flamenco, color especial, Andalucía, gazpacho, acento ~ siesta, sol, calor
Córdoba: mezquita, patios, salmorejo, califato, judería, Medina Azahara, flamenquín, Andalucía, gazpacho, flamenco, acento, feria ~ siesta, sol, calor
Granada: Alhambra, Lorca, tapas gratis, Sierra Nevada, Boabdil, Albaicín, Erasmus, Andalucía, gazpacho, flamenco, acento, feria ~ siesta, sol, calor
Málaga: Picasso, espetos, Antonio Banderas, feria, playa, boquerones, Chiquito de la Calzada, Andalucía, gazpacho, flamenco, acento ~ siesta, sol, calor
Cádiz: carnaval, chirigotas, tacita de plata, La Caleta, 1812, pescaíto, viento, Andalucía, gazpacho, flamenco, acento, feria ~ siesta, sol, calor
Huelva: Rocío, jamón de Jabugo, Colón, fresas, Doñana, Recreativo, gambas, Andalucía, gazpacho, flamenco, acento, feria ~ siesta, sol, calor
Jaén: aceite, ocho apellidos, picual, Cástulo, lagarto, castillo, Joaquín Sabina, Andalucía, gazpacho, flamenco, acento, feria ~ siesta, sol, calor
Almería: desierto, spaghetti western, invernaderos, Cabo de Gata, Indalo, Bisbal, Clint Eastwood, Andalucía, gazpacho, flamenco, acento, feria ~ siesta, sol, calor
Marbella: jeques, Jesús Gil, Puerto Banús, yate, golf, corrupción, Gunilla, Andalucía, gazpacho, flamenco, acento, feria ~ siesta, sol, calor
Bilbao: Guggenheim, Athletic, Puppy, chulería, ría, Kepa Junkera, bilbaínos nacen donde quieren, norte, pintxos, sidra, euskera ~ verde, mar Cantábrico, frontón, lluvia
San Sebastián: Concha, festival de cine, pintxos, Arzak, tamborrada, paraguas, Belle Époque, norte, sidra, verde, euskera ~ mar Cantábrico, frontón, lluvia
Vitoria: Baskonia, patatas, verde, catedral, Gasteiz, baraja de cartas, Ignatius, norte, pintxos, sidra, euskera ~ mar Cantábrico, frontón, lluvia
Pamplona: San Fermín, toros, Hemingway, encierro, chupinazo, pañuelo rojo, Osasuna, norte, pintxos, sidra, euskera ~ verde, mar Cantábrico, frontón, lluvia
Logroño: Rioja, calle Laurel, champiñón, San Mateo, Camino de Santiago, Pepe Blanco, norte, pintxos, sidra, verde, euskera ~ vino, mar Cantábrico, frontón, lluvia
Santander: banco, Sardinero, Magdalena, anchoas, Revilla, sobaos, bahía, norte, pintxos, sidra, euskera ~ verde, mar Cantábrico, frontón, lluvia
A Coruña: torre de Hércules, Zara, Riazor, María Pita, Deportivo, Estrella Galicia, cristal, Galicia, pulpo, gaita, meigas, marisco ~ Atlántico, orballo, lluvia
Vigo: luces de Navidad, Abel Caballero, Cíes, celta, conservas, movida, Citroën, Galicia, pulpo, gaita, meigas, marisco ~ Atlántico, orballo, lluvia
Santiago de Compostela: Camino, apóstol, botafumeiro, peregrino, catedral, tarta, Obradoiro, Galicia, pulpo, gaita, meigas, marisco ~ Atlántico, orballo, lluvia
Ourense: termas, pulpo, Miño, puente romano, sin mar, Luis Tosar, chorizo, Galicia, gaita, meigas, marisco ~ Atlántico, orballo, lluvia
Pontevedra: peatonal, Peregrina, camelia, Valle-Inclán, Sanxenxo, plazas, Teucro, Galicia, pulpo, gaita, meigas, marisco ~ Atlántico, orballo, lluvia
Lugo: muralla romana, comer, San Froilán, Ribeira Sacra, lacón, interior, Breogán, Galicia, pulpo, gaita, meigas, marisco ~ Atlántico, orballo, lluvia
Zaragoza: Pilar, Goya, cierzo, Expo 2008, Ebro, Bunbury, jota, románico, castillo, asado, reino ~ vino, interior, frío, río
Huesca: Pirineos, Ordesa, castañas de mazapán, cine, trufa, San Lorenzo, esquí, románico, castillo, asado, reino ~ vino, interior, frío, río
Teruel: existe, amantes, jamón, dinosaurios, mudéjar, torico, frío, románico, castillo, asado, reino ~ vino, interior, río
Valladolid: Seminci, Pucela, Delibes, Cervantes, buen castellano, Ronaldo, Ribera del Duero, románico, castillo, asado, reino ~ vino, interior, frío, río
Burgos: Cid, morcilla, catedral, Atapuerca, frío, papamoscas, queso, románico, castillo, asado, reino ~ vino, interior, río
Salamanca: universidad, rana, Plaza Mayor, Unamuno, astronauta, hornazo, tuna, románico, castillo, asado, reino ~ vino, interior, frío, río
León: rey de la selva, catedral, vidrieras, Zapatero, cecina, barrio Húmedo, San Marcos, románico, castillo, asado, reino ~ vino, interior, frío, río
Zamora: románico, no se ganó en una hora, trofeo de portero, Duero, Semana Santa, Viriato, queso, vino, castillo, asado, reino ~ interior, frío, río
Palma de Mallorca: ensaimada, Nadal, alemanes, catedral, realeza, crucero, Eto'o, vacaciones, turistas ~ isla, playa, ferry, sol, avión
Ibiza: discoteca, Pachá, hippie, David Guetta, guiris, ropa blanca, puesta de sol, vacaciones, turistas ~ isla, playa, ferry, sol, avión
Mahón: mayonesa, Menorca, caldereta, puerto natural, ginebra, avarcas, ingleses, vacaciones, turistas ~ isla, playa, ferry, sol, avión
Las Palmas: carnaval, Las Canteras, gofio, Galdós, papas arrugadas, una hora menos, Pedri, vacaciones, turistas ~ isla, playa, ferry, sol, avión
Santa Cruz de Tenerife: Teide, carnaval, auditorio, mojo, una hora menos, guaguas, plátano, vacaciones, turistas ~ isla, playa, ferry, sol, avión
Oviedo: Woody Allen, Letizia, Princesa de Asturias, carbayón, Campoamor, La Regenta, sidra, Tartiere, Asturias, fabada, minas, cachopo ~ verde, lluvia
Gijón: Sporting, Molinón, sidra, Semana Negra, Jovellanos, Elogio del Horizonte, San Lorenzo, Quini, Asturias, fabada, minas, cachopo ~ verde, lluvia
Avilés: Niemeyer, acero, carnaval, ría, carbón, soportales, Arcelor, sidra, Asturias, fabada, minas, cachopo ~ verde, lluvia
Murcia: huerta, acho, limón, pastel de carne, Bando, Alcaraz, playa, paparajotes, sureste, sequía, tomates, mar Menor ~ calor, sol
Cartagena: romanos, submarino, asiático, Aníbal, puerto, Colombia, Cantón, sureste, sequía, tomates, mar Menor ~ teatro, calor, sol, playa
Badajoz: frontera, Portugal, carnaval, alcazaba, Porrina, Godoy, puente, calor, Extremadura, jamón, dehesa, conquistadores, embalse ~ migas, encina
Cáceres: Juego de tronos, casco antiguo, WOMAD, cigüeñas, torta del Casar, Atrio, conquistadores, medieval, Extremadura, jamón, dehesa, embalse ~ migas, encina, calor
Mérida: teatro romano, festival, Augusto, acueducto, puente, museo, capital, calor, Extremadura, jamón, dehesa, conquistadores, embalse ~ migas, encina
`,

football: `
#base
Juventus: bianco e nero, Agnelli, Del Piero, Calciopoli, Platini, Lippi, Heysel, Marotta, Serie B, Conte, Buffon, Cardiff, Trapattoni, Fiat, Nedvěd
Inter: nerazzurro, triplete, Zanetti, Moratti, Mourinho, Zhang, Herrera, Ronaldo, Recoba, Materazzi, Facchetti, Lautaro Martínez, Marotta, Madrid 2010, Bergomi, Conte, Mancini
Milan: rossonero, Berlusconi, Maldini, Champions League, Sacchi, Van Basten, Shevchenko, Kaká, Istanbul, Galliani, Gullit, Ancelotti, Atene 2007, Pioli, Ibrahimović, inglesi, Rivera, Leão
Napoli: azzurro, ciuccio, De Laurentiis, Hamsik, pizza, Osimhen, Careca, Ferlaino, Spalletti, Cavani, Conte, Sarri, Mertens, Kvaratskhelia, Insigne, Lavezzi, McTominay
Roma: giallorosso, Olimpico, De Rossi, Falcão, Dybala, Mourinho, Batistuta, Capello, Liedholm, Tirana, Pruzzo, Friedkin, Montella, Cafu, Di Bartolomei
Lazio: biancoceleste, Olimpico, Immobile, Lotito, Nesta, derby, Cragnotti, Chinaglia, Eriksson, Nedvěd, Simeone, Maestrelli, Gascoigne, Mihajlovic, Signori, Klose, Inzaghi, Sarri
Atalanta: Gasperini, nerazzurro, vivaio, Gomez, Ilicic, mitologia, Percassi, Lookman, Dublino 2024, Doni, Zapata, Retegui, De Roon, Mondonico, Scamacca, Europa League, Donadoni
Fiorentina: Batistuta, Baggio, Antognoni, bistecca, Conference League, Della Valle, Commisso, Rui Costa, Chiesa, Toni, Astori, Italiano, Trapattoni, Prandelli, Vlahović, Cecchi Gori, Montella, Kean
Torino: granata, Superga, Mazzola, Belotti, derby, Pulici, Cairo, Graziani, Bremer, Ventura, Immobile, 1976, Junior, Juric, Filadelfia, Lentini, Lisbona, Mihajlovic
Udinese: Di Natale, Zico, Pozzo, bianco e nero, Nord-Est, Dacia Arena, Handanovič, Sánchez, Guidolin, Bierhoff, Zaccheroni, Muriel, De Paul, Samardžić, Watford, Spalletti, Iaquinta, Asamoah
Sassuolo: Squinzi, Mapei, piastrella, Berardi, De Zerbi, Emilia, Raspadori, Locatelli, Di Francesco, Carnevali, Frattesi, Scamacca, Reggio Emilia, Politano, Zaza, Acerbi, Dionisi, Allegri, Defrel
Bologna: rossoblù, Thiago Motta, Coppa Italia, Baggio, Mihajlovic, Italiano, Saputo, Orsolini, Bulgarelli, Zirkzee, Di Vaio, Signori, Calafiori, Freuler, Arnautović, Ulivieri, Mazzone
Sampdoria: Vialli, Mancini, Mantovani, Marassi, marinaio, Quagliarella, Cassano, Boškov, Pagliuca, Ferrero, Wembley 1992, Pazzini, Lombardo, Gullit, Eriksson, Cerezo, Chiesa, Giampaolo, Montella
Genoa: rossoblù, Marassi, Milito, Preziosi, inglesi, Gasperini, Gilardino, Skuhravý, Bagnoli, Vieira, Piatek, Thiago Motta, Borriello, Spensley, Anfield, Retegui
Real Madrid: Champions League, Florentino Pérez, Zidane, Clásico, Ancelotti, Raúl, Di Stéfano, Casillas, Bellingham, Vinícius, Decima, Roberto Carlos, Lisbona, Modrić, Mourinho, Capello, Spagna ~ bianco
Barcellona|Barcelona|Barcelone|Barcelona: Messi, tiki-taka, Guardiola, La Masia, Clásico, Cruyff, Xavi, Iniesta, Yamal, Ronaldinho, Laporta, Unicef, Roma, Rivaldo, Figo, Koeman, Flick, tovagliolo, Spagna
Atlético Madrid: Simeone, Griezmann, biancorosso, Fernando Torres, derby, Oblak, Milano 2016, Lisbona 2014, Gil, Falcao, Forlán, Diego Costa, Koke, Vieri, João Félix, Neptuno, Metropolitano, Spagna ~ grinta
Siviglia|Sevilla|Séville|Sevilla: Monchi, Sánchez-Pizjuán, biancorosso, Kanouté, Betis, Europa League, Emery, Dani Alves, Bono, Banega, Mendilibar, Puerta, Navas, Sergio Ramos, Rakitić, Torino 2014, Lopetegui, Spagna
Valencia: Mestalla, Benítez, Villa, Cúper, David Silva, Mendieta, Aimar, Cañizares, Peter Lim, Ranieri, Baraja, Ayala, Milano 2001, Kempes, Albelda, Neville, Claudio López, Spagna
Villarreal: giallo, Riquelme, ceramica, Emery, piccola città, Forlán, Cazorla, Senna, Pellegrini, Giuseppe Rossi, Danzica, Pau Torres, Chukwueze, Pires, Roig, Diego López, Europa League, Gerard Moreno, Manchester United, Parejo, Spagna
Athletic Bilbao: Baschi, Williams, biancorosso, leoni, Aduriz, Llorente, Bielsa, Valverde, Laporte, Kepa, Unai Simón, Javi Martínez, Coppa del Re, chiatta, Clemente, Zarra, Muniain, Iraola, Spagna
Real Sociedad: Baschi, Griezmann, Oyarzabal, spiaggia, Xabi Alonso, corona, Merino, Kubo, Odegaard, Isak, Illarramendi, Nihat, Kovačević, Zubimendi, Coppa del Re, Karpin, Alguacil, Bravo, Arconada, Spagna
Manchester United: Ferguson, Beckham, Rooney, Cantona, Best, Scholes, Mourinho, Barcellona 1999, Cristiano Ronaldo, Glazer, Mosca 2008, Busby, Giggs, Pogba, Keane, Amorim, Inghilterra ~ rosso
Manchester City: Guardiola, Haaland, sceicchi, Oasis, De Bruyne, Agüero, Balotelli, Mancini, Istanbul 2023, Kompany, Foden, Yaya Touré, Rodri, Gallagher, 93:20, Silva, Tévez, Robinho, Pellegrini, Inghilterra
Liverpool: Klopp, Gerrard, Istanbul, Salah, Benítez, Suárez, Fernando Torres, Dalglish, Heysel, Shankly, Owen, Carragher, Van Dijk, Slot, Alisson, Ian Rush, Hillsborough, Coutinho, Inghilterra ~ rosso
Chelsea: Abramovich, Lampard, Drogba, Mourinho, leone, Zola, Conte, Terry, Monaco 2012, Vialli, Hazard, Sarri, Tuchel, Boehly, Di Matteo, Čech, Palmer, Makélélé, Maresca, Inghilterra ~ blu
Arsenal: Wenger, Henry, invincibili, Bergkamp, Arteta, Highbury, Vieira, Özil, Saka, Parigi 2006, Van Persie, Fàbregas, Hornby, Adams, Pirès, Cole, Ødegaard, Inghilterra ~ rosso
Tottenham: Kane, Londra, Son, White Hart Lane, Pochettino, Modrić, Bale, Lloris, Conte, Levy, Madrid 2019, Klinsmann, Mourinho, Ardiles, Gascoigne, Vicario, Romero, Postecoglou, Inghilterra ~ bianco
Newcastle: Shearer, bianco e nero, birra, Tonali, Arabia Saudita, Bruno Guimarães, Keegan, Howe, Isak, Ginola, Pardew, Asprilla, Ben Arfa, Trippier, Milner, Ashley, Benítez, Inghilterra
Everton: Liverpool, Rooney, derby, Ancelotti, Pickford, Moyes, Lukaku, Cahill, Calvert-Lewin, Fellaini, Neville, Kean, Arteta, Dixie Dean, Tim Howard, Martínez, Lineker, Inghilterra ~ blu
Bayern Monaco|Bayern Munich|Bayern Munich|Bayern Múnich: Müller, Lewandowski, Robben, Beckenbauer, Kahn, Neuer, Guardiola, Heynckes, Kane, Toni, Ribéry, Wembley 2013, Matthäus, Schweinsteiger, Hoeness, Hitzfeld, Musiala, Germania ~ rosso
Borussia Dortmund: Klopp, giallo e nero, ape, Reus, Haaland, Lewandowski, Bellingham, Wembley 2013, Hummels, Götze, Dembélé, Ricken, Sancho, Immobile, Matthias Sammer, Hitzfeld, Monaco 1997, autobus, Kehl, Germania
RB Lipsia|RB Leipzig|RB Leipzig|RB Leipzig: toro, Werner, Nagelsmann, Sassonia, Rangnick, Nkunku, Olmo, Upamecano, Gvardiol, Openda, Szoboszlai, Hasenhüttl, Simons, Rose, Mateschitz, Sabitzer, Forsberg, Konaté, Klopp, Germania ~ giovane
Bayer Leverkusen: Xabi Alonso, farmacia, imbattuta, Ballack, Wirtz, Schick, Grimaldo, Glasgow 2002, Völler, Lúcio, Zé Roberto, Havertz, Kiessling, Palacios, Berbatov, Boniface, Dublino 2024, Frimpong, Germania
Schalke 04: minatori, Raúl, Neuer, Ruhr, Huntelaar, Gazprom, Özil, Rakitić, Draxler, Sané, Goretzka, Tedesco, Di Matteo, Howedes, Coppa UEFA 1997, Farfán, McKennie, Kuranyi, Wilmots, Germania ~ blu
Eintracht Francoforte|Eintracht Frankfurt|Eintracht Francfort|Eintracht Fráncfort: aquila, banche, Europa League, aeroporto, Kostic, rosso e nero, Jović, Haller, Trapp, Götze, Kovač, Glasner, Kamada, Siviglia 2022, Marmoush, Boateng, Rebić, Okocha, Hütter, Rangers, Silva, Germania
Werder Brema|Werder Bremen|Werder Brême|Werder Bremen: Klose, Özil, Diego, Pizarro, Micoud, Schaaf, Rehhagel, De Bruyne, Völler, Naldo, Mertesacker, Füllkrug, Arnautović, Ailton, Frings, Gnabry, Germania ~ verde
Paris Saint-Germain: Mbappé, Ibrahimović, Qatar, Neymar, Messi, Verratti, Cavani, Ancelotti, Donnarumma, Al-Khelaifi, Luis Enrique, Ronaldinho, Beckham, Thiago Silva, Weah, remuntada, Hakimi, Monaco 2025, Tuchel, Leonardo, Francia
Marsiglia|Marseille|Marseille|Marsella: porto, Champions League 1993, bianco e azzurro, Tapie, Drogba, Deschamps, Papin, De Zerbi, Ribéry, Boli, Payet, Bielsa, Barthez, Gignac, Milan, Voeller, Desailly, Balotelli, Waddle, Rabiot, Francia
Lione|Lyon|Lyon|Lyon: Juninho, leone, Benzema, Aulas, Lacazette, Rodano, calcio femminile, Lloris, Tolisso, Fekir, Garcia, Malouda, Houllier, Essien, Govou, Umtiti, Le Guen, Paquetá, Textor, Cris, Depay, Francia
Monaco: Mbappé, Falcao, biancorosso, Trezeguet, Henry, Wenger, Deschamps, Gelsenkirchen 2004, Giuly, Weah, Fàbregas, Bernardo Silva, Morientes, Barthez, Jardim, Ranieri, Klinsmann, Evra, Francia
Lilla|Lille|Lille|Lille: Hazard, Belgio, Galtier, Osimhen, Leão, Gervinho, Rudi Garcia, Cabaye, Maignan, Yılmaz, David, Campos, Pépé, Bielsa, Zhegrova, Botman, Fonseca, Giroud, Renato Sanches, Francia ~ nord, rosso
Nizza|Nice|Nice|Niza: Balotelli, aquila, rosso e nero, Favre, Ratcliffe, Lloris, Vieira, Ben Arfa, Seri, Todibo, Farioli, Thuram, Dante, Digard, Puel, Ospina, Boga, Ranieri, Pépé, Francia
Rennes: Bretagna, Camavinga, Dembélé, rosso e nero, Pinault, crêpe, Doku, Čech, Raphinha, Mendy, Gourcuff, Terrier, Genesio, Coppa di Francia 2019, Ben Arfa, Wiltord, Frei, Tel, Gyan, Kallström, Sampaoli, Francia
Saint-Étienne: Platini, minatori, Aubameyang, derby, dieci titoli, Rocheteau, Curković, Larqué, Glasgow 1976, Herbin, Galtier, Manufrance, Matuidi, Saliba, Perrin, Puel, Batlles, Fofana, Francia ~ verde
Ajax: Amsterdam, Cruyff, vivaio, De Ligt, ten Hag, calcio totale, Van Basten, Van der Sar, Ibrahimović, Michels, Bergkamp, Litmanen, Kluivert, Seedorf, Suárez, Ziyech, De Jong, Vienna 1995, Overmars, Davids, Olanda
PSV Eindhoven: lampadina, Romário, Van Nistelrooy, biancorosso, Ronaldo, Hiddink, Gakpo, Koeman, Gullit, Van Bommel, Robben, Park Ji-sung, Cocu, Stam, Lozano, Bosz, Bergwijn, Farfán, Stoccarda 1988, Advocaat, Olanda
Feyenoord: Rotterdam, porto, Van Persie, biancorosso, Slot, Conference League, operai, Kuyt, Kökçü, Mourinho, Van Hooijdonk, Koeman, Santiago Giménez, Gullit, Larsson, Coppa UEFA 2002, Van Bronckhorst, Happel, De Vrij, Tomasson, Hartman, Olanda
AZ Alkmaar: Van Gaal, banca, lettere, Koopmeiners, Altidore, Weghorst, Boadu, Vlaar, Slot, Reijnders, Dembélé, Pellè, scudetto 2009, Sporting Lisbona, Advocaat, Co Adriaanse, Gudjohnsen, Scheringa, Olanda ~ rosso
Twente: Enschede, cavallo, McClaren, Arnautović, regione, Bryan Ruiz, Nkufo, Ziyech, scudetto 2010, Tadić, Promes, Luuk de Jong, Theo Janssen, Preud'homme, Douglas, Wout Brama, Chadli, Kenneth Perez, Fred Rutten, Inter, Olanda ~ rosso
Utrecht: Van Basten, canali, biancorosso, Kuyt, Galgenwaard, treni, Haller, Labyad, ten Hag, Klaiber, Dries Mertens, Vorm, Wouters, Strootman, Du Chatinier, Napoli, Barkas, Coppa d'Olanda, Kerk, Olanda
Benfica: Eusébio, Lisbona, maledizione, Guttmann, Rui Costa, Di María, João Félix, David Luiz, Mourinho, Jorge Jesus, Darwin Núñez, Jonas, Trapattoni, Enzo Fernández, Simão, Amsterdam 1962, Ederson, Rúben Dias, Otamendi, Portogallo ~ rosso
Porto: Mourinho, vino, Deco, Champions League 2004, Falcao, ponte, Villas-Boas, Hulk, Vitor Baía, Pepe, Casillas, Quaresma, James Rodríguez, Conceição, Madjer, Diogo Costa, Farioli, Luis Díaz, Gelsenkirchen 2004, Jardel, Portogallo
Sporting Lisbona|Sporting CP|Sporting Portugal|Sporting de Lisboa: Cristiano Ronaldo, leone, Amorim, vivaio, Figo, Gyökeres, Nani, Bruno Fernandes, Quaresma, Rui Patrício, Liedson, Slimani, Moutinho, Palhinha, Mihajlovic, Jardel, Peseiro, Nuno Mendes, Raphinha, Portogallo ~ verde
Braga: stadio nella roccia, Arsenal, Minho, Amorim, arcivescovo, guerrieri, Dublino 2011, Trincão, Paulinho, Horta, Vitinha, Jorge Jesus, Domingos, Eder, Rafa Silva, Souto de Moura, Carvalhal, Alan, Matheus, Galeno, Conceição, Portogallo ~ nord, rosso
Gianluigi Buffon: Superman, Juventus, Parma, Berlino 2006, Ilaria D'Amico, Carrara, Paris Saint-Germain, Coppa UEFA, Cardiff, Serie B, Trezeguet, Lippi, Thuram, Genoa, capo delegazione, Mondiale 1998, scommesse, Ancelotti ~ portiere
Iker Casillas: Real Madrid, Sudafrica 2010, Porto, Robben, Mourinho, Iniesta, Sara Carbonero, Móstoles, Glasgow 2002, Vienna 2008, Lisbona 2014, Raúl, Johannesburg, portiere, Spagna ~ capitano, rigore, numero 1
Manuel Neuer: Bayern Monaco, Schalke 04, Brasile 2014, sci, Gelsenkirchen, Guardiola, Lahm, Rio de Janeiro, Müller, Raúl, Algeria, Ulreich, Lisbona 2020, ter Stegen, Germania ~ portiere, capitano, biondo, alto
Petr Čech: Chelsea, Repubblica Ceca, Arsenal, batteria, hockey, Monaco 2012, Premier League, Rennes, Mourinho, Drogba, Reading, Plzeň, Euro 2004, Lampard, Rosický, casco, rigore di Robben, Nedvěd, Schweinsteiger ~ portiere, dirigente
Edwin van der Sar: Juventus, Manchester United, Ajax, Mosca 2008, gambe lunghe, Fulham, Ferguson, Vienna 1995, Buffon, Anelka, Ancelotti, Van Gaal, Ryan Giggs, Noordwijk, Vidić, Litmanen, Olanda ~ portiere, dirigente, alto
Oliver Kahn: Bayern Monaco, Pallone d'oro, 2002, banana, Karlsruhe, Lehmann, Matthäus, Yokohama, Milano 2001, Ronaldo, Barcellona 1999, Hitzfeld, golf, Ballack, Germania ~ portiere, dirigente, biondo, urlo
David De Gea: Manchester United, fax, Fiorentina, riflessi, Atlético Madrid, Ferguson, Mourinho, Van Gaal, Edurne, Palladino, Europa League, rigore di Danzica, Simeone, Russia 2018, Cristiano Ronaldo, Onana, Spagna ~ portiere, piedi, magro
Thibaut Courtois: Real Madrid, Chelsea, Champions League 2022, Atlético Madrid, Genk, braccia lunghe, Simeone, De Bruyne, Mourinho, Ancelotti, Liverpool, Russia 2018, padel, Lisbona 2014, Vinícius, Tedesco, Čech, Belgio ~ portiere, crociato, alto
Marc-André ter Stegen: Barcellona, riserva di Neuer, Borussia Mönchengladbach, Girona, Luis Enrique, Berlino 2015, Neuer, Messi, Flick, Claudio Bravo, Szczęsny, Confederations Cup, Zubizarreta, schiena, Euro 2024, Germania ~ portiere, capitano, biondo, ginocchio, piedi
Alisson Becker: Roma, Liverpool, Salah, Champions League 2019, Klopp, Szczęsny, Madrid 2019, Porto Alegre, Internacional, Ederson, Spalletti, West Bromwich, Karius, Barcellona 3-0, Monchi, Firmino, Brasile ~ portiere, bello, gol di testa, barba
Ederson: Manchester City, rilanci, Guardiola, Benfica, Fenerbahçe, Alisson, Rio Ave, Istanbul 2023, San Paolo, Aston Villa, Kompany, Walker, rigorista, Donnarumma, De Bruyne, Stones, Brasile ~ portiere, assist, piedi, tatuaggio
Jan Oblak: Slovenia, Atlético Madrid, Simeone, Benfica, muro, porta inviolata, Courtois, Griezmann, Liverpool, Milano 2016, Olimpia Lubiana, Godín, Lisbona, Euro 2024, Cristiano Ronaldo, fratello, Koke, Handanovič ~ portiere, capitano
Keylor Navas: Costa Rica, Real Madrid, tre Champions, Paris Saint-Germain, fede, Levante, Nottingham Forest, Pumas, Zidane, De Gea, Cristiano Ronaldo, Ancelotti, Donnarumma, Brasile 2014, Cardiff, Kiev 2018, Mbappé, Albacete, Luis Enrique, Tuchel, Bale ~ portiere
Sergio Ramos: Real Madrid, cartellino rosso, minuto 93, Siviglia, Pilar Rubio, rigore a cucchiaio, Salah, Lisbona 2014, Mourinho, Paris Saint-Germain, Sudafrica 2010, Piqué, Monterrey, toro, Marcelo, Camas, Coppa del Re, Pirlo, Spagna ~ capitano, tatuaggio
Gerard Piqué: Barcellona, Kings League, Casio, Manchester United, Waka Waka, Ferguson, Puyol, presidente, Guardiola, Coppa Davis, Saragozza, Andorra, Messi, Sergio Ramos, arbitri, Arabia Saudita, poker, Spagna ~ alto
Carles Puyol: capelli ricci, Barcellona, semifinale 2010, cuore, catalano, leone, Guardiola, Piqué, Germania 2010, Parigi 2006, Ronaldinho, Durban, Tarzan, Roma 2009, Xavi, Van Gaal, Rijkaard, Spagna ~ capitano, ginocchio, bandiera
Giorgio Chiellini: Juventus, Pisa, laurea, Wembley 2021, Saka, naso rotto, Livorno, Bonucci, Conte, Los Angeles, Suárez, Barzagli, gorilla, Cardiff, Fiorentina, Allegri ~ dirigente, crociato, capitano
Leonardo Bonucci: Juventus, Milan, Wembley 2021, Viterbo, BBC, sgabello, Conte, Bari, Chiellini, Union Berlino, Fenerbahçe, Cardiff, Allegri, Barzagli, Inter, Pirlo, Mancini ~ capitano, rigore
Alessandro Nesta: Lazio, Milan, Berlino 2006, Messi, bandana, Cannavaro, Maldini, Miami, Cragnotti, Eriksson, Manchester 2003, Thiago Silva, Monza, Perugia, Frosinone, Pirlo, Istanbul, Reggiana, Atene 2007 ~ infortunio, elegante
Virgil van Dijk: Liverpool, Southampton, codino, Celtic, Champions League 2019, torre, Pallone d'oro sfiorato, Klopp, Groningen, Pickford, Salah, Madrid 2019, Gomez, Slot, Breda, De Ligt, Alisson, Olanda ~ capitano, crociato
Nemanja Vidić: Serbia, Manchester United, Ferdinand, Inter, roccia, Spartak Mosca, Ferguson, duro, Mosca 2008, Stella Rossa, Fernando Torres, Evra, Rooney, Van der Sar, Roma 2009, Mazzarri, Belgrado, Drogba ~ capitano
Rio Ferdinand: Manchester United, Vidić, Leeds, antidoping dimenticato, West Ham, carnevale, Ferguson, Mosca 2008, Cristiano Ronaldo, John Terry, Peckham, fratello Anton, Lampard, Evra, pugilato, Queens Park Rangers, Rooney, Inghilterra ~ capitano, televisione
Thiago Silva: Milan, Paris Saint-Germain, Chelsea, quarantenne, Fluminense, o monstro, lacrime, Nesta, Ibrahimović, Leonardo, Tuchel, Porto 2021, Ancelotti, David Luiz, Allegri, Neymar, Porto, scudetto 2011, Brasile ~ capitano
Mats Hummels: Borussia Dortmund, Bayern Monaco, Roma, gol alla Francia, Klopp, Wembley 2013, Götze, Brasile 2014, Boateng, Real Madrid, Cathy, Ranieri, Reus, Guardiola, Maracanã, autogol, Germania ~ bello, barba, elegante
Vincent Kompany: Manchester City, gol al Leicester, Burnley, Bayern Monaco, Anderlecht, Mancini, Agüero, Guardiola, Amburgo, Hazard, Congo, 93:20, De Bruyne, Kane, Pellegrini, MBA, polpaccio, Belgio ~ allenatore, capitano
Marcelo: Real Madrid, capelli ricci, Fluminense, stop, Cristiano Ronaldo, Mourinho, Roberto Carlos, Lisbona 2014, Olympiacos, Zidane, figlio Enzo, Libertadores, Ancelotti, Rio de Janeiro, Sergio Ramos, autogol, Neymar, Brasile ~ terzino, sorriso, sinistro
Dani Alves: Barcellona, banana, Juventus, quarantatré trofei, Siviglia, vestiti strani, Messi, Guardiola, Paris Saint-Germain, Cardiff, Allegri, San Paolo, Pumas, Neymar, Bahia, Tokyo 2020, Roma 2009, Berlino 2015, Brasile ~ terzino
Philipp Lahm: Bayern Monaco, Brasile 2014, zero rossi, intelligente, Euro 2024, Guardiola, Schweinsteiger, Stoccarda, Wembley 2013, Heynckes, Germania 2006, Costa Rica, Müller, Löw, organizzatore, Rio de Janeiro, Robben, Kahn, Germania ~ terzino, capitano, piccolo
Maicon: Inter, triplete, gol alla Juventus, Manchester City, Roma, Bale, Mourinho, Mancini, Eto'o, Monaco, Zanetti, Sudafrica 2010, Corea del Nord, Madrid 2010, Garcia, Cruzeiro, Zambrotta, Julio Cesar, Criciúma, Brasile ~ terzino, potenza
Cafu: Roma, Milan, tre finali, Capello, Totti, Istanbul, San Paolo, Yokohama, Roberto Carlos, Saragozza, Ancelotti, scudetto 2001, Dida, Atene 2007, Kaká, Jardim Irene, Brasile ~ terzino, capitano, sorriso
Roberto Carlos: Real Madrid, cosce, Inter, Francia 1997, tre dita, Corinthians, Anzhi, Fenerbahçe, Hodgson, Zidane, Cafu, Glasgow 2002, Raúl, Palmeiras, Figo, Yokohama, Seedorf, Galácticos, Brasile ~ terzino, sinistro
Ashley Cole: Chelsea, Arsenal, Cheryl, Roma, foto di Roma, invincibili, Mourinho, Wenger, Monaco 2012, Drogba, Los Angeles, Cristiano Ronaldo, Gallas, Garcia, Lampard, tradimento, Derby County, Robben, Inghilterra ~ terzino, sinistro
Trent Alexander-Arnold: Liverpool, Real Madrid, corner rapido, tre nomi, Klopp, Barcellona 4-0, Origi, Madrid 2019, Robertson, Southgate, Bellingham, Salah, Gerrard, scacchi, Xabi Alonso, fischi, Inghilterra ~ terzino, punizione, destro, assist
Theo Hernández: Milan, fratello, treno, Al-Hilal, coast to coast, Real Madrid, Atalanta, Leão, Pioli, Maldini, Simeone, Inzaghi, Marsiglia, scudetto 2022, San Siro, Real Sociedad, Giroud, Qatar 2022, Francia ~ terzino, sinistro
Achraf Hakimi: Marocco, Inter, Paris Saint-Germain, cucchiaio alla Spagna, mamma, Real Madrid, Borussia Dortmund, Conte, Qatar 2022, Mbappé, Madrid, Monaco 2025, Haaland, scudetto 2021, Luis Enrique, Getafe, Lukaku, Dembélé ~ terzino, rigore, velocità
João Cancelo: Juventus, Manchester City, Inter, tre dita, Barcellona, prestito, Arabia Saudita, Guardiola, Allegri, Benfica, Al-Hilal, Valencia, Walker, Bayern Monaco, Flick, rapina, Spalletti, Barreiro, Cristiano Ronaldo, Portogallo ~ terzino
Alphonso Davies: Canada, Bayern Monaco, rifugiato, TikTok, Vancouver, Barcellona 8-2, Ghana, Lisbona 2020, Edmonton, Flick, Alaba, Kompany, Qatar 2022, fuso orario, Coman, Kimmich, Müller ~ terzino, crociato, sinistro, velocità
Andrea Pirlo: maestro, vino, Juventus, Milan, cucchiaio, Berlino 2006, Brescia, Ancelotti, Conte, Gattuso, New York, Atene 2007, Reggina, Flero, Buffon, Sampdoria, Hart, Mazzone, Germania 2006, Cristiano Ronaldo ~ punizione, barba
Xavi: Barcellona, Iniesta, girarsi, Qatar, Sudafrica 2010, metronomo, Guardiola, Al-Sadd, Vienna 2008, Messi, Terrassa, Busquets, Laporta, Roma 2009, Luis Enrique, Berlino 2015, Parigi 2006, Aragonés, Gavi, Spagna
Andrés Iniesta: Barcellona, calvo, Giappone, vino, Stamford Bridge, Illusionista, Xavi, Guardiola, Albacete, Chelsea, Johannesburg, Jarque, Kobe, Fuentealbilla, Casillas, Roma 2009, depressione, Emirati, Euro 2012, Spagna
Luka Modrić: Real Madrid, Pallone d'oro 2018, fascia tra i capelli, Milan, esterno, quarantenne, Cruijff, Tottenham, Zara, Kroos, Dinamo Zagabria, Russia 2018, guerra, Ancelotti, Allegri, Mourinho, Casemiro, Rakitić, Zidane, pastore, Croazia
Toni Kroos: Real Madrid, precisione, cecchino, Bayern Monaco, scarpe bianche, 7-1, Euro 2024, Modrić, Casemiro, Leverkusen, Greifswald, Rio de Janeiro, Zidane, Guardiola, podcast, Ancelotti, Heynckes, fratello Felix, Svezia, Germania ~ ritiro
Sergio Busquets: Barcellona, polpo, Messi, Miami, cucù, Xavi, Guardiola, Iniesta, Thiago Motta, Sudafrica 2010, Badia, padre portiere, Vienna 2008, Beckham, Luis Enrique, Jordi Alba, Roma 2009, Spagna ~ simulazione, magro
Xabi Alonso: Bayer Leverkusen, Liverpool, Istanbul, Real Madrid, Wirtz, Benítez, Real Sociedad, Mourinho, De Jong, Guardiola, padre, Gerrard, Bayern Monaco, Sudafrica 2010, Tolosa, Ancelotti, Milan, Istanbul 2005, Spagna ~ allenatore, elegante, barba
Steven Gerrard: Liverpool, scivolone, Istanbul, Rangers, Benítez, Aston Villa, Xabi Alonso, Los Angeles, Suárez, Demba Ba, Lampard, Hillsborough, Cardiff, Fernando Torres, Arabia Saudita, Carragher, Milan, Inghilterra ~ capitano, tiro da fuori, bandiera
Frank Lampard: Chelsea, gol fantasma, inserimento, Mourinho, latino, Germania 2010, West Ham, Terry, Monaco 2012, Drogba, New York, Derby County, Manchester City, Redknapp, Barcellona, Everton, Gerrard, Coventry, Makélélé, Inghilterra ~ allenatore
Paul Scholes: Manchester United, rosso di capelli, asma, Ferguson, timido, ritorno dal ritiro, Beckham, Giggs, Barcellona, Neville, Keane, Salford, Mosca 2008, Oldham, Butt, Zidane, Xavi, Inghilterra ~ televisione, tiro da fuori
Patrick Vieira: Arsenal, Inter, Keane, invincibili, gambe lunghe, Senegal, Crystal Palace, Milan, Wenger, Henry, Juventus, Mourinho, Manchester City, New York, Nizza, Genoa, Highbury, Cannes, Capello, Mondiale 1998, Strasburgo, Francia
Paul Pogba: Juventus, capelli colorati, dab, doping, Manchester United, polpo, fratello, Conte, Mourinho, Allegri, Russia 2018, Ferguson, Monaco, Raiola, Kanté, Lagny, Pirlo, Mosca, Cardiff, Guinea, Francia
N'Golo Kanté: Leicester, Chelsea, Mini, polmoni, Al-Ittihad, Conte, Ranieri, Tuchel, Messi, Porto 2021, Russia 2018, Caen, Vardy, Pogba, Euro 2024, Mali, monopattino, Benzema, Francia ~ umile, sorriso
Kevin De Bruyne: Manchester City, rosso di capelli, Napoli, Wolfsburg, guance rosse, Courtois, Conte, Guardiola, Haaland, Istanbul 2023, Agüero, Mourinho, Genk, Lukaku, Werder Brema, Brasile, naso, Foden, Hazard, Belgio ~ cross
Jude Bellingham: Real Madrid, Hey Jude, braccia aperte, Borussia Dortmund, Birmingham, numero 5, Haaland, Ancelotti, Kane, Clásico, Slovacchia, fratello Jobe, Wembley 2024, Kroos, spalla, Vinícius, Stourbridge, Golden Boy, Xabi Alonso, Inghilterra ~ giovane
Lionel Messi: Barcellona, Pallone d'oro, Antonella, Qatar 2022, Guardiola, Ronaldinho, Maradona, Neymar, tovagliolo, Suárez, Roma 2009, Paris Saint-Germain, Maracanã, Di María, Beckham, ormone della crescita, Lautaro Martínez, Neuer, Cile, Argentina ~ sinistro
Cristiano Ronaldo: Real Madrid, addominali, Juventus, Madeira, Arabia Saudita, Ferguson, Mourinho, Sporting Lisbona, rovesciata, Messi, Euro 2016, Allegri, Rooney, Mosca 2008, hotel, Cardiff, Coca-Cola, Bale, orologio, Quaresma, Portogallo
Neymar: Santos, Paris Saint-Germain, Barcellona, compleanno della sorella, Messi, Mbappé, Colombia, Al-Hilal, Rio 2016, Suárez, Cavani, remuntada, Berlino 2015, poker, Lisbona 2020, padre, Brasile ~ crociato, capelli
Kylian Mbappé: Real Madrid, Paris Saint-Germain, tripletta in finale, Bondy, Monaco, Messi, Russia 2018, Pelé, Deschamps, Camerun, Ancelotti, Neymar, mamma, Macron, maschera, Henry, Falcao, Lussemburgo, Francia ~ velocità
Ronaldinho: Barcellona, denti, Milan, feste, traversa, samba, Porto Alegre, Paris Saint-Germain, Parigi 2006, Seaman, Rijkaard, Messi, Atlético Mineiro, tunnel, Bernabéu, Deco, Eto'o, Pallone d'oro 2005, Leonardo, fratello, Brasile ~ sorriso
Ronaldo|Ronaldo Nazário|Ronaldo Nazário|Ronaldo Nazário: Inter, Real Madrid, Giappone 2002, pancia, PSV Eindhoven, Barcellona, Lippi, Milan, Simeone, Corinthians, Moratti, Yokohama, Zamorano, Valladolid, Roma, Vieri, Mondiale 1998, Kahn, Parigi, Brasile ~ ginocchio
Erling Haaland: Norvegia, Manchester City, vichingo, codino, Borussia Dortmund, latte, meditazione, Salisburgo, Guardiola, Leeds, Raiola, Istanbul 2023, De Bruyne, padre, Honduras, Bryne, Bellingham, Ødegaard, Keane, tripletta
Robert Lewandowski: Polonia, Bayern Monaco, Barcellona, cinque gol in nove minuti, Borussia Dortmund, Scarpa d'oro, moglie nutrizionista, numero 9, Klopp, Guardiola, Lech Poznań, Real Madrid, Müller, Wembley 2013, Lisbona 2020, Pallone d'oro mancato, Varsavia, Reus, Flick, Yamal, Genoa, Messi, Wolfsburg
Zlatan Ibrahimović: Svezia, Milan, ego, naso, rovesciata, Malmö, codino, Juventus, Inter, Guardiola, Ajax, Raiola, Mourinho, Los Angeles, Paris Saint-Germain, Sanremo, Bosnia, Lukaku, Materazzi, scudetto 2022, bicicletta, Allegri
Luis Suárez: Liverpool, Barcellona, mano col Ghana, esame di italiano, denti, Messi, Ajax, Perugia, Neymar, Evra, Gerrard, Miami, Atlético Madrid, Salto, Sudafrica 2010, Berlino 2015, Klopp, Scarpa d'oro, Brasile 2014, Cavani, Uruguay
Edinson Cavani: Napoli, Paris Saint-Germain, Palermo, pesca, Manchester United, Suárez, Lavezzi, Mazzarri, Ibrahimović, Boca Juniors, Neymar, Valencia, Salto, Russia 2018, Zamparini, Solskjær, Coppa Italia, Miccoli, Mbappé, Uruguay ~ capelli lunghi
Ruud van Nistelrooy: Manchester United, Real Madrid, cavallo, opportunista, PSV Eindhoven, Ferguson, Keown, Capello, Beckham, Leicester City, Vieira, Cristiano Ronaldo, Amburgo, Málaga, Oss, Fulham, Amorim, Euro 2004, Van Persie, Olanda ~ ginocchio
Filippo Inzaghi: fuorigioco, Milan, Atene 2007, fratello Simone, Juventus, opportunista, Del Piero, Piacenza, Ancelotti, Liverpool, Atalanta, Benevento, Shevchenko, Zidane, Salernitana, Repubblica Ceca, Pisa, bresaola, Manchester 2003, Venezia, Kaká ~ urlo
Christian Vieri: Inter, veline, Australia, dieci squadre, Ronaldo, Lazio, Atlético Madrid, Prato, Corea 2002, Juventus, Moratti, Cassano, Adani, discoteca, Milan, Francia 1998, Canalis, Costanza Caracciolo, 90 miliardi, padre ~ sinistro
Luca Toni: orecchio, Fiorentina, Bayern Monaco, Verona, Berlino 2006, Modena, Ribéry, Palermo, Prandelli, Scarpa d'oro, Juventus, Roma, Ucraina, Zamparini, Getafe, Pavullo, Lippi, Brescia, Mandorlini, Dubai, capocannoniere ~ alto
Thierry Henry: Arsenal, statua, mano con l'Irlanda, Barcellona, invincibili, Wenger, Juventus, Monaco, Bergkamp, Vieira, Guardiola, New York, Parigi 2006, Mondiale 1998, Como, Highbury, Ancelotti, Belgio, triplete, Les Ulis, Francia ~ televisione, elegante
Arjen Robben: calvo, Bayern Monaco, Wembley 2013, Casillas, Chelsea, vetro, Ribéry, PSV Eindhoven, Real Madrid, Groningen, Van Gaal, Mourinho, Čech, Guardiola, Johannesburg, Messico, Madrid 2010, Dortmund, Sneijder, Olanda ~ simulazione
Franck Ribéry: cicatrice, Bayern Monaco, Fiorentina, Pallone d'oro sfiorato, Salernitana, bistecca d'oro, Robben, Marsiglia, Wembley 2013, Galatasaray, Van Gaal, Boulogne, Zidane, Toni, Germania 2006, Commisso, Metz, Lahm, Islam, Guardiola, Francia
Mohamed Salah: Egitto, Liverpool, Roma, Ramos, Fiorentina, Ramadan, Klopp, Spalletti, Mourinho, Chelsea, Kiev 2018, Basilea, Mané, Totti, Il Cairo, Madrid 2019, Slot, Firmino, Montella, trofeo dei gol ~ sinistro
Sadio Mané: Senegal, Liverpool, ospedale donato, Bayern Monaco, telefono rotto, Coppa d'Africa, Arabia Saudita, Salah, Klopp, Southampton, Firmino, Metz, Cristiano Ronaldo, Salisburgo, Madrid 2019, Egitto, Sané, pugno, tripletta, Koulibaly ~ umile
Raheem Sterling: Manchester City, Giamaica, Liverpool, corsa strana, Chelsea, Wembley, tatuaggio del fucile, Guardiola, Suárez, Gerrard, Arsenal, Queens Park Rangers, Kingston, Gabriel Jesus, Porto 2021, Boehly, Danimarca, Feyenoord, razzismo, Rodgers, Inghilterra
Lorenzo Insigne: Napoli, tiraggiro, Toronto, Pescara, Wembley 2021, Frattamaggiore, Sarri, Mertens, Callejón, Mazzarri, Ventura, Zeman, De Laurentiis, Immobile, Verratti, scudetto sfiorato, dieci, Belgio, Benítez, Hamšík ~ capitano, piccolo
Federico Chiesa: figlio d'arte, Fiorentina, Juventus, Liverpool, Wembley 2021, Austria, Allegri, Klopp, Slot, Spagna, Mancini, Pirlo, Commisso, padre Enrico, Pioli, scuola americana, Porto, Genova, Vlahović, Italiano ~ crociato, ginocchio
Karim Benzema: Real Madrid, Pallone d'oro 2022, Lione, mano fasciata, Valbuena, gatto, Arabia Saudita, Mourinho, Cristiano Ronaldo, Zidane, Ancelotti, Bale, Deschamps, Kanté, Karius, Vinícius, Paris Saint-Germain, Cardiff, ricatto, Liverpool, Fekir, Francia
Sergio Agüero: Manchester City, genero di Maradona, cuore, Barcellona, Twitch, Mancini, Guardiola, Independiente, Atlético Madrid, Forlán, Balotelli, Messi, Queens Park Rangers, Quilmes, Tévez, Maradona, Porto 2021, Qatar 2022, Simeone, Argentina
Didier Drogba: Costa d'Avorio, Chelsea, Monaco 2012, elefante, guerra civile, Marsiglia, rigore decisivo, Mourinho, Lampard, Galatasaray, Montréal, Shanghai, Ancelotti, Mosca 2008, Bayern Monaco, Vidić, Eto'o, Gourcuff, Guingamp, Čech, federazione ~ potenza
Wayne Rooney: Manchester United, rovesciata, Everton, bulldog, Coleen, Cristiano Ronaldo, Ferguson, Liverpool, Derby County, Washington, Plymouth, Mosca 2008, Euro 2004, Arsenal, moglie detective, Van Nistelrooy, Birmingham, Portogallo, pugilato, Inghilterra
Samuel Eto'o: Camerun, Barcellona, Inter, triplete, leone, Maiorca, federazione, Mourinho, Guardiola, Ibrahimović, Ronaldinho, Sampdoria, Anzhi, Chelsea, Real Madrid, Milito, Roma 2009, Parigi 2006, Madrid 2010, Balotelli, Messi ~ terzino
Harry Kane: Tottenham, Bayern Monaco, Scarpa d'oro, rigore sbagliato, uragano, Son, Pochettino, Russia 2018, Mourinho, Wembley 2021, Beckham, Kompany, Francia, golf, Leicester City, Rooney, Madrid 2019, Millwall, Musiala, Inghilterra ~ capitano
Alan Shearer: Newcastle, Blackburn, braccio alzato, 260 gol, record, Wembley 1996, Southampton, Keegan, Dalglish, Euro 1996, Lineker, Ginola, Gascoigne, Sheringham, lamiere, Bobby Robson, Keane, BBC, Tyne, Inghilterra ~ televisione
Diego Armando Maradona|Diego Maradona|Diego Maradona|Diego Maradona: Napoli, Messico 1986, sigaro, Buenos Aires, dieci, Careca, Bilardo, Ferlaino, Barcellona, Boca Juniors, Goikoetxea, USA 1994, Fidel Castro, Sudafrica 2010, Coppa UEFA, Siviglia, Pelé, Bagni, Messi, Shilton, Argentina
Pelé: Santos, mille gol, tre Mondiali, Fuga per la vittoria, Svezia 1958, dieci, Garrincha, New York, Messico 1970, Maradona, Banks, Stallone, ministro, Burgnich, Cile 1962, Viagra, Mbappé, Zagallo, Carlos Alberto, Italia, Brasile
Johan Cruyff: Ajax, Barcellona, calcio totale, quattordici, sigaretta, finta, 1974, Michels, Guardiola, Beckenbauer, Wembley 1992, Puma, Feyenoord, figlio Jordi, Koeman, lecca-lecca, Germania Ovest, Neeskens, Milan, rapimento, Amsterdam, Olanda
Franz Beckenbauer: Bayern Monaco, libero, braccio al collo, 1974, 1990, Cruyff, New York, Müller, Germania 2006, Italia 1990, Messico 1970, Pelé, Amburgo, Matthäus, Sepp Maier, Germania ~ dirigente, allenatore, elegante
Michel Platini: Juventus, UEFA, Euro 1984, tre Palloni d'oro, Heysel, sdraiato sull'erba, Boniek, Agnelli, Trapattoni, Saint-Étienne, Nancy, Blatter, Tokyo, Spagna 1982, Giresse, Tigana, Michael Laudrup, Joeuf, Qatar 2022, Francia ~ punizione
Alfredo Di Stéfano: Real Madrid, cinque Coppe dei Campioni, Puskás, rapimento, anni Cinquanta, River Plate, Bogotá, Barcellona, Francisco Gento, Glasgow 1960, Buenos Aires, Eintracht Francoforte, Kopa, Spagna, Bernabéu, Pallone d'oro 1957, Valencia, Espanyol, presidente onorario, Caracas, Argentina
George Best: Irlanda del Nord, Manchester United, alcol, donne, aeroporto, Belfast, playboy, Busby, Bobby Charlton, Benfica, Denis Law, Pallone d'oro 1968, Wembley 1968, minigonna, sette, Los Angeles, Fulham, boutique, Cruyff
Roberto Baggio: Juventus, Brescia, buddismo, Fiorentina, USA 1994, Mazzone, Vicenza, Bologna, Inter, Milan, Sacchi, Nigeria, Pallone d'oro 1993, Netflix, Caldogno, caccia, Baresi, sciarpa, Lippi, Cecoslovacchia
Francesco Totti: Roma, cucchiaio, barzellette, pollice in bocca, selfie, Rolex, Spalletti, Capello, Batistuta, Cassano, Berlino 2006, Euro 2000, De Rossi, Scarpa d'oro, Porta Metronia, Australia, Poulsen, padel, derby, Zeman, Sensi
Alessandro Del Piero: Juventus, uccellino, linguaccia, gol a giro, Germania 2006, Sydney, Lippi, Padova, Serie B, Trezeguet, Sky, Zidane, Bernabéu, Conegliano, Inzaghi, Tokyo, Baggio, Monaco, India, Udine ~ ginocchio
Zinédine Zidane: Materazzi, Real Madrid, Juventus, veronica, calvo, Marsiglia, Glasgow, Lippi, Bordeaux, Mondiale 1998, Ronaldo, Berlino 2006, Cristiano Ronaldo, Algeria, Cannes, Figo, Davids, quattro figli, Del Piero, Kiev 2018, Beckham, Leverkusen, Francia
Juan Román Riquelme: Boca Juniors, Villarreal, Topo Gigio, tunnel, triste, Bombonera, presidente, Barcellona, Lehmann, Van Gaal, Bianchi, Argentinos Juniors, Real Madrid, Pellegrini, Maradona, Germania 2006, Palermo, Tokyo, Libertadores, Makélélé, Argentina
Rui Costa: Fiorentina, Milan, Benfica, calzettoni bassi, presidente, dieci, Batistuta, Cecchi Gori, Kaká, Figo, Ancelotti, Terim, Manchester 2003, Ranieri, Mourinho, Euro 2004, Lisbona, Trapattoni, Toldo, Coppa Italia, Portogallo ~ assist
Gianfranco Zola: Chelsea, Sardegna, tacco, Maradona, Napoli, Parma, Vialli, Stoccolma 1998, Nigeria, Oliena, Coppa UEFA, Wembley, Nevio Scala, Watford, West Ham, Asprilla, Ranieri ~ punizione, piccolo
Marco van Basten: Milan, caviglia, volée 1988, Ajax, ritiro a ventotto anni, tre Palloni d'oro, Gullit, Rijkaard, Sacchi, Monaco 1988, Berlusconi, Capello, Goteborg, San Siro, Barcellona 1989, golf, Cruyff, Marsiglia 1993, Dasaev, Olanda
Luís Figo: Real Madrid, Barcellona, Inter, tradimento, Pallone d'oro 2000, sette, Zidane, Mourinho, Mancini, Sporting Lisbona, Cristiano Ronaldo, Euro 2004, Rui Costa, Florentino Pérez, Roberto Carlos, Glasgow 2002, Guardiola, Beckham, Almada, Portogallo
Kaká: Milan, Dio, bravo ragazzo, Pallone d'oro 2007, Real Madrid, Manchester 2007, indice al cielo, Ancelotti, Shevchenko, Atene 2007, San Paolo, Mourinho, Orlando, Berlusconi, piscina, Istanbul, Inzaghi, chiesa, Sudafrica 2010, Leonardo, Cristiano Ronaldo, Brasile
Andriy Shevchenko: Ucraina, Milan, rigore di Manchester, Chelsea, Pallone d'oro 2004, Dinamo Kiev, golf, Ancelotti, Kaká, Istanbul, Mourinho, Lobanovskyi, Buffon, Genoa, Inzaghi, Chernobyl, Germania 2006, Berlusconi, Rebrov, Euro 2020, Abramovich
Pavel Nedvěd: Repubblica Ceca, Juventus, Lazio, Pallone d'oro 2003, ammonizione, Lippi, Cragnotti, Manchester 2003, Ibrahimović, Zidane, Agnelli, Euro 1996, Eriksson, Raiola, Real Madrid, Sparta Praga, Serie B, Zeman, maratona ~ dirigente, corsa, biondo
Rivaldo: Barcellona, Milan, gambe storte, Pallone d'oro 1999, rovesciata al Valencia, Giappone 2002, Van Gaal, Deportivo La Coruña, Ronaldinho, Figo, Bunyodkor, Ancelotti, Palmeiras, Recife, Ronaldo, Olympiacos, Yokohama, denti, figlio, Guardiola, Brasile ~ simulazione
Romário: Barcellona, USA 1994, mille gol, senatore, spiaggia, feste, Cruyff, Stoičkov, Bebeto, PSV Eindhoven, Vasco da Gama, Flamengo, Atene 1994, Rio de Janeiro, Baresi, Valencia, calcio da spiaggia, Edmundo, Guus Hiddink, Brasile ~ piccolo
Pep Guardiola: Barcellona, Manchester City, calvo, Bayern Monaco, ossessione, Brescia, Messi, Cruyff, Roma, Mourinho, Haaland, Mazzone, Barcellona 1992, falso nove, Baggio, Istanbul 2023, Bielsa, triplete, cachemire, Ibrahimović, Rodri, nandrolone, Spagna ~ panchina
José Mourinho: Inter, triplete, manette, Porto, Roma, interprete, Benfica, Fenerbahçe, Setúbal, Chelsea, Guardiola, Tirana, Tottenham, Bobby Robson, Real Madrid, Materazzi, Madrid 2010, Van Gaal, cesto della biancheria, Conte, Eto'o, Portogallo ~ panchina
Carlo Ancelotti: Real Madrid, Milan, sigaro, tortellini, Brasile, cinque Champions, leader calmo, Sacchi, Kaká, Everton, Reggiolo, Paris Saint-Germain, Chelsea, Juventus, Pirlo, figlio Davide, Napoli, Istanbul, Liedholm, Parma, Vinícius, Bayern Monaco ~ panchina
Alex Ferguson: Manchester United, Scozia, chewing gum, scarpino a Beckham, naso rosso, ventisei anni, sir, orologio, Cristiano Ronaldo, Barcellona 1999, Aberdeen, Glasgow, Cantona, Giggs, Mosca 2008, Wenger, cavalli, Keane, laburista, Moyes, asciugacapelli, vino ~ panchina
Jürgen Klopp: Liverpool, Borussia Dortmund, denti, cappellino, abbracci, heavy metal, Red Bull, Salah, Magonza, Van Dijk, Madrid 2019, Lewandowski, Wembley 2013, Barcellona 4-0, Firmino, Foresta Nera, Kiev 2018, Lipsia, occhiali, Reus, Germania ~ panchina
Arsène Wenger: Arsenal, invincibili, professore, piumino, ventidue anni, occhiali, FIFA, Henry, Mourinho, Monaco, Giappone, Vieira, Weah, Highbury, Ferguson, Strasburgo, Parigi 2006, Fàbregas, broccoli, Bergkamp, zip, Francia ~ panchina
Diego Simeone: Atlético Madrid, Cholo, vestito nero, gesto, Beckham 1998, figli, Lazio, Inter, Pisa, Griezmann, Milano 2016, Catania, Racing, Lisbona 2014, Godín, Ronaldo, Eriksson, Oblak, River Plate, Cristiano Ronaldo, Juanfran, Argentina ~ panchina, grinta
Antonio Conte: Juventus, parrucchino, Chelsea, Lecce, agghiacciante, Inter, Napoli, Lippi, Tottenham, Lukaku, Pirlo, Siena, McTominay, Bari, ristorante, Kanté, De Bruyne, scudetto 2021, Euro 2016, Morata, scudetto 2025, Arezzo ~ panchina, urlo
Arrigo Sacchi: Milan, pressing, Fusignano, scarpe, occhiali da sole, USA 1994, intensità, Van Basten, Baggio, Berlusconi, Parma, Rimini, Gullit, Barcellona 1989, Pasadena, Baresi, Capello, Rijkaard, Atlético Madrid, Mediaset, Ancelotti, Vienna 1990, stress ~ panchina
Fabio Capello: Milan, Real Madrid, Inghilterra, mascella, opinionista, disciplina, Roma, arte, Totti, Batistuta, Beckham, Russia, Atene 1994, Juventus, Ibrahimović, Van Basten, Wembley 1973, Cassano, scudetto 2001, Sky, Friuli, Berlusconi, Van Nistelrooy ~ panchina
Marcello Lippi: Berlino 2006, sigaro, Viareggio, Juventus, Cina, Paul Newman, capelli bianchi, Del Piero, Zidane, Totti, Grosso, Inter, Roma 1996, Vialli, Slovacchia, Cannavaro, Manchester 2003, barca, Napoli, Baggio, Materazzi, Sudafrica 2010 ~ panchina
Massimiliano Allegri: Livorno, Juventus, cappotto lanciato, cavalli, Milan, halma, Ibrahimović, Cardiff, Ambra, Cagliari, Cristiano Ronaldo, Pirlo, Dybala, Conte, Berlino 2015, Pescara, Sassuolo, matrimonio saltato, Mandžukić, scudetto 2011, Seedorf ~ panchina
#it
Cagliari: Gigi Riva, 1970, rossoblù, Ranieri, mare, Barella, Zola, Scopigno, Cellino, Nainggolan, Suazo, Giulini, Allegri, Pavoletti, Francescoli, Matri, Esposito, Oliveira, Conti
Verona: 1985, Bagnoli, gialloblù, Toni, Elkjaer, Pazzini, Prandelli, Setti, Juric, Mandorlini, Garella, Briegel, Milan, Tudor, Iturbe, Bentegodi, Simeone, Malesani, Cerci
Empoli: azzurro, Toscana, Spalletti, Sarri, vivaio, Di Natale, vetro, Castellani, Maccarone, Montella, Corsi, Vicario, Zurkowski, Rugani, Andreazzoli, Baldanzi, Caputo, Saponara, Tavano, Bennacer, Nicola, Zielinski, Dionisi, D'Aversa, provincia
Lecce: giallorosso, lupa, Corvino, barocco, Conte, Zeman, Chevanton, Pellegrino, Vucinic, Miccoli, Barbas, Mazzone, Semeraro, Krstović, Liverani, Cosmi, Falco, Baroni, Hjulmand, Moriero, Bojinov, provincia
Parma: Tanzi, Parmalat, Buffon, Coppa UEFA, gialloblù, Crespo, Cannavaro, Thuram, Scala, Zola, Asprilla, Sacchi, Verón, Ancelotti, Pecchia, Wembley 1993, Krause, D'Aversa, Cassano, Adriano, Manenti, Chiesa
Monza: Berlusconi, Galliani, Pessina, biancorosso, Palladino, Balotelli, Boateng, Petagna, Nesta, Stroppa, Colpani, Di Gregorio, Brocchi, Dany Mota, Mancuso, Bianchi, Massaro, Casiraghi, provincia
Como: Fàbregas, Hartono, George Clooney, azzurro, Nico Paz, seta, Henry, Suwarso, Cutrone, Reina, Baselli, Zambrotta, Borgonovo, Marchesi, Varane, Perrone, Diao, Sergi Roberto, Matteoli, Preziosi, Alberto Moreno, Belotti, provincia
Venezia: maglia bella, Penzo, arancioneroverde, Recoba, leone, isola, Pippo Inzaghi, Zanetti, Vanoli, Zamparini, Maniero, Niederauer, Pohjanpalo, Di Francesco, Busio, Valentino Mazzola, Loik, Spalletti, Aramu, Nike, Prandelli, Taibi, provincia
Palermo: rosanero, Zamparini, Dybala, Cavani, Miccoli, Toni, Pastore, Amauri, Ilicic, Vázquez, Guidolin, Grosso, Barzagli, City Group, Mirri, Iachini, Brunori, Corini, Balzaretti, Sirigu, Pippo Inzaghi, provincia
Brescia: Baggio, Mazzone, Cellino, Tonali, Rigamonti, Guardiola, Pirlo, Hübner, Toni, Hagi, Lucescu, Corioni, Balotelli, Altobelli, Donnarumma, Hamšík, Caracciolo, Corini, Cagni, Baronio, fallimento, provincia
Perugia: Gaucci, Materazzi, Nakata, grifone, Gheddafi, Cosmi, Castagner, Grosso, Paolo Rossi, Liverani, Miccoli, Ravanelli, Ahn, Serse, Santopadre, Bucchi, Mazzone, Gattuso, provincia
Bari: galletto, Cassano, Matarrese, biancorosso, Renzo Piano, Conte, Protti, Bonucci, Ventura, Platt, Barreto, De Laurentiis, Fascetti, Ranocchia, Antenucci, Cheddira, Zambrotta, Tovalieri, Enyinnaya, Boban, Perrotta, provincia
Ciro Immobile: Lazio, Scarpa d'oro, Torre Annunziata, Jessica, tram, Besiktas, Zeman, Insigne, Verratti, Simone Inzaghi, Borussia Dortmund, Torino, Pescara, Lotito, Siviglia, Mancini, Belotti, Klopp, Bologna, Ventura, Milinković-Savić, Sorrento, Euro 2020
Mauro Icardi: Inter, Galatasaray, fascia tolta, Instagram, Sampdoria, Spalletti, Paris Saint-Germain, Rosario, Barcellona, Moratti, Handanovič, Marotta, Mazzarri, Istanbul, Mertens, Mbappé, capocannoniere, Mancini, Canarie, Osimhen, Argentina
Gonzalo Higuaín: Napoli, Juventus, novanta milioni, 36 gol, pancia, Real Madrid, Sarri, De Laurentiis, Cristiano Ronaldo, Messi, Miami, Milan, Benítez, Allegri, Brasile 2014, River Plate, Chelsea, Cardiff, fratello Federico, Neuer, Brest, Dybala, Argentina
Antonio Di Natale: Udinese, no alla Juventus, Empoli, due volte capocannoniere, Euro 2012, Guidolin, Pozzo, Sánchez, Handanovič, Spalletti, Casillas, Marino, Iaquinta, Quagliarella, Cassano, Friuli, Spagna, Prandelli, Pomigliano, Muriel ~ piccolo
Fabio Quagliarella: Sampdoria, gol impossibili, stalker, Napoli, Castellammare, tacco, 2019, Juventus, Udinese, Conte, Ascoli, Giampaolo, Di Natale, Torino, Slovacchia, capocannoniere, Sudafrica 2010, De Laurentiis, Marassi, Del Neri, Ferrero, Ranieri, Chievo
Victor Osimhen: Nigeria, Napoli, mascherina, Galatasaray, scudetto 2023, Lagos, Lilla, Spalletti, Kvaratskhelia, De Laurentiis, Mourinho, Wolfsburg, Icardi, Pallone d'oro africano, Istanbul, TikTok, Gattuso, Conte, Galtier, Charleroi, Mondiale Under 17, zigomo ~ colpo di testa
Lautaro Martínez: Inter, Agustina, Bahía Blanca, Racing, 2024, Lukaku, Conte, Simone Inzaghi, Messi, Qatar 2022, Marotta, Simeone, Thuram, Istanbul 2023, Zanetti, Copa América, ristorante, Milito, seconda stella, Atlético Madrid, Argentina ~ capitano
Franco Baresi: Milan, libero, numero 6 ritirato, rigore di Pasadena, piscinin, menisco, USA 1994, Sacchi, Maldini, Tassotti, Van Basten, Capello, fratello Beppe, Costacurta, Berlusconi, Baggio, Travagliato, Serie B, Barcellona 1989, Liedholm, Pasadena, Rivera, braccio alzato
Paolo Maldini: Milan, Cesare, tre, occhi azzurri, cinque Champions, Baresi, figlio Daniel, Sacchi, Istanbul, Nesta, Capello, Leão, Corea 2002, Ancelotti, Atene 2007, tennis, Cardinale, Theo Hernández, Costacurta, Shevchenko, Manchester 2003 ~ dirigente, bandiera
Fabio Cannavaro: Pallone d'oro 2006, Berlino 2006, Napoli, Juventus, Cina, Parma, Buffon, Lippi, Real Madrid, Nesta, Thuram, Inter, fratello Paolo, Capello, Dubai, Maradona, Guangzhou, Benevento, Udinese, Germania, Coppa UEFA, Uzbekistan, Materazzi ~ piccolo
Giacinto Facchetti: Inter, presidente, Treviglio, Mazzola, anni Sessanta, signorile, Herrera, Moratti, Corso, Burgnich, Messico 1970, Suárez, Pelé, numero 3, Calciopoli, Euro 1968, Liverpool, Mancini, monetina, atletica, San Siro, Bergamo ~ terzino
Gaetano Scirea: Juventus, libero, mai espulso, Polonia, incidente, Spagna 1982, signore, Zoff, Trapattoni, Platini, Bearzot, Atalanta, Cabrini, Heysel, Tardelli, Cernusco, Gentile, Boniperti, Babsk, curva, Paolo Rossi, Bergamo, Brady
Dino Zoff: Spagna 1982, Juventus, quarantenne, Pertini, carte sull'aereo, Friuli, silenzioso, Bearzot, Napoli, Scirea, Euro 2000, Lazio, Berlusconi, Trapattoni, Euro 1968, Udinese, Mantova, Causio, Uruguay, Paolo Rossi, Cruyff, Platini, Coppa UEFA ~ portiere
Walter Zenga: Inter, Italia 1990, Caniggia, Simona Ventura, Dubai, Trapattoni, Bergomi, Sampdoria, Catania, Bucarest, Vicini, Matthäus, Palermo, Napoli, figlio Jacopo, Stella Rossa, 517 minuti, Boston, scudetto dei record, Serena ~ portiere, allenatore
Gianluigi Donnarumma: Milan, Raiola, Paris Saint-Germain, Wembley 2021, Mancini, Castellammare di Stabia, Mihajlovic, Guardiola, Buffon, fratello Antonio, Pioli, Saka, Luis Enrique, Monaco 2025, Mirabelli, maturità, Ibiza, Maldini, Navas, Real Madrid ~ portiere, alto, giovane
Paolo Rossi: Spagna 1982, Brasile 3-2, calcioscommesse, Juventus, Vicenza, Pallone d'oro 1982, Bearzot, Perugia, Platini, Falcão, Zoff, Milan, Verona, Prato, Boniek, Trapattoni, Polonia, Argentina 1978, Zico, Barcellona, Agnelli
Gigi Riva: 35 gol, Messico 1970, no alla Juventus, Leggiuno, Scopigno, gamba rotta, Facchetti, Brera, Germania, Boninsegna, sigaretta, Sardegna, Euro 1968, Rivera, De André, orfano, scudetto 1970, Mazzola, Legnano ~ dirigente, sinistro
Marco Tardelli: Spagna 1982, Juventus, Pertini, Schizzo, Irlanda, Toscana, Bearzot, Bernabéu, Inter, Trapattoni, Scirea, Pisa, Como, Germania Ovest, Platini, Heysel, Under 21, Stella Pende, Paolo Rossi, San Gallo, Gentile, figlia Sara ~ urlo
Gianluca Vialli: Sampdoria, Juventus, Chelsea, Mancini, abbraccio di Wembley, malattia, cremonese, Lippi, Roma 1996, Boškov, Zola, Wembley 1992, Ravanelli, Euro 2020, Del Piero, golf, Cerezo, testa rasata, Sky, Vicini, Mantovani, Watford, Euro 1988, Gullit
Nicolò Barella: Inter, Cagliari, Sardegna, vino, quattro figli, 23, radio, Conte, Lautaro Martínez, Belgio, Çalhanoğlu, Zola, Mancini, Istanbul 2023, Simone Inzaghi, Spalletti, basket, Real Madrid, Gigi Riva, Wembley 2021, Marotta, Como, Lukaku
Jorginho: saltello, Chelsea, Napoli, Brasile, rigore sbagliato con la Svizzera, Arsenal, Verona, Sarri, Wembley 2021, Lampard, Tuchel, Porto 2021, De Laurentiis, Benítez, Imbituba, Verratti, Arteta, mamma, Flamengo, Hamšík, monastero, Guardiola, Pallone d'oro sfiorato
Marco Verratti: Paris Saint-Germain, Pescara, gufetto, Qatar, Abruzzo, sigaretta, Ibrahimović, Zeman, Insigne, Immobile, Mbappé, Ancelotti, Neymar, Manoppello, Jorginho, Thiago Motta, Euro 2020, Luis Enrique, Juventus, Al-Arabi, Cavani, cartellino giallo ~ piccolo
Sandro Tonali: Newcastle, Milan, Brescia, Gattuso, squalifica, Pioli, Maldini, Cellino, Howe, Bruno Guimarães, scudetto 2022, Pirlo, Lodi, Spalletti, Leão, Israele, Theo Hernández, Lazio, San Siro, Juventus ~ capelli
Manuel Locatelli: Juventus, Sassuolo, doppietta alla Svizzera, Milan, Lecco, Wembley 2021, De Zerbi, Berardi, Allegri, Buffon, Galliani, Mancini, Thiago Motta, Carnevali, Vlahović, Sarri, Montella, Rabiot, Tudor, San Siro, Donnarumma, Manchester City ~ capitano
Daniele De Rossi: Roma, Ostia, Boca Juniors, Berlino 2006, Totti, Spalletti, Genoa, Tirana, Mourinho, Capello, Spal, Lippi, Euro 2012, McBride, Buenos Aires, travestimento, Ventura, Nainggolan, Svezia ~ allenatore, barba
Gennaro Gattuso: Milan, Calabria, Rangers, pesce, Sion, allenatore, nazionale, Pirlo, Ancelotti, Napoli, Marsiglia, Creta, Palermo, Hajduk Spalato, Valencia, Lippi, Atene 2007, Perugia, Salernitana, Berlino 2006, Coppa Italia, Joe Jordan
Domenico Berardi: Sassuolo, Calabria, fedeltà, tendine, quattro gol al Milan, Locatelli, De Zerbi, Raspadori, Squinzi, Mancini, Juventus, Di Francesco, Cariati, Macedonia, Defrel, squalifica, Politano, Wembley 2021, calcetto, Grosso ~ capitano, punizione, sinistro
Gianluca Scamacca: Atalanta, West Ham, Roma, legamento, Sassuolo, Gasperini, Raspadori, De Zerbi, Spalletti, PSV Eindhoven, Lookman, Fidene, Moyes, Genoa, Mancini, Liverpool, Euro 2024, Lazio, Conference League, Dublino 2024, Ascoli ~ alto, tatuaggio
Giacomo Raspadori: Sassuolo, Napoli, gol alla Juventus, Atlético Madrid, studente, De Zerbi, Spalletti, Conte, Scamacca, Simeone, Bologna, Euro 2020, scudetto 2023, Mancini, Dionisi, Inghilterra, Berardi, Budrio, Osimhen, fratello ~ piccolo
Federico Dimarco: Inter, gol da centrocampo, milanese, Parma, Simone Inzaghi, Sion, Lautaro Martínez, Frosinone, Verona, Juric, Istanbul 2023, Dumfries, Porta Romana, curva Nord, Bastoni, Spalletti, Barcellona, coro sul Milan, seconda stella ~ terzino, assist, tifoso, sinistro
Alessandro Bastoni: Inter, Atalanta, Cremona, Gasperini, Conte, Simone Inzaghi, Spalletti, Mancini, Euro 2020, Gosens, Parma, Marotta, Lukaku, Istanbul 2023, Casalmaggiore, De Vrij, Guardiola, D'Aversa, Barcellona ~ giovane, cross, alto, sinistro
#en
Leicester City: Vardy, Ranieri, 5000 a 1, Mahrez, Thailandia, Kanté, Schmeichel, Maddison, Lineker, Rodgers, Maresca, Maguire, elicottero, Drinkwater, Huth, Albrighton, King Power, Shilton, Srivaddhanaprabha, O'Neill, Inghilterra ~ blu
Leeds United: Bielsa, spia, Elland Road, Kewell, Yorkshire, Cantona, Viduka, Revie, Rio Ferdinand, Bremner, Clough, Haaland, Ridsdale, Radrizzani, Phillips, Farke, O'Leary, Milner, Cellino, Raphinha, Harte, Gray, Vinnie Jones, Inghilterra ~ bianco
Southampton: Le Tissier, porto, St Mary's, biancorosso, Bale, Van Dijk, Mané, Walcott, Pellè, Koeman, Pochettino, Shearer, Hasenhüttl, Ward-Prowse, Lallana, Keegan, 9-0, Saint, Channon, Strachan, Wanyama, Lambert, Inghilterra
Crystal Palace: Zaha, Londra, Selhurst Park, Hodgson, esposizione universale, Eze, Glasner, Wright, Vieira, Pardew, Olise, Guéhi, Mateta, Wembley 2025, Benteke, Cantona, Parish, FA Cup, Coppell, Lombardo, Salako, Southgate, Venables, Inghilterra
Wolverhampton: Molineux, Mendes, portoghesi, Neves, Jiménez, Black Country, Jota, Nuno, Traoré, Cunha, Moutinho, Lopetegui, Steve Bull, Rui Patrício, Billy Wright, Vítor Pereira, Podence, Coady, Keane, Doherty, Inghilterra
Brighton: De Zerbi, Mac Allister, Potter, dati, Caicedo, Mitoma, Welbeck, Trossard, Hürzeler, Cucurella, Bloom, Dunk, Hughton, FA Cup 1983, João Pedro, Ferguson, Lallana, Maupay, White, Inghilterra ~ blu
Fulham: Londra, Michael Jackson, Al-Fayed, Dempsey, Zamora, Van der Sar, Hodgson, Mitrović, Best, Marco Silva, Amburgo 2010, Khan, Keegan, Saha, Haynes, Palhinha, Juventus, Tigana, Schwarzer, Willian, Robinson, Inghilterra ~ bianco
Nottingham Forest: Clough, due Coppe dei Campioni, albero, Marinakis, City Ground, Shilton, Trevor Francis, Keane, Nuno, Wood, Malmö, Peter Taylor, Pearce, Hudson-Odoi, Amburgo, Cooper, Gibbs-White, Martin O'Neill, Navas, Collymore, Inghilterra ~ rosso
Brentford: Toney, Londra, dati, Eriksen, Mbeumo, Danimarca, Thomas Frank, Watkins, Raya, Wissa, Benham, Griffin Park, Maupay, Nørgaard, Jansson, corner, Benrahma, Flekken, Midtjylland, rimesse laterali, Andrews, Henderson, Inghilterra
Bournemouth: Howe, piccolo stadio, Solanke, rosso e nero, Iraola, pensionati, Defoe, Aké, Callum Wilson, Semenyo, Kluivert, Redknapp, Kerkez, Huijsen, Billing, Dean Court, Zabarnyi, Michael B. Jordan, O'Neil, Ramsdale, Fletcher, Tavernier, Inghilterra
West Ham: Londra, Di Canio, Rice, Conference League, stadio olimpico, Bobby Moore, Lampard, Zola, Payet, Bowen, Moyes, Tévez, Scamacca, Praga 2023, Upton Park, Hurst, hooligan, Potter, Paquetá, Fiorentina, Lopetegui, Inghilterra
Robin van Persie: Arsenal, Manchester United, colpo di testa in volo, Feyenoord, volée, venti, Wenger, Ferguson, Fàbregas, Van Gaal, Fenerbahçe, Rooney, Spagna, Rotterdam, Casillas, Brasile 2014, Heerenveen, capocannoniere, figlio Shaqueel, Walcott, Olanda ~ sinistro
Jamie Vardy: Leicester City, operaio, Rebekah, energy drink, Cremonese, favola, provocatore, Ranieri, Mahrez, Kanté, Fleetwood, Sheffield, Rooney, wrestling, Halifax, Coleen, Maddison, capocannoniere, Euro 2016, Rodgers, Skittles, Inghilterra
Son Heung-min: Corea del Sud, Tottenham, servizio militare, Los Angeles, Premio Puskás, fotografia, Kane, Pochettino, Mourinho, Leverkusen, Amburgo, Madrid 2019, Bilbao 2025, Burnley, padre, Scarpa d'oro, maschera, Conte, Postecoglou, Lloris, Asia ~ sorriso
David Beckham: sette, Manchester United, Los Angeles, Miami, mutande, Ferguson, Real Madrid, Simeone, Giggs, Milan, Zidane, Grecia, Capello, Messi, Barcellona 1999, Paris Saint-Germain, scarpino, api, Leytonstone, Neville, Netflix, Inghilterra ~ tatuaggio, punizione
Michael Owen: Liverpool, gol all'Argentina, Pallone d'oro 2001, baby fenomeno, muscoli, cavalli, Real Madrid, Gerrard, Newcastle, Germania 5-1, Houllier, Beckham, Mondiale 1998, elicottero, Ferguson, Cardiff, Germania 2006, Hoddle, Shearer, Inghilterra ~ commentatore, crociato
Bobby Charlton: Manchester United, Monaco 1958, 1966, riporto, fratello Jack, sir, cannone, Best, Busby, Wembley 1968, Portogallo, Denis Law, Nobby Stiles, Beckenbauer, Benfica, Rooney, Pallone d'oro 1966, incidente aereo, Moore, Ferguson, Ashington, Inghilterra
Gary Lineker: patatine, BBC, Messico 1986, undici contro undici, Barcellona, mai ammonito, mutande in tv, Cruyff, Leicester City, Everton, Tottenham, Giappone, Maradona, Shearer, Polonia, Gascoigne, Italia 1990, podcast, Walkers, Venables, Twitter, Inghilterra
John Terry: Chelsea, scivolone di Mosca, divisa completa, Bridge, scandalo, Lampard, Mourinho, Čech, Carvalho, Drogba, Monaco 2012, Aston Villa, Makélélé, Ancelotti, Capello, Arsenal, Barking, Ferdinand, Barcellona, Inghilterra ~ rigore, capitano
Gary Neville: Manchester United, Sky Sports, fratello Phil, Carragher, Valencia, hotel, classe '92, Ferguson, Beckham, Scholes, Salford, Barcellona 1999, Giggs, bacio di Scholes, Keane, Liverpool, Bury, Mourinho, Roy Keane, Southgate, Inghilterra ~ terzino, commentatore
Peter Shilton: mano de Dios, record di presenze, Nottingham Forest, Italia 1990, capelli ricci, mille partite, due Coppe dei Campioni, Maradona, Clough, Leicester City, Messico 1986, Southampton, Banks, Derby County, Malmö, Plymouth, scommesse, Germania Ovest, Clemence, Stoke, ballo, Inghilterra ~ portiere
Sol Campbell: Arsenal, Tottenham, tradimento, Giuda, invincibili, Parigi 2006, colosso, Wenger, Portsmouth, FA Cup, Vieira, Barcellona, Portogallo, Notts County, Highbury, Redknapp, Macclesfield, Francia 1998, Euro 2004, Newcastle, Terry, Inghilterra
Bukayo Saka: Arsenal, rigore di Wembley, unicorno gonfiabile, sette, Arteta, Donnarumma, Ealing, Rashford, Ødegaard, Southgate, Nigeria, Svizzera, Real Madrid, Henry, White, Rice, Euro 2024, Martinelli, Inghilterra ~ giovane, sinistro
Phil Foden: Manchester City, Stockport, pesca, capelli biondi, Guardiola, De Bruyne, Istanbul 2023, Gascoigne, Haaland, Kyle Walker, Mondiale Under 17, Southgate, Porto 2021, Islanda, Bernardo Silva, Mahrez, trebbia, Palmer, derby, Inghilterra ~ giovane, sinistro
Declan Rice: Arsenal, riso, West Ham, Irlanda, punizioni al Real Madrid, 105 milioni, scarpe, Arteta, Ødegaard, Praga 2023, Moyes, Keane, Chelsea, Saka, Noble, corner, Mount, Kingston, Southgate, Danimarca, Wembley 2021, Inghilterra
Cole Palmer: Chelsea, brividi, Manchester City, quattro gol, Wythenshawe, Guardiola, Pochettino, Maresca, Everton, Foden, Spagna, Conference League, Saint Kitts, Mondiale per Club, Enzo Fernández, Jackson, Southgate, Berlino 2024, Trump, Inghilterra ~ rigore
Marcus Rashford: Manchester United, mense scolastiche, Barcellona, Aston Villa, murales, dito alla tempia, Wembley, Mourinho, Van Gaal, Solskjær, Amorim, Flick, Wythenshawe, Boris Johnson, Emery, Yamal, Belfast, Saka, Ibrahimović, ten Hag, Europa League, Inghilterra
Jack Grealish: polpacci, Aston Villa, Manchester City, cento milioni, calzettoni bassi, feste, Gucci, Guardiola, Everton, Istanbul 2023, Birmingham, Irlanda, Dean Smith, Moyes, Kane, Ibiza, Wembley 2021, Mahrez, De Bruyne, fascetta, Inghilterra ~ capitano
Jordan Pickford: Everton, borraccia, braccia corte, Colombia, Sunderland, smorfie, Ancelotti, Moyes, Southgate, Van Dijk, Russia 2018, Liverpool, Dyche, Euro 2020, Donnarumma, Washington, Calvert-Lewin, Bacca, Svezia, Inghilterra ~ portiere, rigore, sinistro
Kyle Walker: Manchester City, scandalo, Milan, Burnley, Tottenham, Sheffield, Guardiola, Pochettino, Istanbul 2023, Mbappé, Theo Hernández, Conceição, Vinícius, Southgate, Sterling, Kompany, Bale, moglie Annie, Inghilterra ~ terzino, capitano, portiere, velocità
John Stones: Manchester City, Everton, Barnsley, salvataggio sulla linea, Guardiola, Istanbul 2023, Kompany, Moyes, Chelsea, Maguire, Panama, Southgate, Rodri, Martínez, Liverpool, Tunisia, Dias, coscia, Inghilterra ~ infortunio, centrocampo, piedi
Luke Shaw: Manchester United, gol a Wembley, gamba rotta, Mourinho, Southampton, Ferguson, Van Gaal, Eindhoven, Rashford, Kane, Italia, Wembley 2021, Euro 2024, Roberto Carlos, Pochettino, Solskjær, ten Hag, Maguire, Amorim, Inghilterra ~ terzino, sinistro, infortunio
Harry Maguire: Manchester United, testa grande, meme, Leicester City, Mykonos, ottanta milioni, frigorifero, Mourinho, Hull, Sheffield, Solskjær, Russia 2018, ten Hag, Lione, Van Dijk, Southgate, De Gea, Ghana, Svezia, Inghilterra ~ capitano
#fr
Nantes: giallo e verde, Beaujoire, Emiliano Sala, Deschamps, Loira, Coppa 2022, Makélélé, Suaudeau, Denoueix, Kita, Desailly, Karembeu, Ranieri, Kombouaré, Kolo Muani, Halilhodžić, Loko, Pedros, Cardiff, Diego Carlos, scudetto 1995, Juventus, Francia
Bordeaux: Zidane, Gourcuff, V bianca, fallimento, Giresse, Blanc, Lizarazu, Dugarry, Chamakh, Tigana, scudetto 2009, Malcom, Tchouaméni, Milan, Pauleta, Bez, Lopez, Koundé, Jussiê, Ricardo, Papin, Francia ~ blu
Montpellier: Nicollin, Giroud, 2012, La Paillade, arancione, Mediterraneo, Blanc, Mosson, Cabella, Girard, Belhanda, Valderrama, Cantona, Laborde, Der Zakarian, Delort, Hilton, Savanier, Yanga-Mbiwa, Mollo, Courbis, Coppa di Francia 1990, Carotti, Francia
Strasbourg: Meinau, cattedrale, BlueCo, crauti, Wenger, Gress, Rosenior, Leboeuf, Vieira, Laurey, Emegha, Keller, scudetto 1979, Djorkaeff, Sels, Chelsea, Mostovoi, Diallo, Gameiro, Francia ~ blu
Toulouse: rugby, Gignac, Coppa 2023, Ben Yedder, Garonna, Barthez, Capoue, Sissoko, Damien Comolli, RedBird, Montanier, Napoli 1986, Dallinga, Casanova, Martínez Novell, Braithwaite, Cissokho, Sidibé, Liverpool, Aboukhlal, Kombouaré, Francia
Lens: sangue e oro, Varane, 1998, Haise, Les Corons, Openda, Fofana, Gervais Martel, Leclercq, Wembley, Kondogbia, Sikora, Arsenal, Drobjak, Smicer, Warmuz, Khusanov, Will Still, Francia ~ nord
Reims: Kopa, Fontaine, cattedrale, anni Cinquanta, Will Still, biancorosso, Batlles, Ekitike, Balogun, Real Madrid, Diawara, Albert Batteux, Piantoni, Bianchi, Mendy, Parigi 1956, Glasgow 1959, Nakamura, Ito, David Guion, Caillot, Stadio Delaune, Francia
Brest: Bretagna, pirata, pioggia, Ribéry, Champions League 2024, Roy, porto, marina, Ginola, Le Guen, Makélélé, Del Castillo, Mounié, Grougi, Cardona, Le Saint, Lees-Melou, Francis-Le Blé, Der Zakarian, Real Madrid, Roberto Cabañas, Yvinec, Guingamp, Francia
Angers: bianco e nero, Pépé, Loira, Moulin, Raymond Kopa, Boufal, Toko Ekambi, Capelle, Chabane, Coppa di Francia 2017, Ounahi, Dujeux, Aït-Nouri, Mangani, Bamba, Fulgini, Lepaul, Diony, Santamaria, Francia
Auxerre: Guy Roux, Cantona, Borgogna, Cissé, berretto, 1996, bianco e blu, vivaio, Boli, Mexès, Blanc, Martini, Pelissier, Coppa di Francia, Kapo, Fernandez, Diomède, Lamouchi, Sagna, Laslandes, Sinayoko, Borussia Dortmund, Fadiga, Jelen, Francia
Just Fontaine: Svezia 1958, record, Marocco, Reims, scarpe in prestito, anni Cinquanta, Kopa, Marrakech, Nizza, Piantoni, Pelé, Brasile, Paris Saint-Germain, Tolosa, gamba rotta, Germania Ovest, Real Madrid, Mbappé, Casablanca, Messi, Francia ~ allenatore
Raymond Kopa: Real Madrid, Reims, Pallone d'oro 1958, minatore, Polonia, Angers, dribbling, Di Stéfano, Fontaine, Puskás, Svezia 1958, Nœux-les-Mines, Batteux, Piantoni, Gento, Platini, Glasgow, Coppa dei Campioni, dito amputato, Kopaszewski, Pelé, Francia
Éric Cantona|Eric Cantona|Éric Cantona|Eric Cantona: Manchester United, King, cinema, sette, Ferguson, Leeds United, Marsiglia, Beckham, Auxerre, Ken Loach, calcio da spiaggia, Crystal Palace, Giggs, Deschamps, Keane, Bulgaria, Nike, Guy Roux, squalifica, Francia ~ barba
Didier Deschamps: capitano 1998, Juventus, portatore d'acqua, Russia 2018, Marsiglia, denti, Lippi, Zidane, Monaco, Mbappé, Griezmann, Chelsea, Nantes, Bayonne, Benzema, Roma 1996, Serie B, Jacquet, Qatar 2022, Desailly, Euro 2000, Francia ~ allenatore
Laurent Blanc: bacio a Barthez, 1998, golden gol, Inter, Paris Saint-Germain, presidente, Paraguay, Zidane, Montpellier, Napoli, Ibrahimović, Barcellona, Marsiglia, Ferguson, Bordeaux, Croazia, Thiago Silva, Lione, Domenech, Bilić, Cavani, Francia ~ elegante
Fabien Barthez: testa baciata, calvo, 1998, Manchester United, Marsiglia, maniche corte, automobilismo, Blanc, Ronaldo, Ferguson, Zidane, Linda Evangelista, Monaco 1993, Euro 2000, Lavelanet, Le Mans, Di Canio, sputo, Tolosa, Germania 2006, Trezeguet, Francia ~ portiere
Marcel Desailly: Milan, Chelsea, the Rock, Ghana, rosso in finale 1998, Marsiglia, gol in finale, Capello, Maldini, Barcellona, Zola, Nantes, Deschamps, Atene 1994, Zidane, Accra, Vialli, Euro 2000, Monaco 1993, Thuram, Qatar, Francia
Lilian Thuram: doppietta alla Croazia, Juventus, Parma, antirazzismo, figlio Marcus, Guadalupa, occhiali, Cannavaro, Buffon, Barcellona, Lippi, Mondiale 1998, Monaco, Ancelotti, Zidane, Blanc, cuore, Šuker, Fontainebleau, figlio Khéphren, libri, Francia
Bixente Lizarazu: Baschi, surf, Bayern Monaco, 1998, 69, Bordeaux, Mannaudou, Zidane, Kahn, Hitzfeld, Dugarry, Milano 2001, Athletic Bilbao, jujitsu, Élodie Gossuin, Euro 2000, Thuram, Sagnol, L'Équipe, Matthäus, Francia ~ terzino, commentatore
David Trezeguet: golden gol 2000, Juventus, traversa di Berlino, Argentina, Monaco, 17, opportunista, Del Piero, Barthez, Henry, River Plate, Ibrahimović, Toldo, Serie B, Rouen, Lippi, Nedvěd, Berlino 2006, India, Pires, Alicante, Francia
Jean-Pierre Papin: papinade, Marsiglia, Milan, Pallone d'oro 1991, volée, Bayern Monaco, JPP, Tapie, Van Basten, Bari 1991, Waddle, Boli, Bordeaux, Brugge, Boulogne, Berlusconi, Monaco 1993, Cantona, capocannoniere, Capello, Guingamp, Francia
Olivier Giroud: Milan, Arsenal, scorpione, Montpellier, portiere per un giorno, Formula 1, Wenger, Griezmann, Pioli, Chelsea, Leão, Grenoble, Genoa, Henry, Los Angeles, scudetto 2022, Porto 2021, Deschamps, Russia 2018, Lilla, Francia ~ bello
Wissam Ben Yedder: Monaco, futsal, Siviglia, Tolosa, tribunale, Manchester United eliminato, Mbappé, Mourinho, Sampaoli, Sarcelles, Kovač, Montella, Old Trafford, Jovetić, capocannoniere, Tunisia, Deschamps, Minamino, Sefrou, Golovin, Francia ~ piccolo
Alexandre Lacazette: Lione, Arsenal, saluto con Aubameyang, Arabia Saudita, L invertita, rigorista, Benzema, Wenger, Fekir, Emery, Depay, Arteta, Neom, Guadalupa, Tolisso, Parigi 2024, Garcia, Henry, Europa League, Griezmann, Francia ~ capitano
André-Pierre Gignac: Tigres, Messico, Marsiglia, palo in finale 2016, pancia, Tolosa, hamburger, Bielsa, Payet, Deschamps, Euro 2016, Martigues, Monterrey, Tokyo 2020, Portogallo, Mondiale per Club, Lorient, capocannoniere, rom, Bayern Monaco, Valbuena, Francia
Antoine Griezmann: Atlético Madrid, Fortnite, Barcellona, La Decisión, mate, Russia 2018, Simeone, Real Sociedad, Mâcon, Messi, Drake, NBA, Euro 2016, Milano 2016, Giroud, Beckham, Deschamps, Mbappé, Portogallo, Lisbona, Francia ~ capelli lunghi
Hugo Lloris: Tottenham, capitano 2018, Nizza, papera in finale, Los Angeles, Lione, discreto, Pochettino, Kane, Mandžukić, Deschamps, Buffon, Messi, Conte, Mourinho, Madrid 2019, Euro 2016, Martínez, tennis, Vicario, Varane, Francia ~ portiere
Raphaël Varane: Real Madrid, Lens, Manchester United, quattro Champions, ritiro precoce, Como, bacio alla coppa, Mourinho, Sergio Ramos, Ancelotti, Zidane, Fàbregas, Griezmann, Mbappé, Ferguson, Croazia, Cardiff, Lisbona 2014, Deschamps, Kane, Umtiti, Francia
Aurélien Tchouaméni: Real Madrid, Monaco, gol all'Inghilterra, Bordeaux, rigore sbagliato, cento milioni, Rouen, Ancelotti, Kane, Deschamps, Casemiro, Modrić, Kovač, Xabi Alonso, Qatar 2022, Camerun, Martínez, basket, Camavinga, Kroos, Wembley 2024, Francia
Eduardo Camavinga: Real Madrid, Rennes, casa bruciata, Angola, trecce, Ancelotti, Modrić, Tchouaméni, Liverpool, Manchester City, Kroos, Fougères, Qatar 2022, Chelsea, Deschamps, menisco, Vinícius, judo, Parigi 2022, Francia ~ giovane, terzino
Ousmane Dembélé: Paris Saint-Germain, Pallone d'oro 2025, ambidestro, videogiochi, Barcellona, ritardo, Luis Enrique, Borussia Dortmund, Messi, Rennes, Neymar, Tuchel, Monaco 2025, Griezmann, Mbappé, Xavi, Vernon, Kvaratskhelia, Arsenal, sciopero, Francia ~ infortunio
Mike Maignan: Milan, Magic Mike, Lilla, aquila, scudetto 2022, Guyana, lancio lungo, Donnarumma, Pioli, Leão, Udine, Deschamps, Paris Saint-Germain, Galtier, Lloris, Theo Hernández, polpaccio, Allegri, Bologna, razzismo, Ibrahimović, Francia ~ portiere
Jules Koundé: Barcellona, moda, Siviglia, borsetta, gol al Real Madrid, Flick, Bordeaux, Lopetegui, Yamal, Mbappé, Deschamps, Xavi, Europa League, Clásico, Araújo, Qatar 2022, Benin, Chelsea, Landiras, Francia ~ piccolo, terzino
#es
Real Betis: Joaquín, Isco, Villamarín, Denilson, Pellegrini, peluche in campo, Antony, Rafael Gordillo, Lopera, Fekir, Conference League, Alfonso, Coppa del Re, Bellerín, Setién, Cardeñosa, Bravo, Assunção, Quique, Rubén Castro, Fornals, Ruiz de Lopera, Serra Ferrer, Spagna ~ verde
Celta de Vigo: Aspas, celeste, Balaídos, croce, Mostovoi, pesce, Oliveira dos Cen Anos, Karpin, Makélélé, Giráldez, Berizzo, Liverpool, Rafinha, Mazinho, Luis Enrique, Brais Méndez, Bamba, Manchester United, Nolito, Penev, Larsen, Benítez, Coudet, Mallo, Spagna
Espanyol: pappagallo, Barcellona, Jarque, Tamudo, bianco e azzurro, derby, Cornellà, Puado, Pochettino, Raúl de Tomás, De la Peña, Glasgow 2007, Kameni, Zamora, Clemente, Sarrià, Leverkusen, Luis García, Joselu, Chen, Siviglia, Wu Lei, Darder, Joan García, Spagna
Getafe: Bordalás, azzurro, periferia, Coliseum, falli, noia, Torres, Soria, Michel, Laudrup, Bayern Monaco, Mata, Cucurella, Greenwood, Schuster, Messi, Djené, Soldado, Casquero, Madrid, Quique, Arambarri, Maksimović, Güiza, Spagna
Osasuna: El Sadar, Budimir, Navarra, salute, Azpilicueta, Raúl García, Javi Martínez, Arrasate, Patxi Puñal, Aguirre, Webó, Oroz, Coppa del Re, Torró, Muñoz, Nacho Monreal, Kike, Lisci, Spagna ~ rosso
Rayo Vallecano: fulmine, fascia rossa, quartiere operaio, Trejo, piccolo stadio, Falcao, Iraola, Míchel, Paco Jémez, De Tomás, Hugo Sánchez, Conference League, Íñigo Pérez, Bukaneros, Isi, James Rodríguez, Embarba, Bebé, Diego Costa, Ratiu, Polster, De Frutos, Ruiz-Mateos, Spagna ~ bianco
Mallorca: Eto'o, Son Moix, tedeschi, Aguirre, Muriqi, Valerón, Cúper, Lazio, Güiza, Coppa del Re 2003, Luis Aragonés, Laudrup, Birmingham 1999, Asensio, Kang-in Lee, Arrasate, Nash, Larin, Ibagaza, Navarro, Maffeo, Raíllo, Dani García, Spagna
Granada: melagrana, Los Cármenes, biancorosso, Bryan Zaragoza, Europa League, Sierra Nevada, Andalusia, Pozzo, Diego Martínez, Manchester United, Machís, Soldado, Rui Silva, Napoli, Mahrez, Brahimi, Karanka, Uzuni, Odion Ighalo, Yan Eteki, Herrera, Cárdenas, Abel, Siqueira, Spagna
Levante: Valencia, rossoblù, Morales, Keylor Navas, 5-4 al Barcellona, Ciutat de València, Ballesteros, Caicedo, Paco López, Koné, Cruyff, Juanfran, Bardhi, Roger, Barkero, Iborra, Calero, Muñiz, Joaquín Caparrós, José Mari, Martins, Diego Mariño, Spagna
Deportivo La Coruña: Djalminha, Makaay, Bebeto, Galizia, Valerón, rigore di Djukić, Irureta, Milan 4-0, scudetto 2000, Rivaldo, Mauro Silva, Tristán, Lucas Pérez, Fran, Centenariazo, Pandiani, Lendoiro, Molina, Capdevila, Naybet, Monaco 8-3, Spagna
Alavés: Vitoria, finale 2001, Mendizorrotza, Baschi, 5-4 col Liverpool, volpe, Jordi Cruyff, rosa, Dortmund, Javi Moreno, Mané, Contra, Zidane, Theo Hernández, Coppa del Re 2017, Joselu, Luis García, Pellegrino, Coudet, Astudillo, Pacheco, Karmona, Samu, Garitano, Laguardia, Spagna
Girona: Catalogna, Stuani, Míchel, City Group, Montilivi, sorpresa 2024, biancorosso, Dovbyk, Savinho, Aleix García, Artem, Blind, Tsygankov, Guardiola, Yan Couto, Real Madrid, Miguel Gutiérrez, Gazzaniga, Eric García, Krejčí, Portu, Machín, Pere, ter Stegen, Spagna
Raúl: Real Madrid, sette, Schalke 04, dito sulle labbra, capelli ricci, Zidane, Valdano, Morientes, Casillas, Valencia, Parigi 2000, New York, Al-Sadd, Glasgow 2002, Castilla, Capello, Guti, Atlético Madrid, Francia, Spagna ~ capitano
Fernando Hierro: Real Madrid, ferro, gol da difensore, Russia 2018, Málaga, Raúl, Lopetegui, Roberto Carlos, Capello, Bolton, Del Bosque, Clemente, Glasgow 2002, Qatar, Vélez, Valladolid, Figo, Danimarca, Spagna ~ rigore, capitano
Emilio Butragueño: Real Madrid, quattro gol alla Danimarca, Quinta, 1986, Míchel, Hugo Sánchez, Messico, Querétaro, Florentino Pérez, Valdano, Martín Vázquez, Romário, Italia 1990, sette, Raúl, Maradona, Milan, Spagna ~ dirigente
Míchel: Real Madrid, Valderrama, gol fantasma, otto, Getafe, Butragueño, Olympiacos, Marsiglia, Corea, Siviglia, Brasile, Messico 1986, Hugo Sánchez, Milan, Málaga, Italia 1990, figlio Adrián, Martín Vázquez, Celaya, Spagna ~ commentatore, destro
Fernando Morientes: Real Madrid, Monaco, Raúl, Corea 2002, Liverpool, Moro, Zidane, Mourinho, Gelsenkirchen 2004, Valencia, Deschamps, Saragozza, Ronaldo, Al-Ghandour, Parigi 2000, Benítez, Marsiglia, Giuly, Del Bosque, Spagna ~ colpo di testa
David Villa: Valencia, Barcellona, Sudafrica 2010, Asturie, tibia, New York, Messi, Fernando Torres, Wembley 2011, Luis Aragonés, Atlético Madrid, Saragozza, Euro 2008, Pirlo, Kobe, Sporting Gijón, Silva, Guardiola, Vienna 2008, scudetto 2014, Spagna
Fernando Torres: Atlético Madrid, Liverpool, Vienna 2008, Chelsea, lentiggini, Simeone, Gerrard, Monaco 2012, Milan, Lahm, Benítez, Fuenlabrada, Ancelotti, Giappone, David Villa, Sudafrica 2010, cinquanta milioni, Euro 2012, Barcellona, Vidić, Spagna ~ biondo
Álvaro Morata: Juventus, Alice Campello, capitano 2024, fuorigioco, Milan, fischi, Atlético Madrid, Allegri, Conte, Berlino 2015, Simeone, Euro 2024, Croazia, Galatasaray, Real Madrid, Dybala, Como, Pirlo, De la Fuente, Fabregas, depressione, Bayern Monaco, Spagna
Diego Costa: Chelsea, Brasile, rissa, Atlético Madrid, SMS di Conte, placenta, cattivo, Simeone, Mourinho, Lisbona 2014, Sergio Ramos, Lagarto, Hazard, scudetto 2014, Wolverhampton, Portogallo, Russia 2018, Rayo Vallecano, Martin Škrtel, Botafogo, Fàbregas, Spagna
Iago Aspas: Celta de Vigo, Galizia, corner sbagliato, Liverpool, Moaña, lacrime, Russia, Siviglia, Berizzo, Coudet, Barcellona, Suárez, Russia 2018, Rodgers, Trofeo Zarra, Chelsea, Benítez, retrocessione, Luis Enrique, Spagna ~ capitano, bandiera
Fernando Llorente: Athletic Bilbao, Juventus, Re Leone, gol di anca, Tottenham, Bielsa, Conte, Ajax, Napoli, Siviglia, Pochettino, Tévez, Allegri, Udinese, Swansea, Sudafrica 2010, Ancelotti, Pirlo, Madrid 2019, Rioja, Spagna ~ biondo, alto
Rodri: Manchester City, Pallone d'oro 2024, niente social, Istanbul 2023, stampelle, laurea, Guardiola, Villarreal, Vinícius, Haaland, Simeone, Inter, Arsenal, Euro 2024, De Bruyne, Berlino 2024, Busquets, Bernardo Silva, Castellón, Spagna ~ capitano, crociato
Pedri: Barcellona, Canarie, Golden Boy, Iniesta, Tenerife, polpaccio, Las Palmas, Messi, Flick, Gavi, Yamal, Xavi, Koeman, Tokyo 2020, Euro 2024, Kroos, Tegueste, coscia, Euro 2020, Spagna ~ tifoso, giovane
Gavi: Barcellona, scarpe slacciate, Golden Boy, Andalusia, Xavi, Pedri, Flick, Siviglia, Betis, Luis Enrique, Yamal, Los Palacios, Qatar 2022, Ceballos, Costa Rica, Nations League, Clásico, Spagna ~ crociato, ginocchio, giovane, grinta
Lamine Yamal: Barcellona, apparecchio, sedici anni, bagnetto con Messi, Euro 2024, Flick, Messi, Raphinha, Rocafonda, Mbappé, Francia, Marocco, Guinea Equatoriale, Nico Williams, Pallone d'oro sfiorato, Golden Boy, Inter, Xavi, Lewandowski, Spagna ~ sinistro
Nico Williams: Athletic Bilbao, fratello Iñaki, Euro 2024, Ghana, balletto con Yamal, trecce, Valverde, Yamal, Pamplona, Barcellona, Berlino 2024, Coppa del Re, Inghilterra, Osasuna, De la Fuente, Muniain, Bilbao, murales, deserto, Georgia, Spagna ~ velocità
Dani Olmo: Barcellona, RB Lipsia, tesseramento, Dinamo Zagabria, Euro 2024, orologio, Terrassa, Nagelsmann, Flick, Francia, Inghilterra, Kroos, De la Fuente, Croazia, padre, Laporta, Supercoppa, Masia, Rangnick, Bayern Monaco, Berlino 2024, Spagna
Mikel Merino: Arsenal, giro della bandierina, Germania, Real Sociedad, centravanti improvvisato, padre, Arteta, Real Madrid, Stoccarda, Borussia Dortmund, Newcastle, Euro 2024, Osasuna, Pamplona, Coppa del Re, De la Fuente, Havertz, Rice, Zubimendi, Benítez, Spagna ~ colpo di testa
Fabián Ruiz: Napoli, Paris Saint-Germain, Betis, Euro 2024, mamma donna delle pulizie, Ancelotti, Luis Enrique, Vitinha, Gattuso, Spalletti, Monaco 2025, Croazia, Los Palacios, Insigne, Setién, Berlino 2024, Real Madrid, De la Fuente, Mbappé, Spagna ~ alto, sinistro
Unai Simón: Athletic Bilbao, papera con la Croazia, Euro 2024, polso, Baschi, Vitoria, Valverde, Luis Enrique, Kepa, Coppa del Re, De la Fuente, Berlino 2024, Pedri, Marocco, Donnarumma, Murgia, Raya, Tokyo 2020, Bilbao, Svizzera, Spagna ~ portiere, piedi
Dani Carvajal: Real Madrid, prima pietra, sei Champions, gol in finale 2024, Leganés, Zidane, Leverkusen, Di Stéfano, Ancelotti, Borussia Dortmund, Sergio Ramos, Nacho, Euro 2024, Mourinho, Lisbona 2014, Cardiff, Hakimi, Alexander-Arnold, padre poliziotto, Spagna ~ terzino, grinta, crociato
Jordi Alba: Barcellona, Messi, Miami, Euro 2012, Valencia, Guardiola, Busquets, Luis Enrique, Italia, Berlino 2015, Emery, Beckham, Liverpool, Neymar, L'Hospitalet, Suárez, Flick, Xavi, Spagna ~ terzino, ritiro, velocità, piccolo, sinistro
César Azpilicueta: Chelsea, Dave, nome impronunciabile, Baschi, Marsiglia, tutte le coppe, Mourinho, Conte, Monaco 2012, Tuchel, Osasuna, Porto 2021, Simeone, Pamplona, Hazard, Deschamps, Siviglia, Terry, Morata, Benítez, Spagna ~ capitano
Aymeric Laporte: Francia, Manchester City, naturalizzato, Arabia Saudita, Athletic Bilbao, Agen, Guardiola, Deschamps, Kompany, Cristiano Ronaldo, Euro 2024, Rúben Dias, Luis Enrique, Al-Nassr, De la Fuente, Bielsa, Berlino 2024, Valverde, Stones, Bayonne, Spagna ~ sinistro
`,

sports: `
#base
Michael Jordan: Chicago Bulls, lingua fuori, Nike, baseball, The Last Dance, Pippen, Rodman, Phil Jackson, Barcellona 1992, Washington, North Carolina, Chicago, Spike Lee, Utah, febbre, casinò, Netflix, sigaro ~ NBA, golf
Kobe Bryant: Los Angeles Lakers, elicottero, 24, Reggio Emilia, 81 punti, Shaq, figlia, Pistoia, Phil Jackson, Philadelphia, Pau Gasol, Oscar, Italia, tendine, Pechino 2008, padre Joe, Milan, 8, Boston, Michael Jordan ~ NBA
LeBron James: Los Angeles Lakers, Cleveland, Miami Heat, Space Jam, figlio Bronny, talco, 40000 punti, Akron, Wade, Kobe Bryant, Curry, Anthony Davis, Parigi 2024, Liverpool, 23, 2016, Nike, stoppata, vino, Ohio ~ NBA
Shaquille O'Neal: Los Angeles Lakers, tiri liberi, tabellone rotto, Kobe, Orlando Magic, piede 57, Phil Jackson, Miami, Louisiana, poliziotto, DJ, rap, Dwyane Wade, 34, pizza, Atlanta 1996, Icy Hot ~ NBA, televisione, gigante
Tim Duncan: San Antonio Spurs, Isole Vergini, Popovich, tabellone, noioso, Ginóbili, 21, nuoto, Parker, uragano, cinque anelli, Robinson, LeBron James, Wake Forest, Texas, silenzioso, Gregg, Belinelli, Atene 2004, maglia larga, giochi di ruolo ~ NBA
Magic Johnson: Los Angeles Lakers, Showtime, HIV, Bird, 32, assist, Dream Team, Kareem, Pat Riley, Michigan, Barcellona 1992, Lansing, Los Angeles Dodgers, cinema, Jordan, Starbucks, 1980, palleggio, Hollywood, HBO, Pippen ~ NBA, sorriso
Larry Bird: Boston Celtics, uccello, bianco, Indiana, Magic, 33, tiro da tre, Boston, French Lick, Barcellona 1992, schiena, Magic Johnson, Pacers, McHale, 1979, Converse, trash talking, McDonald's, spazzino, Parish ~ NBA, allenatore, baffi
Stephen Curry: Golden State Warriors, tiro da tre, spezia, paradenti, notte notte, 30, San Francisco, riscaldamento, Klay Thompson, Durant, padre Dell, Parigi 2024, LeBron James, Davidson, caviglia, Ayesha, Oakland, Steve Kerr, Draymond Green, Akron, Batum ~ NBA, golf
Kevin Durant: Golden State Warriors, magro, serpente, Brooklyn Nets, 35, Oklahoma City, tiro in sospensione, account falso, Westbrook, Curry, Phoenix, Texas, Parigi 2024, Twitter, Kyrie Irving, tendine, Houston, Seattle, mamma, Paris Saint-Germain, Harden, Washington ~ NBA
Giannis Antetokounmpo: Grecia, Milwaukee Bucks, Greek Freak, Nigeria, venditore ambulante, mani enormi, barzellette, cinquanta punti, Atene, fratelli, Middleton, 34, frullato, Disney, Lillard, passaporto, 2021, tiri liberi, Olimpia, Phoenix, Kobe, eurostep ~ NBA
Nikola Jokić: Serbia, Denver Nuggets, cavalli, Joker, grasso, assist, tre volte MVP, fratelli, Murray, Sombor, 2023, Coca-Cola, Mega Basket, Miami, scelta 41, Dončić, 15, Rio 2016, ippodromo, pallanuoto, passaggio, Parigi 2024 ~ NBA
Luka Dončić: Slovenia, Dallas Mavericks, Los Angeles Lakers, step back, arbitri, Real Madrid, birra, scambio clamoroso, Lubiana, LeBron James, 77, Boston, Irving, Tokyo 2020, padre Saša, Eurolega, mamma modella, dieta, Dragić, Jordan, Nowitzki, triple doppie ~ NBA
James Harden: Houston Rockets, step back, tiri liberi, locali notturni, Philadelphia, 13, Durant, Los Angeles, Oklahoma City, Arizona, Westbrook, Brooklyn, euro-step, MVP 2018, Adidas, vino, Londra 2012, Compton, D'Antoni, Morey ~ NBA, mancino, barba
Ayrton Senna: Brasile, Imola, McLaren, Prost, pioggia, Montecarlo, 1994, Mansell, Interlagos, Honda, Lotus, Tamburello, Hamilton, kart, Donington, Netflix, Suzuka, Xuxa, Berger, Williams, San Paolo, San Marino ~ Formula 1
Alain Prost: Francia, professore, Senna, McLaren, naso, Suzuka, quattro titoli, Renault, Lauda, Ferrari, Mansell, Williams, Honda, Montecarlo, camion, Ligier, pioggia, ciclismo, Le Castellet, 1993, Hill ~ Formula 1
Michael Schumacher: Ferrari, Germania, sette titoli, incidente di sci, Benetton, mento, figlio Mick, rosso, Todt, Barrichello, Häkkinen, Hill, Jordan, Hamilton, Villeneuve, Mercedes, Jerez 1997, Kerpen, kart, Montezemolo, Maranello, Suzuka 2000, Spa, Brawn ~ Formula 1
Niki Lauda: Austria, cappellino rosso, incidente al Nürburgring, Rush, Hunt, Ferrari, orecchio, compagnia aerea, Regazzoni, McLaren, Prost, Mercedes, Hamilton, Fuji, Montezemolo, Brabham, Vienna, pioggia, Enzo Ferrari, reni, trapianto, Daniel Brühl ~ Formula 1
Juan Manuel Fangio: Argentina, cinque titoli, anni Cinquanta, Maserati, rapimento a Cuba, Mercedes, Balcarce, bianco e nero, Ascari, Alfa Romeo, Stirling Moss, Monza, Ferrari, Nürburgring, Le Mans 1955, Schumacher, meccanico, Farina, Hamilton, Fidel Castro, gambe storte, Buenos Aires ~ Formula 1
Nigel Mansell: Williams, Leone, Ferrari, 1992, gomma scoppiata, IndyCar, Senna, Prost, Piquet, Adelaide 1986, Lotus, Imola, Montecarlo 1992, isola di Man, McLaren, svenimento, Honda, Silverstone, Birmingham, Gran Bretagna ~ Formula 1, golf, baffi
Lewis Hamilton: Mercedes, Ferrari, sette titoli, vegano, Roscoe, moda, 44, trecce, Rosberg, Alonso, McLaren, Senna, Schumacher, Silverstone, Verstappen, Brad Pitt, Bottas, Stevenage, Glock, Lauda, Leclerc, Colorado, Nicole Scherzinger, cane, Gran Bretagna ~ Formula 1
Max Verstappen: Olanda, Red Bull, 33, Abu Dhabi 2021, padre Jos, arancione, simulatore, aggressivo, Hamilton, Ricciardo, Horner, Norris, Toro Rosso, Zandvoort, Kelly Piquet, Barcellona 2016, Marko, Belgio, Silverstone, gatto, Masi, Pérez, Nürburgring ~ Formula 1
Sebastian Vettel: Germania, Red Bull, Ferrari, quattro titoli, dito, api, Hockenheim, ecologia, Webber, Leclerc, Alonso, Toro Rosso, Monza 2008, Aston Martin, Räikkönen, Schumacher, Multi 21, Horner, India, Abu Dhabi 2010, pattumiera, Heppenheim ~ Formula 1, bicicletta
Fernando Alonso: Renault, Asturie, 14, Aston Martin, Taylor Swift, Crashgate, magia, quarantenne, Hamilton, Schumacher, Briatore, Ferrari, Le Mans, McLaren, Indianapolis, Vettel, Abu Dhabi 2010, Oviedo, samurai, Dakar, Real Madrid, Massa, Honda, Spagna ~ Formula 1
Kimi Räikkönen: Finlandia, Ice Man, gelato, Ferrari, 2007, vodka, sette, poche parole, McLaren, Massa, Alfa Romeo, rally, Lotus, Vettel, Hamilton, Häkkinen, yacht, Interlagos, Monza, Minttu, hockey, Leclerc, NASCAR, Montecarlo, sonno ~ Formula 1
Jenson Button: Brawn GP, 2009, bottone, McLaren, triathlon, Giappone, pioggia, Hamilton, Barrichello, Ross Brawn, Honda, Canada 2011, papà John, Williams, Budapest 2006, Interlagos, Frome, Alonso, Renault, Le Mans, Sky, Schumacher, Gran Bretagna ~ Formula 1
Nico Rosberg: Germania, Hamilton, Mercedes, 2016, ritiro, padre Keke, YouTube, cappellino in faccia, Schumacher, Lauda, Wolff, Williams, Barcellona 2016, Ibiza, Montecarlo, Abu Dhabi 2016, Finlandia, podcast, investitore, Vivian, kart, Sky, Spa 2014 ~ Formula 1
Charles Leclerc: Monaco, Ferrari, pianoforte, 16, Jules Bianchi, predestinato, gelato, sfortuna, Vettel, Hamilton, Sainz, Monza 2019, Montecarlo, Binotto, Elkann, Spa, fratello Arthur, Alfa Romeo, cane Leo, Vasseur, Bahrein, tuta bianca, Alexandra ~ Formula 1
Lando Norris: McLaren, papaya, videogiochi, milkshake, trofeo rotto, 4, 2025, Piastri, Verstappen, Sainz, Bristol, Monza, Twitch, Belgio, Miami, Quadrant, Abu Dhabi 2025, Max Fewtrell, Brown, pioggia di Sochi, Montecarlo, Ricciardo, Gran Bretagna ~ Formula 1, golf
George Russell: Mercedes, a torso nudo, 63, T-pose, Williams, eliminazione, Hamilton, Wolff, Antonelli, Verstappen, Sakhir 2020, Imola, Bottas, Spa 2024, San Paolo, Norris, King's Lynn, powerpoint, Leclerc, Silverstone, Carmen, Gran Bretagna ~ Formula 1, elegante
Carlos Sainz: Ferrari, Smooth Operator, Williams, padre rally, peperoncino, 55, appendicite, Leclerc, Norris, McLaren, Silverstone 2022, Singapore, Toro Rosso, Verstappen, Real Madrid, Dakar, Renault, Hamilton, Melbourne, Albon, Madrid, Baku, Spagna ~ Formula 1, golf
Daniel Ricciardo: Australia, scarpa di champagne, Red Bull, Monza 2021, tasso, Netflix, cowboy, Verstappen, Vettel, McLaren, Renault, Montecarlo, Perth, Norris, Toro Rosso, vino, calabrese, Gasly, Texas, Singapore, Webber, polso, AlphaTauri ~ Formula 1, sorriso
Felipe Massa: Brasile, Ferrari, 2008, molla in testa, Interlagos, Glock, Williams, lacrime, Schumacher, Alonso, Hamilton, Räikkönen, Sauber, San Paolo, Hockenheim 2010, Rob Smedley, Budapest 2009, Singapore, tribunale, Todt, Barrichello, Formula E ~ Formula 1
Mark Webber: Australia, Red Bull, Vettel, Multi 21, volo a Valencia, canguro, Porsche, Alonso, Piastri, Jaguar, Horner, Minardi, Le Mans, Silverstone, Nürburgring, Montecarlo, Abu Dhabi 2010, Williams, ala anteriore, manager, Queanbeyan, Ricciardo ~ Formula 1, bicicletta
Roger Federer: Svizzera, orologio, venti Slam, Nadal, quattro gemelli, erba, lacrime, Djokovic, Basilea, Mirka, Wawrinka, RF, Sampras, Laver Cup, Dubai, 2009, Uniqlo, Lindt, Barilla, On, raccattapalle, rovescio, Halle, Edberg, Murray ~ tennis, elegante
Rafael Nadal: Maiorca, quattordici, bottigliette, mutande, pirata, Djokovic, Federer, zio Toni, Parigi, Alcaraz, Manacor, piede, Real Madrid, Montecarlo, Málaga, yacht, Kia, ciuffo, granchio, Australia 2022, Pechino 2008, accademia, Spagna ~ tennis, muscoli, mancino
Novak Djokovic: Serbia, vaccino, senza glutine, 24 Slam, erba mangiata, Australia, imitazioni, robot, Nadal, Federer, Belgrado, Ivanišević, Murray, Sinner, Alcaraz, Montecarlo, Parigi 2024, guerra, Jelena, Becker, Kosovo, giudice di linea, polsino, Wimbledon 2019, lupo, Vajda ~ tennis
Andy Murray: Scozia, anca di metallo, mamma Judy, 2012, smorfie, Djokovic, Federer, Lendl, Dunblane, Londra 2012, Rio 2016, fratello Jamie, Hibernian, Mauresmo, del Potro, hotel, Coppa Davis, Nadal, asciugamano, Kim, Gran Bretagna ~ tennis, sir
Pete Sampras: quattordici Slam, Agassi, servizio, erba, vomito, anni Novanta, Federer, Becker, Courier, US Open 2002, Grecia, volée, Chang, Rafter, Washington, Nike, Ivanišević, Gullikson, schiacciata in salto, Bridgette, sudore, Stati Uniti ~ tennis
André Agassi|Andre Agassi|André Agassi|Andre Agassi: Steffi Graf, Open, calvo, Las Vegas, jeans corti, risposta, Sampras, Brooke Shields, Barbra Streisand, Becker, Bollettieri, padre Mike, Iran, Barcellona, Wimbledon 1992, orecchino, Courier, Nike, Atlanta 1996, Parigi 1999, Stati Uniti ~ tennis
Carlos Alcaraz: Murcia, Ferrero, smorzata, Sinner, canotta, Nadal, Djokovic, El Palmar, Real Madrid, Wimbledon, Parigi 2025, US Open 2022, Zverev, Ibiza, Netflix, crampi, capelli rasati, Medvedev, Louis Vuitton, Spagna ~ tennis, golf, tatuaggio, sorriso, numero uno, giovane
Jannik Sinner: carota, Alto Adige, sci, San Candido, clostebol, Australia, Gucci, Alcaraz, Cahill, Vagnozzi, Coppa Davis, Piatti, Montecarlo, Djokovic, Milan, Torino, Wimbledon 2025, Medvedev, Sesto, volpe, Kalinskaya, sciatore, Parigi 2025, Lavazza, Bocelli, cameriera ~ tennis
Daniil Medvedev: Russia, polpo, lontano dalla riga, US Open 2021, scacchi, pubblico, Montecarlo, strano, Djokovic, Sinner, Mosca, Nadal, francese, Lacoste, Australia, Cervara, Rublev, videogiochi, Zverev, racchetta spaccata, Bayern Monaco, Melbourne 2022, pesce, piccione ~ tennis
Alexander Zverev: Germania, zero Slam, diabete, caviglia, doppio fallo, collane, Olimpiadi, Tokyo 2020, Thiem, Nadal, Sinner, fratello Mischa, Amburgo, Djokovic, Parigi 2024, Lendl, Torino, Alcaraz, Montecarlo, Parigi 2022, Adidas ~ tennis, padre, alto
Stefanos Tsitsipas: Grecia, capelli lunghi, filosofo, bagno, Badosa, vlog, rovescio a una mano, Djokovic, Montecarlo, Atene, Parigi 2021, Medvedev, Kyrgios, Australia 2023, mamma russa, telefono, Ivanišević, Philippoussis, surf, fotografia, fascia, Torino, YouTube ~ tennis, padre
Stan Wawrinka: Svizzera, pantaloncini a scacchi, rovescio a una mano, Beckett, Federer, tre Slam, Stan the Man, Djokovic, Parigi 2015, Losanna, Pechino 2008, Nadal, US Open 2016, Coppa Davis, Kyrgios, vino, Norman, Vekić, quarantenne, Australia 2014, contadino ~ tennis, ginocchio, tatuaggio
Juan Martín del Potro: Argentina, polso, dritto, torre di Tandil, US Open 2009, abbracci, Federer, Djokovic, Murray, Londra 2012, Rio 2016, Coppa Davis, Nadal, Indian Wells, Boca Juniors, Cilić, fazzoletto, Franco Davín, Buenos Aires ~ tennis, operazione, addio, ginocchio, gigante
Serena Williams: sorella, 23 Slam, Compton, tutù, gravidanza, Una famiglia vincente, Osaka, Venus, Mouratoglou, Sharapova, Wimbledon, Alexis Ohanian, Will Smith, Indian Wells, Oscar, Beyoncé, Australia 2017, giudice di sedia, Graf, Vogue, Florida, Super Bowl, Raducanu, Stati Uniti ~ tennis, potenza
Venus Williams: sorella, pianeta, Wimbledon, padre Richard, perline, sindrome di Sjögren, Serena, Compton, Hingis, Davenport, Sydney 2000, cinque volte, quarantenne, design, Florida, moda, vegana, Will Smith, Indian Wells, parità dei premi, Sharapova, Berrettini, Stati Uniti ~ tennis, alta
Maria Sharapova: Russia, meldonium, caramelle, bionda, Siberia, Porsche, diciassette anni, Serena Williams, Wimbledon 2004, Florida, Bollettieri, Chernobyl, Parigi 2012, Vujačić, Dimitrov, spalla, Nike, padre Yuri, Sochi, Canon, Henin, modella ~ tennis, squalifica, urlo
Simona Halep: Romania, Costanza, Wimbledon 2019, Parigi 2018, finale persa, gambe, Serena Williams, Cahill, Kerber, Stephens, Ostapenko, Nadia Comăneci, Mouratoglou, Wozniacki, Hagi, Steaua, Melbourne 2018, Bucarest, Ion Țiriac ~ tennis, numero uno, piccola, squalifica
Naomi Osaka: Giappone, cuffie, Haiti, US Open, mascherine, manga, timida, Serena Williams, Tokyo 2020, braciere, New York, Osaka, Louis Vuitton, Melbourne, conferenza stampa, Parigi 2021, Florida, rapper, Kobe Bryant, figlia Shai, Azarenka, Barbie, farfalla ~ tennis
Iga Świątek: Polonia, terra rossa, cappellino, Taylor Swift, psicologa, Parigi, Sabalenka, Varsavia, Wimbledon 2025, Nadal, Gauff, canottiere, Lego, lacrime, pasta con le fragole, melatonina, Roma, US Open 2022, Fissette, Halep, matematica, AC/DC ~ tennis, numero uno, libri
Michael Phelps: 23 ori, squalo, delfino, Pechino 2008, coppettazione, braccia lunghe, 12000 calorie, Baltimora, Atene 2004, Bob Bowman, Spitz, Thorpe, Rio 2016, Lochte, Londra 2012, Čavić, orecchie, pipa, cuffie, Marchand, Subway, depressione, costume intero, Stati Uniti ~ piscina, golf
Katie Ledecky: 1500 metri, bicchiere di latte, Stanford, nove ori, Washington, Londra 2012, Rio 2016, Pellegrini, Phelps, Titmus, Parigi 2024, 800 metri, Florida, cioccolato, quindicenne, Bethesda, hockey, McIntosh, cattolica, Stati Uniti ~ piscina, resistenza, stile libero
Caeleb Dressel: farfalla, bandana, Tokyo 2020, Florida, Phelps, Budapest 2017, Parigi 2024, pausa, Gainesville, sette ori, cento metri, aquila, 49.45, staffetta, Lochte, Meghan, Milák, Stati Uniti ~ piscina, muscoli, velocità, tatuaggio
Adam Peaty: rana, leone, Ballando, Tokyo 2020, Gordon Ramsay, paura dell'acqua, Martinenghi, Parigi 2024, Rio 2016, Uttoxeter, Londra, van der Burgh, Derby, Gloucester, Covid, Holly Ramsay, cento metri, Birmingham, Strictly, Gran Bretagna ~ piscina, record, tatuaggio
Ian Thorpe: Australia, Thorpedo, piede enorme, costume intero, Sydney 2000, coming out, Pellegrini, Phelps, van den Hoogenband, Atene 2004, Milano, Hackett, allergia al cloro, Adidas, Rosolino, gioielli, commentatore, adolescente, Armani, 400 metri, falsa partenza ~ piscina, stile libero
Alexander Popov: Russia, zar, coltellata, 50 metri, Barcellona 1992, anguria, Atlanta 1996, Biondi, Gary Hall, van den Hoogenband, Canberra, Touretski, Magnini, Mosca, Sydney 2000, tecnica, dirigente, Barcellona 2003, bracciata, Volgograd ~ piscina, stile libero
Usain Bolt: Giamaica, fulmine, 9.58, arco, Pechino 2008, crocchette, reggae, Berlino, Gatlin, Londra 2012, Rio 2016, Blake, 19.19, Manchester United, Tyson Gay, scoliosi, Puma, Powell, falsa partenza, Daegu, DJ, Gemelli, patata dolce, calcio, segway ~ atletica
Justin Gatlin: doping, Bolt, Atene 2004, Londra 2017, fischi, cento metri, Greene, Tyson Gay, Usain Bolt, Rio 2016, Pechino 2015, Coleman, quarantenne, Brooklyn, Florida, Pensacola, Stati Uniti ~ atletica, squalifica
Asafa Powell: Giamaica, cento metri, eterno secondo, 9.74, Bolt, Rieti, staffetta, doping, Atene 2005, Gatlin, Londra 2012, Pechino 2008, Lignano, Kingston, pastore, Osaka 2007, Rio 2016, Tyson Gay ~ atletica, muscoli
Marcell Jacobs: Tokyo 2020, cento metri, Desenzano, Texas, Tamberi, salto in lungo, Paolo Camossi, El Paso, Bolt, staffetta, Kerley, Parigi 2024, Florida, Tortu, Sanremo, Roma 2024, Eugene, Nicole, Manerba, 9.80, Coleman, Belgrado ~ atletica, tatuaggio
Carl Lewis: salto in lungo, Los Angeles 1984, Ben Johnson, Pirelli, nove ori, tacchi a spillo, Seul 1988, Mike Powell, Jesse Owens, Houston, Atlanta 1996, inno nazionale, Tokyo 1991, politica, staffetta, Leroy Burrell, Barcellona 1992, vegano, Alabama, 9.86, Bob Beamon, Stati Uniti ~ atletica
Allyson Felix: maternità, Nike, undici medaglie, staffetta, duecento metri, scarpe proprie, Coldwell, Londra 2012, Tokyo 2020, Los Angeles, Rio 2016, Fraser-Pryce, Pechino 2008, figlia Camryn, Bolt, tuffo sul traguardo, Atene 2004, quattrocento metri, prematura, Mondiali, Chicken Legs, Veronica Campbell, Stati Uniti ~ atletica
Simone Biles: ginnastica, trave, twisties, body, capriola, Texas, Netflix, corpo libero, Rio 2016, salto mortale, Tokyo 2020, Parigi 2024, Andrade, collanina con capra, nonni, Zac Efron, Jonathan Owens, Yurchenko, D'Amato, 142 centimetri, Ohio, Football americano, Houston, Stati Uniti ~ piccola
Nadia Comăneci|Nadia Comaneci|Nadia Comăneci|Nadia Comăneci: ginnastica, dieci perfetto, Romania, Montréal 1976, quattordici anni, tabellone, trave, Ceaușescu, fuga, body, parallele, fiocco nei capelli, Károlyi, Mosca 1980, Bart Conner, Oklahoma, sette medaglie, Korbut, Biles, Dracula, 1989, Onești, Madison Square Garden, Los Angeles 1984
Muhammad Ali: farfalla, ape, Vietnam, Kinshasa, Foreman, Parkinson, Cassius Clay, Will Smith, Frazier, Malcolm X, Roma 1960, Liston, Atlanta 1996, bicicletta rubata, Manila, Louisville, Islam, figlia Laila, Superman, Ken Norton, Martin Luther King, poesia, Kentucky, Beatles, Stati Uniti ~ ring
Mike Tyson: orecchio, tigre, tatuaggio in faccia, Holyfield, Una notte da leoni, piccioni, voce, Cus D'Amato, Buster Douglas, Tokyo, Don King, Brooklyn, Jake Paul, Las Vegas, Lennox Lewis, Robin Givens, Broadway, Maori, Trump, videogioco Nintendo, Ali, denti d'oro, Stati Uniti ~ ring
Floyd Mayweather: Money, 50-0, McGregor, soldi, difesa, Las Vegas, imbattuto, Rolex, Pacquiao, Canelo, De La Hoya, Michigan, zio Roger, Ricky Hatton, jet privato, wrestling, Justin Bieber, Logan Paul, contanti, Burger King, cinquanta vittorie, Stati Uniti ~ ring
Manny Pacquiao: Filippine, senatore, otto categorie, cantante, povertà, Mayweather, Marquez, De La Hoya, Freddie Roach, Las Vegas, Hatton, presidente, basket, Barrios, General Santos, Cotto, Bibbia, quarantaseienne, Los Angeles, Morales ~ ring, piccolo, mancino
Tyson Fury: Gypsy King, Wilder, canzone sul ring, Usyk, pancia, Klitschko, Joshua, Ngannou, Las Vegas, Netflix, Riad, Batman, Manchester, irlandese, sette figli, John, Morecambe, Mike Tyson, Paris, Whyte, Gran Bretagna ~ ring, gigante
Anthony Joshua: Londra 2012, Wembley, Nigeria, Ruiz, Klitschko, AJ, Usyk, Fury, Dubois, Ngannou, Watford, Jake Paul, Riad, muratore, New York, Povetkin, oro olimpico, Madison Square Garden, Parker, Hearn, Whyte, Gran Bretagna ~ ring, muscoli
Óscar De La Hoya: Messico, Barcellona 1992, promoter, Los Angeles, Mayweather, sinistro, Pacquiao, Trinidad, Chávez, Hopkins, Canelo, mamma, Las Vegas, cantante, Grammy, Mosley, sei categorie ~ ring, golf, bello
Valentino Rossi: giallo, Yamaha, tasse, Marquez, Ranch, Biaggi, Stoner, Lorenzo, Honda, Ducati, padre Graziano, Laguna Seca, Bagnaia, Sepang 2015, gallina, Welkom, Mugello, Osvaldo, Inter, bambola gonfiabile, Le Mans, Meda, Urbino, rally ~ MotoGP
Marc Márquez: 93, Honda, Ducati, formica, braccio, Rossi, Cervera, gomito, Lorenzo, Pedrosa, Jerez 2020, fratello Álex, Gresini, Sepang 2015, Bagnaia, Austin, Sachsenring, Alzamora, Moto2, Repsol, diplopia, Aragon, Mandalika, bowling, Stoner, Spagna ~ MotoGP
Jorge Lorenzo: Maiorca, martello, lecca-lecca, 99, Yamaha, Ducati, precisione, Rossi, Márquez, Honda, Pedrosa, Valencia 2015, gladiatore, Mugello, Laguna Seca, padre Chicho, Assen 2013, astronauta, Nieto, clavicola, Dovizioso, Lamborghini, Biaggi, Lugano, Spagna ~ MotoGP
Casey Stoner: Australia, Ducati, pesca, 27, Phillip Island, ritiro a ventisette anni, Honda, canguro, Rossi, Laguna Seca, Lorenzo, Bridgestone, Dovizioso, stanchezza, Adriana, Preziosi, 2007, Pedrosa, Southport, intolleranza al lattosio, Simoncelli, elettronica, Jerez 2011, Bagnaia, automobile ~ MotoGP
Giacomo Agostini: quindici titoli, MV Agusta, Mino, anni Settanta, Bergamo, Tourist Trophy, Rossi, Hailwood, Yamaha, Lovere, attore, Pasolini, Daytona, 122 vittorie, conte Agusta, Imola, Assen, Isola di Man, fotoromanzo, Saarinen, Read, Brescia ~ MotoGP, bello
Eddy Merckx: Belgio, cinque Tour, record dell'ora, Molteni, anni Settanta, Savona, Coppi, Gimondi, Pogačar, Milano-Sanremo, Hinault, biciclette, figlio Axel, Tre Cime di Lavaredo, Parigi-Roubaix, De Vlaeminck, Ocaña, Mourenx, cinque Giri, Thévenet, metropolitana, Città del Messico ~ bicicletta
Miguel Indurain: Navarra, cinque Tour, cronometro, polmoni, anni Novanta, 28 battiti, Banesto, Chiappucci, Pantani, Rominger, Delgado, Bugno, Riis, Atlanta 1996, Villava, Hautacam, Echávarri, silenzioso, contadino, Mortirolo, Lussemburgo, Luz Ardiden, fratello Prudencio, Spagna ~ bicicletta, gigante
Marco Pantani: Madonna di Campiglio, 1998, orecchino, Mortirolo, Rimini, Armstrong, Ullrich, Mont Ventoux, Mercatone Uno, Tonkov, Alpe d'Huez, Galibier, Oropa, Les Deux Alpes, Tonina, piadina, Indurain, elefantino, Montecampione, Gimondi, Carrera ~ bicicletta
Alberto Contador: bistecca, doping, Madrid, scatto, Giro d'Italia, Schleck, Armstrong, Nibali, Froome, Astana, Fuente Dé, catena, Angliru, Aru, Colle delle Finestre, Bruyneel, Pinto, Riis, Verbier, Aprica, Eurosport, canarini, Spagna ~ bicicletta
Chris Froome: Kenya, corsa a piedi, Sky, frullatore, quattro Tour, inalatore, Finestre, Wiggins, Nairobi, Nibali, Contador, Mont Ventoux, Quintana, Thomas, Yates, salbutamolo, Brailsford, Michelle, Israele, Jafferau, cavalcavia, corona ovale, Dumoulin, Sudafrica, Gran Bretagna ~ bicicletta
Tadej Pogačar: Slovenia, cannibale moderno, ciuffo, Vingegaard, Emirates, Lombardia, Roglič, Van der Poel, Merckx, Zurigo 2024, Strade Bianche, Planche des Belles Filles, Urška, Fiandre, Oropa, Komenda, Evenepoel, Van Aert, Gianetti, Kigali, Roubaix, Mont Ventoux ~ bicicletta, sorriso, giovane
#it
Ivan Zaytsev: cresta, Spoleto, Russia, Rio 2016, Juantorena, padre Vjačeslav, Civitanova, Perugia, Ashling Sirocchi, Blengini, Modena, Giannelli, Kemerovo, Londra 2012, beach volley, servizio, scarpe, vaccino ~ pallavolo, tatuaggio, opposto
Simone Giannelli: palleggiatore, Bolzano, Trento, Perugia, Polonia 2022, MVP, Juantorena, De Giorgi, Rio 2016, Grbić, Zaytsev, Lorenzetti, Lavia, Champions League 2025, Filippine, Parigi 2024, Semeniuk, Tokyo 2020, Katowice ~ pallavolo, giovane, tennis, capitano
Osmany Juantorena: Cuba, Civitanova, doping, Rio 2016, naturalizzato, Zaytsev, Trento, Lube, Santiago de Cuba, Verona, Blengini, zio Alberto, Champions League, Grbić, Kaziyski, Giannelli, Tokyo 2020, quarantenne, Turchia ~ pallavolo, schiacciatore
Simone Anzani: Como, cuore, Civitanova, muro, Mondiale 2022, Lube, Modena, De Giorgi, Katowice, Giannelli, Perugia, Verona, Lavia, Juantorena, Tokyo 2020, Romanò, Europeo 2021, fast, Russo ~ pallavolo, operazione, alto, centrale
Alessandro Michieletto: Trento, padre Riccardo, Desenzano, De Giorgi, Lavia, Lorenzetti, Giannelli, sorelle, Katowice, Filippine, MVP, Parigi 2024, Champions League, Tokyo 2020, Europeo 2021, 211 centimetri ~ pallavolo, ginocchio, alto, schiacciatore, giovane, mancino
Daniele Lavia: Calabria, Trento, Mondiale 2022, Cariati, dito, Europeo 2021, Michieletto, De Giorgi, Ravenna, Modena, Giannelli, Katowice, Parigi 2024, Lorenzetti, segheria, Champions League, Rossano, Europeo 2023, Romanò, Tokyo 2020, ricezione ~ pallavolo, schiacciatore
Andrea Lucchetta: capelli dritti, Rai, Treviso, commentatore, Mondiale 1990, Spike Team, Velasco, Modena, Zorzi, Bernardi, Rio de Janeiro, cartone animato, Cantagalli, Gardini, monster block, Seul 1988, sigla, Colantoni, Giani, 1989 ~ pallavolo, centrale
Andrea Giani: Modena, Napoli, tre Mondiali, Francia, generazione di fenomeni, Velasco, Parma, Zorzi, Lucchetta, Slovenia, Parigi 2024, Germania, padre canottiere, Atlanta 1996, Atene 2004, 474 presenze, Ngapeth, Bernardi, Montali, Papi, Sabaudia ~ pallavolo, allenatore
Lorenzo Bernardi: Mister Secolo, Treviso, Trento, ultimo punto, generazione di fenomeni, 1994, Velasco, Giani, Perugia, Atlanta 1996, Zorzi, Lucchetta, Turchia, Zaytsev, Novara, Rio de Janeiro, Olanda, Papi, Modena ~ pallavolo, allenatore
Samuele Papi: Treviso, quattro medaglie olimpiche, Ancona, Piacenza, Velasco, longevità, ricezione, Falconara, Bernardi, Giani, Atlanta 1996, Londra 2012, Fei, Montali, Sydney 2000, Atene 2004, quarantenne, Trento, Zlatanov, Olanda, Tokyo 1998, Cisolla ~ pallavolo
Julio Velasco: Argentina, occhi della tigre, Parigi 2024, filosofia, alibi, Egonu, Lucchetta, Modena, Inter, Olimpiadi, Zorzi, La Plata, Iran, Lazio, Rio de Janeiro, Bernardini, Atlanta 1996, Giani, Danesi, Jesi, Busto Arsizio ~ pallavolo, baffi, allenatore
Paola Egonu: Cittadella, Sanremo, Nigeria, razzismo, Parigi 2024, Conegliano, Velasco, Fefè De Gennaro, Amadeus, Istanbul, Milano, Novara, Sylla, Antropova, Giorgia, Orro, murales, Tokyo 2020, portabandiera, Armani, Vakıfbank, Bangkok, passaporto ~ pallavolo, opposto
Miriam Sylla: Palermo, Costa d'Avorio, Conegliano, Parigi 2024, schiacciatrice, Egonu, Bergamo, Milano, Monza, Velasco, Tokyo 2020, Danesi, Mazzanti, De Gennaro, Galatasaray, Lecco, Europeo 2021, nonna, Bangkok 2025 ~ pallavolo, grinta, capitana
Alessia Orro: palleggiatrice, Sardegna, Monza, Parigi 2024, MVP, Oristano, Velasco, Egonu, Milano, Busto Arsizio, Narbolia, Istanbul, Bangkok, Cambi, De Gennaro, Fenerbahçe, Sylla, Danesi, Rio 2016, Club Italia, Antropova ~ pallavolo
Anna Danesi: Brescia, muro, Parigi 2024, Monza, Novara, Velasco, Egonu, Milano, Orro, Fahr, Conegliano, Roncadelle, Bangkok, Sylla, De Gennaro, fast, Tokyo 2020, Mazzanti, Europeo 2021, Lubian ~ pallavolo, capitana, centrale
Monica De Gennaro: libero, Conegliano, Sorrento, ricezione, Parigi 2024, Velasco, Egonu, Santarelli, Vicenza, Pesaro, Tokyo 2020, marito allenatore, Bangkok, Wolosz, Rio 2016, ritiro dalla nazionale, Mazzanti, Haak, Sant'Agnello ~ pallavolo, piccola
Alberto Tomba: Bologna, Sanremo, Alex l'ariete, Calgary 1988, donne, carabiniere, pasta, Lillehammer 1994, Albertville, Girardelli, Compagnoni, Ferrari, Castel de' Britti, Martina Colombari, Sierra Nevada, Thoeni, Katarina Witt, Sestriere, tedoforo, Accola, Michelle Hunziker, Cortina, 1995 ~ neve
Sofia Goggia: Bergamo, discesa libera, oro 2018, coraggio, cadute, Vonn, Brignone, Shiffrin, PyeongChang, Pechino 2022, Belle, Cortina, tibia, Milano-Cortina, Atomic, Bassino, crociato, Atalanta, Lake Louise, latino, Ponte di Legno ~ neve, ginocchio
Deborah Compagnoni: Santa Caterina Valfurva, tre ori, Benetton, Lillehammer, Tomba, Albertville, Nagano, Sestriere, Alessandro Benetton, Valtellina, Lillehammer 1994, slalom, Treviso, Sierra Nevada, tedofora, Wiberg, Seizinger, albergo, tre figli, Goggia ~ neve, urlo, gigante, ginocchio
Federica Brignone: tigre sul casco, Valle d'Aosta, mamma Ninna, Coppa del Mondo, oceano, gamba rotta, 2025, Goggia, Shiffrin, Milano-Cortina, La Salle, Pechino 2022, fratello Davide, Bassino, Milano, plastica, Gut-Behrami, Courmayeur, Saalbach, Alpe Lusia, PyeongChang, Sofia, Compagnoni ~ neve
Federica Pellegrini: duecento stile libero, Magnini, fenice, Italia's Got Talent, Giunta, Spinea, Castagnetti, Manaudou, Atene 2004, Pechino 2008, Roma 2009, Ledecky, Verona, Ballando con le stelle, Tokyo 2020, Lucas, Mirano, tacchi, portabandiera, Luca Marin, Matilde, Budapest 2017 ~ piscina
Gregorio Paltrinieri: Carpi, 1500 metri, mononucleosi, mare aperto, Rio 2016, Fiamingo, Detti, Morini, Ostia, Wellbrock, Parigi 2024, Tokyo 2020, Senna, Australia, 800 metri, Acerenza, Sun Yang, Romanchuk, Kazan, terremoto, portabandiera ~ piscina, libri, resistenza
Tania Cagnotto: tuffi, trampolino, Bolzano, padre Giorgio, Dallapé, Rio 2016, costume, acqua, sincronizzato, bionda, Klaus Dibiasi, Londra 2012, mamma Carmen, Stefano Parolin, Barcellona 2013, Kazan 2015, tre metri, Batki, Cina, bronzo, Heymans, centesimi, Maya ~ piscina
Massimiliano Rosolino: Napoli, Sydney 2000, Natalia Titova, Ballando con le stelle, misti, Australia, Thorpe, Fioravanti, Magnini, Brembilla, L'isola dei famosi, Pechino 2008, Atene 2004, mamma australiana, Phelps, 200 misti, Fukuoka 2001, linea verde, Sofia, Posillipo ~ piscina, sorriso
Filippo Magnini: Pesaro, cento stile libero, Pellegrini, Montréal 2005, doping, reality, Melbourne 2007, Rosolino, Giorgia Palmas, Popov, Atene 2004, Pechino 2008, L'isola dei famosi, Brembilla, Vismara, Roma 2009, Torino, staffetta, van den Hoogenband ~ piscina
Gianmarco Tamberi: salto in alto, mezza barba, Tokyo 2020, Barshim, gesso, Ancona, calcoli renali, fede nuziale, Jacobs, Mattarella, Parigi 2024, Roma 2024, basket, padre Marco, Rio 2016, Montecarlo, Chiara, Budapest 2023, Harlem, batteria, portabandiera, molle nelle scarpe, Sinner, Fassinotti, Offagna, caviglia ~ atletica
Pietro Mennea: Barletta, Mosca 1980, duecento metri, Città del Messico, quattro lauree, Vittori, Formia, Borzov, Wells, avvocato, deputato, Monaco 1972, Puglia, Michael Johnson, Milano, Riccardi, Universiadi, Sara Simeoni ~ atletica
Valentina Vezzali: scherma, fioretto, Jesi, maschera, sei ori, politica, spada, pedana, porta a porta, Londra 2012, Trillini, Di Francisca, Atene 2004, Berlusconi, Pechino 2008, Sydney 2000, polizia, Nam Hyun-hee, portabandiera, Triccoli, sottosegretaria, Granbassi, figlio Pietro, minuscola, Atlanta 1996 ~ urlo
Sara Simeoni: salto in alto, 2.01, Mosca 1980, Verona, Azzaro, Rai, anni Settanta, Ackermann, Mennea, Brescia, Montréal 1976, Los Angeles 1984, Rivoli Veronese, Tamberi, ballerina, insegnante, Praga 1978, Monaco 1972, portabandiera, bionda, Formia, Il circolo degli anelli ~ atletica
Matteo Berrettini: Roma, servizio, martello, finale di Wimbledon, addominali, Melissa Satta, Djokovic, Queen's, fratello Jacopo, Sinner, Ajla Tomljanović, Coppa Davis, Boss, Málaga 2024, polso, Santopadre, Florida, Stoccarda, Wimbledon 2021, Netflix, piede, Federer ~ tennis, infortunio
Adriano Panatta: 1976, Cile, magliette rosse, Coppa Davis, Roma, veronica, La profezia dell'armadillo, Bertolucci, Pietrangeli, Borg, Barazzutti, Pinochet, Parigi, Vilas, Loredana Bertè, motonautica, Zugarelli, padre custode, Treviso, Solomon, Santiago del Cile ~ tennis
Lorenzo Musetti: Carrara, rovescio a una mano, bronzo a Parigi, papà giovane, ciuffo, Sinner, Djokovic, Alcaraz, Tartarini, La Spezia, Montecarlo, Bottega Veneta, Parigi 2024, Veronica, Wimbledon 2024, figlio Ludovico, Auger-Aliassime, Fritz, crampi, marmo, Atene ~ tennis, talento, tatuaggio
Sara Errani: Vinci, doppio, tortellini, battuta da sotto, Paolini, oro a Parigi, Sharapova, Parigi 2012, Bologna, Pennetta, US Open 2024, Vavassori, Roma, Massa Lombarda, Valencia, Billie Jean King Cup, Schiavone, David Ferrer, Golden Slam ~ tennis, piccola
Francesco Moser: Trentino, record dell'ora, Saronni, vino, Città del Messico, Ignazio, 1984, Merckx, Fignon, Parigi-Roubaix, Palù di Giovo, Gimondi, Verona, San Cristóbal, ruote lenticolari, Hinault, fratelli, Milano-Sanremo, elicottero, 51.6 ~ bicicletta
Fausto Coppi: Bartali, malaria, Castellania, naso, cinque Giri, Merckx, Cuneo-Pinerolo, borraccia, fratello Serse, Tour 1949, Alto Volta, Novi Ligure, Stelvio, Cavanna, garzone, Bianchi, Magni, Vigorelli, Tortona, prigioniero ~ bicicletta
Gino Bartali: Coppi, ebrei salvati, tutto sbagliato, Toscana, Togliatti, naso triste, Tour 1948, Firenze, Giusto tra le Nazioni, Assisi, Magni, Ponte a Ema, borraccia, Tour 1938, Paolo Conte, De Gasperi, papa Pio XII, canna della bicicletta, cattolico, fratello Giulio, Bobet ~ bicicletta
Vincenzo Nibali: Messina, Milano-Sanremo, Tour 2014, discesa, Astana, tutti e tre i Giri, Contador, Froome, Aru, Rio 2016, Lombardia, pavé, Sagan, Toscana, Slongo, Risoul, Val Martello, Tre Cime di Lavaredo, Pinot, Uran, Pantani, Lugano, La Vuelta 2010 ~ bicicletta
#en
Tim Henman: Henman Hill, quattro semifinali, bravo ragazzo, anni Novanta, serve and volley, Sampras, eterno perdente, Murray, Ivanišević, Federer, pioggia, Oxford, BBC, Atlanta 1996, Agassi, Rusedski, Raducanu, cardigan, squalifica 1995, Parigi 2004, pallina, dirigente, Gran Bretagna ~ tennis, golf
Emma Raducanu: US Open 2021, qualificazioni, Romania, Cina, diciotto anni, Dior, allenatori cambiati, Alcaraz, Fernandez, Toronto, Osaka, Wimbledon, Porsche, Tiffany, Bucarest, Evian, Świątek, matematica, Bromley, Murray, polso, motocross, Vodafone, Gran Bretagna ~ tennis
Virginia Wade: 1977, regina Elisabetta, giubileo, cardigan rosa, tre Slam, ultima inglese, BBC, Betty Stöve, Billie Jean King, US Open 1968, Durban, Konta, Raducanu, Navrátilová, Bournemouth, Wimbledon, Australia 1972, trentunenne, commentatrice, Evert, Sussex, matematica, Gran Bretagna ~ tennis
Mo Farah: Mobot, Somalia, diecimila metri, Londra 2012, falso nome, maratona, Rio 2016, Bekele, Arsenal, Salazar, Etiopia, Gebrselassie, cinquemila metri, Mogadiscio, caduta, Oregon, fratello gemello, Bolt, Super Saturday, Chicago, Quorn, I'm a Celebrity, Gran Bretagna ~ atletica, sir
Jessica Ennis-Hill: eptathlon, Londra 2012, Sheffield, Super Saturday, ostacoli, addominali, mamma, Johnson-Thompson, Rio 2016, Farah, giavellotto, Berlino 2009, Nafissatou Thiam, Chernova, bassa, copertina, Sheffield United, Pechino 2008, 800 metri, Rutherford, caviglia, lentiggini, app, Gran Bretagna ~ atletica
Daley Thompson: decathlon, Los Angeles 1984, fischiettare, Lucozade, Mosca 1980, Hingsen, Seul 1988, Coe, maglietta, Nigeria, Adidas, Crystal Palace, giavellotto, principessa Anna, Notting Hill, salto con l'asta, Stevenage, Carl Lewis, videogioco, Ovett, Montréal 1976, Gran Bretagna ~ atletica, baffi
Sebastian Coe: 1500 metri, Ovett, lord, Londra 2012, politica, presidente, Mosca 1980, Los Angeles 1984, Cram, 800 metri, World Athletics, Sheffield, padre Peter, Thatcher, Chelsea, Firenze 1981, Blair, Momenti di gloria, Bach, Loughborough, Beckham, Semenya, CIO, Gran Bretagna ~ atletica
Linford Christie: cento metri, Barcellona 1992, Giamaica, lunchbox, doping, falsa partenza, Gladiators, Carl Lewis, Atlanta 1996, Jackson, Ben Johnson, Puma, Stoccarda 1993, Gunnell, Burrell, Seul 1988, trentaduenne, nandrolone, Bailey, John Regis, Shepherd's Bush, Gran Bretagna ~ atletica, allenatore
Chris Hoy: pista, sei ori, cosce, Scozia, velodromo, keirin, Pendleton, Pechino 2008, Edimburgo, Londra 2012, Kenny, E.T., Atene 2004, BMX, Le Mans, Glasgow, lacrime, Brailsford, cereali, portabandiera, chilometro, libri per bambini, Gran Bretagna ~ bicicletta, sir
Bradley Wiggins: basette, 2012, mod, Sky, cronometro, trono, Froome, Londra 2012, Cavendish, Gand, padre australiano, Paul Weller, record dell'ora, Parigi, Nibali, canottaggio, Hampton Court, vespa, Brailsford, chitarra, Rio 2016, Gran Bretagna ~ bicicletta
Mark Cavendish: volata, 35 tappe, isola di Man, Merckx, missile, caduta, maglia verde, Wiggins, Greipel, Champs-Élysées, Petacchi, Astana, Milano-Sanremo, Copenaghen, Kittel, Sagan, Lefevere, Peta, Rolex, banca, Saint-Vulbas, ballerino, Mondiale 2011, Gran Bretagna ~ bicicletta, sir
Geraint Thomas: Galles, Tour 2018, Sky, cadute, podcast, G, trofeo rubato, Froome, Cardiff, Pechino 2008, Bernal, Roglič, Giro 2023, Alpe d'Huez, bacino, Whitchurch, Pogačar, pista, Dumoulin, borraccia, Etna, Bale, Londra 2012, milza, Gran Bretagna ~ bicicletta, rugby
Tom Daley: uncinetto, Tokyo 2020, piattaforma, costume, Dustin Lance Black, Plymouth, trampolino, sincronizzato, cardigan, Matty Lee, Rio 2016, Londra 2012, Parigi 2024, padre Rob, quattordicenne, Pechino 2008, YouTube, coming out, Cina, Goodfellow, sceneggiatore, portabandiera, Commonwealth, Gran Bretagna ~ piscina
Rebecca Adlington: Pechino 2008, 800 metri, Mansfield, scarpe, naso, BBC, giungla, Ledecky, Londra 2012, Pellegrini, Jackson, Louboutin, Roma 2009, Phelps, 400 metri, Janet Evans, Nottingham, Bill Furniss, dorso, commentatrice, Barcellona 2013, Gran Bretagna ~ piscina
Duncan Goodhew: calvo, Mosca 1980, rana, dislessia, accappatoio, cento metri, bambino, Wilkie, Coe, Miskarov, albero, Londra, beneficenza, boicottaggio, Ohio, bob, vestaglia, Carolina del Nord, Thatcher, conferenziere, Millfield, Ovett, McDonald's, Gran Bretagna ~ piscina
Lennox Lewis: Canada, Tyson, scacchi, massimi, trecce, Holyfield, leone, Klitschko, Seul 1988, Rahman, Riddick Bowe, Ocean's Eleven, Don King, Giamaica, McCall, Las Vegas, Bruno, Emanuel Steward, Memphis, mamma Violet, West Ham, Ontario, Madison Square Garden, Gran Bretagna ~ ring
Ricky Hatton: Manchester City, birra, Pacquiao, Blue Moon, Mayweather, operaio, Tszyu, Las Vegas, Oasis, De La Hoya, Castillo, freccette, Mancunian, Guinness, Hyde, fish and chips, Senchenko, Maradona, Fury, Gran Bretagna ~ ring
Naseem Hamed: Prince, Yemen, leopardato, capriola sulle corde, Sheffield, Barrera, tappeto volante, Brendan Ingle, New York, Kevin Kelley, Adidas, Pulp, Galles, McCullough, Pierce Brosnan, 1995, Las Vegas, guerriero, Thriller, piuma, Sanchez, Steve Robinson, Islam, Gran Bretagna ~ ring
Ronnie O'Sullivan: biliardo, snooker, Rocket, sette titoli, 147, corsa, ambidestro, bacchetta magica, Hendry, Selby, Trump, Essex, cucina, Hirst, Hong Kong, Milliband, Higgins, romanzi, 1997, Crucible, Williams, Arsenal, quarantenne, Gran Bretagna ~ pub
Phil Taylor: freccette, sedici titoli, Stoke-on-Trent, 180, bersaglio, triplo venti, van Gerwen, Bristow, Barneveld, Alexandra Palace, birra, Blackpool, Priestley, ceramica, Littler, Robbie Williams, Sid Waddell, nove frecce, Port Vale, Circus Tavern, Gran Bretagna ~ pub, tatuaggio
Steve Davis: biliardo, snooker, anni Ottanta, noioso, 1985, ultima nera, sei titoli, DJ techno, Taylor, Hendry, Hearn, Plumstead, rosso di capelli, Hurricane Higgins, Crucible, Chas & Dave, scacchi, Glastonbury, White, Spitting Image, BBC, poker, soul, Gran Bretagna ~ pub
Stephen Hendry: biliardo, snooker, Scozia, sette titoli, anni Novanta, 147, White, O'Sullivan, Davis, Edimburgo, Crucible, Doherty, Taylor, yips, Cina, Maguire, Cue Tips, freddo, Higgins, 1990, gomito, Il cantante mascherato, stecca rotta, Gran Bretagna ~ pub, giovane
Ben Stokes: Headingley, Mondiale 2019, Nuova Zelanda, rissa a Bristol, rosso di capelli, Root, Leach, Lord's, Christchurch, McCullum, padre Ged, Durham, India, Ashes, Buttler, Archer, Pakistan, Broad, Calcutta, Amazon, Gran Bretagna ~ cricket, ginocchio, capitano, tatuaggio
Joe Root: Yorkshire, radice, 13000 punti, viso da bambino, Sheffield, Lord's, Stokes, Tendulkar, Ashes, ukulele, fratello Billy, Boycott, Kohli, Warner, Brisbane, Vaughan, India, McCullum, Cook, Sheffield Collegiate, Anderson, Pakistan, reverse scoop, Gran Bretagna ~ cricket, capitano
Ian Botham: 1981, Headingley, beneficenza, vino, lord, Willis, Viv Richards, Durham, Gower, elefante, Scunthorpe, Somerset, Shredded Wheat, Boycott, Nuova Zelanda, Ashes, Land's End, Lillee, Brexit, Perth, Gran Bretagna ~ cricket, baffi
Andrew Flintoff: Ashes 2005, Top Gear, pedalò, incidente, Lancashire, Pietersen, Brett Lee, Preston, Ponting, wrestling, Warne, Lord's, pugilato, Downing Street, Saint Lucia, Vaughan, Durham, Elvis, giovani di Preston, James Corden, Gran Bretagna ~ cricket
Alastair Cook: Chef, pecore, 12000 punti, fattoria, coro, Essex, Root, Ashes, Anderson, Pietersen, Bedford, cervo, Strauss, St Paul's Cathedral, Nagpur, Brisbane, Oval, India, trattore, Gooch, clarinetto, Broad, Bedfordshire, Gran Bretagna ~ cricket, capitano
Jonny Wilkinson: calcio di drop, Mondiale 2003, mani giunte, Tolone, sinistro, Newcastle, perfezionista, Johnson, Sydney, Australia, Dallaglio, spalla, Parigi 2007, chitarra, Woodward, Carter, meditazione, kombucha, O'Gara, Robinson, Lomu, Heineken Cup, Gran Bretagna ~ rugby
Martin Johnson: capitano 2003, Leicester, sopracciglia, tappeto rosso di Dublino, seconda linea, Wilkinson, Dallaglio, Woodward, Sydney, Nuova Zelanda, Sudafrica 1997, sci di fondo, tunnel, Tindall, Football americano, Market Harborough, Mary McAleese, Solihull, Lions, O'Driscoll, banca, San Francisco 49ers, Gran Bretagna ~ rugby, allenatore, gigante
Owen Farrell: Saracens, calci, padre Andy, placcaggio alto, sorriso alla Haka, Parigi, Ford, Itoje, Eddie Jones, Smith, Wigan, Yokohama 2019, Racing 92, Lions, rugby a 13, Sexton, Wilkinson, Galles, Nuova Zelanda, Twickenham, Gran Bretagna ~ rugby, capitano
Lawrence Dallaglio: Wasps, Mondiale 2003, origini italiane, inno, numero otto, mento, beneficenza, Wilkinson, Johnson, Woodward, Sydney, Hill, Back, Ampleforth, Sting, Barnes, caviglia, Lions, Galles 1999, ciclismo, pizza, Parigi 2007, Gran Bretagna ~ rugby
#fr
Earvin Ngapeth: Modena, rap, Tokyo 2020, genio, padre Éric, colpi spettacolari, Grebennikov, Parigi 2024, Giani, Tours, Kazan, Rio 2016, Tillie, Poitiers, Milano, Zaytsev, Bruno, Cuneo, Russia, Turchia, ritardo, Francia ~ pallavolo, tatuaggio, schiacciatore
Benjamin Toniutti: palleggiatore, Mulhouse, Polonia, Tokyo 2020, regia, Tillie, Ngapeth, Parigi 2024, Giani, Friedrichshafen, Jastrzębie, Ravenna, Brizard, Varsavia, Le Goff, Alsazia, Zaksa, Brasile, Rio 2016, Europeo 2015, Francia ~ pallavolo, piccolo, capitano
Antoine Brizard: palleggiatore, Piacenza, Parigi 2024, Poitiers, giornalista, finta, Tokyo 2020, Toniutti, Giani, Ngapeth, Varsavia, San Pietroburgo, Polonia, Le Goff, Parigi, Clévenot, ace, Patry, Heynen, Simon, Francia ~ pallavolo, barba
Trévor Clévenot: Piacenza, Polonia, Tokyo 2020, Parigi 2024, ricezione, Royan, Ngapeth, Giani, Tolosa, Milano, Jastrzębie, Toniutti, Brizard, Le Goff, Tillie, Varsavia, Rio 2016, Zawiercie, muro, Patry, Louati, Francia ~ pallavolo, barba, schiacciatore
Jean Patry: Milano, Montpellier, Parigi 2024, Tokyo 2020, Giani, Ngapeth, Latina, Cisterna, Jastrzębie, Brizard, Toniutti, Boyer, Tillie, Turchia, Chinenyeze, ace, padre Christophe, Europeo, Le Goff, Polonia, Francia ~ pallavolo, padre, mancino, opposto
Nicolas Le Goff: muro, Montpellier, Berlino, Parigi 2024, Tokyo 2020, Ngapeth, Toniutti, Giani, Tillie, Chinenyeze, Istres, San Pietroburgo, Europeo 2015, Parigi, Turchia, fast, Brizard, Patry, Rio 2016, Tolone, Francia ~ pallavolo, alto, centrale
Teddy Riner: Guadalupa, Parigi 2024, mongolfiera, imbattuto, dieci anni, Paris Saint-Germain, Douillet, Pérec, braciere, Tashkent, Rio 2016, Tokyo 2020, Londra 2012, Marocco, Shinohara, cinque ori, Pointe-à-Pitre, Tušišvili, statuetta, Lego, dieta, Krpálek, Djokovic, cioccolato, Francia ~ judo, gigante
David Douillet: Atlanta 1996, Sydney 2000, ministro, Chirac, monetine gialle, incidente in moto, Riner, Shinohara, Bernadette, Rouen, Barcellona 1992, Neufchâtel-en-Bray, deputato, Canal+, rally, Parigi 1997, Sarkozy, marionetta, Normandia, Chiba 1995, Thierry Rey, Francia ~ judo, gigante
Clarisse Agbegnenou: portabandiera, Tokyo 2020, Togo, prematura, sei Mondiali, mamma, Rennes, Riner, Trstenjak, Rio 2016, Parigi 2024, figlia Athéna, allattamento, Londra, Budapest 2021, 63 chili, Doha 2023, gendarmeria, Samir Ait Saïd, Adidas, Asnières, Francia ~ judo
Lucie Décosse: Guyana, Londra 2012, settanta chili, tre Mondiali, Pechino 2008, discreta, allenatrice, Agbegnenou, Riner, Ueno, Cayenne, Thiele, Parigi 2011, Il Cairo 2005, Tokyo 2010, Atene 2004, bronzo, Sainte-Geneviève-des-Bois, uchi-mata, INSEP, 63 chili, Francia ~ judo
Tony Parker: San Antonio Spurs, Eva Longoria, rap, Villeurbanne, nove, Belgio, Duncan, Popovich, LeBron James, Charlotte, Ginóbili, MVP 2007, penetrazione, Batum, Diaw, Bruges, Desperate Housewives, cavalli, sci, INSEP, occhio, Drake, Francia ~ NBA, padre, velocità
Boris Diaw: San Antonio Spurs, barca a vela, caffè, Phoenix, pancia, fotografia, Parker, Popovich, 2014, Nash, D'Antoni, Pau, Cormeilles-en-Parisis, mamma cestista, LeBron James, macchina da caffè, Batum, safari, Senegal, Atlanta, Belinelli, espresso, Francia ~ NBA, capitano
Rudy Gobert: Utah Jazz, Covid, stoppata, Minnesota, Saint-Quentin, difensore, microfoni, Mitchell, Wembanyama, Edwards, Parigi 2024, Batum, pugilato, Cholet, Green, Tokyo 2020, New York, mamma parrucchiera, Miglior difensore, 27, buio, Jokić, Towns, Francia ~ NBA
Victor Wembanyama: San Antonio Spurs, alieno, 2.24, Star Wars, scacchi, Le Chesnay, tiro da tre, Parker, Popovich, Curry, Parigi 2024, Gobert, Levallois, Lego, New York, Shaolin, disegno, LeBron James, Britney Spears, Chris Paul, stoppata, Francia ~ NBA
Nicolas Batum: Normandia, Los Angeles Clippers, Portland, stoppata alla Slovenia, Lisieux, tiro da tre, pugno a Navarro, Parker, Diaw, Tokyo 2020, Parigi 2024, Curry, Le Mans, Charlotte, Lillard, padre camerunese, Wembanyama, Dončić, Leonard, Villeurbanne, Londra 2012, Philadelphia, difensore, Francia ~ NBA
Renaud Lavillenie: salto con l'asta, 6.16, Donetsk, fischi a Rio, Bubka, Londra 2012, Clermont-Ferrand, Duplantis, Thiago Braz, Rio 2016, fratello Valentin, moto, Pechino 2008, Mondo, Zurigo, Cognac, 24 ore di Le Mans, tendine, caviglia, Bercy, equitazione, Galfione, Francia ~ atletica
Marie-José Pérec: gazzella, quattrocento metri, Atlanta 1996, Guadalupa, fuga da Sydney, braciere di Parigi, tre ori, Freeman, Riner, Barcellona 1992, Sydney 2000, duecento metri, valigia, John Smith, Wolfgang Meier, Basse-Terre, Los Angeles, Michael Johnson, modella, Tokyo 1991, Reebok, Francia ~ atletica
Christine Arron: cento metri, 10.73, Guadalupa, Budapest 1998, staffetta, Parigi 2003, ultima frazione, Marion Jones, Pérec, Atene 2004, Sydney 2000, Hurtis, Les Abymes, Osaka 2007, Helsinki 2005, Europei, partenza, Ladji Doucouré, Barber, Privalova, record di Francia, Francia ~ atletica
Kevin Mayer: decathlon, 9126, Talence, capelli lunghi, giavellotto, Rio 2016, Eaton, Warner, Tokyo 2020, Londra 2017, Parigi 2024, Montpellier, salto con l'asta, Berlino 2018, Argenteuil, Eugene 2022, chitarra, tendine d'Achille, Lavillenie, Šebrle, 1500 metri, Drôme, Francia ~ atletica, infortunio, barba
Martin Fourcade: biathlon, carabina, sci di fondo, Pirenei, cinque ori, Bø, fotofinish, fratello Simon, Sochi, PyeongChang, Vancouver, Bjørndalen, Dorin, portabandiera, Schempp, Font-Romeu, sette coppe, Kontiolahti, Shipulin, Parigi 2024, Villard-de-Lans, Francia ~ neve
Jean-Claude Killy: Grenoble 1968, Val-d'Isère, tre ori, Coca-Cola, Albertville, anni Sessanta, Schranz, Marielle Goitschel, De Gaulle, Tour de France, Dakar, nebbia, Portillo, Rolex, Sochi, Porsche, CIO, attore, orologio, Danièle Gaubert, Sailer, Francia ~ neve, bello
Luc Alphand: Dakar, Coppa del Mondo 1997, automobilismo, Serre Chevalier, discesa libera, Lucho, vela, Killy, Kitzbühel, Mitsubishi, Le Mans, Peterhansel, Tomba, Briançon, Ghedina, figlia Estelle, figlio Nils, Lillehammer, Val Gardena, superG, France Télévisions, Corvette, moto, Francia ~ neve
Alexis Pinturault: Courchevel, combinata, Coppa del Mondo 2021, hotel, Norvegia, crociato, Hirscher, Killy, PyeongChang, Sochi, Kristoffersen, Head, Romane, Wengen, Annecy, Kilde, Åre 2019, Odermatt, Adelboden, Cortina 2021, Schladming, slalom, Alta Badia, Francia ~ neve, gigante
Laure Manaudou: Atene 2004, 400 metri, Luca Marin, fratello Florent, Pellegrini, anello lanciato, Lucas, Philippe Lucas, Bousquet, Villeurbanne, Melbourne 2007, Ambérieu, Castagnetti, Pechino 2008, Torino, La Presse, bacio al fratello, Londra 2012, dorso, tedofora, Melun, Francia ~ piscina
Alain Bernard: cento stile libero, Pechino 2008, Lezak, Antibes, staffetta persa, Sullivan, Phelps, Lucas, Popov, Eindhoven 2008, Leveaux, Aubagne, Roma 2009, Bousquet, Londra 2012, 47.21, Marsiglia, gendarme, Denis Auguin, Magnini, costume, Francia ~ piscina, gigante, muscoli
Léon Marchand: Parigi 2024, quattro ori, Tolosa, Bob Bowman, misti, farfalla, Phelps, Arizona, Manaudou, Milák, 400 misti, Fukuoka 2023, padre Xavier, rana, Texas, Singapore 2025, Louis Vuitton, Australia, Macron, informatica, La Défense, Lochte, Francia ~ piscina, giovane
Camille Lacourt: dorso, Valérie Bègue, modello, occhi azzurri, Budapest 2010, Narbona, Danse avec les stars, Stravius, Manaudou, Marsiglia, Londra 2012, Rio 2016, Irie, Font-Romeu, Shanghai 2011, bagnino, Sun Yang, Hajiba Fahmy, Bernard, Budapest 2017, 100 metri, Francia ~ piscina
Yannick Noah: 1983, Saga Africa, cantante, trecce, Camerun, piedi nudi, padre di Joakim, Wilander, Parigi, Coppa Davis, Lione 1991, Leconte, Forget, Chicago Bulls, Sedan, Yaoundé, Arthur Ashe, Borotra, Lendl, Bob Marley, Sampras, bandana, New York, Francia ~ tennis
Amélie Mauresmo: Wimbledon 2006, Australia 2006, Murray, direttrice, coming out, vino, rovescio, Henin, Hingis, Clijsters, Bartoli, Golovin, Fed Cup, Monfils, Saint-Germain-en-Laye, Parigi, Atene 2004, Davenport, Humbert, maratona, Sauternes, Llodra, Francia ~ tennis, muscoli
Jo-Wilfried Tsonga: Muhammad Ali, Le Mans, Kinder Bueno, balletto, finale in Australia, Federer, Nadal, Djokovic, Monfils, Gasquet, Simon, Coppa Davis, Congo, Pouille, Londra 2012, Toronto 2014, handball, Bercy, Melbourne 2008, Lille 2017, Rolex, Francia ~ tennis, addio, ginocchio, potenza
Gaël Monfils: spettacolo, Svitolina, spaccata, Twitch, ballo, tuffo, showman, Tsonga, Federer, Gasquet, Simon, padre Guadalupa, Nadal, Kyrgios, Parigi 2008, Skai, quarantenne, Bublik, Djokovic, Auckland, Washington, Artengo, hip hop, Francia ~ tennis, ginocchio
Marion Bartoli: Wimbledon 2013, due mani, saltelli, padre medico, ritiro immediato, Henin, Lisicki, Pierce Brosnan, Mauresmo, Seles, virus, BBC, Parigi 2011, scarpe col tacco, Le Puy-en-Velay, 163, gioielli, Federer, Ostapenko, Wimbledon 2007, quoziente intellettivo, Francia ~ tennis, televisione
Jeannie Longo: quarant'anni di carriera, Atlanta 1996, doping del marito, Grenoble, bio, 59 titoli, Canins, Seul 1984, Città del Messico, Pechino 2008, Tour femminile, Merckx, Los Angeles 1984, Hinault, sci, Ciprelli, Annecy, Colorado, caduta, Barcellona 1992, Saint-Gervais, Francia ~ bicicletta, record
Bernard Hinault: Bretagna, cinque Tour, LeMond, pugno ai manifestanti, neve a Liegi, fascia, Merckx, Fignon, Tapie, Alpe d'Huez, Yffiniac, Guimard, mucche, Sallanches 1980, naso rotto, Moser, La Vie Claire, Parigi-Roubaix, podio, Stelvio, Pogačar, Anquetil, Zoetemelk, Francia ~ bicicletta, ginocchio
Laurent Jalabert: Mazamet, maglia a pois, France 2, ONCE, Vuelta 1995, caduta ad Armentières, Virenque, Indurain, Mende, maglia verde, Milano-Sanremo, poliziotto, fratello Nicolas, CSC, Pantani, Riis, Lombardia, scala, triathlon, New York, Vuelta, RTL, Zülle, Montauban, Francia ~ bicicletta
Richard Virenque: Festina, maglia a pois, doping, a sua insaputa, Eurosport, pianto, sette, Armstrong, Jalabert, Pantani, Ullrich, Mont Ventoux, Voet, Casablanca, Guignols, Parigi-Tours, Morzine 2003, L'isola dei famosi, Leblanc, Riis, Luz Ardiden, Dufaux, Tolone, Francia ~ bicicletta
Thibaut Pinot: capre, lacrime, Vosgi, Alpe d'Huez, 2019, fattoria, coscia, Nibali, Froome, Alaphilippe, Tourmalet, Madiot, Porrentruy 2012, Lombardia, Bardet, Mélisey, Tignes, ultras, Angliru, Rolland, Crans-Montana, fratello Julien, Petit Ballon, asino, polmonite, Francia ~ bicicletta
#es
Juan Carlos Ferrero: Parigi 2003, Alcaraz, Onteniente, accademia, Costa, Coria, Villena, Nadal, Coppa Davis, Roddick, Moyá, Zverev, Verkerk, Barcellona 2000, Hewitt, rottura, US Open 2003, terra battuta, Safin, Agassi, Spagna ~ tennis, numero uno, allenatore
Arantxa Sánchez Vicario: tre Parigi, palline nella schiena, genitori, fratello Emilio, Steffi Graf, anni Novanta, topo, Seles, Conchita Martínez, Barcellona, Atlanta 1996, Parigi 1989, Fed Cup, Novotná, US Open 1994, Bollettieri, Sánchez Casal, Navrátilová, autobiografia, Santacana, Tokyo, Andorra, Hingis, Spagna ~ tennis
Garbiñe Muguruza: Venezuela, Wimbledon 2017, Parigi 2016, Baschi, Conchita, selfie con un tifoso, Serena Williams, Venus Williams, Caracas, Halep, Guadalajara 2021, Kenin, Ginevra, Kilimangiaro, Carla Suárez, Australia 2020, Kontaveit, New York, Laureus, Madrid, Bruguera, Arthur Borges, Barbie, Spagna ~ tennis, alta
Pau Gasol: Los Angeles Lakers, Kobe, fratello, medicina, Barcellona, 16, Memphis, Phil Jackson, Pechino 2008, LeBron James, Chicago Bulls, Saitama 2006, Navarro, CIO, Kobe Bryant, Tokyo 2020, San Antonio Spurs, Unicef, Sant Boi, tedoforo, Rubio, pianoforte, Batum, Lille 2015, Spagna ~ NBA, barba
Marc Gasol: Toronto Raptors, Memphis, Girona, fratello, Open Arms, difensore, Pau, Leonard, 2019, Los Angeles Lakers, Cina 2019, Randolph, vino, Pechino 2008, Rubio, LeBron James, Miglior difensore, mare, Drake, Saitama 2006, peso, Londra 2012, Conley, Scariolo, Spagna ~ NBA, barba
Juan Carlos Navarro: Barcellona, Memphis, lacrima, Gasol, undici, Parigi 2010, Pau Gasol, Eurolega, Šarūnas Jasikevičius, Bodiroga, Lituania 2011, Lisbona 1999, Pechino 2008, Sant Feliu, Final Four, Rubio, Saitama 2006, Olympiacos, maglia ritirata, Rudy Fernández, Llull, Spagna ~ NBA, piccolo
Ricky Rubio: Minnesota, passaggio no look, baby fenomeno, Mondiale 2019, Joventut, Pau Gasol, Utah, Pechino 2008, Phoenix, Cina, Cleveland, crociato, El Masnou, Kevin Love, diciassettenne, Barcellona, codino, MVP, Navarro, Scariolo, quattordicenne, Spagna ~ NBA, barba
Sergio Llull: Real Madrid, mandarina, Minorca, tiro da metà campo, no alla NBA, Kaunas 2023, buzzer beater, Rudy Fernández, Dončić, Laso, Houston Rockets, Mahón, Olympiacos, Rodríguez, Barcellona, crociato, Final Four, Tavares, Manresa, Pau Gasol, Scariolo, Málaga 2014, Tokyo 2020, Eurolega, Navarro, Spagna ~ NBA
Dani Pedrosa: Honda, 26, eterno secondo, clavicola, collaudatore, Sabadell, Stoner, Lorenzo, Rossi, Alberto Puig, Hayden, KTM, Estoril 2006, Simoncelli, Márquez, Repsol, Valencia, 250, Le Mans 2011, Jerez 2023, Castellar, modellismo, Spagna ~ MotoGP, piccolo
Alejandro Valverde: Murcia, Mondiale 2018, Bala, Liegi, doping, quarantenne, volata, Innsbruck, Contador, Purito Rodríguez, Freccia Vallone, Movistar, Froome, Düsseldorf, Operación Puerto, Las Lumbreras, Alaphilippe, Quintana, Nibali, Vuelta 2009, gravel, Covatilla, Piti, Bardet, Spagna ~ bicicletta
Pedro Delgado: Segovia, Tour 1988, ritardo al prologo, Reynolds, commentatore, Indurain, Roche, Lussemburgo, probenecid, Hinault, Banesto, Vuelta 1985, Alpe d'Huez, Millar, LeMond, Luz Ardiden, TVE, acquedotto, Arroyo, La Plagne, Robert, Navacerrada, Spagna ~ bicicletta, televisione
Federico Bahamontes: gelato in cima, 1959, scalatore, Franco, maglia a pois, Coppi, Anquetil, Gaul, Galibier, Tour, Rivière, bicicletta vecchia, negozio, Romeyère, Loroño, statua, Van Looy, Puy de Dôme, Poulidor, novantenne, Contador, fruttivendolo, Spagna ~ bicicletta
Mireia Belmonte: farfalla, Badalona, Rio 2016, spalla, 200 metri, regina, portabandiera, Londra 2012, Hosszú, Pellegrini, Ledecky, Barcellona 2013, Tokyo 2020, asma, Groves, Fred Vergnoux, vertigini, Budapest 2017, scoliosi, Craviotto, San Javier, Doha 2014, Sierra Nevada, Spagna ~ piscina, stile libero
Carolina Marín: volano, Huelva, Rio 2016, Parigi 2024, racchetta, Asia, tre Mondiali, Sindhu, Tokyo 2020, Copenaghen, Giakarta, He Bingjiao, India, Rivas, crociato, flamenco, Nanchino, Basilea, Danimarca, Principessa delle Asturie, Madrid, Spagna ~ mancina, urlo, ginocchio
Ruth Beitia: salto in alto, Santander, Rio 2016, 37 anni, ritiro, politica, asticella, Vlašić, Londra 2012, Čičerova, Amsterdam 2016, 2.02, Torrelavega, Ramón Torralbo, Barcellona, Zurigo 2014, fisioterapista, Partido Popular, Cantabria, bronzo, Helsinki 2012, psicologia, Spagna ~ atletica
Lydia Valentín: bilanciere, cuore con le mani, trucco, Ponferrada, medaglie in ritardo, forza, magnesio, doping altrui, palestra, Londra 2012, Rio 2016, Pechino 2008, 75 chili, orecchini, Kazakistan, Camponaraya, Anaheim, León, fiocco, unghie, Tokyo 2020, Ucraina, Matías Fernández, Hello Kitty, Spagna ~ muscoli
Sandra Sánchez: kata, Tokyo 2020, Talavera, kimono, tatami, trentanove anni, cintura nera, mamma malata, Giappone, marito allenatore, Shimizu, Quintero, Madrid, Jesús del Moral, Okinawa, Dubai, Guinness dei primati, 2018, Ryuichi, Australia, Kiyou, Principessa delle Asturie, insegnante, ultimo oro, Toledo, Spagna ~ addio
Rafael Pascual: Madrid, 1998, Italia, Barcellona 1992, migliore al mondo, Velasco, Atene 1995, Sydney 2000, MVP, Olanda, Falasca, Cuneo, Mosca, Almería, Giappone, beach volley, Macerata, Atlanta 1996, Spagna ~ pallavolo, mancino, opposto
Guillermo Falasca: Argentina, Europeo 2007, fratello Miguel, Mendoza, Roma, Pascual, Mosca, Andrea Anastasi, Soria, Almería, Monza, Ibán Pérez, finale con la Russia, Palma, Mosca 2007, Spagna ~ pallavolo, opposto
Ibán Pérez: Europeo 2007, Alcobendas, Russia, Superlega, ricezione, Falasca, Anastasi, Mosca 2007, Pascual, Almería, Palma, finale con la Russia, Pechino 2008, Sevillano, beach volley, Moltó, Spagna ~ pallavolo, capitano, schiacciatore
Manuel Sevillano: Europeo 2007, Mosca, Teruel, Soria, finale, Russia, Falasca, Anastasi, Mosca 2007, Pascual, Almería, Ibán Pérez, finale con la Russia, Moltó, Spagna ~ pallavolo, schiacciatore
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
asciugacapelli|hairdryer|sèche-cheveux|secador
autogol|own goal|but contre son camp|gol en propia
boutique|boutique|boutique|boutique
bresaola|cured beef|bresaola|cecina
broccoli|broccoli|brocoli|brócoli
cachemire|cashmere|cachemire|cachemir
calcio da spiaggia|beach soccer|beach soccer|fútbol playa
capo delegazione|head of delegation|chef de délégation|jefe de delegación
capocannoniere|top scorer|meilleur buteur|máximo goleador
cesto della biancheria|laundry basket|panier à linge|cesto de la ropa
chiatta|barge|péniche|gabarra
falso nove|false nine|faux neuf|falso nueve
fuso orario|time zone|fuseau horaire|huso horario
laburista|Labour|travailliste|laborista
lamiere|sheet metal|tôle|chapa
matrimonio saltato|called-off wedding|mariage annulé|boda cancelada
moglie detective|detective wife|femme détective|esposa detective
monopattino|scooter|trottinette|patinete
nandrolone|nandrolone|nandrolone|nandrolona
organizzatore|organiser|organisateur|organizador
ormone della crescita|growth hormone|hormone de croissance|hormona del crecimiento
padre portiere|goalkeeper father|père gardien|padre portero
presidente onorario|honorary president|président d'honneur|presidente de honor
ricatto|blackmail|chantage|chantaje
rigore di Danzica|Gdansk penalty|penalty de Gdansk|penalti de Gdansk
rigore di Robben|Robben's penalty|penalty de Robben|penalti de Robben
scudetto sfiorato|title near miss|titre manqué de peu|liga rozada
scuola americana|American school|école américaine|colegio americano
tripletta|hat-trick|triplé|triplete
trofeo dei gol|goalscoring award|trophée du buteur|trofeo goleador
Pallone d'oro mancato|missed Ballon d'Or|Ballon d'or manqué|Balón de Oro perdido
Pallone d'oro africano|African Player of the Year|Ballon d'or africain|Balón de Oro africano
bacio di Scholes|Scholes' kiss|baiser de Scholes|beso de Scholes
fascetta|headband|bandeau|cinta
incidente aereo|plane crash|accident d'avion|accidente aéreo
moglie Annie|wife Annie|épouse Annie|esposa Annie
rimesse laterali|throw-ins|touches|saques de banda
scarpino|football boot|crampon|bota de fútbol
trebbia|combine harvester|moissonneuse|cosechadora
wrestling|wrestling|catch|lucha libre
corner|corner kick|corner|córner
hooligan|hooligan|hooligan|hooligan
SMS di Conte|Conte's text message|SMS de Conte|SMS de Conte
cinquanta milioni|fifty million|cinquante millions|cincuenta millones
padre poliziotto|policeman father|père policier|padre policía
retrocessione|relegation|relégation|descenso
dito amputato|amputated finger|doigt amputé|dedo amputado
jujitsu|ju-jitsu|ju-jitsu|jiu-jitsu
rom|Romani|gitan|gitano
cartellino giallo|yellow card|carton jaune|tarjeta amarilla
coro sul Milan|Milan chant|chant sur Milan|cántico sobre el Milan
curva Nord|north stand|virage nord|fondo norte
monastero|monastery|monastère|monasterio
numero 3|number 3|numéro 3|número 3
orfano|orphan|orphelin|huérfano
scudetto dei record|record title|titre des records|liga de los récords
seconda stella|second star|deuxième étoile|segunda estrella
testa rasata|shaved head|crâne rasé|cabeza rapada
zigomo|cheekbone|pommette|pómulo
Corea del Nord|North Korea|Corée du Nord|Corea del Norte
Coppa d'Olanda|Dutch Cup|Coupe des Pays-Bas|Copa de Holanda
Coppa dei Campioni|European Cup|Coupe des clubs champions|Copa de Europa
Germania Ovest|West Germany|RFA|Alemania Federal
Cecoslovacchia|Czechoslovakia|Tchécoslovaquie|Checoslovaquia
Mondiale Under 17|U-17 World Cup|Mondial U17|Mundial Sub-17
Mondiale per Club|Club World Cup|Coupe du monde des clubs|Mundial de Clubes
Foresta Nera|Black Forest|Forêt-Noire|Selva Negra
Supercoppa|Super Cup|Supercoupe|Supercopa
Golden Boy|Golden Boy|Golden Boy|Golden Boy
Alpe d'Huez|Alpe d'Huez|Alpe d'Huez|Alpe d'Huez
Isola di Man|Isle of Man|île de Man|Isla de Man
Tre Cime di Lavaredo|Tre Cime|Tre Cime|Tres Cimas
ala anteriore|front wing|aileron avant|alerón delantero
allergia al cloro|chlorine allergy|allergie au chlore|alergia al cloro
bambola gonfiabile|inflatable doll|poupée gonflable|muñeca hinchable
bicicletta rubata|stolen bike|vélo volé|bici robada
biciclette|bicycles|vélos|bicicletas
bracciata|stroke|mouvement de bras|brazada
braciere|cauldron|vasque|pebetero
calabrese|Calabrian|calabrais|calabrés
cameriera|waitress|serveuse|camarera
canarini|canaries|canaris|canarios
cane Leo|dog Leo|chien Leo|perro Leo
canottiere|rower|rameur|remero
capelli rasati|shaved hair|cheveux rasés|pelo rapado
cattolica|Catholic|catholique|católica
cattolico|Catholic|catholique|católico
cavalcavia|flyover|pont routier|paso elevado
cinquanta vittorie|fifty wins|cinquante victoires|cincuenta victorias
cinque anelli|five rings|cinq bagues|cinco anillos
cinque volte|five times|cinq fois|cinco veces
collanina con capra|goat necklace|collier chèvre|collar de cabra
contanti|cash|argent liquide|dinero en efectivo
corona ovale|oval chainring|plateau ovale|plato ovalado
crampi|cramps|crampes|calambres
denti d'oro|gold teeth|dents en or|dientes de oro
diplopia|double vision|diplopie|visión doble
elefantino|little elephant|petit éléphant|elefantito
elettronica|electronics|électronique|electrónica
fotoromanzo|photo story|roman-photo|fotonovela
frullato|smoothie|smoothie|batido
giochi di ruolo|role-playing games|jeux de rôle|juegos de rol
giudice di linea|line judge|juge de ligne|juez de línea
giudice di sedia|chair umpire|juge de chaise|juez de silla
granchio|crab|crabe|cangrejo
inno nazionale|national anthem|hymne national|himno nacional
intolleranza al lattosio|lactose intolerance|intolérance au lactose|intolerancia a la lactosa
investitore|investor|investisseur|inversor
irlandese|Irish|irlandais|irlandés
jet privato|private jet|jet privé|jet privado
maglia larga|baggy shirt|maillot large|camiseta ancha
mamma modella|model mother|mère mannequin|madre modelo
mamma russa|Russian mother|mère russe|madre rusa
melatonina|melatonin|mélatonine|melatonina
nonni|grandparents|grands-parents|abuelos
olimpiade di Pechino|Beijing Olympics|JO de Pékin|Juegos de Pekín
oro olimpico|Olympic gold|or olympique|oro olímpico
pallanuoto|water polo|water-polo|waterpolo
palleggio|dribble|dribble|bote
papà John|dad John|papa John|papá John
parità dei premi|equal prize money|égalité des primes|igualdad de premios
pasta con le fragole|pasta with strawberries|pâtes aux fraises|pasta con fresas
patata dolce|sweet potato|patate douce|boniato
pattumiera|dustbin|poubelle|cubo de basura
piadina|flatbread|piadina|piadina
pioggia di Sochi|rain in Sochi|pluie de Sotchi|lluvia de Sochi
polsino|wristband|poignet|muñequera
quarantaseienne|forty-six-year-old|quarante-six ans|cuarenta y seis años
quindicenne|fifteen-year-old|quinze ans|quince años
quattordicenne|fourteen-year-old|quatorze ans|catorce años
diciassettenne|seventeen-year-old|dix-sept ans|diecisiete años
trentaduenne|thirty-two-year-old|trente-deux ans|treinta y dos años
trentunenne|thirty-one-year-old|trente et un ans|treinta y un años
novantenne|ninety-year-old|nonagénaire|nonagenario
raccattapalle|ball boy|ramasseur de balles|recogepelotas
racchetta spaccata|smashed racket|raquette cassée|raqueta rota
reni|kidneys|reins|riñones
scelta 41|pick 41|41e choix|elección 41
schiacciata in salto|jumping smash|smash sauté|remate en salto
sciatore|skier|skieur|esquiador
scoliosi|scoliosis|scoliose|escoliosis
sei categorie|six divisions|six catégories|seis categorías
sette figli|seven children|sept enfants|siete hijos
sette medaglie|seven medals|sept médailles|siete medallas
sette ori|seven golds|sept médailles d'or|siete oros
spazzino|garbage collector|éboueur|basurero
svenimento|fainting|évanouissement|desmayo
tecnica|technique|technique|técnica
trapianto|transplant|greffe|trasplante
triple doppie|triple-doubles|triple-doubles|triples-dobles
tuffo sul traguardo|dive at the line|plongeon sur la ligne|zambullida en la meta
tuta bianca|white suit|combinaison blanche|mono blanco
vegana|vegan|végane|vegana
videogioco Nintendo|Nintendo game|jeu Nintendo|videojuego de Nintendo
Carolina del Nord|North Carolina|Caroline du Nord|Carolina del Norte
Momenti di gloria|Chariots of Fire|Les Chariots de feu|Carros de fuego
bacino|pelvis|bassin|pelvis
ballerino|dancer|danseur|bailarín
bassa|short|petite|bajita
bob|bobsleigh|bobsleigh|bobsleigh
boicottaggio|boycott|boycott|boicot
canottaggio|rowing|aviron|remo
cervo|deer|cerf|ciervo
cinquemila metri|5,000 metres|5 000 mètres|cinco mil metros
clarinetto|clarinet|clarinette|clarinete
commentatrice|commentator|commentatrice|comentarista
conferenziere|public speaker|conférencier|conferenciante
fratello gemello|twin brother|frère jumeau|hermano gemelo
giovani di Preston|Preston lads|jeunes de Preston|chicos de Preston
guerriero|warrior|guerrier|guerrero
libri per bambini|children's books|livres pour enfants|libros infantiles
milza|spleen|rate|bazo
nove frecce|nine-darter|neuf fléchettes|nueve dardos
padre australiano|Australian father|père australien|padre australiano
pallina|ball|balle|pelota
romanzi|novels|romans|novelas
rugby a 13|rugby league|rugby à XIII|rugby league
sceneggiatore|screenwriter|scénariste|guionista
squalifica 1995|1995 disqualification|disqualification 1995|descalificación 1995
stecca rotta|broken cue|queue cassée|taco roto
vestaglia|dressing gown|robe de chambre|bata
principessa Anna|Princess Anne|princesse Anne|princesa Ana
Guinness dei primati|Guinness World Records|Livre Guinness|Récord Guinness
acquedotto|aqueduct|aqueduc|acueducto
autobiografia|autobiography|autobiographie|autobiografía
bicicletta vecchia|old bicycle|vieux vélo|bicicleta vieja
finale con la Russia|final against Russia|finale contre la Russie|final contra Rusia
fisioterapista|physiotherapist|kinésithérapeute|fisioterapeuta
maglia ritirata|retired jersey|maillot retiré|camiseta retirada
modellismo|model making|modélisme|modelismo
orecchini|earrings|boucles d'oreilles|pendientes
psicologia|psychology|psychologie|psicología
rottura|split|rupture|ruptura
tedoforo|torchbearer|porteur de la flamme|portador de la antorcha
tedofora|torchbearer|porteuse de la flamme|portadora de la antorcha
terra battuta|clay|terre battue|tierra batida
ultimo oro|last gold|dernier or|último oro
unghie|nails|ongles|uñas
24 ore di Le Mans|24 Hours of Le Mans|24 Heures du Mans|24 Horas de Le Mans
L'isola dei famosi|Survivor|Koh-Lanta|Supervivientes
allattamento|breastfeeding|allaitement|lactancia
bacio al fratello|kiss for her brother|baiser à son frère|beso a su hermano
deputato|member of parliament|député|diputado
equitazione|horse riding|équitation|equitación
espresso|espresso|expresso|expreso
gendarme|gendarme|gendarme|gendarme
gendarmeria|gendarmerie|gendarmerie|gendarmería
handball|handball|handball|balonmano
informatica|computer science|informatique|informática
macchina da caffè|coffee machine|machine à café|cafetera
mamma cestista|basketball-playing mother|mère basketteuse|madre baloncestista
mamma parrucchiera|hairdresser mother|mère coiffeuse|madre peluquera
mamma australiana|Australian mother|mère australienne|madre australiana
marionetta|puppet|marionnette|marioneta
mucche|cows|vaches|vacas
padre Guadalupa|father from Guadeloupe|père guadeloupéen|padre de Guadalupe
padre camerunese|Cameroonian father|père camerounais|padre camerunés
padre canottiere|rower father|père rameur|padre remero
padre custode|caretaker father|père gardien|padre conserje
penetrazione|drive to the basket|pénétration|penetración
polmonite|pneumonia|pneumonie|neumonía
quoziente intellettivo|IQ|quotient intellectuel|cociente intelectual
record di Francia|French record|record de France|récord de Francia
scarpe col tacco|high heels|talons hauts|zapatos de tacón
sette coppe|seven cups|sept coupes|siete copas
statuetta|figurine|statuette|estatuilla
tendine d'Achille|Achilles tendon|tendon d'Achille|tendón de Aquiles
canna della bicicletta|bike frame|cadre du vélo|cuadro de la bici
centesimi|hundredths|centièmes|centésimas
garzone|errand boy|garçon de courses|recadero
minuscola|tiny|minuscule|diminuta
molle nelle scarpe|springs in shoes|ressorts dans les chaussures|muelles en las zapatillas
motonautica|powerboating|motonautisme|motonáutica
papa Pio XII|Pope Pius XII|pape Pie XII|papa Pío XII
pavé|cobbles|pavés|adoquines
ritiro dalla nazionale|international retirement|retraite internationale|retirada de la selección
ruote lenticolari|disc wheels|roues lenticulaires|ruedas lenticulares
segheria|sawmill|scierie|aserradero
sorelle|sisters|sœurs|hermanas
sottosegretaria|undersecretary|sous-secrétaire|subsecretaria
tacchi|heels|talons|tacones
tre figli|three children|trois enfants|tres hijos
tre metri|three metres|trois mètres|tres metros
100 metri|100 metres|100 mètres|100 metros
142 centimetri|142 centimetres|142 centimètres|142 centímetros
211 centimetri|211 centimetres|211 centimètres|211 centímetros
63 chili|63 kilos|63 kilos|63 kilos
75 chili|75 kilos|75 kilos|75 kilos
122 vittorie|122 wins|122 victoires|122 victorias
474 presenze|474 caps|474 sélections|474 partidos
517 minuti|517 minutes|517 minutes|517 minutos
90 miliardi|90 billion|90 milliards|90 mil millones
200 misti|200 medley|200 quatre nages|200 estilos
400 misti|400 medley|400 quatre nages|400 estilos
10 agosto|August 10|10 août|10 de agosto
2 febbraio|February 2|2 février|2 de febrero
Principessa delle Asturie|Princess of Asturias|Princesse des Asturies|Princesa de Asturias
50 volte il primo bacio|50 First Dates|Amour et Amnésie|50 primeras citas
Porcellino di Firenze|Florence's Porcellino|Porcellino de Florence|Porcellino de Florencia
Torre di Londra|Tower of London|Tour de Londres|Torre de Londres
Trono di spade|Game of Thrones|Game of Thrones|Juego de Tronos
Val d'Aosta|Aosta Valley|Vallée d'Aoste|Valle de Aosta
La bussola d'oro|The Golden Compass|À la croisée des mondes|La brújula dorada
Phineas e Ferb|Phineas and Ferb|Phinéas et Ferb|Phineas y Ferb
Simon e Garfunkel|Simon & Garfunkel|Simon et Garfunkel|Simon y Garfunkel
abissi|deep sea|abysses|abismos
aborigeni|Aboriginals|aborigènes|aborígenes
acacia|acacia|acacia|acacia
accelerazione|acceleration|accélération|aceleración
adesivo|sticky|adhésif|adhesivo
alchimia|alchemy|alchimie|alquimia
alghe|algae|algues|algas
amuleto|amulet|amulette|amuleto
antica Roma|ancient Rome|Rome antique|antigua Roma
antilope|antelope|antilope|antílope
astuzia|cunning|astuce|astucia
bagnetto|bath time|bain|bañito
bambini in spiaggia|kids at the beach|enfants à la plage|niños en la playa
becco enorme|huge beak|bec énorme|pico enorme
biada|fodder|avoine|avena
boa|boa|boa|boa
borsello|pouch|sacoche|bolso
braccia|arms|bras|brazos
caccia inglese|fox hunting|chasse à courre|caza inglesa
calabrone|hornet|frelon|avispón
calendario cinese|Chinese calendar|calendrier chinois|calendario chino
canapé|canapé|canapé|canapé
capricorno|Capricorn|capricorne|capricornio
carabinieri|Italian police|carabiniers|carabineros
carestia|famine|famine|hambruna
carote|carrots|carottes|zanahorias
carpentiere|carpenter|charpentier|carpintero
carriola|wheelbarrow|brouette|carretilla
cassonetto|dumpster|benne à ordures|contenedor
castagne|chestnuts|châtaignes|castañas
cavi|cables|câbles|cables
cavolo|cabbage|chou|col
citronella|citronella|citronnelle|citronela
cocorita|budgie|perruche|periquito
coda di paglia|guilty conscience|mauvaise conscience|cola de paja
codardo|cowardly|lâche|cobarde
colombe|doves|colombes|palomas
comignolo|chimney|cheminée|chimenea
confezionare|wrapping|emballer|envolver
corna a spirale|spiral horns|cornes en spirale|cuernos en espiral
corteggiamento|courtship|parade nuptiale|cortejo
cozza|mussel|moule|mejillón
crema per il viso|face cream|crème pour le visage|crema facial
cuccioli|cubs|petits|cachorros
cucina anni Sessanta|sixties kitchen|cuisine des années soixante|cocina de los sesenta
cuore enorme|huge heart|cœur énorme|corazón enorme
dama|lady|dame|dama
davanzale|windowsill|rebord de fenêtre|alféizar
dentino|milk tooth|dent de lait|diente de leche
dentoni|big teeth|grandes dents|dientes grandes
diluvio|flood|déluge|diluvio
dittature|dictatorships|dictatures|dictaduras
donnola|weasel|belette|comadreja
duna|dune|dune|duna
erede al trono|heir to the throne|héritier du trône|heredero al trono
eschimese|Inuit|inuit|esquimal
fagioli|beans|haricots|alubias
falchi|hawks|faucons|halcones
fava|fava bean|fève|haba
fienile|barn|grange|granero
filo della luce|power line|fil électrique|cable de la luz
foglie|leaves|feuilles|hojas
gas serra|greenhouse gas|gaz à effet de serre|gases invernadero
giaguaro|jaguar|jaguar|jaguar
ginnastica ritmica|rhythmic gymnastics|gymnastique rythmique|gimnasia rítmica
gomitolo|ball of yarn|pelote de laine|ovillo
guanti|gloves|gants|guantes
immersione|scuba dive|plongée|buceo
imperatore|emperor|empereur|emperador
innamorato|in love|amoureux|enamorado
laghetto|pond|petit lac|laguito
legione romana|Roman legion|légion romaine|legión romana
lente d'ingrandimento|magnifying glass|loupe|lupa
lentezza|slowness|lenteur|lentitud
linguaggio dei segni|sign language|langue des signes|lengua de signos
locandina|poster|affiche|cartel
lunedì mattina|Monday morning|lundi matin|lunes por la mañana
mannaro|were-|garou|licántropo
marsupio al contrario|backwards pouch|poche à l'envers|bolsa al revés
matriarca|matriarch|matriarche|matriarca
mattino|early morning|matin|mañana
motorizzazione|DMV|service des permis|tráfico
nazionale algerina|Algeria's team|équipe d'Algérie|selección argelina
nocciola|hazelnut|noisette|avellana
nocciolina|peanut|cacahuète|cacahuete
ossa|bones|os|huesos
padule|marshland|marécage|marisma
pangolino|pangolin|pangolin|pangolín
paranza|fried seafood|friture|fritura
parole|words|mots|palabras
pascolo|pasture|pâturage|pasto
pattinaggio|skating|patinage|patinaje
pecorino|sheep's cheese|fromage de brebis|queso de oveja
pellegrini|pilgrims|pèlerins|peregrinos
pompieri|firefighters|pompiers|bomberos
porcellino|piggy|petit cochon|cerdito
precipizio|cliff edge|précipice|precipicio
prua|bow of a ship|proue|proa
quintetto|quintet|quintette|quinteto
ragazze|girls|filles|chicas
recinzione lunghissima|very long fence|très longue clôture|valla larguísima
regalo di compleanno|birthday present|cadeau d'anniversaire|regalo de cumpleaños
repubblicani|Republicans|républicains|republicanos
richiamo|decoy|appeau|reclamo
riga bianca|white stripe|rayure blanche|raya blanca
rimorso|remorse|remords|remordimiento
rosmarino|rosemary|romarin|romero
sacra|sacred|sacrée|sagrada
scherzo della natura|freak of nature|caprice de la nature|capricho de la naturaleza
sciame|swarm|essaim|enjambre
secchiello|little bucket|petit seau|cubito
seppia|cuttlefish|seiche|sepia
siciliana|Sicilian|sicilienne|siciliana
sistema operativo|operating system|système d'exploitation|sistema operativo
spiedo|spit roast|broche|asador
stelle|stars|étoiles|estrellas
stemma|coat of arms|blason|escudo
stivaletto|ankle boot|bottine|botín
stivali da cowboy|cowboy boots|santiags|botas de vaquero
struzzo|ostrich|autruche|avestruz
stufa|stove|poêle|estufa
tane sul fiume|riverside dens|terriers au bord de l'eau|madrigueras de río
tartufo|truffle|truffe|trufa
tibetana|Tibetan|tibétaine|tibetana
tonno|tuna|thon|atún
tosatura|shearing|tonte|esquileo
trasformista|quick-change artist|transformiste|transformista
tre cuori|three hearts|trois cœurs|tres corazones
tre semitoni|interval|intervalle|intervalo
tricheco|walrus|morse|morsa
tridente|trident|trident|tridente
tronco|tree trunk|tronc|tronco
tubi|tubes|tubes|tubos
turbante|turban|turban|turbante
tè nel deserto|tea in the desert|thé au désert|té en el desierto
ultimo canto|last song|dernier chant|último canto
uova|eggs|œufs|huevos
uova d'oro|golden eggs|œufs d'or|huevos de oro
urina|urine|urine|orina
vedetta|lookout|guetteur|vigía
vibrisse|whiskers|vibrisses|bigotes
vino bianco|white wine|vin blanc|vino blanco
vitello|veal|veau|ternera
zampa portafortuna|lucky foot|patte porte-bonheur|pata de la suerte
zampe sottili|slender legs|pattes fines|patas finas
zattera|raft|radeau|balsa
Seconda guerra mondiale|Second World War|Seconde Guerre mondiale|Segunda Guerra Mundial
Prima guerra mondiale|First World War|Première Guerre mondiale|Primera Guerra Mundial
Spirito Santo|Holy Spirit|Saint-Esprit|Espíritu Santo
Medio Oriente|Middle East|Moyen-Orient|Oriente Medio
Il conte di Montecristo|The Count of Monte Cristo|Le Comte de Monte-Cristo|El conde de Montecristo
Insonnia d'amore|Sleepless in Seattle|Nuits blanches à Seattle|Algo para recordar
La Mecca|Mecca|La Mecque|La Meca
La grande bellezza|The Great Beauty|La Grande Bellezza|La gran belleza
Le mille e una notte|Arabian Nights|Les Mille et Une Nuits|Las mil y una noches
Mondiali di atletica|World Athletics Championships|Mondiaux d'athlétisme|Mundial de atletismo
Pan di Zucchero|Sugarloaf|Pain de Sucre|Pan de Azúcar
Piazza di Maggio|Plaza de Mayo|place de Mai|Plaza de Mayo
Riccardo Cuor di Leone|Richard the Lionheart|Richard Cœur de Lion|Ricardo Corazón de León
Sacco e Vanzetti|Sacco and Vanzetti|Sacco et Vanzetti|Sacco y Vanzetti
aeroporto abbandonato|abandoned airport|aéroport abandonné|aeropuerto abandonado
albero di Natale|Christmas tree|sapin de Noël|árbol de Navidad
alchimista|alchemist|alchimiste|alquimista
assenzio|absinthe|absinthe|absenta
automobili|cars|voitures|coches
badante|carer|aide à domicile|cuidadora
bagni|baths|bains|baños
balene|whales|baleines|ballenas
balsamo nero|black balsam|baume noir|bálsamo negro
base navale americana|US naval base|base navale américaine|base naval estadounidense
biblioteca a diamante|diamond-shaped library|bibliothèque en diamant|biblioteca diamante
birra Carlsberg|Carlsberg beer|bière Carlsberg|cerveza Carlsberg
birra trappista|Trappist beer|bière trappiste|cerveza trapense
bisanzio|Byzantium|Byzance|Bizancio
bisonte|bison|bison|bisonte
bulbo|bulb|bulbe|bulbo
calciatore in vacanza|footballer on holiday|footballeur en vacances|futbolista de vacaciones
canguri|kangaroos|kangourous|canguros
cani randagi|stray dogs|chiens errants|perros callejeros
capitale verde|green capital|capitale verte|capital verde
cappello Panama|Panama hat|panama|sombrero panamá
cattedrale a corona|crown-shaped cathedral|cathédrale en couronne|catedral corona
chilometro zero|kilometre zero|kilomètre zéro|kilómetro cero
chirurgia estetica|cosmetic surgery|chirurgie esthétique|cirugía estética
chirurgo plastico|plastic surgeon|chirurgien plastique|cirujano plástico
ciliegi|cherry trees|cerisiers|cerezos
cocaina|cocaine|cocaïne|cocaína
colibrì|hummingbird|colibri|colibrí
colonia inglese|British colony|colonie anglaise|colonia inglesa
comici|comedians|comiques|cómicos
comunismo|communism|communisme|comunismo
corrida|bullfight|corrida|corrida
corsari|corsairs|corsaires|corsarios
corso d'inglese|English course|cours d'anglais|curso de inglés
crisi economica|economic crisis|crise économique|crisis económica
cubani|Cubans|Cubains|cubanos
daga|dagger|dague|daga
diamanti|diamonds|diamants|diamantes
evasori|tax evaders|évadés fiscaux|evasores
falco|falcon|faucon|halcón
folletto|leprechaun|lutin|duende
fontane|fountains|fontaines|fuentes
fritte|fries|frites|patatas fritas
funivia|cable car|téléphérique|teleférico
garofani|carnations|œillets|claveles
golpe|coup|coup d'État|golpe de Estado
grandi navi|cruise ships|paquebots|cruceros
insurrezione|uprising|insurrection|insurrección
kolchoz|collective farm|kolkhoze|koljós
ladri|thieves|voleurs|ladrones
lavandai|washermen|blanchisseurs|lavanderos
marzapane|marzipan|massepain|mazapán
massacro|massacre|massacre|masacre
matrioska|matryoshka|matriochka|matrioska
monte Vitosha|Mount Vitosha|mont Vitocha|monte Vitosha
moschea bianca|white mosque|mosquée blanche|mezquita blanca
nido d'uccello|bird's nest|nid d'oiseau|nido de pájaro
nomadi digitali|digital nomads|nomades numériques|nómadas digitales
orchidea|orchid|orchidée|orquídea
orologio a figure|figurine clock|horloge à personnages|reloj de figuras
pan di zenzero|gingerbread|pain d'épices|pan de jengibre
papiro|papyrus|papyrus|papiro
pinguini|penguins|manchots|pingüinos
poliziotti a cavallo|mounted police|police montée|policía montada
ponte Millennium|Millennium Bridge|pont du Millénaire|puente del Milenio
ponte di pietra|stone bridge|pont de pierre|puente de piedra
porto colorato|colourful harbour|port coloré|puerto de colores
pozzi in fiamme|burning oil wells|puits en flammes|pozos en llamas
primavera 1968|spring 1968|printemps 1968|primavera de 1968
primavera araba|Arab Spring|printemps arabe|primavera árabe
psicoanalisi|psychoanalysis|psychanalyse|psicoanálisis
ragazzi della via Pál|Paul Street Boys|Garçons de la rue Paul|muchachos de la calle Pál
ravioli|dumplings|raviolis|raviolis
relatività|relativity|relativité|relatividad
rifugiati|refugees|réfugiés|refugiados
risciò|rickshaw|pousse-pousse|rickshaw
russi|Russians|Russes|rusos
saudita|Saudi|saoudien|saudí
schiavi|slaves|esclaves|esclavos
sci al coperto|indoor skiing|ski indoor|esquí bajo techo
sciroppo d'acero|maple syrup|sirop d'érable|sirope de arce
scogliera|cliffs|falaise|acantilado
scorpione fritto|fried scorpion|scorpion frit|escorpión frito
sirocco|sirocco|sirocco|siroco
smeraldo|emerald|émeraude|esmeralda
squalo fermentato|fermented shark|requin fermenté|tiburón fermentado
statua che esce dal tombino|statue in a manhole|statue dans une bouche d'égout|estatua en la alcantarilla
svizzero tedesco|Swiss German|suisse allemand|suizo alemán
tartarughe|turtles|tortues|tortugas
telenovela|telenovela|telenovela|telenovela
terremoto 1906|1906 earthquake|séisme de 1906|terremoto de 1906
traffico infernale|hellish traffic|circulation infernale|tráfico infernal
tram blu|blue tram|tram bleu|tranvía azul
tre lingue|three languages|trois langues|tres idiomas
tulipani|tulips|tulipes|tulipanes
tunica|tunic|tunique|túnica
tè alla menta|mint tea|thé à la menthe|té de menta
tè in mare|tea overboard|thé jeté à la mer|té al mar
voto elettronico|online voting|vote électronique|voto electrónico
zoccoli|clogs|sabots|zuecos
Jack lo Squartatore|Jack the Ripper|Jack l'Éventreur|Jack el Destripador
Marco Polo|Marco Polo|Marco Polo|Marco Polo
Mamma ho perso l'aereo|Home Alone|Maman, j'ai raté l'avion|Solo en casa
L'ultimo imperatore|The Last Emperor|Le Dernier Empereur|El último emperador
Lo straniero|The Stranger|L'Étranger|El extranjero
L'urlo|The Scream|Le Cri|El grito
Gli intoccabili|The Untouchables|Les Incorruptibles|Los intocables
Barriera corallina|coral reef|barrière de corail|arrecife de coral
Rio delle Amazzoni|Amazon River|fleuve Amazone|río Amazonas
Tartarughe Ninja|Ninja Turtles|Tortues Ninja|Tortugas Ninja
Unione Sovietica|Soviet Union|Union soviétique|Unión Soviética
Pantera Rosa|Pink Panther|Panthère rose|Pantera Rosa
Pippi Calzelunghe|Pippi Longstocking|Fifi Brindacier|Pippi Calzaslargas
Papa Wojtyła|Pope John Paul II|Jean-Paul II|Juan Pablo II
Papa Francesco|Pope Francis|pape François|papa Francisco
Il re leone|The Lion King|Le Roi lion|El rey león
Il padrino|The Godfather|Le Parrain|El Padrino
Il piccolo principe|The Little Prince|Le Petit Prince|El principito
Il vento nei salici|The Wind in the Willows|Le Vent dans les saules|El viento en los sauces
Vento nei salici|Wind in the Willows|Vent dans les saules|Viento en los sauces
Bianconiglio|White Rabbit|Lapin blanc|Conejo Blanco
Topo Gigio|Topo Gigio|Topo Gigio|Topo Gigio
Puffi|Smurfs|Schtroumpfs|Pitufos
Amleto|Hamlet|Hamlet|Hamlet
Madre Teresa|Mother Teresa|Mère Teresa|Madre Teresa
Miglior difensore|best defender|meilleur défenseur|mejor defensor
Onu|UN|ONU|ONU
Abruzzo|Abruzzo|Abruzzes|Abruzos
Abu Dhabi 2021|Abu Dhabi 2021|Abu Dhabi 2021|Abu Dabi 2021
Adriatico|Adriatic|Adriatique|Adriático
Amburgo|Hamburg|Hambourg|Hamburgo
Amburgo 2010|Hamburg 2010|Hambourg 2010|Hamburgo 2010
Amsterdam|Amsterdam|Amsterdam|Ámsterdam
Amsterdam 1962|Amsterdam 1962|Amsterdam 1962|Ámsterdam 1962
Angola|Angola|Angola|Angola
Aracne|Arachne|Arachné|Aracne
Argentina|Argentina|Argentine|Argentina
Argentina 1978|Argentina 1978|Argentine 1978|Argentina 1978
Atene 1994|Athens 1994|Athènes 1994|Atenas 1994
Atlante|Atlas|Atlas|Atlas
Azzorre|Azores|Açores|Azores
Barcellona 1989|Barcelona 1989|Barcelone 1989|Barcelona 1989
Barcellona 1999|Barcelona 1999|Barcelone 1999|Barcelona 1999
Barcellona 3-0|Barcelona 3-0|Barcelone 3-0|Barcelona 3-0
Barcellona 4-0|Barcelona 4-0|Barcelone 4-0|Barcelona 4-0
Basilea|Basel|Bâle|Basilea
Berlino 2015|Berlin 2015|Berlin 2015|Berlín 2015
Berlino 2024|Berlin 2024|Berlin 2024|Berlín 2024
Birmania|Burma|Birmanie|Birmania
Bolivia|Bolivia|Bolivie|Bolivia
Botswana|Botswana|Botswana|Botsuana
Brugge|Bruges|Bruges|Brujas
Caligola|Caligula|Caligula|Calígula
Caravaggio|Caravaggio|Le Caravage|Caravaggio
Cicerone|Cicero|Cicéron|Cicerón
Cile 1962|Chile 1962|Chili 1962|Chile 1962
Circe|Circe|Circé|Circe
Congo|Congo|Congo|Congo
Coppa UEFA 1997|UEFA Cup 1997|Coupe UEFA 1997|Copa de la UEFA 1997
Coppa UEFA 2002|UEFA Cup 2002|Coupe UEFA 2002|Copa de la UEFA 2002
Coppa del Re|Copa del Rey|Coupe du Roi|Copa del Rey
Coppa del Re 2003|Copa del Rey 2003|Coupe du Roi 2003|Copa del Rey 2003
Coppa del Re 2017|Copa del Rey 2017|Coupe du Roi 2017|Copa del Rey 2017
Coppa di Francia|Coupe de France|Coupe de France|Copa de Francia
Coppa di Francia 1990|Coupe de France 1990|Coupe de France 1990|Copa de Francia 1990
Coppa di Francia 2017|Coupe de France 2017|Coupe de France 2017|Copa de Francia 2017
Coppa di Francia 2019|Coupe de France 2019|Coupe de France 2019|Copa de Francia 2019
Creta|Crete|Crète|Creta
Danzica|Gdansk|Gdansk|Gdansk
Didone|Dido|Didon|Dido
Dortmund|Dortmund|Dortmund|Dortmund
Dublino 2011|Dublin 2011|Dublin 2011|Dublín 2011
Dublino 2024|Dublin 2024|Dublin 2024|Dublín 2024
Epifania|Epiphany|Épiphanie|Epifanía
Esopo|Aesop|Ésope|Esopo
Filadelfia|Philadelphia|Philadelphie|Filadelfia
Francia 1998|France 1998|France 1998|Francia 1998
Germania 5-1|Germany 5-1|Allemagne 5-1|Alemania 5-1
Goteborg|Gothenburg|Göteborg|Gotemburgo
Groenlandia|Greenland|Groenland|Groenlandia
Hajduk Spalato|Hajduk Split|Hajduk Split|Hajduk Split
Israele|Israel|Israël|Israel
Kiev 2018|Kyiv 2018|Kiev 2018|Kiev 2018
Kosovo|Kosovo|Kosovo|Kosovo
Laocoonte|Laocoön|Laocoon|Laocoonte
Leonardo|Leonardo|Léonard|Leonardo
Lipsia|Leipzig|Leipzig|Leipzig
Lisbona 2014|Lisbon 2014|Lisbonne 2014|Lisboa 2014
Lisbona 2020|Lisbon 2020|Lisbonne 2020|Lisboa 2020
Los Angeles|Los Angeles|Los Angeles|Los Ángeles
Los Angeles 1984|Los Angeles 1984|Los Angeles 1984|Los Ángeles 1984
Magonza|Mainz|Mayence|Maguncia
Maldive|Maldives|Maldives|Maldivas
Mali|Mali|Mali|Mali
Marsiglia 1993|Marseille 1993|Marseille 1993|Marsella 1993
Milano 2001|Milan 2001|Milan 2001|Milán 2001
Milano 2016|Milan 2016|Milan 2016|Milán 2016
Monaco|Munich|Munich|Múnich
Monaco 1988|Munich 1988|Munich 1988|Múnich 1988
Monaco 1993|Munich 1993|Munich 1993|Múnich 1993
Monaco 1997|Munich 1997|Munich 1997|Múnich 1997
Monaco 2025|Munich 2025|Munich 2025|Múnich 2025
Monaco 8-3|Munich 8-3|Munich 8-3|Múnich 8-3
Mondiale 1998|World Cup 1998|Coupe du monde 1998|Mundial 1998
Mondiali 1954|World Cup 1954|Coupe du monde 1954|Mundial 1954
Mondiali 2010|2010 World Cup|Mondial 2010|Mundial 2010
Mondiali 2034|World Cup 2034|Coupe du monde 2034|Mundial 2034
Mongolia|Mongolia|Mongolie|Mongolia
Montréal|Montreal|Montréal|Montreal
Montréal 1976|Montreal 1976|Montréal 1976|Montreal 1976
Montréal 2005|Montreal 2005|Montréal 2005|Montreal 2005
Namibia|Namibia|Namibie|Namibia
Nerone|Nero|Néron|Nerón
Odino|Odin|Odin|Odín
Olimpiadi 1952|Olympics 1952|JO 1952|Olimpiadas 1952
Olimpiadi 2006|Olympics 2006|JO 2006|Olimpiadas 2006
Olimpiadi 2008|Olympics 2008|JO 2008|Olimpiadas 2008
Oscar|Oscar|Oscar|Óscar
Pallone d'oro 1957|Ballon d'Or 1957|Ballon d'or 1957|Balón de Oro 1957
Pallone d'oro 1966|Ballon d'Or 1966|Ballon d'or 1966|Balón de Oro 1966
Pallone d'oro 1968|Ballon d'Or 1968|Ballon d'or 1968|Balón de Oro 1968
Pallone d'oro 1993|Ballon d'Or 1993|Ballon d'or 1993|Balón de Oro 1993
Pallone d'oro 2005|Ballon d'Or 2005|Ballon d'or 2005|Balón de Oro 2005
Paraguay|Paraguay|Paraguay|Paraguay
Parigi 1956|Paris 1956|Paris 1956|París 1956
Parigi 2000|Paris 2000|Paris 2000|París 2000
Parigi 2022|Paris 2022|Paris 2022|París 2022
Perseo|Perseus|Persée|Perseo
Praga 2023|Prague 2023|Prague 2023|Praga 2023
Roma 1996|Rome 1996|Rome 1996|Roma 1996
Roma 2009|Rome 2009|Rome 2009|Roma 2009
Ruanda|Rwanda|Rwanda|Ruanda
Salisburgo|Salzburg|Salzbourg|Salzburgo
Saragozza|Zaragoza|Saragosse|Zaragoza
Siviglia 2022|Seville 2022|Séville 2022|Sevilla 2022
Stoccarda|Stuttgart|Stuttgart|Stuttgart
Stoccarda 1988|Stuttgart 1988|Stuttgart 1988|Stuttgart 1988
Stoccolma 1998|Stockholm 1998|Stockholm 1998|Estocolmo 1998
Strasburgo|Strasbourg|Strasbourg|Estrasburgo
Sydney 2000|Sydney 2000|Sydney 2000|Sídney 2000
Tanzania|Tanzania|Tanzanie|Tanzania
Tokyo 2020|Tokyo 2020|Tokyo 2020|Tokio 2020
Torino 2014|Turin 2014|Turin 2014|Turín 2014
Uzbekistan|Uzbekistan|Ouzbékistan|Uzbekistán
Vienna 1990|Vienna 1990|Vienne 1990|Viena 1990
Vienna 1995|Vienna 1995|Vienne 1995|Viena 1995
Zenone|Zeno|Zénon|Zenón
Zeus|Zeus|Zeus|Zeus
figlia Sara|daughter Sara|fille Sara|hija Sara
figlio Adrián|son Adrián|fils Adrián|hijo Adrián
figlio Daniel|son Daniel|fils Daniel|hijo Daniel
figlio Davide|son Davide|fils Davide|hijo Davide
figlio Enzo|son Enzo|fils Enzo|hijo Enzo
figlio Jacopo|son Jacopo|fils Jacopo|hijo Jacopo
figlio Jordi|son Jordi|fils Jordi|hijo Jordi
figlio Khéphren|son Khéphren|fils Khéphren|hijo Khéphren
figlio Shaqueel|son Shaqueel|fils Shaqueel|hijo Shaqueel
fratello Anton|brother Anton|frère Anton|hermano Anton
fratello Antonio|brother Antonio|frère Antonio|hermano Antonio
fratello Beppe|brother Beppe|frère Beppe|hermano Beppe
fratello Federico|brother Federico|frère Federico|hermano Federico
fratello Felix|brother Felix|frère Felix|hermano Felix
fratello Jobe|brother Jobe|frère Jobe|hermano Jobe
fratello Paolo|brother Paolo|frère Paolo|hermano Paolo
padre Enrico|father Enrico|père Enrico|padre Enrico
scudetto 1970|league title 1970|titre 1970|liga 1970
scudetto 1979|league title 1979|titre 1979|liga 1979
scudetto 1995|league title 1995|titre 1995|liga 1995
scudetto 2000|league title 2000|titre 2000|liga 2000
scudetto 2001|league title 2001|titre 2001|liga 2001
scudetto 2009|league title 2009|titre 2009|liga 2009
scudetto 2010|league title 2010|titre 2010|liga 2010
scudetto 2011|league title 2011|titre 2011|liga 2011
scudetto 2014|league title 2014|titre 2014|liga 2014
scudetto 2021|league title 2021|titre 2021|liga 2021
scudetto 2025|league title 2025|titre 2025|liga 2025
Atene 1995|Athens 1995|Athènes 1995|Atenas 1995
Atene 2005|Athens 2005|Athènes 2005|Atenas 2005
Barcellona|Barcelona|Barcelone|Barcelona
Barcellona 2000|Barcelona 2000|Barcelone 2000|Barcelona 2000
Barcellona 2003|Barcelona 2003|Barcelone 2003|Barcelona 2003
Barcellona 2013|Barcelona 2013|Barcelone 2013|Barcelona 2013
Barcellona 2016|Barcelona 2016|Barcelone 2016|Barcelona 2016
Belgrado|Belgrade|Belgrade|Belgrado
Berlino 2009|Berlin 2009|Berlin 2009|Berlín 2009
Berlino 2018|Berlin 2018|Berlin 2018|Berlín 2018
Cina 2019|China 2019|Chine 2019|China 2019
Edimburgo|Edinburgh|Édimbourg|Edimburgo
Europeo|European Championship|Euro|Europeo
Europeo 2015|European Championship 2015|Euro 2015|Europeo 2015
Europeo 2023|European Championship 2023|Euro 2023|Europeo 2023
Fiandre|Flanders|Flandres|Flandes
Firenze|Florence|Florence|Florencia
Firenze 1981|Florence 1981|Florence 1981|Florencia 1981
Giakarta|Jakarta|Jakarta|Yakarta
Ginevra|Geneva|Genève|Ginebra
Il Cairo 2005|Cairo 2005|Le Caire 2005|El Cairo 2005
Kazakistan|Kazakhstan|Kazakhstan|Kazajistán
Lione 1991|Lyon 1991|Lyon 1991|Lyon 1991
Lisbona 1999|Lisbon 1999|Lisbonne 1999|Lisboa 1999
Lituania 2011|Lithuania 2011|Lituanie 2011|Lituania 2011
Losanna|Lausanne|Lausanne|Lausana
Lussemburgo|Luxembourg|Luxembourg|Luxemburgo
Monaco 1972|Munich 1972|Munich 1972|Múnich 1972
Mosca 2007|Moscow 2007|Moscou 2007|Moscú 2007
Nanchino|Nanjing|Nankin|Nankín
Parigi 1989|Paris 1989|Paris 1989|París 1989
Parigi 1997|Paris 1997|Paris 1997|París 1997
Parigi 1999|Paris 1999|Paris 1999|París 1999
Parigi 2004|Paris 2004|Paris 2004|París 2004
Parigi 2007|Paris 2007|Paris 2007|París 2007
Parigi 2008|Paris 2008|Paris 2008|París 2008
Parigi 2010|Paris 2010|Paris 2010|París 2010
Parigi 2011|Paris 2011|Paris 2011|París 2011
Parigi 2012|Paris 2012|Paris 2012|París 2012
Parigi 2015|Paris 2015|Paris 2015|París 2015
Parigi 2021|Paris 2021|Paris 2021|París 2021
Parigi 2025|Paris 2025|Paris 2025|París 2025
Pechino 2015|Beijing 2015|Pékin 2015|Pekín 2015
Pechino 2022|Beijing 2022|Pékin 2022|Pekín 2022
Praga 1978|Prague 1978|Prague 1978|Praga 1978
Roma 1960|Rome 1960|Rome 1960|Roma 1960
Roma 2024|Rome 2024|Rome 2024|Roma 2024
Seul 1984|Seoul 1984|Séoul 1984|Seúl 1984
Seul 1988|Seoul 1988|Séoul 1988|Seúl 1988
Stoccarda 1993|Stuttgart 1993|Stuttgart 1993|Stuttgart 1993
Sydney|Sydney|Sydney|Sídney
Tokyo|Tokyo|Tokyo|Tokio
Tokyo 1991|Tokyo 1991|Tokyo 1991|Tokio 1991
Tokyo 1998|Tokyo 1998|Tokyo 1998|Tokio 1998
Tokyo 2010|Tokyo 2010|Tokyo 2010|Tokio 2010
Torino|Turin|Turin|Turín
Varsavia|Warsaw|Varsovie|Varsovia
Zurigo|Zurich|Zurich|Zúrich
Zurigo 2014|Zurich 2014|Zurich 2014|Zúrich 2014
Zurigo 2024|Zurich 2024|Zurich 2024|Zúrich 2024
figlia Athéna|daughter Athéna|fille Athéna|hija Athéna
figlia Camryn|daughter Camryn|fille Camryn|hija Camryn
figlia Estelle|daughter Estelle|fille Estelle|hija Estelle
figlia Laila|daughter Laila|fille Laila|hija Laila
figlia Shai|daughter Shai|fille Shai|hija Shai
figlio Axel|son Axel|fils Axel|hijo Axel
figlio Ludovico|son Ludovico|fils Ludovico|hijo Ludovico
figlio Nils|son Nils|fils Nils|hijo Nils
figlio Pietro|son Pietro|fils Pietro|hijo Pietro
fratello Arthur|brother Arthur|frère Arthur|hermano Arthur
fratello Billy|brother Billy|frère Billy|hermano Billy
fratello Davide|brother Davide|frère Davide|hermano Davide
fratello Giulio|brother Giulio|frère Giulio|hermano Giulio
fratello Jacopo|brother Jacopo|frère Jacopo|hermano Jacopo
fratello Jamie|brother Jamie|frère Jamie|hermano Jamie
fratello Julien|brother Julien|frère Julien|hermano Julien
fratello Mischa|brother Mischa|frère Mischa|hermano Mischa
fratello Nicolas|brother Nicolas|frère Nicolas|hermano Nicolas
fratello Prudencio|brother Prudencio|frère Prudencio|hermano Prudencio
fratello Serse|brother Serse|frère Serse|hermano Serse
fratello Simon|brother Simon|frère Simon|hermano Simon
fratello Valentin|brother Valentin|frère Valentin|hermano Valentin
fratello Álex|brother Álex|frère Álex|hermano Álex
mamma Carmen|mum Carmen|maman Carmen|mamá Carmen
mamma Violet|mum Violet|maman Violet|mamá Violet
padre Chicho|father Chicho|père Chicho|padre Chicho
padre Christophe|father Christophe|père Christophe|padre Christophe
padre Dell|father Dell|père Dell|padre Dell
padre Ged|father Ged|père Ged|padre Ged
padre Graziano|father Graziano|père Graziano|padre Graziano
padre Joe|father Joe|père Joe|padre Joe
padre Marco|father Marco|père Marco|padre Marco
padre Mike|father Mike|père Mike|padre Mike
padre Peter|father Peter|père Peter|padre Peter
padre Rob|father Rob|père Rob|padre Rob
padre Saša|father Saša|père Saša|padre Saša
padre Vjačeslav|father Vjačeslav|père Vjačeslav|padre Vjačeslav
padre Xavier|father Xavier|père Xavier|padre Xavier
padre Yuri|father Yuri|père Yuri|padre Yuri
zio Alberto|uncle Alberto|oncle Alberto|tío Alberto
zio Roger|uncle Roger|oncle Roger|tío Roger
zio Toni|uncle Toni|oncle Toni|tío Toni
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

  /* gli indizi dopo la tilde sono di riserva: escono solo quando gli altri sono finiti */
  function add(cat, pool, line) {
    var i = line.indexOf(':'), labels = list(line.slice(0, i), '|'), parts = line.slice(i + 1).split('~');
    if (labels.length === 1) labels = [labels[0], labels[0], labels[0], labels[0]];
    var weak = {}, spare = list(parts[1] || '', ',');
    spare.forEach(function (h) { weak[h] = true; });
    words.push({ cat: cat, pool: pool, labels: labels, hints: list(parts[0], ',').concat(spare), weak: weak });
    if (!dict[labels[0]]) dict[labels[0]] = labels;
  }

  CATEGORIES.forEach(function (cat) {
    var pool = 'base';
    lines(RAW[cat]).forEach(function (l) {
      if (l[0] === '#') pool = l.slice(1).trim();
      else add(cat, pool, l);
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

/* gli indizi principali, senza quelli di riserva */
function goodFor(word, lang) { return hintsFor(word, lang).filter(function (h) { return !word.weak[h]; }); }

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
    return Math.floor(goodFor(word, l).length / (HINT_COOLDOWN + 1));
  })));
  var used = [];
  var clues = langs.map(function (lang) {
    var all = hintsFor(word, lang);
    var fresh = all.filter(function (h) { return !blocked[h]; });
    var good = fresh.filter(function (h) { return !word.weak[h]; });
    if (good.length) fresh = good;
    var unused = fresh.filter(function (h) { return used.indexOf(h) < 0; });
    var shared = fresh.filter(function (h) { return used.indexOf(h) >= 0; });
    var id = randomOf(used.length >= room && shared.length ? shared : unused.length ? unused : fresh.length ? fresh : all);
    if (used.indexOf(id) < 0) used.push(id);
    return id;
  });
  return { clues: clues, history: (history || []).concat([used]).slice(-HINT_COOLDOWN) };
}

if (typeof module !== 'undefined') {
  module.exports = { BANK: BANK, CATEGORIES: CATEGORIES, LANGS: LANGS, poolFor: poolFor, hintsFor: hintsFor, goodFor: goodFor, hintLabel: hintLabel,
    wordLabel: wordLabel, pickWord: pickWord, pickClues: pickClues, wordKey: wordKey, givesAway: givesAway };
}
