// Shared tour state extends the existing map. No accounts, APIs or uploads.
const STORAGE_KEY='kisd-museum-tour-v1';
let savedEnabled=false, questionStep=0, draft=null, lastFocus=null, audioStatus='speechReady', speechUtterance=null;
let lastNotice='';
const interestKeys=Object.keys(categoryKeys);
function notice(key){lastNotice=key;$('#notice').textContent=t(key);}
function scrollToArea(id){document.getElementById(id).scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth',block:'start'});}
function currentPreferences(){return {...state.preferences,people:state.people,interest:state.interest,interests:[...state.interests],accessible:state.accessible};}
function serializeTour(){return {version:1,language,preferences:currentPreferences(),ids:state.tour,completed:state.completed};}
function persistIfSaved(){if(!savedEnabled)return;try{localStorage.setItem(STORAGE_KEY,JSON.stringify(serializeTour()));}catch{savedEnabled=false;notice('storageError');}}
function sanitizePreferences(p={}){return {visit:({solo:'solo',duo:'duo',partner:'duo',friend:'duo',family:'group',group:'group'})[p.visit]||null,count:Number.isInteger(p.count)&&p.count>=1&&p.count<=99?p.count:null,style:['active','quiet','talk','mix'].includes(p.style)?p.style:null,accessibleAnswer:['yes','no'].includes(p.accessibleAnswer)?p.accessibleAnswer:null,people:[1,2,3].includes(p.people)?p.people:null,interest:interests.includes(p.interest)?p.interest:'',interests:Array.isArray(p.interests)?p.interests.filter(x=>interestKeys.includes(x)):[],accessible:p.accessible===true};}
function applyPreferences(p){p=sanitizePreferences(p);state.preferences={visit:p.visit,count:p.count,style:p.style,accessibleAnswer:p.accessibleAnswer};state.people=p.people;state.interest=p.interest;state.interests=p.interests;state.accessible=p.accessible;if(state.accessible)state.floor='eg';}
function restore(){try{const raw=localStorage.getItem(STORAGE_KEY);if(raw){const data=JSON.parse(raw);if(data?.version===1&&Array.isArray(data.ids)){state.tour=orderTour(data.ids);state.completed=Array.isArray(data.completed)?data.completed.filter(id=>state.tour.includes(id)):[];applyPreferences(data.preferences);language=data.language==='en'?'en':'de';savedEnabled=true;notice(state.tour.length<data.ids.length?'restoredPartial':'restored');}}}catch{notice('storageError');}
try{const params=new URLSearchParams(location.hash.slice(1));if(params.has('tour')){const ids=params.get('tour').slice(0,2000).split(',');const imported=orderTour(ids);if(!savedEnabled||JSON.stringify(imported)!==JSON.stringify(state.tour)){state.tour=imported;state.completed=[];savedEnabled=false;notice('sharedLoaded');}}}catch{/* Invalid links leave local state intact. */}}
function guideRender(){renderEntry();renderTour();renderTogether();renderPreferenceChips();syncControls();renderGuideBack();renderLegalNotice();}
function renderPreferenceChips(){let root=$('#preference-chips');if(!root){root=document.createElement('div');root.id='preference-chips';$('.filters').insertBefore(root,$('.filters label[for=interest]'));}root.innerHTML=state.interests.map(k=>`<button data-clear-interest="${k}" aria-label="${t('remove')}: ${t(k)}">${t(k)} ×</button>`).join('');}
function wayDoodle(type){return type==='guided'?`<svg viewBox="0 0 90 90" aria-hidden="true"><path d="M44 27C32 5 7 20 17 39c6 11 17 20 28 28 12-9 26-21 28-35 3-22-23-24-29-5Z"/><path d="m32 34-1 7m23-8-1 7m-17 11q9 8 17-2M32 60l-6 18-10 1m37-17 8 16 10-2M15 41 5 49m67-8 11 5"/></svg>`:`<svg viewBox="0 0 90 90" aria-hidden="true"><path d="M7 38c15-25 51-29 75 2-23 28-54 24-75-2Z"/><path d="M46 22c-19 1-23 34-3 35s27-32 3-35Z"/><path d="m42 32-1 12m-18 16-4 16-11 2m54-18 7 16 12-1M16 14l-5-7m33 5V3m27 14 7-7"/></svg>`;}
function renderEntry(){
$('#guide-nav').innerHTML = [
  ['explorer', t('manual'), "<path d=\"m3 5 6-2 6 2 6-2v16l-6 2-6-2-6 2Z\"/><path d=\"M9 3v16M15 5v16\"/>"],
  ['station-catalog', t('stationCatalogLink'), "<path d=\"M9 5h12M9 12h12M9 19h12\"/><circle cx=\"4\" cy=\"5\" r=\"1\"/><circle cx=\"4\" cy=\"12\" r=\"1\"/><circle cx=\"4\" cy=\"19\" r=\"1\"/>"],
  ['tour-overview', t('tourNav') + ' (' + state.tour.length + ')', "<circle cx=\"6\" cy=\"5\" r=\"3\"/><circle cx=\"18\" cy=\"19\" r=\"3\"/><path d=\"M9 5h7a4 4 0 0 1 0 8H8a4 4 0 0 0 0 8h7\"/>"]
].map(([id, label, paths]) => `<a href="#${id}"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">${paths}</svg><span>${label}</span></a>`).join('');
$('#header-language').innerHTML = `<button data-language="de" lang="de" aria-label="Deutsch" aria-pressed="${language==='de'}"><span class="language-label">DE</span></button><button data-language="en" lang="en" aria-label="English" aria-pressed="${language==='en'}"><span class="language-label">EN</span></button>`;
updateNavActive();
$('#choose-way').innerHTML=`<div class="section-label">${t('welcome')}</div><div class="way-options"><button class="way-card" data-action="questionnaire"><span class="way-icon">${wayDoodle('guided')}</span><span><strong>${t('guided')}</strong><small>${t('guidedHint')}</small></span><b aria-hidden="true"><svg class="way-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19L19 5M5 5h14v14"/></svg></b></button><button class="way-card manual-way" data-action="manual"><span class="way-icon">${wayDoodle('manual')}</span><span><strong>${t('manual')}</strong><small>${t('manualHint')}</small></span><b aria-hidden="true"><svg class="way-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M5 5l14 14M5 19h14V5"/></svg></b></button></div><p class="quiet-note">${t('optional')}</p>`;
}

function syncTourView() {
  const exclusive = ['tour-overview','legal-notice'].find(id => location.hash === '#' + id);
  document.querySelectorAll('main > section').forEach(section => {
    section.hidden = exclusive ? section.id !== exclusive : ['tour-overview','legal-notice'].includes(section.id);
  });
  updateNavActive();
}

function updateNavActive() {
  const view = currentGuideView();
  const target = view === 'details' ? 'explorer' : view;
  document.querySelectorAll('#guide-nav a').forEach(link => {
    if (link.hash === '#' + target) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
}

function renderLegalNotice() {
  $('#legal-notice').innerHTML = backButton() + '<h1>' + t('legalTitle') + '</h1>'
    + '<p>' + t('legalProject') + '</p><p>' + t('legalIndependent') + '</p>'
    + '<h2>' + t('legalResponsible') + '</h2><p>' + t('legalResponsiblePlaceholder') + '</p>'
    + '<h2>' + t('legalContact') + '</h2><p>' + t('legalContactPlaceholder') + '</p>'
    + '<h2>' + t('legalAdditional') + '</h2><p>' + t('legalAdditionalPlaceholder') + '</p>';
  $('#legal-footer-link').textContent = t('legalTitle');
}

let guideTrail = [];
let showMapReturn = false;
let showTourReturn = false;

function currentGuideView() {
  const anchor = location.hash.slice(1);
  return ['explorer','station-catalog','details','tour-overview','projekt','legal-notice'].includes(anchor) ? anchor : 'home';
}

function backButton() {
  return '<button type="button" class="guide-back" data-action="guide-back">' + t('back') + '</button>';
}

function renderGuideBack() {
  const tourReturn = $('#return-to-tour');
  tourReturn.hidden = !showTourReturn || !state.tour.length || currentGuideView() === 'tour-overview';
  tourReturn.querySelector('a').textContent = t('returnToTour');
  $('.map-back').innerHTML = showMapReturn && currentGuideView() === 'explorer'
    ? `<button type="button" class="guide-back" data-action="guide-back">${t('backFromStation')}</button>
       <button type="button" class="guide-back tour-detail-jump" data-action="tour-station-details">${t('tourStationDetails')}</button>`
    : '';
}

function navigateGuide(anchor, {remember = true, scroll = true} = {}) {
  const from = currentGuideView();
  showTourReturn = false;
  if (from !== anchor) {
    if (remember) guideTrail.push({view:from, selected:state.selected, showMapReturn});
    showMapReturn = false;
    const url = new URL(location.href);
    url.hash = anchor === 'home' ? '' : anchor;
    history[remember ? 'pushState' : 'replaceState'](null, '', url);
  }
  syncTourView();
  renderGuideBack();
  if (scroll) focusGuideView(anchor);
}

function focusGuideView(view) {
  const area = document.getElementById(view);
  if (!area) return;
  const focusTarget = area.querySelector('.guide-back') || area;
  if (focusTarget === area) area.tabIndex = -1;
  focusTarget.focus({preventScroll:true});
  scrollToArea(view);
}

function returnFromGuide(trigger) {
  const view = currentGuideView();
  const back = guideTrail.pop() || {view:view === 'details' ? 'explorer' : 'home'};
  if (trigger.closest('#details') || view === 'details') {
    stopAudio();
    state.selected = back.view === 'explorer' || back.view === 'details' ? back.selected ?? null : null;
    update();
  }
  const returningFromTour = view === 'tour-overview' && state.tour.length > 0 && Boolean(trigger.closest('#tour-overview'));
  navigateGuide(back.view, {remember:false, scroll:!returningFromTour});
  showTourReturn = returningFromTour;
  showMapReturn = !returningFromTour && back.showMapReturn === true;
  renderGuideBack();
  if (returningFromTour) {
    $('#return-to-tour a').focus({preventScroll:true});
    scrollToArea('return-to-tour');
  }
  if (view === 'details' && back.view === 'explorer') $('.map-back').scrollIntoView({block:'start'});
}


function tourEditor(filtersOpen, catalogOpen, query) {
  const profile = currentPreferences();
  const selectedInterests = new Set(profile.interests);
  if (profile.interest) {
    interestKeys.filter(key => categoryKeys[key] === profile.interest).forEach(key => selectedInterests.add(key));
  }
  const option = (value, label, selected) => '<option value="' + value + '"' + (selected ? ' selected' : '') + '>' + label + '</option>';
  return '<div class="tour-editor"><details id="tour-filters"' + (filtersOpen ? ' open' : '') + '>'
    + '<summary>' + t('tourEditFilters') + '</summary>' + '<form id="tour-filter-form">'
    + '<div class="tour-filter-selects"><label>' + t('participants') + '<select name="people">'
    + option('', t('allPeople'), !profile.people)
    + [1,2,3].map(n => option(n, personText(n), profile.people === n)).join('') + '</select></label>'
    + '<label>' + t('style') + '<select name="style">' + option('', t('unspecified'), !profile.style)
    + ['active','quiet','talk','mix'].map(key => option(key, t(key), profile.style === key)).join('') + '</select></label></div>'
    + '<fieldset><legend>' + t('preferences') + '</legend>' + interestKeys.map(key =>
      '<label><input type="checkbox" name="interests" value="' + key + '"' + (selectedInterests.has(key) ? ' checked' : '') + '> ' + t(key) + '</label>').join('') + '</fieldset>'
    + '<label><input type="checkbox" name="accessible"' + (profile.accessible ? ' checked' : '') + '> ' + t('tourStepFree') + '</label>'
    + '</form><h3>' + t('tourSuggestions') + '</h3><div class="catalog-grid" id="tour-suggestions">'
    + tourSuggestions() + '</div></details>'
    + '<details id="tour-catalog"' + (catalogOpen ? ' open' : '') + '><summary>' + t('tourAddStation') + '</summary>'
    + '<label for="tour-search">' + t('tourSearch') + '</label><input id="tour-search" type="search" autocomplete="off">'
    + '<div class="catalog-grid" id="tour-station-results">' + tourStationResults(query) + '</div></details></div>';
}

function tourSuggestions() {
  const suggestions = recommendTour(currentPreferences(), state.tour);
  return suggestions.length
    ? suggestions.map(id => stationCard(activities.find(activity => activity.id === id), true)).join('')
    : '<p>' + t('tourNoSuggestions') + '</p>';
}

function tourStationResults(query) {
  const search = query.trim().toLocaleLowerCase(language);
  const stations = activities.filter(activity => !activity.container &&
    [activityName(activity), ...activity.categories.map(categoryName)].some(label => label.toLocaleLowerCase(language).includes(search)));
  return stations.length ? stations.map(activity => stationCard(activity, true)).join('') : '<p>' + t('tourNoSearchResults') + '</p>';
}

function editTourFilters(form) {
  const values = new FormData(form);
  const people = Number(values.get('people')) || null;
  const accessible = values.has('accessible');
  applyPreferences({people, count:people, style:values.get('style'), interests:values.getAll('interests'),
    accessible, accessibleAnswer:accessible ? 'yes' : 'no'});
  if (state.accessible && activities.find(activity => activity.id === state.selected)?.floor !== 'eg') {
    stopAudio();
    state.selected = null;
  }
  update();
  persistIfSaved();
}

function exploreTourStation(id) {
  const activity = activities.find(item => item.id === id);
  if (!activity) return;
  stopAudio();
  navigateGuide('explorer', {scroll:false});
  showMapReturn = true;
  const floorAvailable = activity.floor && (!state.accessible || activity.floor === 'eg');
  if (floorAvailable) state.floor = activity.floor;
  state.selected = id;
  if (floorAvailable && activity.point) {
    mapLayers.stations = true;
    mapZoom = 1;
  }
  update();
  document.querySelectorAll('#map .tour-locate').forEach(marker => marker.classList.remove('tour-locate'));
  const marker = floorAvailable && activity.point ? $('#map [data-id="' + id + '"]') : null;
  if (!marker) {
    focusGuideView('details');
    return;
  }
  marker.classList.add('tour-locate');
  marker.focus({preventScroll:true});
  marker.scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'});
}

function confirmTourDeletion() {
  const dialog = $('#delete-tour-dialog');
  $('#delete-tour-title').textContent = t('confirmDeleteTour');
  dialog.querySelector('[value="cancel"]').textContent = t('cancelDeleteTour');
  dialog.querySelector('[value="delete"]').textContent = t('deleteSaved');
  dialog.returnValue = '';
  dialog.showModal();
}

$('#delete-tour-dialog').addEventListener('close', event => {
  if (event.currentTarget.returnValue !== 'delete') return;
  try {
    localStorage.removeItem(STORAGE_KEY);
    savedEnabled = false;
    state.tour = [];
    state.completed = [];
    update();
    notice('deleted');
    $('#tour-title').focus();
  } catch {
    notice('storageError');
  }
});

function renderTour(){const filterOpen=$('#tour-filters')?.open,catalogOpen=$('#tour-catalog')?.open,query=$('#tour-search')?.value || '';const completed=state.tour.filter(id=>state.completed.includes(id)).length;const bad=state.tour.some(id=>{const a=activities.find(a=>a.id===id);return !matches(a)||(state.accessible&&a.floor!=='eg');});
$('#tour-overview').innerHTML=`${backButton()}<div class="tour-heading"><div><span class="section-label">04 / ${t('tourNav').toUpperCase()}</span><h2 id="tour-title" tabindex="-1">${t('tourNav')}</h2></div><div class="tour-total"><strong>${state.tour.length}</strong> ${language==='de'?(state.tour.length===1?'Stopp':'Stopps'):(state.tour.length===1?'stop':'stops')}</div></div><div class="tour-tools"><button data-action="save">↓ ${t('save')}</button><button data-action="share" ${state.tour.length?'':'disabled'}>↗ ${t('share')}</button></div><div class="tour-progress"><span>${visitedText(completed,state.tour.length)}</span><progress value="${completed}" max="${state.tour.length||1}" aria-label="${visitedText(completed,state.tour.length)}"></progress><button data-action="reset-progress" ${completed?'':'disabled'}>${t('resetProgress')}</button></div><div class="preference-summary">${preferencesSummary()}</div>${tourEditor(filterOpen,catalogOpen,query)}${bad?`<p class="mismatch">${t('restrictedTour')}</p>`:''}<ol class="tour-list">${state.tour.map((id,i)=>{const a=activities.find(a=>a.id===id),done=state.completed.includes(id);return `<li class="${done?'visited':''}"><span class="stop-number">${done?'✓':i+1}</span><div class="stop-info"><h3>${activityName(a)}</h3><p>${locationText(a)}</p><p>${participantText(a)}</p>${state.accessible&&a.floor!=='eg'?`<p>${t('hiddenFloor')}</p>`:''}</div><div class="stop-actions"><button class="explore-station" data-show="${id}">${t('exploreStation')}</button><button data-complete="${id}" aria-pressed="${done}">${t(done?'undoComplete':'complete')}</button><button data-toggle="${id}" aria-label="${t('remove')}: ${activityName(a)}">× <span>${t('remove')}</span></button></div></li>`;}).join('')}</ol>${!state.tour.length?`<p class="tour-empty">♡ ${t('emptyTour')}</p>`:''}<div class="tour-foot"><div><p>${t('shareNote')}</p>${savedEnabled?`<p class="saved-indicator">● ${t('saved')}</p>`:''}</div><div><button data-action="delete-save" ${state.tour.length||savedEnabled?'':'disabled'}>${t('deleteSaved')}</button></div></div><div id="share-output"></div>`;
  $('#tour-search').value=query;
}
function preferencesSummary(p=currentPreferences()){return `<span>${t('visit')}: <b>${p.people?personText(p.people):t('unspecified')}</b></span><span>${t('preferences')}: <b>${p.interests?.length?p.interests.map(t).join(', '):p.interest?categoryName(p.interest):t('unspecified')}</b></span><span>${t('style')}: <b>${p.style?t(p.style):t('unspecified')}</b></span><span>${t('access')}: <b>${p.accessible?t('yes'):p.accessibleAnswer==='no'?t('no'):t('unspecified')}</b></span>`;}
function toggleStation(id){if(!activities.some(a=>a.id===id))return;state.tour=state.tour.includes(id)?state.tour.filter(x=>x!==id):orderTour([...state.tour,id]);state.completed=state.completed.filter(x=>state.tour.includes(x));update();persistIfSaved();}
function showStation(id, fromTour=false){const a=activities.find(a=>a.id===id);if(!a||!fromTour&&state.accessible&&a.floor!=='eg')return;stopAudio();navigateGuide('details', {scroll:false});if(a.floor&&(!state.accessible||a.floor==='eg'))state.floor=a.floor;state.selected=id;update();focusGuideView('details');}
let pendingTour = null;

function generateTour() {
  const profile = sanitizePreferences(draft);
  const ids = recommendTour(profile);
  if (!state.tour.length) {
    finishQuestionnaire(ids, profile, ids.length ? 'generated' : 'noResults');
    return;
  }
  pendingTour = {profile, ids, confirming: false};
  renderQuestion();
  focusQuestion();
}

function finishQuestionnaire(ids, profile, message) {
  if (profile) {
    stopAudio();
    applyPreferences(profile);
    state.selected = null;
    state.tour = ids;
    state.completed = state.completed.filter(id => ids.includes(id));
    state.floor = activityFloorForTour(ids);
  }
  pendingTour = null;
  draft = null;
  questionStep = 0;
  $('#questionnaire-dialog').close();
  update();
  if (profile) persistIfSaved();
  notice(message);
  navigateGuide('tour-overview');
  $('#tour-title').focus();
}

function activityFloorForTour(ids) {
  const first = activities.find(activity => activity.id === ids[0]);
  return !state.accessible && first?.floor ? first.floor : 'eg';
}

function addRecommendedStations() {
  if (!pendingTour?.ids.length) return;
  const ids = orderTour([...state.tour, ...pendingTour.ids]);
  if (ids.length === state.tour.length) {
    finishQuestionnaire(null, null, 'tourAlreadyIncluded');
    return;
  }
  finishQuestionnaire(ids, pendingTour.profile, 'tourStationsAdded');
}

let togetherChoice = null;

function togetherCard(people, source) {
  if (people !== 1) return '';
  const title = 'together-title-' + source;
  const age = 'together-age-' + source;
  const option = (choice, label, hint) => '<button type="button" class="together-option" data-action="together-'
    + choice + '" aria-pressed="' + (togetherChoice === choice) + '"><strong>' + t(label)
    + '</strong><small>' + t(hint) + '</small></button>';
  return '<section class="together together-inline" data-together-source="' + source + '" aria-labelledby="' + title + '">'
    + '<h3 id="' + title + '">' + t('togetherTitle') + '</h3>'
    + (togetherChoice === 'solo'
      ? '<p>' + t('togetherSolo') + '</p><button type="button" data-action="together-change">' + t('togetherChange') + '</button>'
      : '<p>' + t('togetherIntro') + '</p><div class="together-options">'
        + option('solo', 'togetherSolo', 'togetherSoloHint')
        + option('meet', 'togetherMeet', 'togetherMeetHint') + '</div>')
    + (togetherChoice === 'meet'
      ? '<div class="together-next"><h4>' + t('togetherWelcome') + '</h4><p>' + t('togetherWelcomeHint') + '</p>'
        + '<label for="' + age + '">' + t('togetherAge') + '</label><select id="' + age + '">'
        + '<option value="">' + t('togetherAgeNone') + '</option>'
        + ['under18', '18–24', '25–34', '35–49', '50+'].map(group =>
          '<option>' + (group === 'under18' ? t('togetherUnder18') : group) + '</option>').join('')
        + '</select><p class="quiet-note">' + t('togetherAgeNote') + '</p>'
        + '<button type="button" data-action="together-demo">' + t('togetherTry') + '</button></div>' : '')
    + '</section>';
}

function renderTogether() {
  $('#together').innerHTML = togetherCard(state.people, 'explore');
}

function chooseTogether(choice, source) {
  togetherChoice = choice;
  renderTogether();
  if (source === 'question') {
    if (choice === 'solo') {
      nextQuestion();
      return;
    }
    renderQuestion();
  }
  const card = $('[data-together-source="' + source + '"]');
  const target = choice === 'meet' ? 'select' : choice === 'solo' ? '[data-action="together-change"]' : '.together-option';
  card?.querySelector(target)?.focus();
}

function openTogetherDemo(button, source) {
  const dialog = $('#together-dialog');
  dialog.dataset.source = source;
  // The demo does not use or retain the optional age selection.
  button.closest('[data-together-source]').querySelector('select').value = '';
  dialog.innerHTML = '<h2 id="together-demo-title">' + t('togetherDemoTitle') + '</h2><p>'
    + t('togetherDemoBody') + '</p><div class="tour-tools">'
    + '<button type="button" data-action="together-return">' + t('togetherReturn') + '</button>'
    + '<button type="button" data-action="together-continue">' + t('togetherContinue') + '</button></div>';
  dialog.showModal();
}

function openQuestionnaire(){stopAudio();lastFocus=document.activeElement;draft ??= structuredClone(currentPreferences());renderQuestion();$('#questionnaire-dialog').showModal();focusQuestion();}
function focusQuestion(){$('#question-title').focus();}
function optionCard(value,label,icon,selected,multiple=false){return `<button class="answer-card" data-answer="${value}" aria-pressed="${selected}" type="button"><span>${icon}</span><strong>${label}</strong><i>${selected?'✓':multiple?'+':'○'}</i></button>`;}
const questionCount = 4;
function renderTourDecision(questionHeader) {
  const {ids, confirming} = pendingTour;
  const card = (action, icon, title, description, disabled = false) =>
    `<button type="button" class="answer-card" data-action="${action}" ${disabled ? 'disabled' : ''}>
      <span aria-hidden="true">${icon}</span><div><strong>${t(title)}</strong><small>${t(description)}</small></div>
    </button>`;
  const recommendations = ids.map(id => {
    const activity = activities.find(item => item.id === id);
    return `<li>${activityName(activity)}${state.tour.includes(id) ? ` <small>${t('tourIncluded')}</small>` : ''}</li>`;
  }).join('');
  $('#questionnaire').innerHTML = `${questionHeader}
    <button type="button" class="guide-back" data-action="tour-proposal-back">${t('back')}</button>
    <h2 id="question-title" tabindex="-1">${t(confirming ? 'tourReplaceQuestion' : 'tourProposalTitle')}</h2>
    ${confirming ? `<div class="tour-tools">
      <button type="button" data-action="tour-proposal-back">${t('cancelDeleteTour')}</button>
      <button type="button" class="primary" data-action="tour-replace-confirm">${t('tourReplaceConfirm')}</button>
    </div>` : `
      <p>${t('tourProposalIntro')}</p>
      <div class="tour-proposal-list">
        <h3>${t('tourProposalStations')}</h3>
        ${ids.length ? `<ul>${recommendations}</ul>` : `<p>${t('tourNoSuggestions')}</p>`}
      </div>
      <div class="answer-grid tour-proposal-options">
        ${card('tour-replace-review','↻','tourProposalReplace','tourProposalReplaceText',!ids.length)}
        ${card('tour-proposal-add','+','tourProposalAdd','tourProposalAddText',!ids.length)}
        ${card('tour-proposal-keep','✓','tourProposalKeep','tourProposalKeepText')}
      </div>`}`;
}

function renderQuestion(){
const questionHeader=`<div class="question-top"><span class="section-label">${language==='de'?'EURE TOUR, EUER TEMPO':'YOUR TOUR, YOUR PACE'} · ${Math.min(questionStep+1,questionCount)} / ${questionCount}</span><div class="question-language"><button data-language="de" lang="de" aria-label="Deutsch" aria-pressed="${language==='de'}"><span class="language-label">DE</span></button><button data-language="en" lang="en" aria-label="English" aria-pressed="${language==='en'}"><span class="language-label">EN</span></button><button data-action="close-question" aria-label="${t('close')}">×</button></div></div>`;
if (pendingTour) { renderTourDecision(questionHeader); return; }
const titles=['q1','q3','q4','q5','summary'];const summary=questionStep===questionCount;let cards='';
if(questionStep===0){cards=[1,2,3].map((size,i)=>optionCard(['solo','duo','group'][i],personText(size),['♙','♡','♧'][i],draft.people===size)).join('');}
if(questionStep===1)cards=interestKeys.map((k,i)=>optionCard(k,t(k),['♡','↔','✎','♣'][i],draft.interests.includes(k),true)).join('');
if(questionStep===2)cards=['active','quiet','talk','mix'].map((k,i)=>optionCard(k,t(k),['⚑','▤','☏','<svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M5.6 18.4L18.4 5.6"/></svg>'][i],draft.style===k)).join('');
if(questionStep===3)cards=['yes','no'].map(k=>optionCard(k,t(k),k==='yes'?'↔':'○',draft.accessibleAnswer===k||(draft.accessibleAnswer===undefined&&draft.accessible&&k==='yes'))).join('');
$('#questionnaire').innerHTML=`${questionHeader}<progress class="question-progress" value="${questionStep}" max="${questionCount}" aria-label="${t('questionnaire')}"></progress><h2 id="question-title" tabindex="-1">${t(titles[questionStep])}</h2><p class="quiet-note">${summary?t('results'):questionStep===1?t('multi'):t('optional')}</p>${summary?`<div class="question-summary">${preferencesSummary(draft)}</div><p>${t('tourSummaryNote')}</p>`:`<div class="answer-grid">${cards}</div>${questionStep===0?togetherCard(draft.people,'question'):''}`}${questionStep===3?`<p class="access-explanation">${t('accessNote')}</p>`:''}<div class="question-actions"><button data-action="question-back" ${questionStep===0?"disabled":""}>${language==="de"?"Vorherige Frage":"Previous question"}</button>${!summary?`<button data-action="question-skip">${t('skip')}</button>`:''}<button class="primary" data-action="${summary?'generate':'question-next'}">${t(summary?'generate':'next')}</button></div><button class="text-button" data-action="skip-all">${t('skipAll')}</button>`;
}
function setAnswer(value){if(questionStep===0){draft.visit=value;draft.count=value==='solo'?1:value==='duo'?2:3;draft.people=Math.min(draft.count,3);}if(questionStep===1){draft.interest='';draft.interests=value==='everything'?(draft.interests.includes(value)?[]:[value]):draft.interests.includes(value)?draft.interests.filter(k=>k!==value):[...draft.interests.filter(k=>k!=='everything'),value];}if(questionStep===2)draft.style=value;if(questionStep===3){draft.accessible=value==='yes';draft.accessibleAnswer=value;}renderQuestion();const selected=$(`[data-answer="${value}"]`);selected?.focus();}
function nextQuestion(skip=false){if(skip){if(questionStep===0){draft.visit=null;draft.count=null;draft.people=null;}if(questionStep===1){draft.interests=[];draft.interest='';}if(questionStep===2)draft.style=null;if(questionStep===3){draft.accessible=false;draft.accessibleAnswer=null;}}questionStep=Math.min(questionStep+1,questionCount);renderQuestion();focusQuestion();}
function instructionSpeechParts() {
  const instructions = $('#details .station-instructions');
  // Prefer the complete instructions in the current language; otherwise read only the short description.
  if (!instructions || instructions.lang !== language) {
    const description = $('#details #station-description');
    const text = description?.textContent.trim().replace(/\s+/g, ' ');
    return text ? [text] : [];
  }
  return Array.from(instructions.querySelectorAll('p, li'))
    .filter(block => !block.closest('[data-no-speech]'))
    .map(block => {
      const copy = block.cloneNode(true);
      copy.querySelectorAll('[data-no-speech]').forEach(node => node.remove());
      const text = copy.textContent.trim().replace(/\s+/g, ' ');
      if (text && block.parentElement.tagName === 'OL') {
        const step = Array.from(block.parentElement.children).indexOf(block) + 1;
        return (language === 'de' ? 'Schritt ' : 'Step ') + step + '. ' + text;
      }
      return text;
    })
    .filter(Boolean);
}

function stopAudio() {
  speechUtterance = null;
  audioStatus = 'speechReady';
  if ('speechSynthesis' in window) speechSynthesis.cancel();
}

function renderAudio() {
  const root = $('#audio-guide');
  if (!root) return;
  if (!('speechSynthesis' in window) || !('SpeechSynthesisUtterance' in window)) {
    root.innerHTML = '<p class="quiet-note">' + t('speechUnavailable') + '</p>';
    return;
  }
  const available = instructionSpeechParts().length > 0;
  const active = Boolean(speechUtterance);
  root.innerHTML = '<div class="audio-controls">'
    + '<button data-action="audio-play"' + (available ? '' : ' disabled') + '>▷ ' + t('read') + '</button>'
    + '<button data-action="audio-pause"' + (active ? '' : ' disabled') + '>' + t(audioStatus === 'paused' ? 'resume' : 'pause') + '</button>'
    + '<button data-action="audio-stop"' + (active ? '' : ' disabled') + '>□ ' + t('stop') + '</button>'
    + '</div><p class="quiet-note" role="status">' + t(available ? audioStatus : 'speechNoInstructions') + '</p>';
}

function playAudio() {
  if (!('speechSynthesis' in window) || !('SpeechSynthesisUtterance' in window)) return;
  const parts = instructionSpeechParts();
  if (!parts.length) return;
  stopAudio();
  const locale = language === 'de' ? 'de-DE' : 'en-GB';
  const voice = speechSynthesis.getVoices().find(item => item.lang.toLowerCase().startsWith(language));

  function speakPart(index) {
    const utterance = new SpeechSynthesisUtterance(parts[index]);
    utterance.lang = locale;
    if (voice) utterance.voice = voice;
    speechUtterance = utterance;
    utterance.onend = () => {
      if (speechUtterance !== utterance) return;
      if (index + 1 < parts.length) {
        speakPart(index + 1);
      } else {
        speechUtterance = null;
        audioStatus = 'finished';
        renderAudio();
      }
    };
    utterance.onerror = event => {
      if (speechUtterance !== utterance) return;
      speechUtterance = null;
      audioStatus = ['canceled', 'interrupted'].includes(event.error) ? 'speechReady' : 'speechError';
      renderAudio();
    };
    speechSynthesis.speak(utterance);
  }

  audioStatus = 'speaking';
  speakPart(0);
  renderAudio();
}
function changeLanguage(next){if(!['de','en'].includes(next)||language===next)return;stopAudio();language=next;translateStatic();if(lastNotice)notice(lastNotice);$('#map').dataset.floor='';bindFilters();update();if($('#questionnaire-dialog').open)renderQuestion();persistIfSaved();}
async function shareTour(){const url=new URL(location.href);url.hash=new URLSearchParams({tour:state.tour.join(',')}).toString();try{await navigator.clipboard.writeText(url.href);notice('shareCopied');}catch{$('#share-output').innerHTML=`<label for="tour-link">${t('copyManual')}</label><input id="tour-link" readonly>`;$('#tour-link').value=url.href;$('#tour-link').select();}}
document.addEventListener('click',event=>{const b=event.target.closest('button');if(!b||b.disabled)return;if(b.dataset.language){changeLanguage(b.dataset.language);return;}if(b.dataset.answer){setAnswer(b.dataset.answer);return;}if(b.dataset.clearInterest){state.interests=state.interests.filter(k=>k!==b.dataset.clearInterest);update();persistIfSaved();return;}if(b.dataset.toggle){const id=b.dataset.toggle;const inDetails=!!b.closest('#details');const inCatalog=b.closest('#station-catalog');const editor=b.closest(".tour-editor");const origin=b.closest("details")?.id;toggleStation(id);if(editor){(document.querySelector(`#${origin} [data-in-tour="${id}"]`)||document.querySelector(`#${origin} summary`))?.focus();return;}document.querySelector(`${inDetails?'#details':inCatalog?'#station-catalog':'#tour-overview'} [data-toggle="${id}"]`)?.focus();return;}if(b.dataset.openStation){showStation(b.dataset.openStation, Boolean(b.closest('#tour-overview')));return;}if(b.dataset.show){exploreTourStation(b.dataset.show);return;}if(b.dataset.complete){const id=b.dataset.complete;state.completed=state.completed.includes(id)?state.completed.filter(x=>x!==id):[...state.completed,id];update();savedEnabled=true;persistIfSaved();renderTour();document.querySelector(`[data-complete="${id}"]`)?.focus();return;}
switch(b.dataset.action){case'questionnaire':openQuestionnaire();break;case'manual':navigateGuide('explorer');break;case'question-next':nextQuestion();break;case'question-skip':nextQuestion(true);break;case'question-back':if(questionStep===0){$('#questionnaire-dialog').close();break;}questionStep--;renderQuestion();focusQuestion();break;case'close-question':$('#questionnaire-dialog').close();break;case'skip-all':$('#questionnaire-dialog').close();navigateGuide('explorer');break;case'generate':generateTour();break;
case'tour-proposal-back':
  if (pendingTour.confirming) pendingTour.confirming = false;
  else pendingTour = null;
  renderQuestion();
  focusQuestion();
  break;
case'tour-replace-review':
  if (!pendingTour?.ids.length) break;
  pendingTour.confirming = true;
  renderQuestion();
  focusQuestion();
  break;
case'tour-replace-confirm':
  if (pendingTour?.confirming && pendingTour.ids.length) finishQuestionnaire(pendingTour.ids, pendingTour.profile, 'generated');
  break;
case'tour-proposal-add':addRecommendedStations();break;
case'tour-proposal-keep':finishQuestionnaire(null, null, 'tourKept');break;
case'save':savedEnabled=true;persistIfSaved();if(savedEnabled)notice('saved');renderTour();break;case'delete-save':confirmTourDeletion();break;case'tour-station-details':focusGuideView('details');break;case'reset-progress':state.completed=[];update();persistIfSaved();break;case'together-solo':case'together-meet':case'together-change':{
  const source=b.closest('[data-together-source]').dataset.togetherSource;
  chooseTogether({ 'together-solo':'solo', 'together-meet':'meet', 'together-change':null }[b.dataset.action],source);
  break;
}
case'together-demo':openTogetherDemo(b,b.closest('[data-together-source]').dataset.togetherSource);break;
case'together-return':$('#together-dialog').close();break;
case'guide-back':returnFromGuide(b);break;

case'together-continue':{
  const dialog=$('#together-dialog'),source=dialog.dataset.source;
  dialog.close();
  chooseTogether('solo',source);
  break;
}
case'audio-play':playAudio();break;case'audio-pause':if(audioStatus==='paused'){speechSynthesis.resume();audioStatus='speaking';}else{speechSynthesis.pause();audioStatus='paused';}renderAudio();break;case'audio-stop':stopAudio();renderAudio();break;case'share':shareTour();break;}
});
$('#questionnaire-dialog').addEventListener('close',()=>{pendingTour=null;lastFocus?.focus();});
window.addEventListener('pagehide',stopAudio);
document.addEventListener('input', event => {
  if (event.target.id === 'tour-search') $('#tour-station-results').innerHTML = tourStationResults(event.target.value);
});
document.addEventListener('change', event => {
  const form = event.target.closest('#tour-filter-form');
  if (!form) return;
  const inputs = [...form.elements];
  const index = inputs.indexOf(event.target);
  editTourFilters(form);
  $('#tour-filter-form').elements[index]?.focus({preventScroll:true});
});
document.addEventListener('submit', event => {
  if (event.target.id === 'tour-filter-form') event.preventDefault();
});
document.addEventListener('click', event => {
  const link = event.target.closest('a[href^="#"]');
  if (!link || event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const target = link.getAttribute('href').slice(1) || 'home';
  if (!['home','explorer','station-catalog','details','tour-overview','projekt','legal-notice'].includes(target)) return;
  event.preventDefault();
  navigateGuide(target);
});
window.addEventListener('popstate', () => {
  guideTrail = [];
  showMapReturn = false;
  showTourReturn = false;
  syncTourView();
  renderGuideBack();
});
window.addEventListener('hashchange', syncTourView);
restore();syncTourView();translateStatic();bindFilters();syncControls();$('#map').dataset.floor='';update();
