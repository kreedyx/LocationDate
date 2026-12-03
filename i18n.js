// UI translations. Station translations describe the same provisional project data.
let language='de';
const messages={};
function words(key,de,en){messages[key]={de,en};}
const ui={
 welcome:['Wählt euren Weg.','Choose your way.'],guided:['Meine Tour erstellen','Create my tour'],manual:['Selbst entdecken','Explore on my own'],guidedHint:['Ein paar Fragen. Eine Tour, die zu euch passt.','A few questions. A tour that fits your visit.'],manualHint:['Direkt in den Plan. Entdecken, auswählen, losgehen.','Go straight to the map. Discover, choose, explore.'],optional:['Alles freiwillig. Eure Auswahl lässt sich jederzeit ändern.','Everything is optional. You can change your choices anytime.'],tour:['Meine persönliche Tour','My personal tour'],tourNav:['Meine Tour','My tour'],questionnaire:['Fragebogen','Questionnaire'],surprise:['Überrasch mich!','Surprise me!'],add:['Zur Tour hinzufügen','Add to my tour'],remove:['Aus Tour entfernen','Remove from tour'],show:['Im Plan zeigen','Show on map'],save:['Meine Tour speichern','Save my tour'],deleteSaved:['Tour löschen','Delete tour'],resetProgress:['Fortschritt zurücksetzen','Reset progress'],complete:['Als besucht markieren','Mark as visited'],undoComplete:['Als unbesucht markieren','Mark as unvisited'],saved:['Tour auf diesem Gerät gespeichert. Änderungen werden automatisch gesichert.','Tour saved on this device. Changes are saved automatically.'],deleted:['Deine Tour wurde gelöscht.','Your tour was deleted.'],storageError:['Speichern ist in diesem Browser nicht verfügbar. Deine Tour bleibt für diese Sitzung erhalten.','Storage is unavailable in this browser. Your tour remains available for this session.'],restored:['Deine gespeicherte Tour wurde wiederhergestellt.','Your saved tour has been restored.'],emptyTour:['Noch ist alles offen. Wähle Stationen im Plan oder lass dir eine Tour zusammenstellen.','The choice is yours. Select activities on the map or let us create a tour.'],demo:['Demo-Schätzung','Demo estimate'],minutes:['Min.','min'],routeNote:['Konzeptionelle Reihenfolge: EG vom Eingang durch die Bereiche, danach 1. OG ab Treppe. Keine geprüfte Wegführung.','Conceptual order: ground floor from the entrance through its areas, then first floor from the stairs. Not verified walking directions.'],overBudget:['Deine manuell angepasste Tour überschreitet das gewählte Zeitbudget.','Your manually adjusted tour exceeds your selected time budget.'],restrictedTour:['Einige gespeicherte oder manuell gewählte Stopps passen nicht zu deinen Filtern. Sie bleiben in der Tour; du kannst sie entfernen.','Some saved or manually selected stops do not match your filters. They remain in your tour; you can remove them.'],hiddenFloor:['Bei stufenfreiem Zugang sind Stopps auf anderen Etagen nicht im Plan verfügbar.','When step-free access is active, stops on other floors are unavailable on the map.'],generated:['Deine Empfehlung ist bereit. Du kannst jeden Stopp hinzufügen oder entfernen.','Your recommendation is ready. You can add or remove any stop.'],noResults:['Keine passende Aktivität gefunden. Lockere Interessen- oder Zeitfilter.','No matching activity found. Try broader interest or duration filters.'],noReading:['Für Lesen & Entdecken sind noch keine Stationen dokumentiert. Andere gewählte Interessen werden berücksichtigt. Wähle weitere Interessen oder entdecke andere Bereiche im Plan.','No reading activities are documented yet. Other selected interests are considered. Choose additional interests or explore other areas on the map.'],replace:['Tour mit diesen Antworten neu zusammenstellen','Rebuild tour with these answers'],replaceNote:['Eine neue Empfehlung ersetzt die aktuelle Tourauswahl. Der Fragebogen allein verändert eure Tour nicht.','Generating a recommendation replaces your current tour selection. The questionnaire alone does not change your tour.'],read:['Text vorlesen','Read aloud'],pause:['Pausieren','Pause'],resume:['Fortsetzen','Resume'],stop:['Stoppen','Stop'],speechUnavailable:['Vorlesen wird von diesem Browser nicht unterstützt.','Speech is not supported by this browser.'],speechError:['Vorlesen ist gerade nicht verfügbar. Der Text bleibt lesbar.','Speech is currently unavailable. The text remains visible.'],speechReady:['Bereit zum Vorlesen','Ready to read'],speaking:['Wird vorgelesen …','Reading aloud …'],paused:['Vorlesen pausiert','Speech paused'],finished:['Vorlesen beendet','Speech ended'],next:['Weiter →','Next →'],back:['← Zurück','← Back'],skip:['Überspringen','Skip'],close:['Schließen','Close'],summary:['Dein Museumserlebnis','Your museum experience'],generate:['Meine persönliche Tour erstellen','Create my personal tour'],skipAll:['Ohne Fragebogen zum Plan','Go to map without questionnaire'],unspecified:['Keine Angabe','Not specified'],yes:['Ja','Yes'],no:['Nein','No'],q1:['Mit wem besuchst du das Museum?','Who are you visiting with?'],q3:['Worauf hast du heute Lust?','What would you like to experience?'],q4:['Wie möchtest du das Museum erleben?','How would you like to experience the museum?'],q5:['Benötigst du einen stufenfrei erreichbaren Bereich?','Do you need a step-free floor?'],solo:['Alleine','On my own'],partner:['Mit Partner/in','With my partner'],friend:['Mit einem Freund / einer Freundin','With a friend'],family:['Mit Familie','With family'],group:['Mit einer Gruppe','With a group'],groupCount:['Wie viele Personen seid ihr insgesamt?','How many people are visiting in total?'],visit:['Besuch','Visiting with'],preferences:['Interessen','Interests'],style:['Erlebnisstil','Experience style'],active:['Lieber aktiv spielen und mitmachen','I prefer playing and taking part'],quiet:['Lieber lesen und nachdenken','I prefer reading and reflecting'],talk:['Lieber mit anderen sprechen','I prefer talking with others'],mix:['Eine Mischung aus allem','A mixture of everything'],games:['Spiele & Spaß','Games & fun'],creative:['Kreativ werden','Get creative'],reading:['Lesen & Entdecken','Read & discover'],deep:['Tiefgründige Fragen','Meaningful questions'],love:['Liebe & Beziehungen','Love & relationships'],emotions:['Emotionen & Gefühle','Emotions & feelings'],digital:['Digitale Erlebnisse / VR','Digital experiences / VR'],everything:['Von allem etwas','A bit of everything'],multi:['Wähle so viele, wie du möchtest.','Choose as many as you like.'],accessNote:['Im Prototyp gilt nur das EG als stufenfrei erreichbar. Das bestätigt keine Barrierefreiheit einzelner Stationen oder des WC.','In this prototype only the ground floor is assumed step-free. This does not confirm accessibility of individual activities or toilets.'],partnerTitle:['Gemeinsam entdecken','Discover together'],partnerDemo:['Reines Konzept mit erfundenen Einträgen. Kein echtes Matching, keine Nachrichten.','Concept only, with fictional entries. No real matching or messaging.'],partnerIntro:['Alleine hier? Schaut euch an, wie gemeinsames Entdecken aussehen könnte. Ohne persönliche Angaben.','Visiting solo? See how exploring together could work. No personal information needed.'],openPartner:['Demo ansehen','View demo'],ageDemo:['Fiktive Altersgruppe auswählen','Choose a fictional age group'],ageNote:['Wähle ein erfundenes Beispiel, nicht dein echtes Alter. Diese Auswahl wird weder gespeichert noch geteilt.','Choose a fictional example, not your real age. This choice is neither stored nor shared.'],ageYoung:['Demo: 18–25 Jahre','Demo: ages 18–25'],ageAdult:['Demo: 26–40 Jahre','Demo: ages 26–40'],ageOlder:['Demo: 41+ Jahre','Demo: ages 41+'],fictional:['Fiktiver Demo-Eintrag','Fictional demo entry'],partnerEntry:['Möchte gemeinsam eine Spielstation ausprobieren.','Would like to try a game activity together.'],partnerEntry2:['Interessiert sich für Kreativität und Gespräche.','Interested in creativity and conversation.'],tourKey:['◎ In deiner Tour','◎ In your tour'],doneKey:['✓ Bereits besucht','✓ Already visited'],fit:['passend','matching'],notFit:['passt nicht zum Filter','does not match filters'],floor:['Etage','Floor'],participants:['Geeignet für','Suitable for'],categories:['Interessen · Projektkategorien','Interests · project categories'],duration:['Dauer','Duration'],access:['Zugänglichkeit','Accessibility'],notVerified:['Station nicht geprüft.','Activity accessibility not verified.'],accessEG:['EG laut Projektannahme stufenfrei erreichbar.','Ground floor assumed step-free in the project.'],accessStairs:['Etage laut Projektannahme nur über Treppe erreichbar.','Floor assumed accessible only by stairs in the project.'],dataNote:['Vorläufige Projektangaben. Details und Positionen können später ergänzt werden.','Provisional project information. Details and locations can be updated later.'],mismatch:['Dieses Erlebnis passt nicht zu allen gewählten Filtern.','This activity does not match all selected filters.'],station:['Interaktive Station','Interactive activity'],zone:['Erlebniszone','Activity zone'],emptyTitle:['Hier beginnt eure Neugier.','Let curiosity lead you.'],emptyDetails:['Tippt auf ein Symbol oder eine farbige Fläche im Plan. Hier erfahrt ihr mehr und könnt das Erlebnis zur Tour hinzufügen.','Tap a symbol or coloured area on the map to learn more and add it to your tour.'],detailLabel:['03 / EUER ERLEBNIS','03 / YOUR EXPERIENCE'],eg:['Erdgeschoss','Ground floor'],og:['1. Obergeschoss','First floor'],drawingZone:['ZEICHENWAND','DRAWING WALL'],gamesZone:['SPIELBEREICH','GAMES AREA'],provisional:['Zuordnung vorläufig','Provisional location'],stairs:['TRE P P E','STAIRS'],unknown:['Noch nicht angegeben','Not yet specified'],allInterests:['Alle Interessen','All interests'],anyDuration:['Beliebige Dauer','Any duration'],short:['Unter 5 Minuten','Under 5 minutes'],medium:['5–10 Minuten','5–10 minutes'],long:['10–20 Minuten','10–20 minutes'],savedNone:['Keine gespeicherte Tour','No saved tour'],share:['Tourlink kopieren','Copy tour link'],shareNote:['Der Link enthält nur Stations-IDs, keine Antworten oder Besucherdaten. Er funktioniert auf derselben Website-Adresse.','The link contains activity IDs only, no answers or visitor information. It works at the same website address.'],shareCopied:['Tourlink kopiert.','Tour link copied.'],copyManual:['Link zum Kopieren:','Link to copy:'],sharedLoaded:['Geteilte Tour geladen. Deine lokal gespeicherte Tour wurde nicht überschrieben.','Shared tour loaded. Your locally saved tour was not overwritten.'],allPeople:['Alle Gruppengrößen','All group sizes'],results:['Empfehlungen verwenden eure Angaben und vorläufige Erlebniszuordnungen. Beziehungsform allein bestimmt keine Interessen.','Recommendations use your answers and provisional activity metadata. Relationship type does not determine your interests.']
};
Object.entries(ui).forEach(([k,v])=>words(k,...v));
function t(k){return messages[k]?.[language]??k;}
function personText(n){return language==='de'?(n===1?'Alleine':n===2?'Zu zweit':'Gruppe'):(n===1?'1 person':n===2?'2 people':'Group');}
function floorName(f){return t(f);}
function activityName(a){return language==='de'?a.name:a.nameEN;}
function activityDescription(a){return (language==='de'?a.description:a.descriptionEN)||(a.container?t('zoneResearchDescription'):'');}
const categoryEN={'Liebe & Beziehungen':'Love & relationships','Kreativität':'Creativity','Spiel & Spaß':'Games & fun','Vertrauen & Verbindung':'Trust & connection','Emotionen':'Emotions','Digitale Erlebnisse':'Digital experiences'};
function categoryName(c){return language==='de'?c:categoryEN[c]||c;}
function fitText(n,total){return language==='de'?`${n} von ${total} Erlebnissen passen`:`${n} of ${total} activities match`;}
function visitedText(n,total){return language==='de'?`${n} von ${total} Stationen besucht`:`${n} of ${total} activities visited`;}
const staticTranslations=[
 ['.intro h1','Was bewegt <em>euch?</em>','What moves <em>you?</em>'],['.intro-bottom p','Allein neugierig. Zu zweit verbunden. Gemeinsam verspielt.<br>Findet die Erlebnisse, die zu euch passen.','Curious on your own. Connected as two. Playful together.<br>Find the experiences that fit your visit.'],['.handnote','Euer Besuch. Euer Gefühl. ↘','Your visit. Your feeling. ↘'],['.filters>.section-label','01 / EUER BESUCH <button id="reset">Zurücksetzen ↺</button>','01 / YOUR VISIT <button id="reset">Reset filters ↺</button>'],['.filters>h2','Mit wem seid <br>ihr hier?','Who is <br>joining you?'],['label[for=interest]','Worauf habt ihr Lust?','What interests you?'],['label[for=duration]','Wie viel Zeit habt ihr?','How long per activity?'],['.hint','Zeitfilter verwenden ausdrücklich Demo-Schätzungen. Offizielle Dauern sind noch nicht bestätigt.','Duration filters use explicit demo estimates. Official durations are not yet confirmed.'],['.switch-label span','Barrierefrei / Stufenfrei','Accessible / step-free'],['.filter-note p','Wählt, was euch interessiert.<br>Passende Erlebnisse leuchten auf.','Choose what interests you.<br>Matching experiences light up.'],['.map-top .section-label','02 / AUF ENTDECKUNG','02 / EXPLORE'],['.map-status>span:last-child','Antippen & entdecken <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" width="18" height="18" style="vertical-align:middle;color:#100a0c" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19L19 5M5 5h14v14"/></svg>','Tap & discover <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" width="18" height="18" style="vertical-align:middle;color:#100a0c" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19L19 5M5 5h14v14"/></svg>'],['.map-caption>span:first-child','↑ Orientierung nach eurer Skizze','↑ Based on the visit sketch'],['.map-caption>span:last-child','Konzeptplan · nicht maßstabsgetreu','Concept plan · not to scale'],['.project>.section-label','EIN ORT. VIELE ARTEN, IHN ZU ERLEBEN.','ONE PLACE. MANY WAYS TO EXPERIENCE IT.'],['.project h2','Verbindungen entdecken.<br><em>Auf eure Weise.</em>','Discover connections.<br><em>Your own way.</em>'],['.project p','Ein unabhängiges Designprojekt von Studierenden der KISD, TH Köln. Wir untersuchen, wie ein interaktiver Grundriss den ersten Museumsbesuch erleichtert. Layout und Stationen basieren auf einer konzeptionellen Besuchsskizze. Namen, Interessen und Zuordnungen sind vorläufige Projektangaben, keine offiziellen Museumskategorien.','An independent design project by students at KISD, TH Köln. We explore how an interactive floor plan can help first-time visitors. The layout and activities follow a conceptual visit sketch. Names, interests, translations and classifications are provisional project information, not official museum information.'],['footer>span:nth-child(2)','Inoffizieller Studienprototyp<br>Keine offizielle Website des Museums.','Unofficial student prototype<br>Not the museum’s official website.'],['footer a','Zurück nach oben ↑','Back to top ↑']
];
function translateStatic(){document.documentElement.lang=language;staticTranslations.forEach(([selector,de,en])=>{const el=document.querySelector(selector);if(el)el.innerHTML=language==='de'?de:en;});document.querySelectorAll('#people button').forEach(b=>b.innerHTML=`<b>${b.dataset.value==='1'?'♙':b.dataset.value==='2'?'♡':'♧'}</b>${personText(+b.dataset.value)}`);const interest=document.querySelector('#interest');interest.innerHTML=`<option value="">${t('allInterests')}</option>`+interests.map(c=>`<option value="${c}">${categoryName(c)}</option>`).join('');interest.value=state.interest;
document.querySelector('.legend').innerHTML=`<span>⊙ ${t('layer-stations')}</span><span>✓ ${t('tourKey')}</span><span>▤ ${language==='de'?'Treppe':'Stairs'}</span><span>↥ ${language==='de'?'Eingang':'Entrance'}</span><span>▣ Tickets</span><span>♧ ${language==='de'?'Garderobe':'Cloakroom'}</span><span>WC ${language==='de'?'Toilette':'Toilet'}</span><span>${t('doneKey')}</span>`;document.querySelector('.explorer').setAttribute('aria-label',language==='de'?'Interaktiver Museumsplan':'Interactive museum map');document.querySelector('#map').setAttribute('aria-label',language==='de'?'Museumsgrundriss':'Museum floor plan');document.querySelector('#people').setAttribute('aria-label',t('participants'));document.querySelectorAll('.floors [data-floor]').forEach(b=>{b.textContent=language==='de'?{eg:'EG',og:'1. OG'}[b.dataset.floor]:{eg:'G',og:'1st'}[b.dataset.floor];b.setAttribute('aria-label',floorName(b.dataset.floor));});document.querySelector('.floors').setAttribute('aria-label',t('floor'));}

words('familiarNew','Gut zum Kennenlernen','Great for getting acquainted');
words('familiarClose','Für Menschen, die sich schon näher kennen','For people who already know each other well');
words('familiarBoth','Zum Kennenlernen oder für Vertraute','For getting acquainted or for familiar companions');
words('familiarOpen','Für jede Runde · ohne besondere Zuordnung','Open to any group · no specific familiarity label');
words('notedStation','Aus eurer Stationssammlung · Kurzbeschreibung und Beispielfragen für den Prototyp ergänzt.','From your activity notes · short descriptions and sample questions added for the prototype.');
words('inventedStation','Prototyp-Idee · für eine freie Stelle im Plan ergänzt.','Prototype idea · added to an unlabelled place in the plan.');
words('chooseGames','Spiele einzeln auswählen','Choose individual games');
words('gamesInZone','Was möchtet ihr spielen?','What would you like to play?');
words('backToZone','Zurück zum Spielbereich','Back to the games area');
words('individualTimes','Je nach ausgewähltem Spiel · siehe unten','Depends on the selected game · see below');

categoryEN['Kommunikation & Austausch']='Communication & exchange';
categoryEN.Spiele='Games';
words('games','Spiele','Games');
words('exchange','Kommunikation & Austausch','Communication & exchange');
words('creative','Kreativität','Creativity');
words('stationCatalogLink','Stationsübersicht','Activity directory');
words('catalog','Stationsübersicht','Activity directory');
words('catalogHint','Die Filter neben der Karte gelten auch hier. Öffnet eine Station für Details oder fügt sie direkt zur Tour hinzu.','The filters beside the map also apply here. Open an activity for details or add it directly to your tour.');
words('detailsAction','Details öffnen','Open details');
words('locationUnknown','Standort noch nicht bestätigt','Location not yet confirmed');
words('existingZone','Bereich laut vorhandener Planskizze','Area from the existing map sketch');
words('participantsUnknown','Personenzahl noch nicht bestätigt','Player count not yet confirmed');
words('provisionalCount','Personenzahl vorläufig','Provisional player count');
words('perRound','1 Person pro Durchgang','1 person per round');
words('perAttempt','1 Person pro Versuch','1 person per attempt');
words('nameCheck','Bezeichnung vorläufig','Provisional name');
words('unknownDuration','Dauer noch nicht bestätigt','Duration not yet confirmed');
words('unknownTotal','Gesamtdauer offen','Total duration unknown');
words('playLimit','Maximal 10 Minuten Spielzeit laut Schild','Maximum play time of 10 minutes per signage');
words('speechNoInstructions','Keine Anleitung zum Vorlesen in dieser Sprache verfügbar.','No instructions are available to read aloud in this language.');
words('researchLabel','Aus eurer Vor-Ort-Recherche','From your site research');
words('researchNote','Die Angaben stammen aus eurer Fotoauswertung. Teilnehmerzahlen können je nach Spielmodus variieren.','Details come from your photo review. Player counts may vary by game mode.');
words('mapLocationNote','Positionen nach eurer Skizze. Drei Stationen ohne eingezeichneten Punkt stehen in der Stationsübersicht.','Positions follow your sketch. Three activities without a marked position are in the directory.');
words('zoneResearchDescription','Dieser Spielbereich ist in der bestehenden Planskizze eingezeichnet. Öffnet ein zugeordnetes Spiel für Details.','This games area appears in the existing map sketch. Open an assigned game for details.');
words('accessUnknown','Der stufenfreie Zugang ist für diesen Standort offen.','Step-free access at this location is unknown.');
words('sharedZoneTitle','Retro-Gaming und Super Nintendo','Retro gaming and Super Nintendo');
words('sharedZoneNote','Beide Einträge könnten zur selben Spielzone gehören. Die Zuordnung ist noch offen.','Both entries may belong to the same play area. This is still being checked.');
words('restoredPartial','Gespeicherte Tour geladen. Einige frühere Prototyp-Stopps fehlen im Recherchebestand.','Saved tour loaded. Some earlier prototype stops are absent from the research inventory.');
words('museumInfoTitle','Vor Ort im Museum','At the museum');
words('museumInfo','Das Museum hat über 120 Stationen auf zwei Ausstellungsebenen: interaktive Spiele, persönliche Fragen, Geschichten und kreative Aufgaben. Das Willkommen-Schild empfiehlt, sich Zeit zu nehmen, und nennt etwa zwei bis drei Stationen als Orientierung. Die Toiletten sind unten. Englische Informationen sind über einen QR-Code vor Ort erreichbar. Manche Stationen weisen auf sensible Themen hin.','The museum has over 120 stations across two exhibition levels, with interactive games, personal questions, stories and creative tasks. The welcome sign suggests taking your time and mentions about two to three stations as a guide. Toilets are downstairs. English information is available via a QR code on site. Some stations flag sensitive themes.');
words('museumThemes','Museumsthemen laut Beschilderung: Liebe und Beziehungen, Schmerz und Trauma, Spaß und Freude, Mensch und Natur, Psychologie und Wissen sowie Kindheit und Schule.','Museum themes on the signage include love and relationships, pain and trauma, fun and joy, people and nature, psychology and knowledge, and childhood and school.');

words('noResults','Keine passenden Stationen. Ändert die Personengruppe, die Interessen oder die Einstellung für stufenfreien Zugang.','No matching activities. Change the group size, interests or step-free setting.');

words('mapLayers','Kartenebenen','Map layers');
words('layer-stations','Stationen','Activities');
words('layer-stories','Persönliche Geschichten','Personal stories');
words('layer-questions','Emotionale Fragen','Emotional questions');
words('zoomIn','Karte vergrößern','Zoom in');
words('zoomOut','Karte verkleinern','Zoom out');
words('locationApprox','Position ungefähr laut Skizze','Approximate position from the sketch');
words('pointUnknown','Position noch offen','Position pending');
words('discoveryObject','Gegenstand','Object');
words('storyPending','Der Ausstellungstext wird ergänzt, sobald das Foto der Geschichte vorliegt.','The exhibition text will be added when a photo of the story is available.');
words('demoQuestion','Beispielfrage für die Kartenebene. Wortlaut und Standort im Museum sind noch offen.','Sample question for the map layer. Its wording and location in the museum are unconfirmed.');

words('mapDemo','Demo','Demo');

words('demoStoryTitle','Persönliche Geschichte','Personal story');
words('demoStoryNote','Beispielposition – Inhalt noch nicht bestätigt','Example location – content not yet confirmed');

words('duration-under5','Unter 5 Min.','Under 5 min');
words('duration-5to10','5–10 Min.','5–10 min');
words('duration-10to20','10–20 Min.','10–20 min');
words('duration-individual','Individuelle Dauer','Flexible duration');
words('durationEstimate','Zeitkategorien sind geschätzt.','Time categories are estimates.');
words('estimatedTotal','Geschätzt','Estimated');
words('detailFloorUnknown','Etage noch offen','Floor not specified');
words('detailAccessGround','Ebenerdig erreichbar','Accessible at ground level');
words('detailAccessStairs','Nur über Treppe erreichbar','Accessible by stairs only');
words('detailAccessUnknown','Zugänglichkeit noch offen','Access not specified');

words("togetherTitle","Gemeinsam entdecken? ♡","Explore together? ♡");
words("togetherIntro","Du bist alleine hier? Vielleicht möchtest du das Museum gemeinsam mit jemandem entdecken. Du entscheidest!","Visiting on your own? You might enjoy exploring the museum with someone else. It’s up to you!");
words("togetherSolo","Ich entdecke lieber alleine","I’d rather explore on my own");
words("togetherSoloHint","Ich möchte das Museum in meinem eigenen Tempo erleben.","I’d like to experience the museum at my own pace.");
words("togetherMeet","Ich möchte jemanden kennenlernen","I’d like to meet someone");
words("togetherMeetHint","Ich möchte das Museum gemeinsam mit einer anderen Person erkunden.","I’d like to explore the museum with someone else.");
words("togetherChange","Auswahl ändern","Change my choice");
words("togetherWelcome","Schön, dass du gemeinsam entdecken möchtest!","Great that you’d like to explore together!");
words("togetherWelcomeHint","Vielleicht ist noch jemand alleine hier und möchte die Ausstellung zusammen erleben.","Someone else might be visiting on their own and interested in experiencing the exhibition together.");
words("togetherAge","Altersgruppe (freiwillig)","Age group (optional)");
words("togetherAgeNone","Keine Auswahl","No selection");
words("togetherUnder18","Unter 18","Under 18");
words("togetherAgeNote","Nur zur Demonstration. Die Auswahl wird weder gespeichert noch übertragen.","For demonstration only. Your selection is never saved or sent.");
words("togetherTry","Gemeinsam entdecken ausprobieren","Try exploring together");
words("togetherDemoTitle","Gemeinsam entdecken – so könnte es funktionieren","Explore together – how it could work");
words("togetherDemoBody","Diese Funktion zeigt, wie sich allein besuchende Menschen im Museum freiwillig zum gemeinsamen Entdecken verabreden könnten. Eine echte Vermittlung ist in diesem Prototyp nicht aktiviert.","This feature shows how solo visitors might choose to meet up to explore the museum together. This prototype does not match visitors.");
words("togetherReturn","Zurück zu meiner Tour","Back to my tour");
words("togetherContinue","Weiter alleine entdecken","Keep exploring on my own");

words("tourEditFilters","Filter anpassen","Adjust filters");
words("tourAddStation","Station hinzufügen","Add a station");
words("tourSearch","Station oder Interesse suchen","Search by station or interest");
words("tourStepFree","Nur stufenfrei erreichbare Etage","Step-free floor only");
words("tourSuggestions","Passende Vorschläge","Matching suggestions");
words("tourNoSuggestions","Keine weiteren passenden Vorschläge.","No more matching suggestions.");
words("tourNoSearchResults","Keine Station gefunden.","No stations found.");
words("tourIncluded","✓ In deiner Tour","✓ In your tour");
words("tourShowMap","Im Plan anzeigen","Show on map");

words('returnToTour','← Zu meiner Tour zurück','← Back to my tour');

words("storyIntroTitle","Hinter jedem Objekt steckt eine Geschichte.","Every object has a story.");
words("storyIntroDescription","Manche Dinge erinnern uns an Liebe, andere an Schmerz. Entdeckt die Geschichten, Gefühle und Perspektiven, die hinter den Objekten des Museums stecken.","Some objects remind us of love, others of pain. Discover the stories, emotions and perspectives behind the objects in the museum.");

words("viewMyTour","Meine Tour ansehen","View my tour");

words("exploreStation","Station entdecken →","Explore station →");
words("backFromStation","← Zurück zu meiner Tour","← Back to my tour");
words("tourStationDetails","Details lesen ↓","Read details ↓");
words("confirmDeleteTour","Möchtest du deine Tour wirklich löschen?","Do you really want to delete your tour?");
words("cancelDeleteTour","Abbrechen","Cancel");

words("tourProposalTitle","Du hast bereits eine Tour erstellt!","You already have a tour!");
words("tourProposalIntro","Deine neuen Empfehlungen sind bereit. Was möchtest du damit machen?","Your new recommendations are ready. What would you like to do with them?");
words("tourProposalStations","Neue Empfehlungen","New recommendations");
words("tourProposalReplace","Neue Tour erstellen","Create a new tour");
words("tourProposalReplaceText","Ersetze deine bisherige Tour durch die neuen Empfehlungen.","Replace your current tour with the new recommendations.");
words("tourProposalAdd","Stationen hinzufügen","Add stations to my tour");
words("tourProposalAddText","Ergänze deine bisherige Tour mit den neuen Empfehlungen.","Add the new recommendations to your current tour.");
words("tourProposalKeep","Bisherige Tour behalten","Keep my current tour");
words("tourProposalKeepText","Behalte deine aktuelle Tour ohne Änderungen.","Keep your current tour as it is.");
words("tourReplaceQuestion","Möchtest du deine bisherige Tour wirklich ersetzen?","Do you really want to replace your current tour?");
words("tourReplaceConfirm","Tour ersetzen","Replace tour");
words("tourAlreadyIncluded","Alle Empfehlungen sind bereits in deiner Tour.","All the recommended stations are already in your tour.");
words("tourStationsAdded","Deine Tour wurde um die neuen Stationen ergänzt.","The new stations have been added to your tour.");
words("tourKept","Deine bisherige Tour bleibt erhalten.","Your current tour has been kept.");
words("tourSummaryNote","Sieh dir zuerst deine Empfehlungen an.","Review your recommendations first.");

words("legalTitle","Impressum","Legal Notice");
words("legalProject","Der Museum Experience Finder ist ein studentisches Projekt der Köln International School of Design (KISD) der TH Köln.","The Museum Experience Finder is a student project at Köln International School of Design (KISD), TH Köln.");
words("legalIndependent","Dies ist keine offizielle Website des Museums des Schmerzes und der Liebe.","This is not the official website of the Museum des Schmerzes und der Liebe.");
words("legalResponsible","Verantwortlich für dieses Projekt","Responsible for this project");
words("legalResponsiblePlaceholder","[Platzhalter: vollständige Namen der verantwortlichen Personen und ladungsfähige Anschrift ergänzen.]","[Placeholder: add the full names of the responsible persons and a postal address for service.]");
words("legalContact","Kontakt","Contact");
words("legalContactPlaceholder","[Platzhalter: E-Mail-Adresse und weitere erforderliche Kontaktdaten ergänzen.]","[Placeholder: add an email address and any further required contact details.]");
words("legalAdditional","Weitere Angaben","Additional information");
words("legalAdditionalPlaceholder","[Platzhalter: erforderliche weitere Angaben sowie Bild- und Quellennachweise prüfen und ergänzen.]","[Placeholder: review and add further required information and image and source credits.]");
