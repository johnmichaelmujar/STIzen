// @ts-nocheck
/* ============================================================
   DATA STORE (Simulated)
   ============================================================ */
const DATA = {
  roles: {
    admin:     { label:'Administrator',  nav:['dashboard','faculty-shs-schedule','faculty-college-schedule','faculty-exam-schedule','faculty-history','shs-schedule','college-schedule','rooms','exam','faculty','students','subjects','users','audit-logs','schedule-versions','event-board','settings'] },
    registrar: { label:'Registrar',      nav:['dashboard','shs-schedule','college-schedule','exam','rooms','faculty','students','subjects','schedule-versions','settings'] },
    dept_head: { label:'Department Head',nav:['dh-dashboard','faculty-shs-schedule','faculty-college-schedule','faculty-exam-schedule','faculty-history','dh-schedule','dh-exam','dh-faculty','dh-sections','dh-subjects','dh-reports','shs-schedule','college-schedule','exam','rooms','faculty','students','settings'] },
    principal: { label:'School Administrator',      nav:['dashboard','shs-schedule','college-schedule','exam','faculty','rooms','audit-logs','settings'] },
    faculty:   { label:'Faculty',        nav:['faculty-portal','faculty-shs-schedule','faculty-college-schedule','faculty-exam-schedule','faculty-history','settings'] },
    student:   { label:'Student',        nav:['student-dashboard','student-class-schedule','student-exam-schedule','settings'] },
  },

  users: [
    {id:1,name:'Administrator User',   role:'admin',      email:'admin@naga.sti.edu.ph',       dept:'Administration',  active:true},
    {id:2,name:'Maria Santos',         role:'registrar',  email:'m.santos@naga.sti.edu.ph',    dept:'Registrar',       active:true},
    {id:3,name:'Ana Dela Cruz',        role:'faculty',    email:'a.delacruz@naga.sti.edu.ph',  dept:'BSIT Faculty',    active:true},
    {id:7, name:'Quinoñes, Kim Chesca F.', role:'dept_head', email:'shsdepartmenthead@naga.sti.edu.ph',  dept:'SHS Department Head',  active:true},
    {id:9, name:'Anadon, John Darrell D.', role:'dept_head', email:'bsitdepartmenthead@naga.sti.edu.ph', dept:'BSIT Department Head', active:true},
    {id:10,name:'Barbara, Emee DC.',       role:'dept_head', email:'bshmdepartmenthead@naga.sti.edu.ph', dept:'BSHM Department Head', active:true},
    {id:8,name:'Balug, Jefthy T.',      role:'principal',  email:'principal@naga.sti.edu.ph',    dept:'School Administrator', active:true},
    {id:4,name:'Juan Cruz',            role:'student',    email:'j.cruz@naga.sti.edu.ph',      dept:'Accountancy, Business & Management||ABM-11A', active:true},
  ],

  shsSchedule: [
  ],

  collegeSchedule: [
  ],

  examSchedule: {
    shs:[
    ],
    college:[
    ]
  },

  faculty:[],

  subjects: {
    shs: {},      // { 'ABM-11': ['Subject1',...], 'ABM-12': [...], ... } keyed by strand-gradeLevel
    college: {}   // { 'BSIT-1': ['Subject1',...], 'BSIT-2': [...], ... } keyed by course-yearLevel
  },

  rooms:[
    {id:'RM101', name:'Room 101', type:'Regular', capacity:40, status:'Available'},
    {id:'RM102', name:'Room 102', type:'Regular', capacity:40, status:'Available'},
    {id:'RM103', name:'Room 103', type:'Regular', capacity:40, status:'Available'},
    {id:'RM104', name:'Room 104', type:'Regular', capacity:40, status:'Available'},
    {id:'RM105', name:'Room 105', type:'Regular', capacity:40, status:'Available'},
    {id:'RM106', name:'Room 106', type:'Regular', capacity:40, status:'Available'},
    {id:'RM107', name:'Room 107', type:'Regular', capacity:40, status:'Available'},
    {id:'RM201', name:'Room 201', type:'Regular', capacity:40, status:'Available'},
    {id:'RM202', name:'Room 202', type:'Regular', capacity:40, status:'Available'},
    {id:'RM203', name:'Room 203', type:'Regular', capacity:40, status:'Available'},
    {id:'RM204', name:'Room 204', type:'Regular', capacity:40, status:'Available'},
    {id:'RM205', name:'Room 205', type:'Regular', capacity:40, status:'Available'},
    {id:'RM206', name:'Room 206', type:'Regular', capacity:40, status:'Available'},
    {id:'RM207', name:'Room 207', type:'Regular', capacity:40, status:'Available'},
    {id:'RM301', name:'Room 301', type:'Regular', capacity:40, status:'Available'},
    {id:'RM302', name:'Room 302', type:'Regular', capacity:40, status:'Available'},
    {id:'RM303', name:'Room 303', type:'Regular', capacity:40, status:'Available'},
    {id:'RM304', name:'Room 304', type:'Regular', capacity:40, status:'Available'},
    {id:'RM305', name:'Room 305', type:'Regular', capacity:40, status:'Available'},
    {id:'RM306', name:'Room 306', type:'Regular', capacity:40, status:'Available'},
    {id:'RM307', name:'Room 307', type:'Regular', capacity:40, status:'Maintenance'},
    {id:'GRF01',name:'Comlab 1 (GRF01)', type:'Computer', capacity:40, status:'Available'},
    {id:'MEZ03',name:'Comlab 2 (MEZ03)', type:'Computer', capacity:40, status:'Available'},
  ],

  auditLogs:[],

  students:[],

  eventBoard: [],   // [{ id, title, description, imageData, postedBy, postedAt }]

  notifications: [], // [{ id, ts, type, title, message, roles, readBy:[], meta:{} }]

  scheduleVersions: [], // [{ id, ts, label, ayTerm, changedBy, changeType, description, snapshot:{shsSchedule,collegeSchedule,examSchedule} }]

  branding: { logoData: null, schoolLogoData: null, appName: 'STIzen' },
  termLocked: false,
  schedulePublished: false,
  lockedSections: {},   // { 'shs:BSIT-1A': true, 'college:ABM-11A': true, 'exam-shs:ABM-11A': true, ... }
  publishedSections: {}, // { 'shs:ABM-11A': true, 'college:BSIT-1A': true, ... }
  activeAY: '2025-2026',
  activeTerm: '2nd Semester',

  academicYears: [
    '2020-2021','2021-2022','2022-2023','2023-2024','2024-2025','2025-2026'
  ],
  archivedAcademicYears: [],
  academicTerms: ['1st Semester','2nd Semester'],

  /* ---- COURSE MANAGEMENT DATA ---- */
  shsStrands: [
    { id:'ABM',   name:'Accountancy, Business & Management',       sections:[{name:'11A',merged:false},{name:'11B',merged:false},{name:'12A',merged:false},{name:'12B',merged:false}] },
    { id:'STEM',  name:'Science, Technology, Engineering & Math',  sections:[{name:'11A',merged:false},{name:'11B',merged:false},{name:'12A',merged:false},{name:'12B',merged:false}] },
    { id:'HUMSS', name:'Humanities & Social Sciences',             sections:[{name:'11A',merged:false},{name:'11B',merged:false},{name:'12A',merged:false},{name:'12B',merged:false}] },
    { id:'MAWD',  name:'Media Arts & Web Design',                  sections:[{name:'11A',merged:false},{name:'11B',merged:false},{name:'12A',merged:false},{name:'12B',merged:false}] },
  ],
  collegeCourses: [
    { id:'BSIT', name:'Bachelor of Science in Information Technology', sections:[
      {name:'1A',merged:false},{name:'1B',merged:false},
      {name:'2A',merged:false},{name:'2B',merged:false},
      {name:'3',merged:true,mergedNote:'3rd yr merged'},
      {name:'4',merged:true,mergedNote:'4th yr merged'},
    ]},
    { id:'BSHM', name:'Bachelor of Science in Hospitality Management', sections:[
      {name:'1A',merged:false},{name:'1B',merged:false},
      {name:'2A',merged:false},{name:'2B',merged:false},
      {name:'3',merged:true,mergedNote:'3rd yr merged'},
      {name:'4',merged:true,mergedNote:'4th yr merged'},
    ]},
  ],
};

/* ============================================================
   LOCALSTORAGE PERSISTENCE
   ============================================================ */
const DB_KEY = 'stizen_db_v7';
const PERSIST_KEYS = [
  'shsSchedule','collegeSchedule','examSchedule',
  'faculty','rooms','students','users','subjects',
  'shsStrands','collegeCourses',
  'termLocked','schedulePublished','auditLogs',
  'lockedSections','publishedSections',
  'academicYears','academicTerms','archivedAcademicYears','activeAY','activeTerm',
  'eventBoard','notifications','branding','scheduleVersions'
];

/* ============================================================
   MODERN SVG STAT ICON HELPER
   Usage: svgStatIcon(svgPath, color, bgColor)
   ============================================================ */
function svgStatIcon(paths, stroke, bg){
  return `<div style="background:${bg};border-radius:12px;width:44px;height:44px;display:flex;align-items:center;justify-content:center;flex-shrink:0"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="${stroke}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${paths}</svg></div>`;
}
const SVGI = {
  // blue
  calendar:    ()=>svgStatIcon('<rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>','#2563eb','#eff6ff'),
  school:      ()=>svgStatIcon('<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>','#2563eb','#eff6ff'),
  faculty:     ()=>svgStatIcon('<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>','#2563eb','#eff6ff'),
  book:        ()=>svgStatIcon('<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>','#2563eb','#eff6ff'),
  bookmark:    ()=>svgStatIcon('<path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>','#2563eb','#eff6ff'),
  grid:        ()=>svgStatIcon('<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>','#2563eb','#eff6ff'),
  units:       ()=>svgStatIcon('<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>','#2563eb','#eff6ff'),
  // green
  checkCircle: ()=>svgStatIcon('<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>','#16a34a','#f0fdf4'),
  users:       ()=>svgStatIcon('<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>','#16a34a','#f0fdf4'),
  classToday:  ()=>svgStatIcon('<rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/><polyline points="9 16 11 18 15 14"/>','#16a34a','#f0fdf4'),
  user:        ()=>svgStatIcon('<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>','#16a34a','#f0fdf4'),
  // red
  alert:       ()=>svgStatIcon('<path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>','#dc2626','#fef2f2'),
  wrench:      ()=>svgStatIcon('<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>','#dc2626','#fef2f2'),
  door:        ()=>svgStatIcon('<path d="M3 9v11a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1V9"/><path d="M21 9H3M9 21V9m6 0v12"/><path d="M3 3h18v6H3z"/>','#dc2626','#fef2f2'),
  // yellow
  clipboard:   ()=>svgStatIcon('<path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect x="8" y="2" width="8" height="4" rx="1" ry="1"/><line x1="9" y1="12" x2="15" y2="12"/><line x1="9" y1="16" x2="15" y2="16"/>','#ca8a04','#fefce8'),
  proctor:     ()=>svgStatIcon('<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>','#ca8a04','#fefce8'),
  laptop:      ()=>svgStatIcon('<rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="2" y1="20" x2="22" y2="20"/>','#ca8a04','#fefce8'),
};


// Auto-sort courses/strands and their sections alphabetically
function sortCourseData(){
  if(DATA.shsStrands){
    DATA.shsStrands.sort((a,b)=>a.name.localeCompare(b.name));
    DATA.shsStrands.forEach(s=>{ if(s.sections) s.sections.sort((a,b)=>a.name.localeCompare(b.name)); });
  }
  if(DATA.collegeCourses){
    DATA.collegeCourses.sort((a,b)=>a.name.localeCompare(b.name));
    DATA.collegeCourses.forEach(c=>{ if(c.sections) c.sections.sort((a,b)=>a.name.localeCompare(b.name)); });
  }
}
function saveDB(){
  sortCourseData();
  try {
    const snapshot = {};
    PERSIST_KEYS.forEach(k => { snapshot[k] = DATA[k]; });
    localStorage.setItem(DB_KEY, JSON.stringify(snapshot));
  } catch(e){
    if(e && (e.name === 'QuotaExceededError' || e.code === 22)){
      // Fallback: re-compress event images to tiny size and retry
      try {
        const snapshot = {};
        PERSIST_KEYS.forEach(k => { snapshot[k] = DATA[k]; });
        if(snapshot.eventBoard && snapshot.eventBoard.length){
          snapshot.eventBoard = snapshot.eventBoard.map(ev => {
            if(!ev.imageData) return ev;
            try {
              const canvas = document.createElement('canvas');
              const img = new Image();
              img.src = ev.imageData;
              canvas.width = 400; canvas.height = 250;
              canvas.getContext('2d').drawImage(img, 0, 0, 400, 250);
              return Object.assign({}, ev, { imageData: canvas.toDataURL('image/jpeg', 0.40) });
            } catch(ce){ return Object.assign({}, ev, { imageData: null }); }
          });
        }
        localStorage.setItem(DB_KEY, JSON.stringify(snapshot));
        showToast('\u26A0\uFE0F Storage almost full \u2014 event images were compressed further to save space.','warning');
      } catch(e2){
        console.warn('STIzen: still could not save after fallback compression', e2);
        showToast('\u26A0\uFE0F Storage full \u2014 data was NOT saved! Please delete some events or go to Settings \u2192 Data Backup to export.','error');
      }
    } else {
      console.warn('STIzen: could not save to localStorage', e);
    }
  }
}

function loadDB(){
  try {
    const raw = localStorage.getItem(DB_KEY);
    if(!raw) return;
    const snapshot = JSON.parse(raw);
    PERSIST_KEYS.forEach(k => {
      if(snapshot[k] !== undefined) DATA[k] = snapshot[k];
    });
    console.info('STIzen: data loaded from localStorage');
    // Restore lpBgData from its dedicated key if missing from main snapshot
    try {
      const savedLpBg = localStorage.getItem('stizen_lpbg');
      if(savedLpBg){
        if(!DATA.branding) DATA.branding = {};
        if(!DATA.branding.lpBgData) DATA.branding.lpBgData = savedLpBg;
      }
    } catch(bgE){ console.warn('STIzen: could not restore lpBgData', bgE); }
    _loadVersions();
    sortCourseData();
    // Clean up Summer term if it exists in persisted data
    if(DATA.academicTerms) DATA.academicTerms = DATA.academicTerms.filter(t=>t!=='Summer');
    // Ensure lockedSections exists (migration for older saves)
    if(!DATA.lockedSections) DATA.lockedSections = {};
    // Ensure publishedSections exists (migration for older saves)
    if(!DATA.publishedSections) DATA.publishedSections = {};
    // Migrate room IDs that were incorrectly generated (e.g. 4THFLO → 4F)
    // Only migrate if the stored ID looks like a bad generic fallback of the room name
    if(DATA.rooms){
      DATA.rooms.forEach(r=>{
        const correct = generateRoomId(r.name);
        // Only auto-correct if the current ID is exactly what the bad generic fallback produces
        // (strip non-alphanumeric, uppercase, slice 6) — avoids touching intentional IDs like GRF01
        const genericFallback = r.name.replace(/[^a-zA-Z0-9]/g,'').toUpperCase().slice(0,6);
        if(correct && correct !== r.id && r.id === genericFallback){
          const oldId = r.id;
          if(DATA.shsSchedule) DATA.shsSchedule.forEach(s=>{ if(s.room===oldId) s.room=correct; });
          if(DATA.collegeSchedule) DATA.collegeSchedule.forEach(s=>{ if(s.room===oldId) s.room=correct; });
          if(DATA.examSchedule){
            if(DATA.examSchedule.shs) DATA.examSchedule.shs.forEach(e=>{ if(e.room===oldId) e.room=correct; });
            if(DATA.examSchedule.college) DATA.examSchedule.college.forEach(e=>{ if(e.room===oldId) e.room=correct; });
          }
          r.id = correct;
        }
      });
    }
    // Migrate legacy student dept format (e.g. 'ABM-11A') to new format ('FullName||ABM-11A')
    if(DATA.users){
      DATA.users.forEach(u=>{
        if(u.role==='student' && u.dept && !u.dept.includes('||')){
          const secLabel=u.dept;
          const dashIdx=secLabel.indexOf('-');
          const strandId=dashIdx>-1?secLabel.substring(0,dashIdx):secLabel;
          const found=[...DATA.shsStrands,...DATA.collegeCourses].find(x=>x.id===strandId);
          if(found) u.dept=found.name+'||'+secLabel;
        }
      });
    }
  } catch(e){
    console.warn('STIzen: could not load from localStorage', e);
    // Do NOT wipe localStorage — preserve data so user doesn't lose everything
  }
}

function resetDB(){
  confirmAction('Reset All Data', 'Reset ALL data to factory defaults? This cannot be undone.', ()=>{
    localStorage.removeItem(DB_KEY);
    setTimeout(() => location.reload(), 1500);
  }, {danger:true, confirmLabel:'Reset'});
}

/* ============================================================
   SCHEDULE VERSIONING
   ============================================================ */
const VERSIONS_KEY = 'stizen_versions_v1';
const MAX_VERSIONS  = 50; // keep latest 50 snapshots

function _loadVersions(){
  try {
    const raw = localStorage.getItem(VERSIONS_KEY);
    if(!raw) return;
    const arr = JSON.parse(raw);
    if(Array.isArray(arr)) DATA.scheduleVersions = arr;
  } catch(e){ DATA.scheduleVersions = []; }
}

function _saveVersions(){
  try {
    localStorage.setItem(VERSIONS_KEY, JSON.stringify(DATA.scheduleVersions||[]));
  } catch(e){ console.warn('STIzen: could not persist versions', e); }
}

/**
 * Call this BEFORE mutating shsSchedule / collegeSchedule / examSchedule.
 * description – short human-readable note, e.g. "Added STEM-11A subject"
 * changeType  – 'Class Scheduling' | 'Exam Scheduling' | 'Both'
 */
function captureScheduleVersion(description, changeType){
  if(!DATA.scheduleVersions) DATA.scheduleVersions = [];
  const vId = Date.now() + Math.floor(Math.random()*1000);
  const byName = STATE.currentUser?.name || 'System';
  const byRole = STATE.currentRole || 'admin';
  const ayTerm = STATE.shsAYTerm || (DATA.activeAY + ' ' + DATA.activeTerm);
  const snapshot = {
    shsSchedule:     JSON.parse(JSON.stringify(DATA.shsSchedule||[])),
    collegeSchedule: JSON.parse(JSON.stringify(DATA.collegeSchedule||[])),
    examSchedule:    JSON.parse(JSON.stringify(DATA.examSchedule||{shs:[],college:[]}))
  };
  DATA.scheduleVersions.unshift({
    id: vId,
    ts: Date.now(),
    ayTerm,
    changedBy: byName,
    changedByRole: byRole,
    changeType: changeType || 'Class Scheduling',
    description: description || 'Schedule updated',
    snapshot
  });
  // Trim to max
  if(DATA.scheduleVersions.length > MAX_VERSIONS){
    DATA.scheduleVersions = DATA.scheduleVersions.slice(0, MAX_VERSIONS);
  }
  _saveVersions();
}

function restoreScheduleVersion(vId){
  const v = (DATA.scheduleVersions||[]).find(x=>x.id===vId);
  if(!v){ showToast('Version not found','error'); return; }
  confirmAction(
    'Restore Version',
    `Restore schedule to "${v.description}" from ${new Date(v.ts).toLocaleString()}? Current schedule will be overwritten.`,
    ()=>{
      // Capture current state as a version before restoring
      captureScheduleVersion('Auto-snapshot before restore', 'Both');
      DATA.shsSchedule     = JSON.parse(JSON.stringify(v.snapshot.shsSchedule||[]));
      DATA.collegeSchedule = JSON.parse(JSON.stringify(v.snapshot.collegeSchedule||[]));
      DATA.examSchedule    = JSON.parse(JSON.stringify(v.snapshot.examSchedule||{shs:[],college:[]}));
      saveDB();
      addAuditLog('Edit', `Schedule restored to version: "${v.description}" (${new Date(v.ts).toLocaleString()})`);
      showToast('Schedule restored successfully!','success');
      navigateTo('schedule-versions');
    },
    {danger:true, confirmLabel:'Restore'}
  );
}

function deleteScheduleVersion(vId){
  confirmAction('Delete Version','Remove this version from history? This cannot be undone.',()=>{
    DATA.scheduleVersions = (DATA.scheduleVersions||[]).filter(x=>x.id!==vId);
    _saveVersions();
    addAuditLog('Delete','Deleted schedule version');
    showToast('Version deleted','info');
    navigateTo('schedule-versions');
  });
}

function clearAllVersions(){
  confirmAction('Clear All Versions','Delete ALL schedule version history? This cannot be undone.',()=>{
    DATA.scheduleVersions = [];
    _saveVersions();
    addAuditLog('Delete','Cleared all schedule version history');
    showToast('Version history cleared','info');
    navigateTo('schedule-versions');
  },{danger:true,confirmLabel:'Clear All'});
}

function exportVersionJSON(vId){
  const v = (DATA.scheduleVersions||[]).find(x=>x.id===vId);
  if(!v){ showToast('Version not found','error'); return; }
  const blob = new Blob([JSON.stringify(v,null,2)],{type:'application/json'});
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'schedule-version-'+new Date(v.ts).toISOString().slice(0,10)+'.json';
  a.click();
  URL.revokeObjectURL(url);
  addAuditLog('Export', `Exported schedule version: "${v.description}"`);
}

function manualScheduleSnapshot(){
  // Inject modal if not present
  if(!document.getElementById('snapshot-label-modal')){
    const m = document.createElement('div');
    m.id = 'snapshot-label-modal';
    m.className = 'modal-overlay';
    m.innerHTML = `
      <div class="modal" style="max-width:420px">
        <div class="modal-header" style="background:var(--blue,#2563eb);border-radius:12px 12px 0 0;padding:20px 24px;display:flex;align-items:center;justify-content:space-between">
          <div style="display:flex;align-items:center;gap:10px">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>
            <h3 style="color:#fff;font-size:15px;font-weight:700;margin:0">Save Snapshot</h3>
          </div>
          <button class="modal-close" onclick="closeModal('snapshot-label-modal')" style="color:#fff;opacity:.8;font-size:22px;background:none;border:none;cursor:pointer;line-height:1">×</button>
        </div>
        <div class="modal-body" style="padding:24px">
          <p style="font-size:13px;color:var(--gray-500);margin:0 0 14px">Save a snapshot of the current schedule state. You can restore it anytime from version history.</p>
          <label style="display:block;font-size:11px;font-weight:700;color:var(--gray-500);text-transform:uppercase;letter-spacing:.05em;margin-bottom:6px">Snapshot Label <span style="font-weight:400;color:var(--gray-400)">(optional)</span></label>
          <input id="snapshot-label-input" type="text" value="Manual snapshot" placeholder="e.g. Before major changes"
            style="width:100%;padding:10px 14px;border:1.5px solid var(--gray-200);border-radius:8px;font-size:14px;box-sizing:border-box;outline:none;transition:border-color .15s"
            onfocus="this.style.borderColor='var(--blue)'" onblur="this.style.borderColor='var(--gray-200)'"
            onkeydown="if(event.key==='Enter')document.getElementById('snapshot-save-btn').click()"/>
        </div>
        <div class="modal-footer" style="padding:14px 24px;border-top:1px solid var(--gray-100);display:flex;justify-content:flex-end;gap:10px">
          <button class="btn btn-secondary" onclick="closeModal('snapshot-label-modal')" style="padding:9px 20px;border-radius:8px">Cancel</button>
          <button id="snapshot-save-btn" class="btn btn-primary" style="padding:9px 22px;border-radius:8px;display:inline-flex;align-items:center;gap:7px" onclick="confirmManualSnapshot()">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/></svg>
            Save Snapshot
          </button>
        </div>
      </div>`;
    document.body.appendChild(m);
  }
  const inp = document.getElementById('snapshot-label-input');
  if(inp) { inp.value = 'Manual snapshot'; setTimeout(()=>{ inp.select(); },120); }
  document.getElementById('snapshot-label-modal').classList.add('show');
}

function confirmManualSnapshot(){
  const label = (document.getElementById('snapshot-label-input')?.value||'').trim() || 'Manual snapshot';
  closeModal('snapshot-label-modal');
  captureScheduleVersion(label, 'Both');
  addAuditLog('Create','Manual schedule snapshot saved: '+label);
  showToast('Snapshot saved!','success');
  navigateTo('schedule-versions');
}

function showVersionDiff(vId){
  const v = (DATA.scheduleVersions||[]).find(x=>x.id===vId);
  if(!v){ showToast('Version not found','error'); return; }
  const curShs  = DATA.shsSchedule||[];
  const curCol  = DATA.collegeSchedule||[];
  const prevShs = v.snapshot.shsSchedule||[];
  const prevCol = v.snapshot.collegeSchedule||[];

  function diffEntries(prev, cur, label){
    const prevIds = new Set(prev.map(x=>x.id));
    const curIds  = new Set(cur.map(x=>x.id));
    const added   = cur.filter(x=>!prevIds.has(x.id));
    const removed = prev.filter(x=>!curIds.has(x.id));
    const changed = cur.filter(x=>{
      if(!prevIds.has(x.id)) return false;
      const p = prev.find(y=>y.id===x.id);
      return JSON.stringify(x)!==JSON.stringify(p);
    });
    let rows = '';
    added.forEach(x=> rows+=`<tr><td><span class="badge badge-green">+Added</span></td><td>${label}</td><td>${x.subject||'—'}</td><td>${x.section||'—'}</td><td>${x.faculty||x.instructor||'—'}</td><td>${x.room||'—'}</td></tr>`);
    removed.forEach(x=> rows+=`<tr><td><span class="badge badge-red">–Removed</span></td><td>${label}</td><td>${x.subject||'—'}</td><td>${x.section||'—'}</td><td>${x.faculty||x.instructor||'—'}</td><td>${x.room||'—'}</td></tr>`);
    changed.forEach(x=> rows+=`<tr><td><span class="badge badge-yellow">~Modified</span></td><td>${label}</td><td>${x.subject||'—'}</td><td>${x.section||'—'}</td><td>${x.faculty||x.instructor||'—'}</td><td>${x.room||'—'}</td></tr>`);
    return rows;
  }

  const diffRows = diffEntries(prevShs, curShs, 'SHS') + diffEntries(prevCol, curCol, 'Tertiary');

  const existing = document.getElementById('version-diff-modal');
  if(existing) existing.remove();
  const modal = document.createElement('div');
  modal.id = 'version-diff-modal';
  modal.className = 'modal-overlay show';
  modal.innerHTML = `
  <div class="modal" style="max-width:760px;width:100%">
    <div class="modal-header" style="background:#1e3a8a">
      <h3 style="color:#fff;margin:0">Compare: Current vs Version</h3>
      <button class="modal-close" onclick="document.getElementById('version-diff-modal').remove()" style="color:#fff">×</button>
    </div>
    <div class="modal-body" style="padding:20px">
      <div style="background:#f8fafc;border:1px solid var(--gray-200);border-radius:8px;padding:12px 16px;margin-bottom:16px;font-size:13px">
        <strong>Version:</strong> ${v.description} &nbsp;|&nbsp;
        <strong>Saved:</strong> ${new Date(v.ts).toLocaleString()} &nbsp;|&nbsp;
        <strong>By:</strong> ${v.changedBy}
      </div>
      ${diffRows ? `
      <div style="overflow-x:auto">
        <table style="width:100%;border-collapse:collapse;font-size:12px">
          <thead><tr style="background:#1e3a8a;color:#fff">
            <th style="padding:8px 10px;text-align:left">Change</th>
            <th style="padding:8px 10px;text-align:left">Type</th>
            <th style="padding:8px 10px;text-align:left">Subject</th>
            <th style="padding:8px 10px;text-align:left">Section</th>
            <th style="padding:8px 10px;text-align:left">Faculty</th>
            <th style="padding:8px 10px;text-align:left">Room</th>
          </tr></thead>
          <tbody>${diffRows}</tbody>
        </table>
      </div>` : `<div style="text-align:center;padding:32px;color:var(--gray-400);font-size:14px">✅ No differences found — current schedule matches this version.</div>`}
    </div>
    <div class="modal-footer">
      <button class="btn btn-secondary" onclick="document.getElementById('version-diff-modal').remove()">Close</button>
      <button class="btn btn-primary" onclick="document.getElementById('version-diff-modal').remove();restoreScheduleVersion(${vId})">Restore This Version</button>
    </div>
  </div>`;
  document.body.appendChild(modal);
}

/* ============================================================
   APP STATE
   ============================================================ */
let STATE = {
  currentRole: 'admin',
  currentUser: null,
  currentPage: 'dashboard',
  settingsOpen: false,
  sessionTimer: null,
  sessionSeconds: 300,
  usersTab: 'faculty',
  examSubTab: 'shs',
  examAYTerm: '2025-2026 2nd Semester',
  facultyAY: '2025-2026',
  facultyTerm: '2nd Semester',
  facultyAYTerm: '2025-2026 2nd Semester',
  facultyDept: 'All',
  examShsSection: '',
  examCollegeSection: '',
  examShsGrading: 'Midterm',
  examCollegeGrading: 'Prelim',
  charts: {},
  shsAY: '2025-2026',
  shsTerm: '2nd Semester',
  shsAYTerm: '2025-2026 2nd Semester',
  shsSection: '',
  collegeAY: '2025-2026',
  collegeTerm: '2nd Semester',
  collegeAYTerm: '2025-2026 2nd Semester',
  collegeSection: '',
};

/* ============================================================
   NAV DEFINITIONS
   ============================================================ */
const NAV_ITEMS = {
  dashboard:         { label:'Dashboard' },
  'shs-schedule':    { label:'Senior High School' },
  'college-schedule':{ label:'Tertiary' },
  rooms:             { label:'Room Availability' },
  exam:              { label:'Exam Scheduling' },
  faculty:           { label:'Faculty' },
  students:          { label:'Course & Section' },
  'audit-logs':      { label:'Audit Logs' },
  users:             { label:'User Management' },
  'audit-logs':        { label:'Audit Logs' },
  'schedule-versions': { label:'Schedule Versions' },
  settings:            { label:'Settings' },
  'faculty-portal':              { label:'Dashboard' },
  'faculty-shs-schedule':        { label:'SHS Schedule' },
  'faculty-college-schedule':    { label:'Tertiary Schedule' },
  'faculty-exam-schedule':       { label:'Exam & Proctoring' },
  'faculty-history':             { label:'Teaching History' },
  'student-portal':           { label:'My Schedule' },
  'student-dashboard':        { label:'Dashboard' },
  'student-class-schedule':   { label:'Class Scheduling' },
  'student-exam-schedule':    { label:'Exam Scheduling' },
  'student-profile':          { label:'My Profile' },
  'event-board':              { label:'Event Board' },
  'dh-dashboard':  { label:'Dashboard' },
  'dh-schedule':   { label:'Class Scheduling' },
  'dh-exam':       { label:'Exam Scheduling' },
  'dh-faculty':    { label:'Faculty Management' },
  'dh-sections':   { label:'Section Management' },
  'dh-subjects':   { label:'Subject Management' },
  'dh-reports':    { label:'Reports & Exports' },
};

/* ============================================================
   PASSWORD POLICY & HASHING (9.1.4 & 9.1.5)
   ============================================================ */

/**
 * Validates password against strong policy (9.1.4):
 * - Minimum 8 characters
 * - At least one uppercase letter
 * - At least one lowercase letter
 * - At least one digit
 * - At least one special character
 * Returns null if valid, or an error string if invalid.
 */
function validatePasswordPolicy(pw) {
  if (!pw || pw.length < 8)
    return 'Password must be at least 8 characters long.';
  if (!/[A-Z]/.test(pw))
    return 'Password must contain at least one uppercase letter.';
  if (!/[a-z]/.test(pw))
    return 'Password must contain at least one lowercase letter.';
  if (!/[0-9]/.test(pw))
    return 'Password must contain at least one number.';
  if (!/[^A-Za-z0-9]/.test(pw))
    return 'Password must contain at least one special character (e.g. @, #, $, !).';
  return null;
}

/**
 * Hashes a password using SHA-256 via Web Crypto API (9.1.5).
 * Returns a hex string. Always use this before storing or comparing passwords.
 */
async function hashPassword(pw) {
  const encoder = new TextEncoder();
  const data = encoder.encode(pw);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

/* ============================================================
   LOGIN
   ============================================================ */
function showEmailForm(){
  document.getElementById('lp-signin-btn-wrap').style.display = 'none';
  document.getElementById('lp-email-form-wrap').style.display = 'block';
  setTimeout(()=>document.getElementById('login-email-input').focus(), 100);
}

function quickLogin(role){
  // legacy — kept for compatibility
  quickLoginNew(role);
}

function quickLoginNew(role){
  const u = DATA.users.find(x=>x.role===role);
  if(!u){ showToast('No user found for role: '+role,'error'); return; }
  // Pre-fill and skip straight to password step
  document.getElementById('login-email-input').value = u.email;
  loginEmailNext(true); // true = skip whitelist check for demo
  setTimeout(()=>{
    document.getElementById('login-pass').value = 'Pass@2024';
  }, 50);
}

/* ============================================================
   NEW LOGIN FLOW FUNCTIONS
   ============================================================ */
function loginEmailNext(skipCheck){
  const emailEl = document.getElementById('login-email-input');
  const email = (emailEl?.value||'').trim().toLowerCase();
  const errEl = document.getElementById('lp-email-err');
  errEl.style.display = 'none';

  if(!email){ errEl.textContent='Please enter your STI email.'; errEl.style.display='block'; return; }
  if(!email.endsWith('@naga.sti.edu.ph')){ errEl.textContent='Please use your STI institutional email (@naga.sti.edu.ph).'; errEl.style.display='block'; return; }

  // Check whitelist
  const found = DATA.users.find(u => u.email.toLowerCase() === email);
  if(!found && !skipCheck){
    errEl.textContent='Email not registered. Contact your administrator.';
    errEl.style.display='block';
    return;
  }

  const user = found || DATA.users.find(u=>u.email.toLowerCase()===email);
  // Store for next step
  document.getElementById('login-user').value = email;
  document.getElementById('login-role').value = user ? user.role : '';
  document.getElementById('lp-pw-email-label').textContent = email;
  // Show password step
  document.getElementById('lp-step-email').style.display = 'none';
  document.getElementById('lp-step-password').style.display = 'block';
  setTimeout(()=>document.getElementById('login-pass').focus(), 100);
}

function loginGoBack(stepId){
  ['lp-step-email','lp-step-password','lp-step-firsttime'].forEach(id=>{
    const el = document.getElementById(id);
    if(el) el.style.display = id===stepId ? 'block' : 'none';
  });
  if(stepId==='lp-step-email'){
    const errEl = document.getElementById('lp-email-err');
    if(errEl) errEl.style.display='none';
  }
}

function toggleLoginPw(){
  const inp = document.getElementById('login-pass');
  const eye = document.getElementById('lp-pw-eye');
  if(!inp) return;
  if(inp.type==='password'){
    inp.type='text';
    eye.innerHTML='<path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/>';
  } else {
    inp.type='password';
    eye.innerHTML='<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>';
  }
}

/* ---- First Time Login Flow ---- */
let _ftEmail = '';

function showFirstTimeFlow(){
  ['lp-step-email','lp-step-password'].forEach(id=>{ document.getElementById(id).style.display='none'; });
  document.getElementById('lp-step-firsttime').style.display='block';
  ['ft-substep-email','ft-substep-otp','ft-substep-setpw','ft-substep-success'].forEach((id,i)=>{
    document.getElementById(id).style.display = i===0?'block':'none';
  });
  document.getElementById('ft-email').value='';
  document.getElementById('ft-email-err').style.display='none';
  setTimeout(()=>document.getElementById('ft-email').focus(),100);
}

function ftCheckEmail(){
  const email = (document.getElementById('ft-email').value||'').trim().toLowerCase();
  const errEl = document.getElementById('ft-email-err');
  errEl.style.display='none';

  if(!email){ errEl.textContent='Please enter your STI email.'; errEl.style.display='block'; return; }
  if(!email.endsWith('@naga.sti.edu.ph')){ errEl.textContent='Only @naga.sti.edu.ph emails are accepted.'; errEl.style.display='block'; return; }

  const found = DATA.users.find(u=>u.email.toLowerCase()===email);
  if(!found){
    errEl.textContent='Email not registered. Please contact your administrator to register your account.';
    errEl.style.display='block';
    return;
  }
  if(found.passwordSet){
    errEl.textContent='This account is already activated. Please use the login page.';
    errEl.style.display='block';
    return;
  }

  _ftEmail = email;
  document.getElementById('ft-otp-email-label').textContent = email;
  // Show OTP step
  document.getElementById('ft-substep-email').style.display='none';
  document.getElementById('ft-substep-otp').style.display='block';
  document.querySelectorAll('.ft-otp-inp').forEach(i=>i.value='');
  document.querySelector('.ft-otp-inp').focus();
  showToast('Verification code sent! (Demo: 123456)','info');
}

function ftOtpMove(el, idx){
  el.value = el.value.replace(/[^0-9]/g,'');
  const inputs = document.querySelectorAll('.ft-otp-inp');
  if(el.value && idx < 6) inputs[idx].focus();
  if(Array.from(inputs).map(i=>i.value).join('').length===6) ftVerifyOtp();
}

function ftOtpBack(e, el, prevIdx){
  if(e.key==='Backspace' && !el.value){
    const inputs = document.querySelectorAll('.ft-otp-inp');
    if(prevIdx>=0) inputs[prevIdx].focus();
  }
}

function ftVerifyOtp(){
  const inputs = document.querySelectorAll('.ft-otp-inp');
  const code = Array.from(inputs).map(i=>i.value).join('');
  const errEl = document.getElementById('ft-otp-err');
  errEl.style.display='none';
  if(code.length<6){ errEl.textContent='Please enter the full 6-digit code.'; errEl.style.display='block'; return; }
  if(code!=='123456'){ errEl.textContent='Invalid code. Please try again. (Demo: 123456)'; errEl.style.display='block'; return; }
  // Show set password step
  document.getElementById('ft-substep-otp').style.display='none';
  document.getElementById('ft-substep-setpw').style.display='block';
  setTimeout(()=>document.getElementById('ft-pw1').focus(),100);
}

async function ftSetPassword(){
  const pw1 = document.getElementById('ft-pw1').value;
  const pw2 = document.getElementById('ft-pw2').value;
  const errEl = document.getElementById('ft-pw-err');
  errEl.style.display='none';
  // 9.1.4 — Enforce strong password policy
  const policyErr = validatePasswordPolicy(pw1);
  if(policyErr){ errEl.textContent=policyErr; errEl.style.display='block'; return; }
  if(pw1!==pw2){ errEl.textContent='Passwords do not match.'; errEl.style.display='block'; return; }
  // 9.1.5 — Hash password before storing
  const hashed = await hashPassword(pw1);
  const u = DATA.users.find(x=>x.email.toLowerCase()===_ftEmail);
  if(u){ u.passwordSet=true; u.password=hashed; u.passwordHashed=true; saveDB(); }
  // Show success
  document.getElementById('ft-substep-setpw').style.display='none';
  document.getElementById('ft-substep-success').style.display='block';
  addAuditLog('Account Activation', `User ${_ftEmail} set their password and activated their account`);
}

async function initiateLogin(){
  const email = (document.getElementById('login-user').value||'').trim().toLowerCase();
  const pass  = (document.getElementById('login-pass').value||'').trim();
  const role  = document.getElementById('login-role').value;
  const errEl = document.getElementById('lp-pw-err');
  if(errEl) errEl.style.display='none';

  if(!pass){
    if(errEl){ errEl.textContent='Please enter your password.'; errEl.style.display='block'; }
    return;
  }

  // Find user by email
  const found = DATA.users.find(x=>x.email.toLowerCase()===email && x.role===role)
    || DATA.users.find(x=>x.email.toLowerCase()===email)
    || DATA.users.find(x=>x.role===role);

  if(!found){
    if(errEl){ errEl.textContent='Account not found. Contact your administrator.'; errEl.style.display='block'; }
    return;
  }

  // 9.1.5 — Compare using hashed password if account was activated via first-time flow
  let pwOk = false;
  if(found.password && found.passwordHashed){
    const hashed = await hashPassword(pass);
    pwOk = found.password === hashed;
  } else {
    // Legacy / demo accounts: accept plaintext demo passwords
    const demoPasswords = ['Pass@2024','Admin@2024','pass@2024','123456','password'];
    pwOk = found.password ? found.password===pass : demoPasswords.includes(pass);
  }

  if(!pwOk){
    if(errEl){ errEl.textContent='Incorrect password. Please try again.'; errEl.style.display='block'; }
    return;
  }

  STATE.currentRole = found.role;
  STATE.currentUser = found;
  document.getElementById('login-page').style.display = 'none';
  launchApp();
  setTimeout(()=>addAuditLog('Login','Logged in as ' + (DATA.roles[STATE.currentRole]&&DATA.roles[STATE.currentRole].label||STATE.currentRole)),150);
}

function showResetModal(){
  // Clear fields
  const newPwEl = document.getElementById('new-pw');
  const confirmPwEl = document.getElementById('confirm-pw');
  if(newPwEl) newPwEl.value='';
  if(confirmPwEl) confirmPwEl.value='';
  const bar = document.getElementById('reset-pw-bar');
  const lbl = document.getElementById('reset-pw-label');
  if(bar){ bar.style.width='0'; bar.style.background=''; }
  if(lbl){ lbl.textContent=''; }
  const errEl = document.getElementById('reset-pw-err');
  if(errEl) errEl.style.display='none';
  document.getElementById('reset-modal').classList.add('show');
}

function checkResetPwStrength(pw){
  const bar = document.getElementById('reset-pw-bar');
  const lbl = document.getElementById('reset-pw-label');
  let score = 0;
  if(pw.length >= 8) score++;
  if(/[A-Z]/.test(pw)) score++;
  if(/[a-z]/.test(pw)) score++;
  if(/[0-9]/.test(pw)) score++;
  if(/[^A-Za-z0-9]/.test(pw)) score++;
  const pct = Math.round((score/5)*100);
  const colors = ['var(--red)','var(--red)','var(--red)','var(--yellow)','var(--blue)','var(--green)'];
  const labels = ['','Very Weak','Weak','Fair','Good','Strong'];
  if(bar){ bar.style.width = pct+'%'; bar.style.background = colors[score]; }
  if(lbl){ lbl.textContent = pw ? labels[score] : ''; lbl.style.color = colors[score]; }
}

async function saveNewPassword(){
  const pw1 = (document.getElementById('new-pw')?.value||'');
  const pw2 = (document.getElementById('confirm-pw')?.value||'');
  const errEl = document.getElementById('reset-pw-err');
  if(errEl) errEl.style.display='none';
  // 9.1.4 — Enforce strong password policy
  const policyErr = validatePasswordPolicy(pw1);
  if(policyErr){
    if(errEl){ errEl.textContent=policyErr; errEl.style.display='block'; }
    else showToast(policyErr,'error');
    return;
  }
  if(pw1!==pw2){
    if(errEl){ errEl.textContent='Passwords do not match.'; errEl.style.display='block'; }
    else showToast('Passwords do not match.','error');
    return;
  }
  // 9.1.5 — Hash and store
  const hashed = await hashPassword(pw1);
  const u = STATE.currentUser;
  if(u){
    u.password = hashed;
    u.passwordHashed = true;
    u.passwordSet = true;
    const du = DATA.users.find(x=>x.id===u.id);
    if(du){ du.password=hashed; du.passwordHashed=true; du.passwordSet=true; }
    saveDB();
    addAuditLog('Edit','Password changed');
    showToast('Password updated successfully!','success');
    closeModal('reset-modal');
  }
}

function checkPwStrength(pw){
  const bar = document.getElementById('pw-bar');
  const lbl = document.getElementById('pw-label');
  let score = 0;
  if(pw.length >= 8) score++;
  if(/[A-Z]/.test(pw)) score++;
  if(/[a-z]/.test(pw)) score++;
  if(/[0-9]/.test(pw)) score++;
  if(/[^A-Za-z0-9]/.test(pw)) score++;
  const pct = Math.round((score/5)*100);
  const colors = ['var(--red)','var(--red)','var(--red)','var(--yellow)','var(--blue)','var(--green)'];
  const labels = ['','Very Weak','Weak','Fair','Good','Strong'];
  if(bar){ bar.style.width = pct+'%'; bar.style.background = colors[score]; }
  if(lbl){ lbl.textContent = pw ? labels[score] : ''; lbl.style.color = colors[score]; }
}

/* ============================================================
   APP LAUNCH
   ============================================================ */
function saveSession(){
  try {
    const sess = {
      role: STATE.currentRole,
      userId: STATE.currentUser?.id,
      page: STATE.currentPage
    };
    localStorage.setItem('stizen_session_v1', JSON.stringify(sess));
  } catch(e){}
}

function clearSession(){
  try { localStorage.removeItem('stizen_session_v1'); } catch(e){}
}

function launchApp(savedPage){
  // Load persisted data first
  loadDB();
  sortCourseData();
  // Re-resolve currentUser from persisted DATA.users so name/email/profileData are up to date
  if(STATE._pendingUserId){
    STATE.currentUser = DATA.users.find(u=>u.id===STATE._pendingUserId) || DATA.users.find(u=>u.role===STATE.currentRole) || DATA.users[0];
    delete STATE._pendingUserId;
  } else if(STATE.currentUser){
    // Refresh reference so it points to the loaded (persisted) version
    STATE.currentUser = DATA.users.find(u=>u.id===STATE.currentUser.id) || STATE.currentUser;
  }
  const app = document.getElementById('app');
  app.classList.add('visible');
  STATE.settingsOpen = false;
  updateHeader();
  updateHeaderSubtitle();
  applyBranding();
  buildSidebar();
  startSessionTimer();
  // Navigate to saved page or default first page for this role
  const role = STATE.currentRole;
  const targetPage = savedPage || DATA.roles[role].nav[0];
  navigateTo(targetPage);
  saveSession();
}

function updateHeader(){
  const u = STATE.currentUser;
  document.getElementById('header-uname').textContent = u.name;
  document.getElementById('header-urole').textContent = DATA.roles[STATE.currentRole].label;
  const initials = u.name.split(' ').map(w=>w[0]).join('').substring(0,2);
  const avatarEl = document.getElementById('header-avatar');
  const photo = u.profileData?.photo;
  if(photo){
    avatarEl.innerHTML = '<img src="'+photo+'" style="width:100%;height:100%;object-fit:cover;border-radius:50%"/>';
  } else {
    avatarEl.innerHTML = '';
    avatarEl.textContent = initials;
  }
  document.getElementById('profile-avatar-modal').textContent = initials;
  updateNotifBell();
}

function buildSidebar(){
  const role = STATE.currentRole;
  const navPages = DATA.roles[role].nav;
  const settingsSubs = ['settings','settings-profile','settings-system','settings-security','settings-data'];
  const onSettings = settingsSubs.includes(STATE.currentPage);

  const has = p => navPages.includes(p);

  // Group definitions — ordered by purpose
  const isDeptHead = has('dh-dashboard');
  const groups = [
    {
      label: 'Navigation',
      items: [
        { page:'dashboard',           label:'Dashboard' },
        { page:'dh-dashboard',        label:'Dashboard' },
        { page:'student-dashboard',   label:'Dashboard' },
        { page:'faculty-portal',      label:'Dashboard' },
        { page:'student-portal',      label:'My Schedule' },
      ]
    },
    {
      label: 'My Schedule',
      show: has('faculty-shs-schedule') || has('faculty-college-schedule') || role === 'admin',
      items: [
        { page:'faculty-shs-schedule',     label:'SHS Schedule' },
        { page:'faculty-college-schedule', label:'Tertiary Schedule' },
        { page:'faculty-exam-schedule',    label:'Exam & Proctoring' },
        { page:'faculty-history',          label:'Teaching History' },
      ]
    },
    {
      label: 'My Schedules',
      show: has('student-class-schedule') || has('student-exam-schedule'),
      items: [
        { page:'student-class-schedule', label:'Class Scheduling' },
        { page:'student-exam-schedule',  label:'Exam Scheduling' },
      ]
    },
    {
      label: isDeptHead ? (getDeptType && getDeptType()==='shs' ? 'SHS Scheduling' : 'Tertiary Scheduling') : 'Class Scheduling',
      show: has('shs-schedule') || has('college-schedule') || has('dh-schedule'),
      items: isDeptHead
        ? [
            { page:'dh-schedule', label:'Class',       active: STATE.currentPage==='dh-schedule' },
            { page:'dh-exam',     label:'Examination', active: STATE.currentPage==='dh-exam' },
          ]
        : [
            { page:'shs-schedule',     label:'Senior High School', active: STATE.currentPage==='shs-schedule' },
            { page:'college-schedule', label:'Tertiary',            active: STATE.currentPage==='college-schedule' },
          ]
    },
    {
      label: 'Exam Scheduling',
      show: !isDeptHead && has('exam'),
      examGroup: true,
      items: [
        { page:'exam', subTab:'shs',     label:'Senior High School' },
        { page:'exam', subTab:'college', label:'Tertiary' },
      ]
    },
    {
      label: 'Management',
      show: !isDeptHead,
      items: [
        { page:'rooms',    label:'Room' },
        { page:'faculty',  label:'Faculty' },
        { page:'students', label:'Course & Section' },
        { page:'subjects', label:'Subject' },
      ]
    },
    {
      label: 'Management',
      show: isDeptHead,
      items: [
        { page:'rooms',       label:'Room' },
        { page:'faculty',     label:'Faculty' },
        { page:'students',    label:'Course & Section' },
        { page:'dh-subjects', label:'Subject' },
      ]
    },
    {
      label: 'System',
      items: [
        { page:'users',             label:'User Management' },
        { page:'audit-logs',        label:'Audit Logs' },
        { page:'schedule-versions', label:'Schedule Versions' },
        { page:'event-board',       label:'Event Board' },
        { page:'settings',          label:'Settings', navTo:'settings-profile' },
      ]
    },
  ];

  let html = '';

  groups.forEach(group => {
    // Filter items to only those the role has access to
    const visibleItems = group.examGroup
      ? (has('exam') ? group.items : [])
      : group.items.filter(i => has(i.page));

    if(!visibleItems.length) return;
    if(group.show === false) return;

    html += `<div class="sidebar-section"> <div class="sidebar-section-label">${group.label}</div>`;

    visibleItems.forEach(item => {
      if(group.examGroup){
        const active = STATE.currentPage==='exam' && STATE.examSubTab===item.subTab;
        html += `<div class="nav-item ${active?'active':''}" onclick="navigateExam('${item.subTab}')"><span>${item.label}</span></div>`;
      } else {
        const navTo = item.navTo || item.page;
        const isActive = item.active !== undefined
          ? item.active
          : (item.page === STATE.currentPage) || (item.page === 'settings' && onSettings);
        html += `<div class="nav-item ${isActive?'active':''}" onclick="navigateTo('${navTo}')"><span>${item.label}</span></div>`;
      }
    });

    html += `</div>`;
  });

  
  document.getElementById('sidebar-nav').innerHTML = html;
}

function navigateExam(tab){
  STATE.examSubTab = tab;
  navigateTo('exam');
}

function navigateTo(page){
  const settingsSubs = ['settings','settings-profile','settings-system','settings-security','settings-data'];
  const hasSettings = DATA.roles[STATE.currentRole].nav.includes('settings');

  // Access check
  if(settingsSubs.includes(page)){
    if(!hasSettings){ showToast('Access denied for your role','error'); return; }
    if((page==='settings-system' || page==='settings-data' || page==='settings-conflict') && STATE.currentRole!=='admin'){ showToast('Access denied for your role','error'); return; }
  } else if(page !== 'user-profile' && page !== 'notifications' && !DATA.roles[STATE.currentRole].nav.includes(page)){
    return;
  }

  // Redirect bare 'settings' to profile sub-page
  if(page === 'settings') page = 'settings-profile';

  // Redirect dept_head from shared schedule/exam pages to their own portal pages
  if(STATE.currentRole === 'dept_head'){
    if(page === 'shs-schedule' || page === 'college-schedule') page = 'dh-schedule';
    if(page === 'exam') page = 'dh-exam';
  }

  STATE.currentPage = page;
  // Destroy old charts
  Object.values(STATE.charts).forEach(c=>{try{c.destroy()}catch(e){}});
  STATE.charts = {};
  // Re-build sidebar to reflect active state
  buildSidebar();
  // Render page
  renderPage(page);
  // Save current page to session
  saveSession();
  // Close sidebar on mobile
  if(window.innerWidth <= 900) closeSidebar();
}

/* ============================================================
   PAGE RENDERER
   ============================================================ */
function renderPage(page){
  const main = document.getElementById('main-content');
  const fn = PAGES[page];
  if(fn){ main.innerHTML = fn(); }
  else { main.innerHTML = `<div class="page-title">Page not found</div>`; }
  // Post-render hooks
  if(page === 'dashboard'){ initCharts(); initDashboardCharts(); _ebSlideIdx=0; setTimeout(ebStartAutoSlide,100); }
  if(page === 'dh-dashboard'){ _ebSlideIdx=0; setTimeout(ebStartAutoSlide,100); }
  if(page === 'faculty-portal' || page === 'student-portal' || page === 'student-dashboard'){ _ebSlideIdx=0; setTimeout(ebStartAutoSlide,100); }
  if(page === 'event-board'){ _ebSlideIdx=0; setTimeout(ebStartAutoSlide,100); }
  if(page === 'dh-schedule'){
    const dhType = getDeptType ? getDeptType() : 'shs';
    const isShs = dhType === 'shs';
    const sec = STATE.dhSchedSection || (isShs
      ? (DATA.shsStrands[0]?.id+'-'+DATA.shsStrands[0]?.sections[0]?.name||'')
      : (DATA.collegeCourses[0]?.id+'-'+DATA.collegeCourses[0]?.sections[0]?.name||''));
    if(sec) refreshSubjectDropdown('schedule', dhType, sec);
  }
  if(page === 'shs-schedule'){
    const sec = STATE.shsSection || (DATA.shsStrands[0]?.id+'-'+DATA.shsStrands[0]?.sections[0]?.name) || '';
    if(sec) refreshSubjectDropdown('schedule', 'shs', sec);
  }
  if(page === 'college-schedule'){
    const sec = STATE.collegeSection || (DATA.collegeCourses[0]?.id+'-'+DATA.collegeCourses[0]?.sections[0]?.name) || '';
    if(sec) refreshSubjectDropdown('schedule', 'college', sec);
  }
  if(page === 'exam'){
    const tab = STATE.examSubTab || 'shs';
    if(tab === 'shs'){
      const sec = STATE.examShsSection || (DATA.shsStrands[0]?.id+'-'+DATA.shsStrands[0]?.sections[0]?.name) || '';
      if(sec) refreshSubjectDropdown('exam', 'shs', sec);
    } else {
      const sec = STATE.examCollegeSection || (DATA.collegeCourses[0]?.id+'-'+DATA.collegeCourses[0]?.sections[0]?.name) || '';
      if(sec) refreshSubjectDropdown('exam', 'college', sec);
    }
  }
}

/* ============================================================
   SETTINGS SHELL HELPER
   ============================================================ */
function settingsShell(activeId, contentHtml){
  const role = STATE.currentRole;
  const subItems = [
    { id:'settings-profile',   icon:'', label:'Profile' },
    ...(role === 'admin' ? [{ id:'settings-system', icon:'', label:'System Settings' }] : []),
    { id:'settings-security',  icon:'', label:'Security' },
    ...(role === 'admin' ? [{ id:'settings-data',   icon:'', label:'Data Backup' }]   : []),
  ];

  const subnav = `
    <div class="settings-subnav"> <div class="settings-subnav-label">Settings</div> ${subItems.map(s=>`
        <div class="settings-subnav-item ${activeId===s.id?'active':''}" onclick="navigateTo('${s.id}')"> <span class="snav-icon">${s.icon}</span> <span>${s.label}</span> <span class="snav-arrow">›</span> </div>`).join('')}
    </div>`;
  return `<div class="settings-layout">${subnav}<div class="settings-content">${contentHtml}</div></div>`;
}

/* ============================================================
   SCHOOL YEAR / TERM HELPERS
   ============================================================ */
function buildAYOptions(selected){
  const currentYear = 2026;
  let opts = '';
  for(let y = 2020; y <= currentYear; y++){
    const label = `${y}-${y+1}`;
    opts += `<option value="${label}" ${label===selected?'selected':''}>${label}</option>`;
  }
  return opts;
}
function buildTermOptions(selected){
  return ['1st Semester','2nd Semester'].map(t=> `<option value="${t}" ${t===selected?'selected':''}>${t}</option>`
  ).join('');
}
function buildAYTermOptions(selected){
  const archived = DATA.archivedAcademicYears || [];
  const years = (DATA.academicYears || []).filter(ay => !archived.includes(ay)).slice().reverse();
  const terms = (DATA.academicTerms || ['1st Semester','2nd Semester']).filter(t=>t!=='Summer');
  let opts = '';
  years.forEach(ay=>{
    [...terms].reverse().forEach(t=>{
      const val = ay + ' ' + t;
      opts += '<option value="' + val + '" ' + (val===selected?'selected':'') + '>' + val + '</option>';
    });
  });
  return opts;
}
function buildShsSectionOptions(selected){
  let opts = '';
  DATA.shsStrands.forEach(s=>s.sections.forEach(sec=>{
    const v = s.id+'-'+sec.name;
    opts += `<option value="${v}" ${v===selected?'selected':''}>${v}</option>`;
  }));
  return opts;
}
function buildCollegeSectionOptions(selected){
  let opts = '';
  DATA.collegeCourses.forEach(c=>c.sections.forEach(sec=>{
    const v = c.id+'-'+sec.name;
    opts += `<option value="${v}" ${v===selected?'selected':''}>${v}${sec.merged?' (Merged)':''}</option>`;
  }));
  return opts;
}
const AY_SELECT_STYLE = 'padding:8px 12px;border:1.5px solid var(--gray-200);border-radius:8px;font-size:13px';

/* ── 30-min interval time options: 7:00 AM → 9:00 PM ── */
function buildTimeOptions(selected=''){
  let out='';
  for(let h=7;h<=21;h++){
    for(let m=0;m<60;m+=30){
      if(h===21&&m>0) break;
      const h12=h>12?h-12:(h===0?12:h);
      const ampm=h<12?'AM':'PM';
      const label=`${h===12?12:h12}:${m===0?'00':'30'} ${ampm}`;
      out+=`<option${label===selected?' selected':''}>${label}</option>`;
    }
  }
  return out;
}
function buildRoomOptions(selected=''){
  return DATA.rooms.map(r=>`<option value="${r.id}"${r.id===selected?' selected':''}>${r.id}</option>`).join('');
}

/* ============================================================
   DEPT HEAD HELPERS
   Determines if the current dept head manages SHS or Tertiary
   based on their dept field (e.g. "SHS Department Head" → 'shs')
   ============================================================ */
function getDeptType(){
  const dept = (STATE.currentUser?.dept || '').toLowerCase();
  if(dept.includes('shs') || dept.includes('senior high') || dept.includes('senior_high')) return 'shs';
  return 'college'; // Tertiary / College dept head
}

function buildDhSectionOptions(selected){
  const type = getDeptType();
  return type === 'shs' ? buildShsSectionOptions(selected) : buildCollegeSectionOptions(selected);
}

/* ============================================================
   PAGES OBJECT
   ============================================================ */
const PAGES = {

  /* ---- DASHBOARD ---- */
  dashboard: () => {
    const role = STATE.currentRole;
    const currentTerm = STATE.shsAYTerm || '2025-2026 2nd Semester';
    const allSchedules = [...(DATA.shsSchedule||[]), ...(DATA.collegeSchedule||[])];
    // Published Classes: only shs: and college: keys for active AY+Term
    const _dashAYTerm = DATA.activeAY + ' ' + DATA.activeTerm;
    const publishedSectionsCount = Object.keys(DATA.publishedSections||{}).filter(k=>(k.startsWith('shs:')||k.startsWith('college:'))&&k.endsWith(':'+_dashAYTerm)).length;
    const totalSections = (DATA.shsStrands||[]).reduce((sum,s)=>sum+(s.sections?.length||0),0)
                        + (DATA.collegeCourses||[]).reduce((sum,c)=>sum+(c.sections?.length||0),0);
    // Published Exam: exam-shs/exam-college keys matching the active grading period
    const _activeGrading = STATE.examCollegeGrading || STATE.examShsGrading || 'Prelim';
    const publishedExamCount = Object.keys(DATA.publishedSections||{}).filter(k=>(k.startsWith('exam-shs:')||k.startsWith('exam-college:'))&&k.endsWith(':'+_activeGrading)).length;
    const usedRoomIds = new Set(allSchedules.map(s=>s.room).filter(Boolean));
    const totalRooms = DATA.rooms.length;
    const occupiedRooms = DATA.rooms.filter(r=>usedRoomIds.has(r.id)).length;
    const roomPct = totalRooms > 0 ? Math.round((occupiedRooms/totalRooms)*100) : 0;
    const activeFacultyNames = new Set(
      allSchedules.filter(s=>(s.ayTerm||'2025-2026 2nd Semester')===currentTerm)
        .map(s=>s.instructor||s.faculty).filter(Boolean)
    );
    const activeFacultyCount = DATA.faculty.filter(f=>activeFacultyNames.has(f.name)).length;
    const totalFaculty = DATA.faculty.length;
    const allAssigned = activeFacultyCount === totalFaculty;
    return `
    <div class="page-title">Dashboard</div> <div class="page-sub">AY ${DATA.activeAY||'2025-2026'} | ${DATA.activeTerm||'2nd Semester'} Overview</div>

    <div style="position:relative">
      ${renderEventBoardSlider()}
      <div style="position:absolute;top:12px;right:12px;z-index:20;display:flex;align-items:center;gap:6px">
        ${(DATA.eventBoard||[]).length>1 ? `<button id="eb-pause-btn" onclick="ebTogglePause()" title="Pause slideshow" style="background:rgba(0,0,0,.28);border:1px solid rgba(255,255,255,.22);border-radius:7px;width:30px;height:30px;color:#fff;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:background .2s;flex-shrink:0" onmouseover="this.style.background='rgba(0,0,0,.5)'" onmouseout="this.style.background='rgba(0,0,0,.28)'"><svg id="eb-pause-icon" width="13" height="13" viewBox="0 0 24 24" fill="#fff"><rect x="5" y="3" width="4" height="18"/><rect x="15" y="3" width="4" height="18"/></svg></button>` : ''}
        ${STATE.currentRole==='admin' ? `<button class="btn btn-primary btn-sm" onclick="navigateTo('event-board')" style="opacity:.93;box-shadow:0 2px 8px rgba(0,0,0,.25)">Manage Events</button>` : ''}
      </div>
    </div>

    <div style="margin:20px 0 14px">
      <div style="display:flex;align-items:center;gap:10px">
        <div style="height:2px;flex:1;background:var(--gray-100)"></div>
        <span style="font-size:10px;font-weight:800;letter-spacing:.12em;color:var(--gray-400);text-transform:uppercase;white-space:nowrap">WIDE ACCESS WIDGET</span>
        <div style="height:2px;flex:1;background:var(--gray-100)"></div>
      </div>
    </div>

    <div class="stats-grid" style="grid-template-columns:repeat(3,1fr)"> <div class="card stat-card"> ${SVGI.calendar()} <div> <div class="stat-value">${publishedSectionsCount}/${totalSections}</div> <div class="stat-label">Published Classes</div> <div class="stat-change text-yellow">${totalSections > 0 ? `${Math.round((publishedSectionsCount/totalSections)*100)}% published` : 'No sections yet'}</div> </div> </div> <div class="card stat-card"> ${SVGI.school()} <div> <div class="stat-value">${occupiedRooms}/${totalRooms}</div> <div class="stat-label">Occupied Rooms</div> <div class="stat-change ${roomPct>=75?'text-red':roomPct>=50?'text-yellow':'text-green'}">${roomPct}% utilization</div> </div> </div> <div class="card stat-card"> ${SVGI.faculty()} <div> <div class="stat-value">${activeFacultyCount}</div> <div class="stat-label">Active Faculty</div> <div class="stat-change text-yellow">${allAssigned?'All assigned':`${totalFaculty - activeFacultyCount} unassigned`}</div> </div> </div> </div> <div class="card" style="margin-bottom:16px"> <div class="card-header"><h3> Room Utilization by Section</h3></div> <div class="card-body"><div class="chart-container"><canvas id="dash-room-chart"></canvas></div></div> </div> <div class="grid-2" style="gap:16px;margin-bottom:16px"> <div class="card"> <div class="card-header"><h3> Faculty Load Distribution</h3></div> <div class="card-body"><div class="chart-container"><canvas id="faculty-chart"></canvas></div></div> </div> <div class="card"> <div class="card-header"><h3> Schedule Distribution</h3></div> <div class="card-body"><div class="chart-container"><canvas id="room-chart"></canvas></div></div> </div> </div>

    ${(()=>{
      // MY SCHEDULE WIDGET — only for admin
      if(role !== 'admin') return '';
      const u = STATE.currentUser;
      const facName = u?.name || '';
      const ayTerm = STATE.shsAYTerm || (DATA.activeAY+' '+DATA.activeTerm) || '2025-2026 2nd Semester';
      const _normN = n => (n||'').toLowerCase().replace(/\.\s*/g,' ').replace(/\s+/g,' ').trim();
      const _facNameNorm = _normN(facName);
      const _allSchedNames = [...new Set([...DATA.shsSchedule.map(s=>s.faculty),...DATA.collegeSchedule.map(s=>s.faculty)].filter(Boolean))];
      const _resolvedFacName = _allSchedNames.find(n=>n===facName)||_allSchedNames.find(n=>_normN(n)===_facNameNorm)||facName;

      const shsRows2     = DATA.shsSchedule.filter(s=>(s.faculty===_resolvedFacName||_normN(s.faculty)===_facNameNorm)&&(s.ayTerm||ayTerm)===ayTerm);
      const collegeRows2 = DATA.collegeSchedule.filter(s=>(s.faculty===_resolvedFacName||_normN(s.faculty)===_facNameNorm)&&(s.ayTerm||ayTerm)===ayTerm);
      const allRows2     = [...shsRows2,...collegeRows2];
      const shsExams2    = (DATA.examSchedule?.shs||[]).filter(e=>(e.proctor===_resolvedFacName||e.instructor===_resolvedFacName||_normN(e.proctor)===_facNameNorm||_normN(e.instructor)===_facNameNorm)&&(e.ayTerm||ayTerm)===ayTerm);
      const collegeExams2= (DATA.examSchedule?.college||[]).filter(e=>(e.proctor===_resolvedFacName||e.instructor===_resolvedFacName||_normN(e.proctor)===_facNameNorm||_normN(e.instructor)===_facNameNorm)&&(e.ayTerm||ayTerm)===ayTerm);
      const allExams2    = [...shsExams2,...collegeExams2];

      function _t24b(t){ if(!t)return 0; const m=t.match(/(\d+):(\d+)\s*(AM|PM)/i); if(!m)return 0; let h=parseInt(m[1]),mn=parseInt(m[2]); if(m[3].toUpperCase()==='PM'&&h!==12)h+=12; if(m[3].toUpperCase()==='AM'&&h===12)h=0; return h*60+mn; }
      function _durb(s){ return Math.max(0,(_t24b(s.end)-_t24b(s.start))/60); }
      const DAY_LAB2 = {M:'Monday',T:'Tuesday',W:'Wednesday',TH:'Thursday',F:'Friday',S:'Saturday'};
      const DAY_ORD2 = ['M','T','W','TH','F','S'];
      const hpd2 = {}; DAY_ORD2.forEach(d=>{hpd2[d]=0;});
      allRows2.forEach(s=>{ parseDays(s.day).forEach(d=>{ if(hpd2[d]!==undefined) hpd2[d]+=_durb(s); }); });
      const totalWkHrs2 = Object.values(hpd2).reduce((a,b)=>a+b,0);
      const fRec2 = DATA.faculty.find(x=>x.name===facName)||DATA.faculty.find(x=>_normN(x.name)===_facNameNorm)||{units:0,max:30,status:'Normal'};
      const isOvl2 = (fRec2.units||0)>(fRec2.max||30);

      const dayMapB  = {0:'SUN',1:'M',2:'T',3:'W',4:'TH',5:'F',6:'S'};
      const nowB     = new Date();
      const todayCd2 = dayMapB[nowB.getDay()];
      const todayCls2     = allRows2.filter(s=>parseDays(s.day).includes(todayCd2));
      const todayProct2   = allExams2.filter(e=>{ if(!e.date)return false; const d=new Date(e.date); return d.getFullYear()===nowB.getFullYear()&&d.getMonth()===nowB.getMonth()&&d.getDate()===nowB.getDate(); });

      const _dcn2 = {M:'Monday',T:'Tuesday',W:'Wednesday',TH:'Thursday',F:'Friday',S:'Saturday',SUN:'Sunday'};
      const _mn2  = ['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC'];
      const todayLbl2 = `${(_dcn2[todayCd2]||'').toUpperCase()} | ${_mn2[nowB.getMonth()]} ${String(nowB.getDate()).padStart(2,'0')}, ${nowB.getFullYear()}`;
      const encDate2  = `ENCODED ON ${String(nowB.getDate()).padStart(2,'0')} ${_mn2[nowB.getMonth()]}, ${nowB.getFullYear()}`;

      return `
      <div style="margin:28px 0 18px">
        <div style="display:flex;align-items:center;gap:10px">
          <div style="height:2px;flex:1;background:var(--gray-100)"></div>
          <span style="font-size:10px;font-weight:800;letter-spacing:.12em;color:var(--gray-400);text-transform:uppercase;white-space:nowrap">MY SCHEDULE WIDGET</span>
          <div style="height:2px;flex:1;background:var(--gray-100)"></div>
        </div>
      </div>

      <div class="stats-grid" style="grid-template-columns:repeat(4,1fr);margin-bottom:16px">
        <div class="card stat-card">${SVGI.units()} <div><div class="stat-value">${fRec2.units||0}</div><div class="stat-label">Current Units</div></div></div>
        <div class="card stat-card">${SVGI.classToday()} <div><div class="stat-value">${todayCls2.length}</div><div class="stat-label">Classes Today</div></div></div>
        <div class="card stat-card">${SVGI.proctor()} <div><div class="stat-value">${allExams2.length}</div><div class="stat-label">Exam Duties</div></div></div>
        <div class="card stat-card">${isOvl2?SVGI.alert():SVGI.checkCircle()} <div><div class="stat-value" style="color:${isOvl2?'var(--red)':'inherit'}">${totalWkHrs2.toFixed(1)}h</div><div class="stat-label">Weekly Hours</div></div></div>
      </div>

      <div class="card" style="margin-bottom:16px;overflow:hidden">
        <div style="background:#fff;padding:14px 20px 10px;border-bottom:2px solid var(--yellow,#f59e0b);display:flex;align-items:flex-start;justify-content:space-between">
          <div>
            <div style="font-size:15px;font-weight:800;color:var(--gray-800)">Classes for Today &nbsp;|&nbsp; ${todayLbl2}</div>
            <div style="font-size:10px;font-weight:700;color:var(--gray-400);text-transform:uppercase;letter-spacing:.06em;margin-top:3px">${encDate2}</div>
          </div>
          <button class="btn btn-sm btn-outline" onclick="navigateTo('faculty-shs-schedule')" style="font-size:11px;font-weight:700;letter-spacing:.05em;margin-top:2px">VIEW ALL</button>
        </div>
        <div class="table-wrap"><table>
          <thead><tr>
            <th style="font-size:10px;letter-spacing:.08em">SUBJECT</th>
            <th style="font-size:10px;letter-spacing:.08em">TIME</th>
            <th style="font-size:10px;letter-spacing:.08em">ROOM</th>
            <th style="font-size:10px;letter-spacing:.08em">SECTION</th>
          </tr></thead>
          <tbody>
            ${todayCls2.length===0
              ? '<tr><td colspan="4" style="font-weight:700;font-size:12px;padding:14px 16px;color:var(--gray-600)">YOUR SCHEDULE IS FREE TODAY.</td></tr>'
              : todayCls2.map(s=>'<tr><td><strong>'+s.subject+'</strong></td><td style="white-space:nowrap">'+s.start+' – '+s.end+'</td><td>'+s.room+'</td><td>'+s.section+'</td></tr>').join('')}
          </tbody>
        </table></div>
      </div>

      <div class="card" style="margin-bottom:16px;overflow:hidden">
        <div style="background:#fff;padding:14px 20px 10px;border-bottom:2px solid #dc2626;display:flex;align-items:flex-start;justify-content:space-between">
          <div>
            <div style="font-size:15px;font-weight:800;color:var(--gray-800)">Proctoring for Today &nbsp;|&nbsp; ${todayLbl2}</div>
            <div style="font-size:10px;font-weight:700;color:var(--gray-400);text-transform:uppercase;letter-spacing:.06em;margin-top:3px">${encDate2}</div>
          </div>
          <button class="btn btn-sm btn-outline" onclick="navigateTo('faculty-exam-schedule')" style="font-size:11px;font-weight:700;letter-spacing:.05em;margin-top:2px;border-color:#dc2626;color:#dc2626">VIEW ALL</button>
        </div>
        <div class="table-wrap"><table>
          <thead><tr>
            <th style="font-size:10px;letter-spacing:.08em">SUBJECT</th>
            <th style="font-size:10px;letter-spacing:.08em">TIME</th>
            <th style="font-size:10px;letter-spacing:.08em">ROOM</th>
            <th style="font-size:10px;letter-spacing:.08em">SECTION</th>
            <th style="font-size:10px;letter-spacing:.08em">ROLE</th>
          </tr></thead>
          <tbody>
            ${todayProct2.length===0
              ? '<tr><td colspan="5" style="font-weight:700;font-size:12px;padding:14px 16px;color:var(--gray-600)">NO PROCTORING DUTIES TODAY.</td></tr>'
              : todayProct2.map(e=>'<tr><td><strong>'+e.subject+'</strong></td><td style="white-space:nowrap">'+(e.time||'—')+'</td><td>'+(e.room||'—')+'</td><td>'+(e.section||'—')+'</td><td><span class="badge '+(e.proctor===_resolvedFacName||_normN(e.proctor)===_facNameNorm?'badge-yellow':'badge-blue')+'" style="font-size:10px">'+(e.proctor===_resolvedFacName||_normN(e.proctor)===_facNameNorm?'Proctor':'Instructor')+'</span></td></tr>').join('')}
          </tbody>
        </table></div>
      </div>

      <div class="card" style="margin-bottom:16px">
        <div class="card-header" style="justify-content:space-between">
          <h3>Weekly Schedule</h3>
          <div style="display:flex;gap:12px;align-items:center">
            <span style="display:flex;align-items:center;gap:5px;font-size:11px;font-weight:600;color:var(--blue)"><span style="width:10px;height:10px;border-radius:3px;background:var(--blue);display:inline-block"></span>SHS</span>
            <span style="display:flex;align-items:center;gap:5px;font-size:11px;font-weight:600;color:#16a34a"><span style="width:10px;height:10px;border-radius:3px;background:#16a34a;display:inline-block"></span>College</span>
          </div>
        </div>
        ${(()=>{
          if(!allRows2.length) return '<div style="text-align:center;padding:48px 20px;color:var(--gray-400);font-size:13px">No classes scheduled for this term.</div>';
          const allSt2=allRows2.map(s=>_t24b(s.start)).filter(v=>v>0);
          const allEn2=allRows2.map(s=>_t24b(s.end)).filter(v=>v>0);
          const minT2=allSt2.length?Math.min(...allSt2):7*60;
          const maxT2=allEn2.length?Math.max(...allEn2):21*60;
          const SS2=Math.max(6*60,Math.floor((minT2-30)/60)*60);
          const SE2=Math.min(22*60,Math.ceil((maxT2+30)/60)*60);
          const TM2=SE2-SS2, PX2=0.7, CW2=110, TW2=50;
          const fmtT2=m=>{const h=Math.floor(m/60),mn=m%60,ap=h>=12?'PM':'AM';return (h>12?h-12:h||12)+':'+(mn.toString().padStart(2,'0'))+' '+ap;};
          const hrs2=[]; for(let m=SS2;m<=SE2;m+=60) hrs2.push(m);
          const tCol2='<div style="width:'+TW2+'px;flex-shrink:0;position:relative;height:'+(TM2*PX2)+'px">'+hrs2.map(m=>'<div style="position:absolute;top:'+((m-SS2)*PX2)+'px;right:6px;font-size:9px;font-weight:600;color:var(--gray-400);line-height:1;transform:translateY(-50%)">'+fmtT2(m)+'</div>').join('')+'</div>';
          const dCols2=DAY_ORD2.map(day=>{
            const dc2=allRows2.filter(s=>parseDays(s.day).includes(day));
            const bks2=dc2.map(s=>{
              const sm=_t24b(s.start),em=_t24b(s.end);
              const top2=Math.max(0,(sm-SS2))*PX2, ht2=Math.max(18,(em-sm))*PX2;
              const isShs2=DATA.shsSchedule.includes(s);
              const bg2=isShs2?'#eff6ff':'#f0fdf4',bd2=isShs2?'#2563eb':'#16a34a',cl2=isShs2?'#1e40af':'#15803d';
              return '<div style="position:absolute;left:2px;right:2px;top:'+top2+'px;height:'+ht2+'px;background:'+bg2+';border-left:3px solid '+bd2+';border-radius:0 4px 4px 0;padding:2px 4px;overflow:hidden;z-index:1" title="'+(s.subject||'')+' | '+s.start+'–'+s.end+' | '+s.room+' | '+s.section+'">'
                +'<div style="font-size:9px;font-weight:700;color:'+cl2+';line-height:1.3;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">'+(s.subject||'—')+'</div>'
                +(ht2>26?'<div style="font-size:8.5px;color:'+cl2+';opacity:.75;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">'+s.room+' · '+s.section+'</div>':'')
                +(ht2>40?'<div style="font-size:8px;color:'+cl2+';opacity:.65">'+s.start+'–'+s.end+'</div>':'')
                +'</div>';
            }).join('');
            return '<div style="flex:1;min-width:'+CW2+'px;position:relative;height:'+(TM2*PX2)+'px;border-left:1px solid var(--gray-100)">'+hrs2.map(m=>'<div style="position:absolute;top:'+((m-SS2)*PX2)+'px;left:0;right:0;border-top:1px solid var(--gray-100)"></div>').join('')+bks2+'</div>';
          }).join('');
          const tdCode2=dayMapB[new Date().getDay()];
          const dHdr2=DAY_ORD2.map(d=>{const it=d===tdCode2;return '<div style="flex:1;min-width:'+CW2+'px;text-align:center;padding:6px 4px 5px;font-size:10px;font-weight:700;letter-spacing:.04em;color:'+(it?'#2563eb':'var(--gray-500)')+';border-left:1px solid var(--gray-100);'+(it?'background:var(--blue-light);':'')+'">'+(DAY_LAB2[d].substring(0,3).toUpperCase())+(it?' <span style="font-size:9px">●</span>':'')+'</div>';}).join('');
          const tw2=TW2+CW2*6;
          return '<div style="overflow-x:auto"><div style="display:flex;min-width:'+tw2+'px"><div style="width:'+TW2+'px;flex-shrink:0"></div>'+dHdr2+'</div><div style="display:flex;min-width:'+tw2+'px">'+tCol2+dCols2+'</div></div>';
        })()}
      </div>

      <div class="card" style="margin-bottom:16px">
        <div class="card-header" style="justify-content:space-between">
          <h3>Teaching Load</h3>
          <span class="badge ${isOvl2?'badge-red':(fRec2.units||0)>=(fRec2.max||30)*0.9?'badge-yellow':'badge-green'}">${isOvl2?'Overload':fRec2.status||'Normal'}</span>
        </div>
        <div style="padding:16px 20px;display:grid;grid-template-columns:1fr 1fr;gap:16px">
          <div>
            <div style="font-size:11px;font-weight:700;color:var(--gray-500);text-transform:uppercase;letter-spacing:.05em;margin-bottom:10px">Hours Per Day</div>
            ${DAY_ORD2.map(d=>{ const hrs=hpd2[d]||0; const pct=Math.min(100,(hrs/8)*100); return '<div style="margin-bottom:8px"><div style="display:flex;justify-content:space-between;font-size:12px;font-weight:600;margin-bottom:3px"><span>'+DAY_LAB2[d]+'</span><span style="color:'+(hrs>6?'var(--red)':hrs>4?'var(--yellow)':'var(--gray-600)')+'">'+( hrs>0?hrs.toFixed(1)+'h':'—')+'</span></div><div style="height:6px;background:var(--gray-100);border-radius:4px;overflow:hidden"><div style="height:100%;width:'+pct+'%;background:'+(hrs>6?'#dc2626':hrs>4?'#ca8a04':'#2563eb')+';border-radius:4px;transition:width .3s"></div></div></div>'; }).join('')}
          </div>
          <div>
            <div style="font-size:11px;font-weight:700;color:var(--gray-500);text-transform:uppercase;letter-spacing:.05em;margin-bottom:10px">Load Summary</div>
            <div style="display:flex;flex-direction:column;gap:10px">
              <div style="background:var(--gray-50);border-radius:10px;padding:12px 16px;display:flex;justify-content:space-between;align-items:center"><span style="font-size:13px;color:var(--gray-600)">Total Units</span><strong style="font-size:16px">${fRec2.units||0} / ${fRec2.max||30}</strong></div>
              <div style="background:var(--gray-50);border-radius:10px;padding:12px 16px;display:flex;justify-content:space-between;align-items:center"><span style="font-size:13px;color:var(--gray-600)">Weekly Hours</span><strong style="font-size:16px">${totalWkHrs2.toFixed(1)}h</strong></div>
              <div style="background:var(--gray-50);border-radius:10px;padding:12px 16px;display:flex;justify-content:space-between;align-items:center"><span style="font-size:13px;color:var(--gray-600)">SHS Classes</span><strong style="font-size:16px">${shsRows2.length}</strong></div>
              <div style="background:var(--gray-50);border-radius:10px;padding:12px 16px;display:flex;justify-content:space-between;align-items:center"><span style="font-size:13px;color:var(--gray-600)">College Classes</span><strong style="font-size:16px">${collegeRows2.length}</strong></div>
            </div>
            <div style="margin-top:14px">
              <div style="display:flex;justify-content:space-between;font-size:11px;font-weight:600;color:var(--gray-500);margin-bottom:4px"><span>Load Utilization</span><span>${(fRec2.max||30)>0?Math.round(((fRec2.units||0)/(fRec2.max||30))*100):0}%</span></div>
              <div style="height:10px;background:var(--gray-100);border-radius:6px;overflow:hidden"><div style="height:100%;width:${Math.min(100,(fRec2.max||30)>0?((fRec2.units||0)/(fRec2.max||30))*100:0)}%;background:${isOvl2?'#dc2626':(fRec2.units||0)>=(fRec2.max||30)*0.9?'#ca8a04':'#2563eb'};border-radius:6px;transition:width .3s"></div></div>
            </div>
          </div>
        </div>
      </div>`;
    })()}

    `;
  },

  /* ---- SHS SCHEDULE ---- */
  'shs-schedule': () => {
    const role = STATE.currentRole;
    const canEdit = (role === 'admin' || role === 'registrar');
    const isTermLocked = DATA.termLocked;
    const _shsCurrentSec = STATE.shsSection || (DATA.shsStrands[0]?.id+'-'+DATA.shsStrands[0]?.sections[0]?.name) || '';
    const isSecLocked = isSectionLocked('shs', _shsCurrentSec);
    const _shsSecLockedBy = getSectionLockedBy('shs', _shsCurrentSec);
    const isLocked = isTermLocked || (isSecLocked && !(role==='admin' && _shsSecLockedBy==='admin'));
    return `
    <div class="page-title">Senior High School Class Schedule</div> <div class="page-sub">Senior High School class schedules – ABM, STEM, HUMSS, MAWD</div> ${(()=>{
      const _shsRows = DATA.shsSchedule.filter(s=>(s.ayTerm||'2025-2026 2nd Semester')===STATE.shsAYTerm && s.section===_shsCurrentSec);
      const _editingBanner = `<div class="warn-box" style="border-color:var(--yellow);background:#fffbeb;color:#92400e">✏️ You are currently editing this schedule. Others viewing this section can see you are in progress. Click <strong>Done Editing</strong> when finished.</div>`;

      if(isTermLocked) return (role==='admin'||role==='registrar') ? '<div class="warn-box"> Academic term is locked. Contact Admin to unlock before making changes.</div>' : '';
      if(isSecLocked){
        const _editorIsReg = _shsSecLockedBy==='registrar'; const _editorIsDH = _shsSecLockedBy==='dept_head'; const _editorIsAdmin = _shsSecLockedBy==='admin';
        const _editorName = getSectionLockedByName('shs',_shsCurrentSec) || (_editorIsReg?'Registrar':_editorIsDH?'Dept Head':'Admin');
        const _yellowBanner = (name, msg) => `<div class="warn-box" style="border-color:var(--yellow);background:#fffbeb;color:#92400e">✏️ <strong>${name}</strong> ${msg} Please wait until they click "Done Editing".</div>`;
        if(_editorIsAdmin && role==='admin') return _editingBanner;
        if(_editorIsAdmin && (role==='registrar'||role==='dept_head')) return _yellowBanner(_editorName, `is currently creating/editing the class schedule for <strong>${_shsCurrentSec}</strong>.`);
        if(_editorIsReg && role==='registrar'){ const _isShsPub=isSectionPublished('shs',_shsCurrentSec,null,STATE.shsAYTerm); return _isShsPub ? '' : _editingBanner; }
        if(_editorIsReg && (role==='admin'||role==='dept_head')) return _yellowBanner(_editorName, `is currently creating/editing the class schedule for <strong>${_shsCurrentSec}</strong>.`);
        if(_editorIsDH && role==='dept_head') return _editingBanner;
        if(_editorIsDH && (role==='admin'||role==='registrar')) return _yellowBanner(_editorName, `is currently creating/editing the class schedule for <strong>${_shsCurrentSec}</strong>.`);
        if(role==='registrar') return `<div class="warn-box" style="border-color:var(--yellow);background:#fffbeb;color:#92400e">🔒 Section <strong>${_shsCurrentSec}</strong> is locked. Contact your administrator.</div>`;
        return '';
      }
      return '';
    })()}
    <div class="action-bar" style="flex-wrap:wrap;gap:10px;align-items:center"> <label style="font-size:13px;font-weight:600;color:var(--gray-700);white-space:nowrap">Academic Year &amp; Term:</label> <select id="shs-ay-term-select" style="${AY_SELECT_STYLE}" onchange="STATE.shsAYTerm=this.value;STATE.shsAY=this.value.split(' ')[0];STATE.shsTerm=this.value.slice(this.value.indexOf(' ')+1);filterSchedule('shs',document.getElementById('shs-section-filter')?.value||'all')"> ${buildAYTermOptions(STATE.shsAYTerm)}
      </select> <div style="width:1px;background:var(--gray-200);align-self:stretch;margin:0 4px"></div> <label style="font-size:13px;font-weight:600;color:var(--gray-700);white-space:nowrap">Strand &amp; Section:</label> <select id="shs-section-filter" onchange="STATE.shsSection=this.value;filterSchedule('shs',this.value);updateScheduleTitle('shs',this.value)" style="${AY_SELECT_STYLE}"> ${buildShsSectionOptions(STATE.shsSection || (DATA.shsStrands[0]?.id+'-'+DATA.shsStrands[0]?.sections[0]?.name||''))}
      </select> <label style="font-size:13px;font-weight:600;color:var(--gray-700);white-space:nowrap">Day:</label> <select id="shs-day-filter" onchange="filterSchedule('shs',document.getElementById('shs-section-filter')?.value||'all')" style="${AY_SELECT_STYLE}"> <option value="all" selected>Entire Week</option> <option value="Monday">Monday (M)</option> <option value="Tuesday">Tuesday (T)</option> <option value="Wednesday">Wednesday (W)</option> <option value="Thursday">Thursday (TH)</option> <option value="Friday">Friday (F)</option> <option value="Saturday">Saturday (S)</option> </select> <button class="btn btn-outline btn-sm" onclick="exportSchedule('shs','excel')" style="display:inline-flex;align-items:center;gap:6px"> <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M3 15h18M9 3v18"/></svg> Excel
      </button> <button class="btn btn-outline btn-sm" onclick="exportSchedule('shs','pdf')" style="display:inline-flex;align-items:center;gap:6px;border-color:var(--red);color:var(--red)"> <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="9" y1="13" x2="15" y2="13"/><line x1="9" y1="17" x2="15" y2="17"/><polyline points="9 9 10 9"/></svg> PDF
      </button> </div> <div class="card ${isTermLocked?'locked-overlay':''}"> <div class="card-header" style="justify-content:space-between"> <h3 id="shs-schedule-title">${(STATE.shsSection || (DATA.shsStrands[0]?.id+'-'+DATA.shsStrands[0]?.sections[0]?.name)||'Senior High School')} Class Schedule</h3> ${(()=>{ const sec=STATE.shsSection||(DATA.shsStrands[0]?.id+'-'+DATA.shsStrands[0]?.sections[0]?.name)||''; const locked=isSectionLocked('shs',sec); const lockedBy=getSectionLockedBy('shs',sec); const track=`position:relative;display:inline-block;width:44px;height:24px;border-radius:12px;background:${locked?'var(--red,#dc2626)':'#d1d5db'};transition:background .2s;flex-shrink:0`; const thumb=`position:absolute;top:3px;left:${locked?'23px':'3px'};width:18px;height:18px;border-radius:50%;background:#fff;transition:left .2s;box-shadow:0 1px 3px rgba(0,0,0,.25)`; const lbl=`font-size:12px;font-weight:600;color:${locked?'var(--red,#dc2626)':'var(--gray-400)'}`; if(role==='registrar' && !isTermLocked){ const isPublished=isSectionPublished('shs',sec,null,STATE.shsAYTerm); if(isPublished){ return `<span style="display:inline-flex;align-items:center;gap:6px;background:#f0fdf4;color:#16a34a;border:1.5px solid #16a34a;border-radius:8px;padding:8px 16px;font-size:13px;font-weight:600"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg> Published</span>`; } if(!locked){ return `<button onclick="toggleSectionLock('shs','${sec}')" style="display:inline-flex;align-items:center;gap:7px;background:var(--blue-light);color:var(--blue);border:1.5px solid var(--blue-mid);border-radius:8px;padding:8px 16px;font-size:13px;font-weight:600;cursor:pointer;transition:all .15s" onmouseover="this.style.background='var(--blue-mid)'" onmouseout="this.style.background='var(--blue-light)'"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg> Create Schedule</button>`; } else if(lockedBy==='registrar'){ return `<button onclick="toggleSectionLock('shs','${sec}')" style="display:inline-flex;align-items:center;gap:7px;background:#fff;color:#dc2626;border:1.5px solid #dc2626;border-radius:8px;padding:8px 16px;font-size:13px;font-weight:600;cursor:pointer;transition:all .15s" onmouseover="this.style.background='#fef2f2'" onmouseout="this.style.background='#fff'"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg> Done Editing</button>`; } } if(role==='admin' && !isTermLocked && (!locked || lockedBy==='admin')){ const isPublished=isSectionPublished('shs',sec,null,STATE.shsAYTerm); return `<div style="display:inline-flex;align-items:center;gap:8px">${!locked ? (!isPublished ? `<button onclick="adminCreateSchedule('shs','${sec}')" style="display:inline-flex;align-items:center;gap:7px;background:var(--blue-light);color:var(--blue);border:1.5px solid var(--blue-mid);border-radius:8px;padding:8px 16px;font-size:13px;font-weight:600;cursor:pointer;transition:all .15s" onmouseover="this.style.background='var(--blue-mid)'" onmouseout="this.style.background='var(--blue-light)'"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg> Create Schedule</button>` : '') : `<button onclick="toggleSectionLock('shs','${sec}')" style="display:inline-flex;align-items:center;gap:7px;background:#fff;color:#dc2626;border:1.5px solid #dc2626;border-radius:8px;padding:8px 16px;font-size:13px;font-weight:600;cursor:pointer;transition:all .15s" onmouseover="this.style.background='#fef2f2'" onmouseout="this.style.background='#fff'"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg> Done Editing</button><button onclick="openGenerateDraftDirectly('shs','${sec}')" style="display:inline-flex;align-items:center;gap:6px;background:var(--blue-light);color:var(--blue);border:1.5px solid var(--blue-mid);border-radius:8px;padding:8px 16px;font-size:13px;font-weight:600;cursor:pointer;transition:all .15s" onmouseover="this.style.opacity='0.88'" onmouseout="this.style.opacity='1'"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83"/></svg> Generate Draft</button>`}<button onclick="publishSection('shs','${sec}',null,STATE.shsAYTerm)" style="display:inline-flex;align-items:center;gap:7px;background:${isPublished?'#fff':'var(--yellow-light)'};color:var(--yellow);border:1.5px solid var(--yellow);border-radius:8px;padding:8px 16px;font-size:13px;font-weight:600;cursor:pointer;transition:all .15s" onmouseover="this.style.opacity='0.85'" onmouseout="this.style.opacity='1'"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 2L11 13"/><path d="M22 2L15 22 11 13 2 9l20-7z"/></svg> ${isPublished?'Unpublish':'Publish'}</button></div>`; } return '';})()} </div> <div class="table-wrap"> <table id="shs-table"> <thead><tr> <th>Subject</th> <th>Days</th><th>Time</th><th>Room</th> <th>Instructor</th> <th>Status</th> ${(role==='registrar'||role==='admin') ? '<th>Actions</th>' : ''}
          </tr></thead> <tbody id="shs-tbody"> ${(()=>{
              const role = STATE.currentRole;
              const _sec = STATE.shsSection || (DATA.shsStrands[0]?.id+'-'+DATA.shsStrands[0]?.sections[0]?.name);
              const _secLocked = isSectionLocked('shs', _sec);
              const _secLockedBy = getSectionLockedBy('shs', _sec);
              // For registrar: only allow editing when THEY are the one who locked it AND section is not published
              const _isShsRowPub = isSectionPublished('shs', _sec, null, STATE.shsAYTerm);
              const canEdit = role==='registrar'
                ? !DATA.termLocked && _secLocked && _secLockedBy==='registrar' && !_isShsRowPub
                : (role==='admin') && !DATA.termLocked && (_secLockedBy==='admin' || !_secLocked);
              // Show rows to all, but only show action buttons when canEdit
              const showRows = true;
              const defaultSection = _sec;
              const filtered = showRows ? DATA.shsSchedule.filter(s=> (s.ayTerm||'2025-2026 2nd Semester')===STATE.shsAYTerm &&
                (!defaultSection || s.section===defaultSection)
              ) : [];
              const rows = filtered.map(s=>scheduleRow(s,canEdit,'shs')).join('');
              return rows || `<tr><td colspan="7" style="text-align:center;color:var(--gray-400);font-size:13px;padding:24px">No class schedule entries for this section.</td></tr>`;
            })()}
          </tbody> ${(()=>{ const _sec2=STATE.shsSection||(DATA.shsStrands[0]?.id+'-'+DATA.shsStrands[0]?.sections[0]?.name)||''; const _secLocked2=isSectionLocked('shs',_sec2); const _secLockedBy2=getSectionLockedBy('shs',_sec2); const _isShsSec2Pub=isSectionPublished('shs',_sec2,null,STATE.shsAYTerm); const showFooter = role==='registrar' ? (!DATA.termLocked && _secLocked2 && _secLockedBy2==='registrar' && !_isShsSec2Pub) : (role==='admin' ? (!DATA.termLocked && _secLocked2 && _secLockedBy2==='admin') : (canEdit && !isLocked)); return showFooter; })() ? `<tfoot><tr id="shs-add-row" style="background:var(--blue-light)"> <td>${buildInlineSubjectField('shs', STATE.shsSection||(DATA.shsStrands[0]?.id+'-'+DATA.shsStrands[0]?.sections[0]?.name)||'')}</td> <td style="white-space:nowrap"><input type="hidden" id="new-shs-day" value="M"/><div class="day-picker sm" id="new-shs-day-picker"><button type="button" class="dp-btn active" data-day="M" onclick="toggleDayBtn(this,'new-shs-day')">M</button><button type="button" class="dp-btn" data-day="T" onclick="toggleDayBtn(this,'new-shs-day')">T</button><button type="button" class="dp-btn" data-day="W" onclick="toggleDayBtn(this,'new-shs-day')">W</button><button type="button" class="dp-btn" data-day="TH" onclick="toggleDayBtn(this,'new-shs-day')">TH</button><button type="button" class="dp-btn" data-day="F" onclick="toggleDayBtn(this,'new-shs-day')">F</button><button type="button" class="dp-btn" data-day="S" onclick="toggleDayBtn(this,'new-shs-day')">S</button></div></td> <td style="white-space:nowrap"> <select id="new-shs-start" onchange="checkInlineConflict('shs')" style="padding:6px 4px;border:1.5px solid var(--gray-300);border-radius:6px;font-size:11px;width:90px"> ${buildTimeOptions('7:00 AM')}
              </select> <span style="font-size:11px;color:var(--gray-500)">–</span> <select id="new-shs-end" onchange="checkInlineConflict('shs')" style="padding:6px 4px;border:1.5px solid var(--gray-300);border-radius:6px;font-size:11px;width:90px"> ${buildEndTimeOptions('8:00 AM')}
              </select> </td> <td><select id="new-shs-room" onchange="checkInlineConflict('shs')" style="width:100%;padding:6px 8px;border:1.5px solid var(--gray-300);border-radius:6px;font-size:12px"> ${buildRoomOptions()}
            </select></td> <td><select id="new-shs-faculty" onchange="checkInlineConflict('shs')" style="width:100%;padding:6px 8px;border:1.5px solid var(--gray-300);border-radius:6px;font-size:12px"> ${DATA.faculty.map(f=>`<option value="${f.name}">${f.name}</option>`).join('')}
            </select></td> <td><input type="hidden" id="new-shs-section" value="${DATA.shsStrands[0]?.id+'-'+(DATA.shsStrands[0]?.sections[0]?.name||'')||''}"/><span class="badge badge-gray">New</span></td> <td></td> <td style="white-space:nowrap"> <div style="display:flex;gap:6px;align-items:center;justify-content:flex-end"> <button class="btn btn-primary btn-sm" onclick="addInlineEntry('shs')" title="Add Row">+ Add</button> <button class="btn btn-sm" onclick="autoSuggest('shs')" title="Auto-Suggest a conflict-free slot" style="background:var(--blue-light);color:var(--blue);border:1.5px solid var(--blue-mid);padding:6px 8px;border-radius:6px;display:inline-flex;align-items:center;justify-content:center"> <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"/></svg> </button> </div> </td> </tr></tfoot>` : ''}
        </table> </div> <div id="shs-inline-warn" class="hidden" style="margin:0 20px 14px;padding:10px 14px;border-radius:8px;font-size:12px;font-weight:600;border:1.5px solid var(--yellow);background:var(--yellow-light);color:var(--yellow);display:flex;align-items:flex-start;gap:6px"></div> </div>`;
  },

  /* ---- COLLEGE SCHEDULE ---- */
  'college-schedule': () => {
    const role = STATE.currentRole;
    const canEdit = (role === 'admin' || role === 'registrar');
    const isTermLocked = DATA.termLocked;
    const _colCurrentSec = STATE.collegeSection || (DATA.collegeCourses[0]?.id+'-'+DATA.collegeCourses[0]?.sections[0]?.name) || '';
    const isSecLocked = isSectionLocked('college', _colCurrentSec);
    const _colSecLockedBy = getSectionLockedBy('college', _colCurrentSec);
    const isLocked = isTermLocked || (isSecLocked && !(role==='admin' && _colSecLockedBy==='admin'));
    return `
    <div class="page-title">Tertiary Class Schedule</div> <div class="page-sub">Tertiary class schedules – BSIT, BSHM</div> ${(()=>{
      const _colRows = DATA.collegeSchedule.filter(s=>(s.ayTerm||'2025-2026 2nd Semester')===STATE.collegeAYTerm && s.section===_colCurrentSec);
      const _editingBanner = `<div class="warn-box" style="border-color:var(--yellow);background:#fffbeb;color:#92400e">✏️ You are currently editing this schedule. Others viewing this section can see you are in progress. Click <strong>Done Editing</strong> when finished.</div>`;

      if(isTermLocked) return (role==='admin'||role==='registrar') ? '<div class="warn-box"> Academic term is locked. Contact Admin to unlock before making changes.</div>' : '';
      if(isSecLocked){
        const _editorIsReg = _colSecLockedBy==='registrar'; const _editorIsDH = _colSecLockedBy==='dept_head'; const _editorIsAdmin = _colSecLockedBy==='admin';
        const _editorName = getSectionLockedByName('college',_colCurrentSec) || (_editorIsReg?'Registrar':_editorIsDH?'Dept Head':'Admin');
        const _yellowBanner = (name, msg) => `<div class="warn-box" style="border-color:var(--yellow);background:#fffbeb;color:#92400e">✏️ <strong>${name}</strong> ${msg} Please wait until they click "Done Editing".</div>`;
        if(_editorIsAdmin && role==='admin') return _editingBanner;
        if(_editorIsAdmin && (role==='registrar'||role==='dept_head')) return _yellowBanner(_editorName, `is currently creating/editing the class schedule for <strong>${_colCurrentSec}</strong>.`);
        if(_editorIsReg && role==='registrar'){ const _isColPub=isSectionPublished('college',_colCurrentSec,null,STATE.collegeAYTerm); return _isColPub ? '' : _editingBanner; }
        if(_editorIsReg && (role==='admin'||role==='dept_head')) return _yellowBanner(_editorName, `is currently creating/editing the class schedule for <strong>${_colCurrentSec}</strong>.`);
        if(_editorIsDH && role==='dept_head') return _editingBanner;
        if(_editorIsDH && (role==='admin'||role==='registrar')) return _yellowBanner(_editorName, `is currently creating/editing the class schedule for <strong>${_colCurrentSec}</strong>.`);
        if(role==='registrar') return `<div class="warn-box" style="border-color:var(--yellow);background:#fffbeb;color:#92400e">🔒 Section <strong>${_colCurrentSec}</strong> is locked. Contact your administrator.</div>`;
        return '';
      }
      return '';
    })()}
    <div class="action-bar" style="flex-wrap:wrap;gap:10px;align-items:center"> <label style="font-size:13px;font-weight:600;color:var(--gray-700);white-space:nowrap">Academic Year &amp; Term:</label> <select id="college-ay-term-select" style="${AY_SELECT_STYLE}" onchange="STATE.collegeAYTerm=this.value;STATE.collegeAY=this.value.split(' ')[0];STATE.collegeTerm=this.value.slice(this.value.indexOf(' ')+1);filterSchedule('college',document.getElementById('college-section-filter')?.value||'all')"> ${buildAYTermOptions(STATE.collegeAYTerm)}
      </select> <div style="width:1px;background:var(--gray-200);align-self:stretch;margin:0 4px"></div> <label style="font-size:13px;font-weight:600;color:var(--gray-700);white-space:nowrap">Course &amp; Section:</label> <select id="college-section-filter" onchange="STATE.collegeSection=this.value;filterSchedule('college',this.value);updateScheduleTitle('college',this.value)" style="${AY_SELECT_STYLE}"> ${buildCollegeSectionOptions(STATE.collegeSection || (DATA.collegeCourses[0]?.id+'-'+DATA.collegeCourses[0]?.sections[0]?.name||''))}
      </select> <label style="font-size:13px;font-weight:600;color:var(--gray-700);white-space:nowrap">Day:</label> <select id="college-day-filter" onchange="filterSchedule('college',document.getElementById('college-section-filter')?.value||'all')" style="${AY_SELECT_STYLE}"> <option value="all" selected>Entire Week</option> <option value="M">Monday (M)</option> <option value="T">Tuesday (T)</option> <option value="W">Wednesday (W)</option> <option value="TH">Thursday (TH)</option> <option value="F">Friday (F)</option> <option value="S">Saturday (S)</option> </select> <button class="btn btn-outline btn-sm" onclick="exportSchedule('college','excel')" style="display:inline-flex;align-items:center;gap:6px"> <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M3 15h18M9 3v18"/></svg> Excel
      </button> <button class="btn btn-outline btn-sm" onclick="exportSchedule('college','pdf')" style="display:inline-flex;align-items:center;gap:6px;border-color:var(--red);color:var(--red)"> <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="9" y1="13" x2="15" y2="13"/><line x1="9" y1="17" x2="15" y2="17"/><polyline points="9 9 10 9"/></svg> PDF
      </button> </div> <div class="card ${isTermLocked?'locked-overlay':''}"> <div class="card-header" style="justify-content:space-between"> <h3 id="college-schedule-title">${(STATE.collegeSection || (DATA.collegeCourses[0]?.id+'-'+DATA.collegeCourses[0]?.sections[0]?.name)||'Tertiary')} Class Schedule</h3> ${(()=>{ const sec=STATE.collegeSection||(DATA.collegeCourses[0]?.id+'-'+DATA.collegeCourses[0]?.sections[0]?.name)||''; const locked=isSectionLocked('college',sec); const lockedBy=getSectionLockedBy('college',sec); const track=`position:relative;display:inline-block;width:44px;height:24px;border-radius:12px;background:${locked?'var(--red,#dc2626)':'#d1d5db'};transition:background .2s;flex-shrink:0`; const thumb=`position:absolute;top:3px;left:${locked?'23px':'3px'};width:18px;height:18px;border-radius:50%;background:#fff;transition:left .2s;box-shadow:0 1px 3px rgba(0,0,0,.25)`; const lbl=`font-size:12px;font-weight:600;color:${locked?'var(--red,#dc2626)':'var(--gray-400)'}`; if(role==='registrar' && !isTermLocked){ const isPublished=isSectionPublished('college',sec,null,STATE.collegeAYTerm); if(isPublished){ return `<span style="display:inline-flex;align-items:center;gap:6px;background:#f0fdf4;color:#16a34a;border:1.5px solid #16a34a;border-radius:8px;padding:8px 16px;font-size:13px;font-weight:600"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg> Published</span>`; } if(!locked){ return `<button onclick="toggleSectionLock('college','${sec}')" style="display:inline-flex;align-items:center;gap:7px;background:var(--blue-light);color:var(--blue);border:1.5px solid var(--blue-mid);border-radius:8px;padding:8px 16px;font-size:13px;font-weight:600;cursor:pointer;transition:all .15s" onmouseover="this.style.background='var(--blue-mid)'" onmouseout="this.style.background='var(--blue-light)'"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg> Create Schedule</button>`; } else if(lockedBy==='registrar'){ return `<button onclick="toggleSectionLock('college','${sec}')" style="display:inline-flex;align-items:center;gap:7px;background:#fff;color:#dc2626;border:1.5px solid #dc2626;border-radius:8px;padding:8px 16px;font-size:13px;font-weight:600;cursor:pointer;transition:all .15s" onmouseover="this.style.background='#fef2f2'" onmouseout="this.style.background='#fff'"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg> Done Editing</button>`; } } if(role==='admin' && !isTermLocked && (!locked || lockedBy==='admin')){ const isPublished=isSectionPublished('college',sec,null,STATE.collegeAYTerm); return `<div style="display:inline-flex;align-items:center;gap:8px">${!locked ? (!isPublished ? `<button onclick="adminCreateSchedule('college','${sec}')" style="display:inline-flex;align-items:center;gap:7px;background:var(--blue-light);color:var(--blue);border:1.5px solid var(--blue-mid);border-radius:8px;padding:8px 16px;font-size:13px;font-weight:600;cursor:pointer;transition:all .15s" onmouseover="this.style.background='var(--blue-mid)'" onmouseout="this.style.background='var(--blue-light)'"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg> Create Schedule</button>` : '') : `<button onclick="toggleSectionLock('college','${sec}')" style="display:inline-flex;align-items:center;gap:7px;background:#fff;color:#dc2626;border:1.5px solid #dc2626;border-radius:8px;padding:8px 16px;font-size:13px;font-weight:600;cursor:pointer;transition:all .15s" onmouseover="this.style.background='#fef2f2'" onmouseout="this.style.background='#fff'"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg> Done Editing</button><button onclick="openGenerateDraftDirectly('college','${sec}')" style="display:inline-flex;align-items:center;gap:6px;background:var(--blue-light);color:var(--blue);border:1.5px solid var(--blue-mid);border-radius:8px;padding:8px 16px;font-size:13px;font-weight:600;cursor:pointer;transition:all .15s" onmouseover="this.style.opacity='0.88'" onmouseout="this.style.opacity='1'"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83"/></svg> Generate Draft</button>`}<button onclick="publishSection('college','${sec}',null,STATE.collegeAYTerm)" style="display:inline-flex;align-items:center;gap:7px;background:${isPublished?'#fff':'var(--yellow-light)'};color:var(--yellow);border:1.5px solid var(--yellow);border-radius:8px;padding:8px 16px;font-size:13px;font-weight:600;cursor:pointer;transition:all .15s" onmouseover="this.style.opacity='0.85'" onmouseout="this.style.opacity='1'"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 2L11 13"/><path d="M22 2L15 22 11 13 2 9l20-7z"/></svg> ${isPublished?'Unpublish':'Publish'}</button></div>`; } return ''; })()} </div> <div class="table-wrap"> <table id="college-table"> <thead><tr> <th>Subject</th> <th>Days</th><th>Time</th><th>Room</th> <th>Instructor</th> <th>Status</th> ${(role==='registrar'||role==='admin') ? '<th>Actions</th>' : ''}
          </tr></thead> <tbody id="college-tbody"> ${(()=>{
              const role = STATE.currentRole;
              const _sec = STATE.collegeSection || (DATA.collegeCourses[0]?.id+'-'+DATA.collegeCourses[0]?.sections[0]?.name);
              const _secLocked = isSectionLocked('college', _sec);
              const _secLockedBy = getSectionLockedBy('college', _sec);
              // For registrar: only allow editing when THEY are the one who locked it
              const canEdit = role==='registrar'
                ? !DATA.termLocked && _secLocked && _secLockedBy==='registrar'
                : (role==='admin') && !DATA.termLocked && (_secLockedBy==='admin' || !_secLocked);
              // Show rows to all, but only show action buttons when canEdit
              const showRows = true;
              const defaultSection = _sec;
              const filtered = showRows ? DATA.collegeSchedule.filter(s=> (s.ayTerm||'2025-2026 2nd Semester')===STATE.collegeAYTerm &&
                (!defaultSection || s.section===defaultSection)
              ) : [];
              const rows = filtered.map(s=>scheduleRow(s,canEdit,'college')).join('');
              return rows || `<tr><td colspan="7" style="text-align:center;color:var(--gray-400);font-size:13px;padding:24px">No class schedule entries for this section.</td></tr>`;
            })()}
          </tbody> ${(()=>{ const _sec2=STATE.collegeSection||(DATA.collegeCourses[0]?.id+'-'+DATA.collegeCourses[0]?.sections[0]?.name)||''; const _secLocked2=isSectionLocked('college',_sec2); const _secLockedBy2=getSectionLockedBy('college',_sec2); const _isColSec2Pub=isSectionPublished('college',_sec2,null,STATE.collegeAYTerm); const showFooter = role==='registrar' ? (!DATA.termLocked && _secLocked2 && _secLockedBy2==='registrar' && !_isColSec2Pub) : (role==='admin' ? (!DATA.termLocked && _secLocked2 && _secLockedBy2==='admin') : (canEdit && !isLocked)); return showFooter; })() ? `<tfoot><tr id="college-add-row" style="background:var(--blue-light)"> <td>${buildInlineSubjectField('college', STATE.collegeSection||(DATA.collegeCourses[0]?.id+'-'+DATA.collegeCourses[0]?.sections[0]?.name)||'')}</td> <td style="white-space:nowrap"><input type="hidden" id="new-college-day" value="M"/><div class="day-picker sm" id="new-college-day-picker"><button type="button" class="dp-btn active" data-day="M" onclick="toggleDayBtn(this,'new-college-day')">M</button><button type="button" class="dp-btn" data-day="T" onclick="toggleDayBtn(this,'new-college-day')">T</button><button type="button" class="dp-btn" data-day="W" onclick="toggleDayBtn(this,'new-college-day')">W</button><button type="button" class="dp-btn" data-day="TH" onclick="toggleDayBtn(this,'new-college-day')">TH</button><button type="button" class="dp-btn" data-day="F" onclick="toggleDayBtn(this,'new-college-day')">F</button><button type="button" class="dp-btn" data-day="S" onclick="toggleDayBtn(this,'new-college-day')">S</button></div></td> <td style="white-space:nowrap"> <select id="new-college-start" onchange="checkInlineConflict('college')" style="padding:6px 4px;border:1.5px solid var(--gray-300);border-radius:6px;font-size:11px;width:90px"> ${buildTimeOptions('7:00 AM')}
              </select> <span style="font-size:11px;color:var(--gray-500)">–</span> <select id="new-college-end" onchange="checkInlineConflict('college')" style="padding:6px 4px;border:1.5px solid var(--gray-300);border-radius:6px;font-size:11px;width:90px"> ${buildEndTimeOptions('8:00 AM')}
              </select> </td> <td><select id="new-college-room" onchange="checkInlineConflict('college')" style="width:100%;padding:6px 8px;border:1.5px solid var(--gray-300);border-radius:6px;font-size:12px"> ${buildRoomOptions()}
            </select></td> <td><select id="new-college-faculty" onchange="checkInlineConflict('college')" style="width:100%;padding:6px 8px;border:1.5px solid var(--gray-300);border-radius:6px;font-size:12px"> ${DATA.faculty.map(f=>`<option value="${f.name}">${f.name}</option>`).join('')}
            </select></td> <td><input type="hidden" id="new-college-section" value="${DATA.collegeCourses[0]?.id+'-'+(DATA.collegeCourses[0]?.sections[0]?.name||'')||''}"/><span class="badge badge-gray">New</span></td> <td></td> <td style="white-space:nowrap"> <div style="display:flex;gap:6px;align-items:center;justify-content:flex-end"> <button class="btn btn-primary btn-sm" onclick="addInlineEntry('college')" title="Add Row">+ Add</button> <button class="btn btn-sm" onclick="autoSuggest('college')" title="Auto-Suggest a conflict-free slot" style="background:var(--blue-light);color:var(--blue);border:1.5px solid var(--blue-mid);padding:6px 8px;border-radius:6px;display:inline-flex;align-items:center;justify-content:center"> <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"/></svg> </button> </div> </td> </tr></tfoot>` : ''}
        </table> </div> <div id="college-inline-warn" class="hidden" style="margin:0 20px 14px;padding:10px 14px;border-radius:8px;font-size:12px;font-weight:600;border:1.5px solid var(--yellow);background:var(--yellow-light);color:var(--yellow);display:flex;align-items:flex-start;gap:6px"></div> </div>`;
  },

  /* ---- ROOM AVAILABILITY ---- */
  rooms: () => {
    const role = STATE.currentRole;
    const canEdit = (role === 'admin');
    // Always sort rooms alphabetically by ID before display
    DATA.rooms.sort((a,b)=>a.id.localeCompare(b.id, undefined, {numeric:true, sensitivity:'base'}));
    const availCount = DATA.rooms.filter(r=>r.status==='Available').length;
    const maintCount = DATA.rooms.filter(r=>r.status==='Maintenance').length;
    const regularCount = DATA.rooms.filter(r=>r.type==='Regular').length;
    const compLabCount = DATA.rooms.filter(r=>r.type==='Computer' || r.type==='Computer Lab').length;
    return `
    <div class="page-title">Room Availability</div> <div class="page-sub">Manage room status and availability for scheduling</div> <div class="stats-grid" style="grid-template-columns:repeat(4,1fr);margin-bottom:16px"> <div class="card stat-card"> ${SVGI.checkCircle()} <div><div class="stat-value" id="stat-available">${availCount}</div><div class="stat-label">Available</div></div> </div> <div class="card stat-card"> ${SVGI.wrench()} <div><div class="stat-value" id="stat-maintenance">${maintCount}</div><div class="stat-label">Maintenance</div></div> </div> <div class="card stat-card"> ${SVGI.door()} <div><div class="stat-value">${regularCount}</div><div class="stat-label">Regular Rooms</div></div> </div> <div class="card stat-card"> ${SVGI.laptop()} <div><div class="stat-value">${compLabCount}</div><div class="stat-label">Computer Labs</div></div> </div> </div> <div class="card"> <div class="card-header"> <h3>Room List</h3> ${canEdit ? `<button class="btn btn-primary btn-sm" onclick="openRoomModal()">+ Add Room</button>` : ''}
      </div> <div class="table-wrap"> <table id="rooms-table"> <thead><tr> <th>Room ID</th><th>Name</th><th>Type</th><th>Capacity</th><th>Status</th> ${canEdit ? '<th style="text-align:center">Actions</th>' : ''}
          </tr></thead> <tbody id="rooms-tbody"> ${DATA.rooms.map(r=>`<tr id="room-row-${r.id}"> <td class="font-600" style="font-family:'DM Mono',monospace">${r.id}</td> <td>${r.name}</td> <td><span class="badge ${(r.type==='Computer'||r.type==='Computer Lab')?'badge-blue':'badge-gray'}">${(r.type==='Computer'||r.type==='Computer Lab')?'Computer Lab':'Regular'}</span></td> <td>${r.capacity} students</td> <td><span id="room-badge-${r.id}" class="badge ${r.status==='Available'?'badge-green':'badge-red'}">${r.status}</span></td> ${canEdit ? `<td style="text-align:center;white-space:nowrap;display:flex;gap:6px;align-items:center;justify-content:center"> <button class="btn btn-sm btn-outline" onclick="openRoomModal('${r.id}')"> Edit</button> <button class="btn-trash" onclick="deleteRoom('${r.id}')" title="Delete Room"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4h6v2"/></svg></button> </td>` : ''}
            </tr>`).join('')}
          </tbody> </table> </div> </div> <!-- Room Edit/Add Modal --> <div class="modal-overlay" id="room-modal"> <div class="modal" style="max-width:520px"> <div class="modal-header" style="background:var(--blue,#2563eb);border-radius:12px 12px 0 0;padding:20px 24px"> <h3 id="room-modal-title" style="color:#fff;font-size:16px;font-weight:700;margin:0">Add Room</h3> <button class="modal-close" onclick="closeModal('room-modal')" style="color:#fff;opacity:.8;font-size:22px">×</button> </div> <div class="modal-body" style="padding:24px"> <input type="hidden" id="room-edit-id"/> <div style="margin-bottom:16px"> <label style="display:block;font-size:11px;font-weight:700;color:var(--gray-500);text-transform:uppercase;letter-spacing:.05em;margin-bottom:6px">Room Name <span style="color:#dc2626">*</span></label> <input type="text" id="room-field-name" placeholder="e.g. Room 108 / Comlab 1" oninput="previewRoomId(this.value)" style="width:100%;padding:10px 14px;border:1.5px solid var(--gray-200);border-radius:8px;font-size:14px;box-sizing:border-box"/> </div> <div style="margin-bottom:16px"> <label style="display:block;font-size:11px;font-weight:700;color:var(--gray-500);text-transform:uppercase;letter-spacing:.05em;margin-bottom:6px">Room ID <span style="font-size:10px;font-weight:400;color:var(--gray-400);text-transform:none">(auto-generated)</span></label> <input type="text" id="room-field-id" readonly style="width:100%;padding:10px 14px;border:1.5px solid var(--gray-200);border-radius:8px;font-size:14px;box-sizing:border-box;background:var(--gray-50);color:var(--gray-500);font-family:'DM Mono',monospace;font-weight:600;cursor:default"/> <div style="font-size:11px;color:var(--gray-400);margin-top:4px">Generated automatically from the room name</div> </div> <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-bottom:16px"> <div> <label style="display:block;font-size:11px;font-weight:700;color:var(--gray-500);text-transform:uppercase;letter-spacing:.05em;margin-bottom:6px">Type</label> <select id="room-field-type" style="width:100%;padding:10px 14px;border:1.5px solid var(--gray-200);border-radius:8px;font-size:14px;box-sizing:border-box"> <option value="Regular">Regular</option> <option value="Computer">Computer Lab</option> </select> </div> <div> <label style="display:block;font-size:11px;font-weight:700;color:var(--gray-500);text-transform:uppercase;letter-spacing:.05em;margin-bottom:6px">Capacity</label> <input type="number" id="room-field-capacity" placeholder="40" min="1" max="200" style="width:100%;padding:10px 14px;border:1.5px solid var(--gray-200);border-radius:8px;font-size:14px;box-sizing:border-box"/> </div> </div> <div style="margin-bottom:8px"> <label style="display:block;font-size:11px;font-weight:700;color:var(--gray-500);text-transform:uppercase;letter-spacing:.05em;margin-bottom:6px">Status</label> <select id="room-field-status" style="width:100%;padding:10px 14px;border:1.5px solid var(--gray-200);border-radius:8px;font-size:14px;box-sizing:border-box"> <option value="Available">Available</option> <option value="Maintenance">Maintenance</option> </select> </div> </div> <div class="modal-footer" style="padding:16px 24px;border-top:1px solid var(--gray-100);display:flex;justify-content:flex-end;gap:10px"> <button class="btn btn-secondary" onclick="closeModal('room-modal')" style="padding:10px 20px;border-radius:8px">Cancel</button> <button class="btn btn-primary" onclick="saveRoom()" style="padding:10px 24px;border-radius:8px;background:var(--blue,#2563eb)">Save Room</button> </div> </div> </div>`;
  },

  /* ---- EXAM SCHEDULING ---- */
  exam: () => {
    const role = STATE.currentRole;
    const tab = STATE.examSubTab || 'shs';
    const isShs = tab === 'shs';
    const _examCanEditBase = (role === 'admin') && !DATA.termLocked;
    // Resolve current section - use saved STATE or default to first section
    const defaultShsSec = DATA.shsStrands[0]?.id+'-'+DATA.shsStrands[0]?.sections[0]?.name||'';
    const defaultColSec = DATA.collegeCourses[0]?.id+'-'+DATA.collegeCourses[0]?.sections[0]?.name||'';
    if(!STATE.examShsSection) STATE.examShsSection = defaultShsSec;
    if(!STATE.examCollegeSection) STATE.examCollegeSection = defaultColSec;
    const currentSection = isShs ? STATE.examShsSection : STATE.examCollegeSection;
    const currentGrading = isShs ? STATE.examShsGrading : STATE.examCollegeGrading;
    const _examSchedType = isShs ? 'exam-shs' : 'exam-college';
    const _examSecLocked = isSectionLocked(_examSchedType, currentSection);
    const _examSecLockedBy = getSectionLockedBy(_examSchedType, currentSection);
    const canEdit = _examCanEditBase && _examSecLocked && _examSecLockedBy === 'admin';

    const pageTitle = isShs ? 'Senior High School Exam Schedule' : 'Tertiary Exam Schedule';
    const pageSub   = isShs ? 'Senior High School exam schedules – ABM, STEM, HUMSS, MAWD' : 'Tertiary exam schedules – BSIT, BSHM';
    const filterId  = isShs ? 'exam-shs-section-filter' : 'exam-college-section-filter';
    const tbodyId   = isShs ? 'exam-shs-tbody' : 'exam-college-tbody';
    const tableId   = isShs ? 'exam-shs-table' : 'exam-college-table';
    const titleId   = isShs ? 'exam-shs-title' : 'exam-college-title';
    const cardTitle = isShs ? 'Senior High School Exam Schedule' : 'Tertiary Exam Schedule';
    const dropLabel = isShs ? 'Strand &amp; Section' : 'Course &amp; Section';
    const sectionOpts = isShs ? buildShsSectionOptions('') : buildCollegeSectionOptions('');
    const examData  = isShs ? DATA.examSchedule.shs : DATA.examSchedule.college;
    const newSectionOpts = isShs
      ? DATA.shsStrands.flatMap(s=>s.sections.map(sec=>{ const v=s.id+'-'+sec.name; return `<option value="${v}">${v}</option>`; })).join('')
      : DATA.collegeCourses.flatMap(c=>c.sections.map(sec=>{ const v=c.id+'-'+sec.name; return `<option value="${v}">${v}</option>`; })).join('');
    const newSubjectId  = `new-exam-${tab}-subject`;
    const newSectionId  = `new-exam-${tab}-section`;
    const newDateId     = `new-exam-${tab}-date`;
    const newTimeId     = `new-exam-${tab}-time`;
    const newRoomId     = `new-exam-${tab}-room`;
    const newProctorId  = `new-exam-${tab}-proctor`;

    const gradingPeriodOpts = isShs
      ? `<option value="Midterm" ${currentGrading==='Midterm'?'selected':''}>Midterm</option><option value="Finals" ${currentGrading==='Finals'?'selected':''}>Finals</option>`
      : `<option value="Prelim" ${currentGrading==='Prelim'?'selected':''}>Prelim</option><option value="Midterm" ${currentGrading==='Midterm'?'selected':''}>Midterm</option><option value="Pre-Finals" ${currentGrading==='Pre-Finals'?'selected':''}>Pre-Finals</option><option value="Finals" ${currentGrading==='Finals'?'selected':''}>Finals</option>`;

    return `
    <div class="page-title">${pageTitle}</div> <div class="page-sub">${pageSub}</div> ${(()=>{
      const _examLockedByName = getSectionLockedByName(tab==='shs'?'exam-shs':'exam-college', currentSection);
      const _examLockedByRole = getSectionLockedBy(tab==='shs'?'exam-shs':'exam-college', currentSection);
      if(DATA.termLocked && (role==='admin'||role==='registrar')) return `<div class="warn-box"> Academic term is locked. Contact Admin to unlock before making changes.</div>`;
      if(_examSecLocked && _examLockedByRole==='dept_head' && (role==='admin'||role==='registrar'))
        return `<div class="warn-box" style="border-color:var(--yellow);background:#fffbeb;color:#92400e">✏️ <strong>${_examLockedByName||'Dept Head'}</strong> is currently creating/editing the exam schedule for <strong>${currentSection}</strong>. Please wait until they click "Done Editing".</div>`;
      if(_examSecLocked && _examLockedByRole==='registrar' && (role==='admin'||role==='dept_head'))
        return `<div class="warn-box" style="border-color:var(--yellow);background:#fffbeb;color:#92400e">✏️ <strong>${_examLockedByName||'Registrar'}</strong> is currently creating/editing the exam schedule for <strong>${currentSection}</strong>. Please wait until they click "Done Editing".</div>`;
      if(_examSecLocked && _examLockedByRole==='admin' && role==='admin')
        return `<div class="warn-box" style="border-color:var(--yellow);background:#fffbeb;color:#92400e">✏️ You are currently editing this schedule. Others viewing this section can see you are in progress. Click <strong>Done Editing</strong> when finished.</div>`;
      return '';
    })()} <div class="action-bar" style="flex-wrap:wrap;gap:10px;align-items:center"> <label style="font-size:13px;font-weight:600;color:var(--gray-700);white-space:nowrap">Academic Year &amp; Term:</label> <select id="exam-${tab}-ay-term-select" style="${AY_SELECT_STYLE}" onchange="STATE.examAYTerm=this.value;filterExam('${tab}',document.getElementById('${filterId}')?.value||'all')"> ${buildAYTermOptions(STATE.examAYTerm)}
      </select> <div style="width:1px;background:var(--gray-200);align-self:stretch;margin:0 4px"></div> <label style="font-size:13px;font-weight:600;color:var(--gray-700);white-space:nowrap">Grading Period:</label> <select id="exam-${tab}-grading-filter" onchange="${isShs?'STATE.examShsGrading':'STATE.examCollegeGrading'}=this.value;filterExam('${tab}',document.getElementById('${filterId}').value)" style="${AY_SELECT_STYLE}"> ${gradingPeriodOpts}
      </select> <label style="font-size:13px;font-weight:600;color:var(--gray-700);white-space:nowrap">${isShs ? 'Strand &amp; Section:' : 'Course &amp; Section:'}</label> <select id="${filterId}" onchange="${isShs?'STATE.examShsSection':'STATE.examCollegeSection'}=this.value;filterExam('${tab}',this.value);updateExamTitle('${tab}',this.value)" style="${AY_SELECT_STYLE}"> ${isShs ? buildShsSectionOptions(currentSection) : buildCollegeSectionOptions(currentSection)}
      </select> <button class="btn btn-outline btn-sm" onclick="exportExam('${tab}','excel')" style="display:inline-flex;align-items:center;gap:6px"> <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M3 15h18M9 3v18"/></svg>Excel
      </button> <button class="btn btn-outline btn-sm" onclick="exportExam('${tab}','pdf')" style="display:inline-flex;align-items:center;gap:6px;border-color:var(--red);color:var(--red)"> <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="9" y1="13" x2="15" y2="13"/><line x1="9" y1="17" x2="15" y2="17"/></svg>PDF
      </button> </div> <!-- WRITTEN EXAMS TABLE --> <div class="card" style="margin-bottom:16px"> <div class="card-header" style="justify-content:space-between"> <h3 id="${titleId}"> ${currentSection} Exam Schedule</h3> ${(()=>{
        const schedType=isShs?'exam-shs':'exam-college';
        const sec=currentSection;
        const locked=isSectionLocked(schedType,sec);
        const _examLockBy=getSectionLockedBy(schedType,sec);
        const isDeptHeadEditing=locked && _examLockBy==='dept_head';
        const isPublished=isSectionPublished(schedType,sec,currentGrading,STATE.examAYTerm);
        if(role==='admin' && !DATA.termLocked && !isDeptHeadEditing){
          return `<div style="display:inline-flex;align-items:center;gap:8px">${locked ? `<button onclick="toggleSectionLock('${schedType}','${sec}')" style="display:inline-flex;align-items:center;gap:7px;background:#fff;color:#dc2626;border:1.5px solid #dc2626;border-radius:8px;padding:8px 16px;font-size:13px;font-weight:600;cursor:pointer;transition:all .15s" onmouseover="this.style.background='#fef2f2'" onmouseout="this.style.background='#fff'"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg> Done Editing</button>` : (!isPublished ? `<button onclick="adminCreateSchedule('${schedType}','${sec}')" style="display:inline-flex;align-items:center;gap:7px;background:var(--blue-light);color:var(--blue);border:1.5px solid var(--blue-mid);border-radius:8px;padding:8px 16px;font-size:13px;font-weight:600;cursor:pointer;transition:all .15s" onmouseover="this.style.background='var(--blue-mid)'" onmouseout="this.style.background='var(--blue-light)'"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg> Create Schedule</button>` : '')}<button onclick="publishSection('${schedType}','${sec}','${currentGrading}',STATE.examAYTerm)" style="display:inline-flex;align-items:center;gap:7px;background:${isPublished?'#fff':'var(--yellow-light)'};color:var(--yellow);border:1.5px solid var(--yellow);border-radius:8px;padding:8px 16px;font-size:13px;font-weight:600;cursor:pointer;transition:all .15s" onmouseover="this.style.opacity='0.85'" onmouseout="this.style.opacity='1'"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 2L11 13"/><path d="M22 2L15 22 11 13 2 9l20-7z"/></svg> ${isPublished?'Unpublish':'Publish'}</button></div>`;
        }
        return '';
      })()} </div> <div class="table-wrap"> <table id="${tableId}"> <thead><tr> <th>Subject</th> <th>Date</th><th>Time</th><th>Room</th><th>Instructor</th><th>Proctor</th><th>Status</th> ${canEdit ? '<th>Actions</th>' : ''}
          </tr></thead> <tbody id="${tbodyId}"> ${(()=>{
              const rows = examData
                .filter(e=>(e.examType==='Written'||!e.examType) && e.section===currentSection && e.gradingPeriod===currentGrading && (e.ayTerm||'2025-2026 2nd Semester')===STATE.examAYTerm)
                .map(e=>examRow(e,canEdit,tab)).join('');
              return rows || `<tr><td colspan="8" style="text-align:center;color:var(--gray-400);font-size:13px;padding:24px">No written exams scheduled.</td></tr>`;
            })()}
          </tbody> ${(()=>{ const _examSecLocked2=isSectionLocked(isShs?'exam-shs':'exam-college',currentSection); const _examLockedBy2=getSectionLockedBy(isShs?'exam-shs':'exam-college',currentSection); const showAddRow = role==='admin' && !DATA.termLocked && _examSecLocked2 && _examLockedBy2==='admin'; return showAddRow; })() ? `<tfoot><tr style="background:var(--blue-light)"> <td>${buildInlineSubjectField(isShs?'shs':'college', currentSection, newSubjectId)}</td> <td><input type="date" id="${newDateId}" style="padding:6px 8px;border:1.5px solid var(--gray-300);border-radius:6px;font-size:12px;width:100%"/></td> <td style="white-space:nowrap"> <select id="${newTimeId}-start" style="padding:6px 4px;border:1.5px solid var(--gray-300);border-radius:6px;font-size:11px;width:90px"> ${buildTimeOptions('7:00 AM')}
              </select> <span style="font-size:11px;color:var(--gray-500)">–</span> <select id="${newTimeId}-end" style="padding:6px 4px;border:1.5px solid var(--gray-300);border-radius:6px;font-size:11px;width:90px"> ${buildEndTimeOptions('8:00 AM')}
              </select> </td> <td><select id="${newRoomId}" style="padding:6px 8px;border:1.5px solid var(--gray-300);border-radius:6px;font-size:12px;width:100%"> ${DATA.rooms.map(r=>`<option value="${r.id}">${r.id}</option>`).join('')}
            </select></td> <td><select id="${newProctorId}-instructor" style="padding:6px 8px;border:1.5px solid var(--gray-300);border-radius:6px;font-size:12px;width:100%"> ${DATA.faculty.map(f=>`<option value="${f.name}">${f.name}</option>`).join('')}
            </select></td> <td><select id="${newProctorId}" style="padding:6px 8px;border:1.5px solid var(--gray-300);border-radius:6px;font-size:12px;width:100%"> ${DATA.faculty.map(f=>`<option value="${f.name}">${f.name}</option>`).join('')}
            </select></td> <td><span class="badge badge-gray">New</span></td> <td><button class="btn btn-primary btn-sm" onclick="addExamEntry('${tab}','Written')">+ Add</button></td> </tr></tfoot>` : ''}
        </table> </div> </div> <!-- PRACTICAL EXAMS TABLE --> <div class="card"> <div class="card-header" style="justify-content:space-between"> <h3> Practical Exams</h3> </div> <div class="table-wrap"> <table id="${tableId}-practical"> <thead><tr> <th>Subject</th> <th>Date</th><th>Time</th><th>Room</th><th>Instructor</th><th>Proctor</th><th>Status</th> ${canEdit ? '<th>Actions</th>' : ''}
          </tr></thead> <tbody id="${tbodyId}-practical"> ${(()=>{
              const rows = examData
                .filter(e=>e.examType==='Practical' && e.section===currentSection && e.gradingPeriod===currentGrading && (e.ayTerm||'2025-2026 2nd Semester')===STATE.examAYTerm)
                .map(e=>examRow(e,canEdit,tab)).join('');
              return rows || `<tr><td colspan="8" style="text-align:center;color:var(--gray-400);font-size:13px;padding:24px">No practical exams scheduled.</td></tr>`;
            })()}
          </tbody> ${(()=>{ const _examSecLocked2=isSectionLocked(isShs?'exam-shs':'exam-college',currentSection); const _examLockedBy2=getSectionLockedBy(isShs?'exam-shs':'exam-college',currentSection); const showAddRow = role==='admin' && !DATA.termLocked && _examSecLocked2 && _examLockedBy2==='admin'; return showAddRow; })() ? `<tfoot><tr style="background:var(--blue-light)"> <td>${buildInlineSubjectField(isShs?'shs':'college', currentSection, newSubjectId+'-p')}</td> <td><input type="date" id="${newDateId}-p" style="padding:6px 8px;border:1.5px solid var(--gray-300);border-radius:6px;font-size:12px;width:100%"/></td> <td style="white-space:nowrap"> <select id="${newTimeId}-p-start" style="padding:6px 4px;border:1.5px solid var(--gray-300);border-radius:6px;font-size:11px;width:90px"> ${buildTimeOptions('7:00 AM')}
              </select> <span style="font-size:11px;color:var(--gray-500)">–</span> <select id="${newTimeId}-p-end" style="padding:6px 4px;border:1.5px solid var(--gray-300);border-radius:6px;font-size:11px;width:90px"> ${buildEndTimeOptions('8:00 AM')}
              </select> </td> <td><select id="${newRoomId}-p" style="padding:6px 8px;border:1.5px solid var(--gray-300);border-radius:6px;font-size:12px;width:100%"> ${DATA.rooms.map(r=>`<option value="${r.id}">${r.id}</option>`).join('')}
            </select></td> <td><select id="${newProctorId}-p-instructor" style="padding:6px 8px;border:1.5px solid var(--gray-300);border-radius:6px;font-size:12px;width:100%"> ${DATA.faculty.map(f=>`<option value="${f.name}">${f.name}</option>`).join('')}
            </select></td> <td><select id="${newProctorId}-p" style="padding:6px 8px;border:1.5px solid var(--gray-300);border-radius:6px;font-size:12px;width:100%"> ${DATA.faculty.map(f=>`<option value="${f.name}">${f.name}</option>`).join('')}
            </select></td> <td><span class="badge badge-gray">New</span></td> <td><button class="btn btn-primary btn-sm" onclick="addExamEntry('${tab}','Practical')">+ Add</button></td> </tr></tfoot>` : ''}
        </table> </div> </div>`;
  },


  /* ---- SUBJECT MANAGEMENT ---- */
  subjects: () => {
    const canEdit = (STATE.currentRole === 'admin');
    if(!DATA.subjects) DATA.subjects = { shs:{}, college:{} };
    if(!STATE.subjShsStrand) STATE.subjShsStrand = DATA.shsStrands[0]?.id || '';
    if(!STATE.subjShsGrade) STATE.subjShsGrade = '11';
    if(!STATE.subjColCourse) STATE.subjColCourse = DATA.collegeCourses[0]?.id || '';
    if(!STATE.subjColYear) STATE.subjColYear = '1';
    if(!STATE.subjAYTerm) STATE.subjAYTerm = (DATA.activeAY||'2025-2026') + ' ' + (DATA.activeTerm||'1st Semester');

    // Derive year options for college from actual sections
    function getCollegeYears(courseId){
      const course = DATA.collegeCourses.find(c=>c.id===courseId);
      if(!course) return [];
      const years = new Set();
      course.sections.forEach(sec=>{
        const yr = sec.name.replace(/[A-Za-z]/g,'');
        if(yr) years.add(yr);
      });
      return [...years].sort((a,b)=>parseInt(a)-parseInt(b));
    }

    // Derive grade options for SHS from actual sections
    function getShsGrades(strandId){
      const strand = DATA.shsStrands.find(s=>s.id===strandId);
      if(!strand) return ['11','12'];
      const grades = new Set();
      strand.sections.forEach(sec=>{
        const gr = sec.name.replace(/[A-Za-z]/g,'');
        if(gr) grades.add(gr);
      });
      return [...grades].sort((a,b)=>parseInt(a)-parseInt(b));
    }

    function renderSubjectList(type, key, emptyMsg){
      const list = (DATA.subjects[type][key] || []);
      const rows = list.map((subj,i)=>`<tr>
        <td style="font-size:13px;padding:10px 14px">${subj}</td>
        ${canEdit?`<td style="text-align:right;padding:10px 14px;width:44px">
          <button class="btn-trash" onclick="deleteSubject('${type}','${key}',${i})" title="Remove">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="13" height="13"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4h6v2"/></svg>
          </button></td>`:''}
      </tr>`).join('');
      const addRow = canEdit ? `<tfoot><tr style="background:var(--blue-light)">
        <td style="padding:8px 14px"><input type="text" id="new-subj-${type}-${key}" placeholder="Add subject name..." style="width:100%;padding:7px 10px;border:1.5px solid var(--gray-300);border-radius:6px;font-size:12px" onkeydown="if(event.key==='Enter')addSubject('${type}','${key}')"/></td>
        ${canEdit?`<td style="padding:8px 14px;text-align:right"><button class="btn btn-primary btn-sm" onclick="addSubject('${type}','${key}')">+ Add</button></td>`:''}
      </tr></tfoot>` : '';
      return `<div class="card">
        <div class="card-header" style="justify-content:space-between">
          <h3 style="font-size:14px;font-weight:700">Subjects <span style="font-size:11px;font-weight:400;color:var(--gray-400)">(shared across all sections of this year/grade)</span></h3>
          <span class="badge badge-blue">${list.length} subject${list.length!==1?'s':''}</span>
        </div>
        <div class="table-wrap"><table>
          <thead><tr><th>Subject Name</th>${canEdit?'<th style="width:44px"></th>':''}</tr></thead>
          <tbody>${rows||`<tr><td colspan="2" style="text-align:center;color:var(--gray-400);font-size:13px;padding:20px">${emptyMsg}</td></tr>`}</tbody>
          ${addRow}
        </table></div>
      </div>`;
    }

    // SHS panel
    const shsStrandOpts = DATA.shsStrands.map(s=>`<option value="${s.id}"${s.id===STATE.subjShsStrand?' selected':''}>${s.name} (${s.id})</option>`).join('');
    const shsGrades = getShsGrades(STATE.subjShsStrand);
    const shsGradeOpts = shsGrades.map(g=>`<option value="${g}"${g===STATE.subjShsGrade?' selected':''}>Grade ${g}</option>`).join('');
    const shsKey = STATE.subjShsStrand + '-' + STATE.subjShsGrade;
    const shsPanel = `
      <div style="display:flex;gap:10px;margin-bottom:14px;flex-wrap:wrap;align-items:center">
        <div>
          <label style="font-size:11px;font-weight:700;color:var(--gray-500);text-transform:uppercase;letter-spacing:.05em;display:block;margin-bottom:4px">Academic Year &amp; Term</label>
          <select onchange="STATE.subjAYTerm=this.value;navigateTo('subjects')" style="padding:8px 12px;border:1.5px solid var(--gray-200);border-radius:8px;font-size:13px">${buildAYTermOptions(STATE.subjAYTerm)}</select>
        </div>
        <div>
          <label style="font-size:11px;font-weight:700;color:var(--gray-500);text-transform:uppercase;letter-spacing:.05em;display:block;margin-bottom:4px">Strand</label>
          <select onchange="STATE.subjShsStrand=this.value;STATE.subjShsGrade=document.getElementById('shs-grade-sel').value;navigateTo('subjects')" style="padding:8px 12px;border:1.5px solid var(--gray-200);border-radius:8px;font-size:13px">${shsStrandOpts}</select>
        </div>
        <div>
          <label style="font-size:11px;font-weight:700;color:var(--gray-500);text-transform:uppercase;letter-spacing:.05em;display:block;margin-bottom:4px">Grade Level</label>
          <select id="shs-grade-sel" onchange="STATE.subjShsGrade=this.value;navigateTo('subjects')" style="padding:8px 12px;border:1.5px solid var(--gray-200);border-radius:8px;font-size:13px">${shsGradeOpts}</select>
        </div>
        <div style="margin-top:18px;font-size:12px;color:var(--gray-400)">
          Applies to: ${(DATA.shsStrands.find(s=>s.id===STATE.subjShsStrand)?.sections||[]).filter(sec=>sec.name.startsWith(STATE.subjShsGrade)).map(sec=>STATE.subjShsStrand+'-'+sec.name).join(', ')||'—'}
        </div>
      </div>
      ${renderSubjectList('shs', shsKey, 'No subjects yet — add one above')}`;

    // Tertiary panel
    const colCourseOpts = DATA.collegeCourses.map(c=>`<option value="${c.id}"${c.id===STATE.subjColCourse?' selected':''}>${c.name} (${c.id})</option>`).join('');
    const colYears = getCollegeYears(STATE.subjColCourse);
    const colYearOpts = colYears.map(y=>`<option value="${y}"${y===STATE.subjColYear?' selected':''}>Year ${y}</option>`).join('');
    const colKey = STATE.subjColCourse + '-' + STATE.subjColYear;
    const ordinal = {'1':'1st','2':'2nd','3':'3rd','4':'4th'};
    const colPanel = `
      <div style="display:flex;gap:10px;margin-bottom:14px;flex-wrap:wrap;align-items:center">
        <div>
          <label style="font-size:11px;font-weight:700;color:var(--gray-500);text-transform:uppercase;letter-spacing:.05em;display:block;margin-bottom:4px">Academic Year &amp; Term</label>
          <select onchange="STATE.subjAYTerm=this.value;navigateTo('subjects')" style="padding:8px 12px;border:1.5px solid var(--gray-200);border-radius:8px;font-size:13px">${buildAYTermOptions(STATE.subjAYTerm)}</select>
        </div>
        <div>
          <label style="font-size:11px;font-weight:700;color:var(--gray-500);text-transform:uppercase;letter-spacing:.05em;display:block;margin-bottom:4px">Course</label>
          <select onchange="STATE.subjColCourse=this.value;STATE.subjColYear='1';navigateTo('subjects')" style="padding:8px 12px;border:1.5px solid var(--gray-200);border-radius:8px;font-size:13px">${colCourseOpts}</select>
        </div>
        <div>
          <label style="font-size:11px;font-weight:700;color:var(--gray-500);text-transform:uppercase;letter-spacing:.05em;display:block;margin-bottom:4px">Year Level</label>
          <select id="col-year-sel" onchange="STATE.subjColYear=this.value;navigateTo('subjects')" style="padding:8px 12px;border:1.5px solid var(--gray-200);border-radius:8px;font-size:13px">${colYearOpts}</select>
        </div>
        <div style="margin-top:18px;font-size:12px;color:var(--gray-400)">
          Applies to: ${(DATA.collegeCourses.find(c=>c.id===STATE.subjColCourse)?.sections||[]).filter(sec=>sec.name.replace(/[A-Za-z]/g,'')===STATE.subjColYear).map(sec=>STATE.subjColCourse+'-'+sec.name).join(', ')||'—'}
        </div>
      </div>
      ${renderSubjectList('college', colKey, 'No subjects yet — add one above')}`;

    const tabs = `<div style="display:flex;gap:0;border-bottom:2px solid var(--gray-200);margin-bottom:20px">
      <button onclick="STATE.subjTab='shs';navigateTo('subjects')" style="padding:10px 20px;font-size:13px;font-weight:600;border:none;background:none;cursor:pointer;border-bottom:2px solid ${STATE.subjTab==='shs'?'var(--blue)':'transparent'};color:${STATE.subjTab==='shs'?'var(--blue)':'var(--gray-400)'};margin-bottom:-2px">Senior High School</button>
      <button onclick="STATE.subjTab='college';navigateTo('subjects')" style="padding:10px 20px;font-size:13px;font-weight:600;border:none;background:none;cursor:pointer;border-bottom:2px solid ${STATE.subjTab==='college'?'var(--blue)':'transparent'};color:${STATE.subjTab==='college'?'var(--blue)':'var(--gray-400)'};margin-bottom:-2px">Tertiary</button>
    </div>`;

    return `
    <div class="page-title">Subject Management</div>
    <div class="page-sub">Manage subject lists per strand/course and year level — shared across all sections of same year</div>
    ${tabs}
    ${STATE.subjTab==='shs' ? shsPanel : colPanel}`;
  },

  /* ---- FACULTY ---- */
  faculty: () => {
    const role = STATE.currentRole;
    const canEdit = (role === 'admin');
    if(!STATE.facultyAY)   STATE.facultyAY   = '2025-2026';
    if(!STATE.facultyTerm) STATE.facultyTerm = '2nd Semester';
    if(!STATE.facultyDept) STATE.facultyDept = 'All';
    const depts = ['All','SHS','BSIT','BSHM'];
    if(!STATE.facultyAYTerm) STATE.facultyAYTerm = STATE.facultyAY+' '+STATE.facultyTerm;
    const ayTerm = STATE.facultyAYTerm;
    const filtered = DATA.faculty.filter(f=>{
      const deptStr = (f.dept||'').toUpperCase();
      if(STATE.facultyDept==='SHS')  return deptStr.startsWith('SHS');
      if(STATE.facultyDept==='BSIT') return deptStr.startsWith('BSIT');
      if(STATE.facultyDept==='BSHM') return deptStr.startsWith('BSHM');
      return true;
    }).sort((a,b)=>a.name.localeCompare(b.name));
    // Auto-compute units from schedule
    filtered.forEach(f=>{
      f.units  = computeFacultyUnits(f.name, ayTerm);
      f.status = computeFacultyStatus(f.units, f.max||30);
    });
    const totalCount = filtered.length;
    const overCount  = filtered.filter(f=>f.status==='Over').length;
    const underCount = filtered.filter(f=>f.status==='Under').length;
    return `
    <div class="page-title">Faculty Management</div> <div class="page-sub">Monitor faculty workload, assignments, and proctoring</div> <div class="stats-grid" style="grid-template-columns:repeat(3,1fr)"> <div class="card stat-card"> <div class="stat-icon" style="background:var(--blue-light);border-radius:12px;width:44px;height:44px;display:flex;align-items:center;justify-content:center;flex-shrink:0"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#2563eb" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg></div> <div><div class="stat-value" id="fac-stat-total">${totalCount}</div><div class="stat-label">Total Faculty</div></div> </div> <div class="card stat-card"> <div class="stat-icon red" style="background:#fef2f2;border-radius:12px;width:44px;height:44px;display:flex;align-items:center;justify-content:center;flex-shrink:0"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#dc2626" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg></div> <div><div class="stat-value" id="fac-stat-over">${overCount}</div><div class="stat-label">Overloaded</div></div> </div> <div class="card stat-card"> <div class="stat-icon yellow" style="background:#fefce8;border-radius:12px;width:44px;height:44px;display:flex;align-items:center;justify-content:center;flex-shrink:0"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#ca8a04" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/><line x1="14" y1="12" x2="18" y2="12"/><line x1="14" y1="16" x2="18" y2="16"/><line x1="14" y1="20" x2="18" y2="20"/></svg></div> <div><div class="stat-value" id="fac-stat-under">${underCount}</div><div class="stat-label">Underloaded</div></div> </div> </div> <div class="action-bar" style="flex-wrap:wrap;gap:10px;align-items:center;margin-top:4px"> <label style="font-size:13px;font-weight:600;color:var(--gray-700);white-space:nowrap">Academic Year &amp; Term:</label> <select id="fac-ay-term-select" style="${AY_SELECT_STYLE}" onchange="STATE.facultyAYTerm=this.value;STATE.facultyAY=this.value.split(' ')[0];STATE.facultyTerm=this.value.slice(this.value.indexOf(' ')+1);filterFacultyList()"> ${buildAYTermOptions(STATE.facultyAYTerm)}
      </select> <div style="width:1px;background:var(--gray-200);align-self:stretch;margin:0 4px"></div> <label style="font-size:13px;font-weight:600;color:var(--gray-700);white-space:nowrap">Department:</label> <select id="fac-dept-select" style="${AY_SELECT_STYLE}" onchange="STATE.facultyDept=this.value;filterFacultyList()"> ${depts.map(d=>`<option value="${d}" ${STATE.facultyDept===d?'selected':''}>${d==='All'?'All Departments':d}</option>`).join('')}
      </select> </div> <div class="card" style="margin-top:8px"> <div class="card-header"> <h3 id="fac-list-title">‍ ${STATE.facultyDept} Faculty — ${STATE.facultyAYTerm}</h3> </div> <div class="table-wrap"> <table id="faculty-list-table"> <thead><tr> <th>Name</th> <th>Department</th> <th>Units</th><th>Status</th> ${canEdit?'<th style="text-align:center">Actions</th>':''}
          </tr></thead> <tbody id="faculty-list-tbody"> ${filtered.map(f=>`<tr id="fac-row-${f.id}"> <td><strong>${f.name}</strong></td> <td><span class="badge badge-gray" style="font-size:10px">${f.dept||'—'}</span></td> <td>${f.units}/${f.max||30}</td> <td><span class="badge ${f.status==='Over'?'badge-red':f.status==='Under'?'badge-yellow':f.status==='Full'?'badge-blue':'badge-green'}">${f.status}</span></td> ${canEdit?`<td style="text-align:center"> <button class="btn btn-sm btn-outline" onclick="openEditFacultyModal(${f.id})"> Edit</button> <button class="btn-trash" onclick="deleteFaculty(${f.id})" title="Delete"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4h6v2"/></svg></button> </td>`:''}
            </tr>`).join('')}
          </tbody> ${canEdit ? `<tfoot><tr id="fac-add-row" style="background:var(--blue-light);border-top:2px solid var(--blue-mid)"> <td> <div style="display:flex;gap:4px"> <input type="text" id="new-fac-lastname" placeholder="Last Name" style="flex:1;padding:7px 10px;border:1.5px solid var(--gray-300);border-radius:6px;font-size:12px"/> <input type="text" id="new-fac-firstname" placeholder="First Name (e.g. Ms. Maria)" style="flex:1;padding:7px 10px;border:1.5px solid var(--gray-300);border-radius:6px;font-size:12px"/> <input type="text" id="new-fac-mi" placeholder="M.I." maxlength="3" style="width:52px;padding:7px 8px;border:1.5px solid var(--gray-300);border-radius:6px;font-size:12px"/> </div> </td> <td> <select id="new-fac-dept" style="width:100%;padding:7px 10px;border:1.5px solid var(--gray-300);border-radius:6px;font-size:12px"> <option value="SHS">SHS</option> <option value="BSIT">BSIT</option> <option value="BSHM">BSHM</option> </select> </td> <td style="white-space:nowrap"> <div style="display:flex;align-items:center;gap:4px"> <span style="font-size:11px;color:var(--gray-500)">Max:</span> <input type="number" id="new-fac-max" min="1" max="40" value="30" style="width:56px;padding:7px 8px;border:1.5px solid var(--gray-300);border-radius:6px;font-size:12px"/> <span style="font-size:11px;color:var(--gray-400)">(auto)</span> </div> </td> <td><span class="badge badge-gray">New</span></td> <td style="text-align:center"> <button class="btn btn-primary btn-sm" onclick="addInlineFaculty()">+ Add</button> </td> </tr></tfoot>` : ''}
        </table> </div> </div>
`;
  },

  /* ---- STUDENTS ---- */
  students: () => {
    const role = STATE.currentRole;
    const canEdit = (role === 'admin');

    const allSections = [];
    DATA.shsStrands.forEach(strand => {
      strand.sections.forEach(sec => {
        const secId = strand.id + '-' + sec.name;
        const schedCount = DATA.shsSchedule.filter(s => s.section === secId).length;
        const conflicts  = DATA.shsSchedule.filter(s => s.section === secId && s.conflict === 'conflict').length;
        const warnings   = DATA.shsSchedule.filter(s => s.section === secId && s.conflict === 'warn').length;
        const status = conflicts > 0 ? 'conflict' : warnings > 0 ? 'warn' : 'clear';
        allSections.push({ id:secId, program:strand.name, type:'SHS', merged:sec.merged||false, mergedNote:sec.mergedNote||'', schedCount, conflicts, warnings, status });
      });
    });
    DATA.collegeCourses.forEach(course => {
      course.sections.forEach(sec => {
        const secId = course.id + '-' + sec.name;
        const schedCount = DATA.collegeSchedule.filter(s => s.section === secId).length;
        const conflicts  = DATA.collegeSchedule.filter(s => s.section === secId && s.conflict === 'conflict').length;
        const warnings   = DATA.collegeSchedule.filter(s => s.section === secId && s.conflict === 'warn').length;
        const status = conflicts > 0 ? 'conflict' : warnings > 0 ? 'warn' : 'clear';
        allSections.push({ id:secId, program:course.name, type:'Tertiary', merged:sec.merged||false, mergedNote:sec.mergedNote||'', schedCount, conflicts, warnings, status });
      });
    });

    const totalSections = allSections.length;
    const conflictCount = allSections.filter(s=>s.status==='conflict').length;
    const warnCount     = allSections.filter(s=>s.status==='warn').length;
    const clearCount    = allSections.filter(s=>s.status==='clear').length;

    return `
    <div class="page-title">Course & Section Management</div> <div class="page-sub">Manage SHS strands, college courses, sections, academic year & term, and monitor conflict status</div> <div class="tabs" id="csm-tabs" style="margin-bottom:20px"> <button class="tab-btn active" onclick="switchCSMTab('overview',this)"> Course and Section Overview</button> <button class="tab-btn" onclick="switchCSMTab('ayterm',this)"> Academic Year & Term</button> </div> <!-- ── SECTION OVERVIEW TAB ── --> <div id="csm-overview-panel"> <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin-bottom:20px"> <div class="card stat-card">${SVGI.book()}<div><div class="stat-value">${(()=>{ const shsCount = DATA.shsStrands ? DATA.shsStrands.length : 0; const colCount = DATA.collegeCourses ? DATA.collegeCourses.length : 0; return shsCount + colCount; })()}</div><div class="stat-label">Total Courses</div></div></div> <div class="card stat-card">${SVGI.grid()}<div><div class="stat-value">${totalSections}</div><div class="stat-label">Total Sections</div></div></div> <div class="card stat-card">${SVGI.users()}<div><div class="stat-value">${(()=>{ const studentMap={'BSIT-1A':34,'BSIT-1B':30,'BSIT-2A':25,'BSIT-2B':23,'BSIT-3':19,'BSIT-4':14,'BSHM-1A':28,'BSHM-1B':26,'BSHM-2A':22,'BSHM-2B':20,'BSHM-3':17,'BSHM-4':13}; let total=0; (DATA.shsStrands||[]).forEach(strand=>{(strand.sections||[]).forEach(sec=>{const g=sec.name.match(/^(\d+)/);total+=(g&&parseInt(g[1])===12)?19:22;})}); (DATA.collegeCourses||[]).forEach(course=>{(course.sections||[]).forEach(sec=>{total+=studentMap[course.id+'-'+sec.name]||0;})}); return total; })()}</div><div class="stat-label">Total Students</div></div></div> </div> <div class="action-bar" style="flex-wrap:wrap;gap:10px;align-items:center;margin-bottom:12px"> <input type="text" id="sec-search" placeholder="Search section..." oninput="filterSectionList()" style="padding:8px 12px;border:1.5px solid var(--gray-200);border-radius:8px;font-size:13px;min-width:180px"/> <select id="sec-type-filter" onchange="filterSectionList()" style="padding:8px 12px;border:1.5px solid var(--gray-200);border-radius:8px;font-size:13px"> <option value="all">All Departments</option> <option value="SHS">SHS</option> <option value="College">Tertiary</option> </select> </div> <div class="card"> <div class="card-header"> <h3>All Courses</h3> ${canEdit ? `<div style="display:flex;gap:8px"> <button class="btn btn-secondary btn-sm" onclick="openAddNewSectionFromOverview()">+ Add New Section</button> <button class="btn btn-primary btn-sm" onclick="openAddNewCourseFromOverview()">+ Add New Course</button> </div>` : ''}
        </div> <div class="table-wrap"> <table id="sections-table"> <thead><tr> <th style="width:180px">Strand / Program</th> <th>Section</th> <th>Department</th> <th>Merged</th> <th style="text-align:center">Subjects Scheduled</th> <th style="text-align:center">Student Count</th> ${canEdit ? '<th style="text-align:center">Actions</th>' : ''}
            </tr></thead> <tbody id="sections-tbody"> ${(()=>{
                // Group sections by program name, preserving order
                const groups = [];
                allSections.forEach(sec => {
                  const last = groups[groups.length - 1];
                  if(last && last.program === sec.program) { last.items.push(sec); }
                  else { groups.push({ program: sec.program, items: [sec] }); }
                });
                return groups.map(g => g.items.map((sec, idx) => `<tr data-program="${sec.program.toLowerCase()}" data-type="${sec.type}" data-secid="${sec.id.toLowerCase()}" data-status="${sec.status}"> ${idx === 0
                    ? `<td rowspan="${g.items.length}" style="font-weight:700;color:var(--gray-700);vertical-align:middle;border-right:1px solid var(--gray-200);width:180px;padding:8px 14px;font-size:13px">${sec.program}</td>`
                    : ''}
                  <td><strong>${sec.id}</strong></td> <td><span class="badge ${sec.type==='SHS'?'badge-blue':'badge-green'}">${sec.type}</span></td> <td>${sec.merged ? `<span class="badge badge-yellow" title="${sec.mergedNote}">Merged</span>` : '<span class="badge badge-gray">Regular</span>'}</td> <td style="text-align:center"><span class="badge badge-blue">${sec.schedCount} subject${sec.schedCount!==1?'s':''}</span></td> <td style="text-align:center"><span class="badge badge-green">${(()=>{
                    const id = sec.id;
                    // SHS sections: e.g. ABM-11A, STEM-12B
                    if(sec.type === 'SHS'){
                      const gradeMatch = id.match(/-(\d+)/);
                      const grade = gradeMatch ? parseInt(gradeMatch[1]) : 11;
                      return grade === 11 ? 22 : 19;
                    }
                    // College sections: e.g. BSIT-1A, BSHM-3
                    const studentMap = {
                      'BSIT-1A':34,'BSIT-1B':30,'BSIT-2A':25,'BSIT-2B':23,'BSIT-3':19,'BSIT-4':14,
                      'BSHM-1A':28,'BSHM-1B':26,'BSHM-2A':22,'BSHM-2B':20,'BSHM-3':17,'BSHM-4':13
                    };
                    return studentMap[id] || 0;
                  })()} students</span></td> ${canEdit ? `<td style="text-align:center;white-space:nowrap"> <button class="btn btn-sm btn-outline" onclick="openEditSectionFromOverview('${sec.id}')" title="Edit Section"> Edit</button> <button class="btn-trash" style="margin-left:6px" onclick="deleteSectionFromOverview('${sec.id}')" title="Delete Section"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg></button> </td>` : ''}
                </tr>`).join('')).join('');
              })()}
            </tbody> </table> </div> </div> </div> <!-- ── SHS STRANDS TAB ── --> <!-- ── ACADEMIC YEAR & TERM TAB ── --> <div id="csm-ayterm-panel" style="display:none"> <div style="display:flex;gap:16px;align-items:flex-start"> <div style="flex:1;min-width:0"> <div class="card"> <div class="card-header"> <h3> Academic Years</h3> ${canEdit ? `<button class="btn btn-primary btn-sm" onclick="openAddAYModal()">+ Add Year</button>` : ''}
          </div> <div class="table-wrap" id="cm-ay-wrapper"> <table> <thead><tr><th>Academic Year</th>${canEdit?'<th style="text-align:right;padding-right:16px">Actions</th>':''}</tr></thead> <tbody id="cm-ay-list"> ${(()=>{ const arc=DATA.archivedAcademicYears||[]; const active=(DATA.academicYears||[]).filter(ay=>!arc.includes(ay)); return active.length ? active.map(ay=>`<tr><td><strong>${ay}</strong></td>${canEdit?`<td style="text-align:right;padding-right:12px"><button onclick="toggleArchiveAY('${ay}')" style="font-size:11px;padding:4px 12px;border-radius:6px;cursor:pointer;background:#fef9c3;color:#854d0e;border:1px solid #fde047;font-weight:600">Archive</button></td>`:''}</tr>`).join('') : `<tr><td colspan="2" style="text-align:center;color:var(--gray-400);padding:20px;font-size:13px">No active academic years.</td></tr>`; })()}
              </tbody> </table> ${(()=>{ const arc=DATA.archivedAcademicYears||[]; const arcYears=(DATA.academicYears||[]).filter(ay=>arc.includes(ay)); if(!arcYears.length) return ''; return `<div style="margin-top:16px;border-top:1px solid var(--gray-100);padding-top:14px"><div style="font-size:11px;font-weight:700;color:var(--gray-400);text-transform:uppercase;letter-spacing:.06em;margin-bottom:8px;padding:0 4px">Archived Years</div><table><thead><tr><th>Academic Year</th>${canEdit?'<th style="text-align:right;padding-right:16px">Actions</th>':''}</tr></thead><tbody>${arcYears.map(ay=>`<tr style="opacity:.6"><td><strong>${ay}</strong> <span style="font-size:10px;background:#fef3c7;color:#92400e;padding:2px 7px;border-radius:20px;font-weight:600;margin-left:6px">Archived</span></td>${canEdit?`<td style="text-align:right;padding-right:12px"><button onclick="toggleArchiveAY('${ay}')" style="font-size:11px;padding:4px 12px;border-radius:6px;cursor:pointer;background:#dcfce7;color:#16a34a;border:1px solid #86efac;font-weight:600">Unarchive</button></td>`:''}</tr>`).join('')}</tbody></table></div>`; })()} </div> </div> </div> <div style="flex:1;min-width:0"> <div class="card"> <div class="card-header"> <h3> Terms / Semesters</h3> ${canEdit ? `<button class="btn btn-primary btn-sm" onclick="openAddTermModal()">+ Add Term</button>` : ''}
          </div> <div class="table-wrap"> <table> <thead><tr><th>Term Name</th>${canEdit?'<th style="text-align:center">Actions</th>':''}</tr></thead> <tbody id="cm-term-list"> ${(DATA.academicTerms||[]).map((t,i)=>`<tr> <td><strong>${t}</strong></td> ${canEdit?`<td style="text-align:center"><button class="btn-trash" onclick="deleteTerm(${i})" title="Delete"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg></button></td>`:''}
                </tr>`).join('')}
              </tbody> </table> </div> </div> </div> </div> </div> <!-- ══ CM MODALS (injected with page) ══ --> <!-- Add/Edit Strand Modal --> <div class="modal-overlay" id="cm-strand-modal"> <div class="modal" style="max-width:500px"> <div class="modal-header" style="background:var(--blue,#2563eb);border-radius:12px 12px 0 0;padding:20px 24px"> <h3 id="cm-strand-modal-title" style="color:#fff;font-size:16px;font-weight:700;margin:0">Add SHS Strand</h3> <button class="modal-close" onclick="closeModal('cm-strand-modal')" style="color:#fff;opacity:.8;font-size:22px">×</button> </div> <div class="modal-body" style="padding:24px"> <input type="hidden" id="cm-strand-edit-id"/> <div style="margin-bottom:16px"> <label style="display:block;font-size:11px;font-weight:700;color:var(--gray-500);text-transform:uppercase;letter-spacing:.05em;margin-bottom:6px">Strand Code <span style="color:#dc2626">*</span></label> <input type="text" id="cm-strand-id" placeholder="e.g. ABM" style="width:100%;padding:10px 14px;border:1.5px solid var(--gray-200);border-radius:8px;font-size:14px;box-sizing:border-box"/> </div> <div style="margin-bottom:8px"> <label style="display:block;font-size:11px;font-weight:700;color:var(--gray-500);text-transform:uppercase;letter-spacing:.05em;margin-bottom:6px">Strand Name <span style="color:#dc2626">*</span></label> <input type="text" id="cm-strand-name" placeholder="e.g. Accountancy, Business & Management" style="width:100%;padding:10px 14px;border:1.5px solid var(--gray-200);border-radius:8px;font-size:14px;box-sizing:border-box"/> </div> </div> <div class="modal-footer" style="padding:16px 24px;border-top:1px solid var(--gray-100);display:flex;justify-content:flex-end;gap:10px"> <button class="btn btn-secondary" onclick="closeModal('cm-strand-modal')" style="padding:10px 20px;border-radius:8px">Cancel</button> <button class="btn btn-primary" onclick="saveStrand()" style="padding:10px 24px;border-radius:8px;background:var(--blue,#2563eb)">Save Strand</button> </div> </div> </div> <!-- Add/Edit Course Modal --> <div class="modal-overlay" id="cm-course-modal"> <div class="modal" style="max-width:500px"> <div class="modal-header" style="background:var(--blue,#2563eb);border-radius:12px 12px 0 0;padding:20px 24px"> <h3 id="cm-course-modal-title" style="color:#fff;font-size:16px;font-weight:700;margin:0">Add College Course</h3> <button class="modal-close" onclick="closeModal('cm-course-modal')" style="color:#fff;opacity:.8;font-size:22px">×</button> </div> <div class="modal-body" style="padding:24px"> <input type="hidden" id="cm-course-edit-id"/> <div style="margin-bottom:16px"> <label style="display:block;font-size:11px;font-weight:700;color:var(--gray-500);text-transform:uppercase;letter-spacing:.05em;margin-bottom:6px">Course Code <span style="color:#dc2626">*</span></label> <input type="text" id="cm-course-id" placeholder="e.g. BSIT" style="width:100%;padding:10px 14px;border:1.5px solid var(--gray-200);border-radius:8px;font-size:14px;box-sizing:border-box"/> </div> <div style="margin-bottom:8px"> <label style="display:block;font-size:11px;font-weight:700;color:var(--gray-500);text-transform:uppercase;letter-spacing:.05em;margin-bottom:6px">Course Name <span style="color:#dc2626">*</span></label> <input type="text" id="cm-course-name" placeholder="e.g. Bachelor of Science in Information Technology" style="width:100%;padding:10px 14px;border:1.5px solid var(--gray-200);border-radius:8px;font-size:14px;box-sizing:border-box"/> </div> </div> <div class="modal-footer" style="padding:16px 24px;border-top:1px solid var(--gray-100);display:flex;justify-content:flex-end;gap:10px"> <button class="btn btn-secondary" onclick="closeModal('cm-course-modal')" style="padding:10px 20px;border-radius:8px">Cancel</button> <button class="btn btn-primary" onclick="saveCourse()" style="padding:10px 24px;border-radius:8px;background:var(--blue,#2563eb)">Save Course</button> </div> </div> </div> <!-- Add/Edit Section Modal --> <div class="modal-overlay" id="cm-section-modal"> <div class="modal" style="max-width:500px"> <div class="modal-header" style="background:var(--blue,#2563eb);border-radius:12px 12px 0 0;padding:20px 24px"> <h3 id="cm-section-modal-title" style="color:#fff;font-size:16px;font-weight:700;margin:0">Add Section</h3> <button class="modal-close" onclick="closeModal('cm-section-modal')" style="color:#fff;opacity:.8;font-size:22px">×</button> </div> <div class="modal-body" style="padding:24px"> <input type="hidden" id="cm-sec-parent-id"/> <input type="hidden" id="cm-sec-parent-type"/> <input type="hidden" id="cm-sec-edit-idx"/> <div style="margin-bottom:16px"> <label style="display:block;font-size:11px;font-weight:700;color:var(--gray-500);text-transform:uppercase;letter-spacing:.05em;margin-bottom:6px">Section Name <span style="color:#dc2626">*</span></label> <input type="text" id="cm-sec-name" placeholder="e.g. 11A" style="width:100%;padding:10px 14px;border:1.5px solid var(--gray-200);border-radius:8px;font-size:14px;box-sizing:border-box"/> </div> <div style="display:flex;align-items:center;gap:10px;margin-bottom:16px"> <input type="checkbox" id="cm-sec-merged" onchange="toggleMergeNote(this.checked)" style="width:16px;height:16px;cursor:pointer"/> <label for="cm-sec-merged" style="margin:0;cursor:pointer;font-size:14px;font-weight:500;color:var(--gray-700)">Merged Section</label> </div> <div id="cm-merge-note-wrap" class="hidden" style="margin-bottom:8px"> <label style="display:block;font-size:11px;font-weight:700;color:var(--gray-500);text-transform:uppercase;letter-spacing:.05em;margin-bottom:6px">Merge Note</label> <input type="text" id="cm-sec-merge-note" placeholder="e.g. Merged with STEM-11B" style="width:100%;padding:10px 14px;border:1.5px solid var(--gray-200);border-radius:8px;font-size:14px;box-sizing:border-box"/> </div> </div> <div class="modal-footer" style="padding:16px 24px;border-top:1px solid var(--gray-100);display:flex;justify-content:flex-end;gap:10px"> <button class="btn btn-secondary" onclick="closeModal('cm-section-modal')" style="padding:10px 20px;border-radius:8px">Cancel</button> <button class="btn btn-primary" onclick="saveSection()" style="padding:10px 24px;border-radius:8px;background:var(--blue,#2563eb)">Save Section</button> </div> </div> </div> <!-- Add Academic Year Modal --> <div class="modal-overlay" id="cm-ay-modal"> <div class="modal" style="max-width:380px"> <div class="modal-header"> <h3>Add Academic Year</h3> <button class="modal-close" onclick="closeModal('cm-ay-modal')">×</button> </div> <div class="modal-body"> <div class="form-group"><label>Academic Year (e.g. 2025-2026)</label> <input type="text" id="cm-ay-value" placeholder="e.g. 2025-2026" style="width:100%;padding:10px 14px;border:1.5px solid var(--gray-200);border-radius:8px"/> </div> </div> <div class="modal-footer"> <button class="btn btn-secondary" onclick="closeModal('cm-ay-modal')">Cancel</button> <button class="btn btn-primary" onclick="saveAY()">Add Year</button> </div> </div> </div> <!-- Add Term Modal --> <div class="modal-overlay" id="cm-term-modal"> <div class="modal" style="max-width:380px"> <div class="modal-header"> <h3>Add Term / Semester</h3> <button class="modal-close" onclick="closeModal('cm-term-modal')">×</button> </div> <div class="modal-body"> <div class="form-group"><label>Term Name (e.g. 1st Semester)</label> <input type="text" id="cm-term-value" placeholder="e.g. 1st Semester" style="width:100%;padding:10px 14px;border:1.5px solid var(--gray-200);border-radius:8px"/> </div> </div> <div class="modal-footer"> <button class="btn btn-secondary" onclick="closeModal('cm-term-modal')">Cancel</button> <button class="btn btn-primary" onclick="saveTerm()">Add Term</button> </div> </div> </div> <!-- Add New Section (picker) Modal --> <div class="modal-overlay" id="cm-add-section-picker-modal"> <div class="modal" style="max-width:480px"> <div class="modal-header" style="background:var(--blue,#2563eb);border-radius:12px 12px 0 0;padding:20px 24px"> <h3 style="color:#fff;font-size:16px;font-weight:700;margin:0">Add New Section</h3> <button class="modal-close" onclick="closeModal('cm-add-section-picker-modal')" style="color:#fff;opacity:.8;font-size:22px">×</button> </div> <div class="modal-body" style="padding:24px"> <p style="font-size:13px;color:var(--gray-500);margin-bottom:16px">Select which course or strand to add a section to:</p> <div style="margin-bottom:8px"> <label style="display:block;font-size:11px;font-weight:700;color:var(--gray-500);text-transform:uppercase;letter-spacing:.05em;margin-bottom:6px">Course / Strand <span style="color:#dc2626">*</span></label> <select id="cm-section-picker-parent" style="width:100%;padding:10px 14px;border:1.5px solid var(--gray-200);border-radius:8px;font-size:14px;box-sizing:border-box"></select> </div> </div> <div class="modal-footer" style="padding:16px 24px;border-top:1px solid var(--gray-100);display:flex;justify-content:flex-end;gap:10px"> <button class="btn btn-secondary" onclick="closeModal('cm-add-section-picker-modal')" style="padding:10px 20px;border-radius:8px">Cancel</button> <button class="btn btn-primary" onclick="proceedAddSectionFromPicker()" style="padding:10px 24px;border-radius:8px;background:var(--blue,#2563eb)">Next →</button> </div> </div> </div> <!-- Add New Course (picker) Modal --> <div class="modal-overlay" id="cm-add-new-modal"> <div class="modal" style="max-width:480px"> <div class="modal-header" style="background:var(--blue,#2563eb);border-radius:12px 12px 0 0;padding:20px 24px"> <h3 style="color:#fff;font-size:16px;font-weight:700;margin:0">Add New Course / Strand</h3> <button class="modal-close" onclick="closeModal('cm-add-new-modal')" style="color:#fff;opacity:.8;font-size:22px">×</button> </div> <div class="modal-body" style="padding:24px"> <p style="font-size:13px;color:var(--gray-500);margin-bottom:16px">What type of course would you like to add?</p> <div style="display:flex;flex-direction:column;gap:10px"> <button class="btn btn-outline w-full" style="justify-content:flex-start;gap:12px;padding:14px 18px;border-radius:10px;border:1.5px solid var(--gray-200)" onclick="closeModal('cm-add-new-modal');openAddCourseModal()"> <div style="text-align:left"><div style="font-weight:700;font-size:14px">Tertiary Course</div><div style="font-size:12px;color:var(--gray-400);margin-top:2px">e.g. BSIT, BSHM</div></div> </button> <button class="btn btn-outline w-full" style="justify-content:flex-start;gap:12px;padding:14px 18px;border-radius:10px;border:1.5px solid var(--gray-200)" onclick="closeModal('cm-add-new-modal');openAddStrandModal()"> <div style="text-align:left"><div style="font-weight:700;font-size:14px">SHS Strand</div><div style="font-size:12px;color:var(--gray-400);margin-top:2px">e.g. ABM, STEM, HUMSS</div></div> </button> </div> </div> <div class="modal-footer" style="padding:12px 24px;border-top:1px solid var(--gray-100);display:flex;justify-content:flex-end"> <button class="btn btn-secondary" onclick="closeModal('cm-add-new-modal')" style="padding:10px 20px;border-radius:8px">Cancel</button> </div> </div> </div>`;
  },

  /* ---- ANALYTICS ---- */
  /* ---- AUDIT LOGS ---- */
  'audit-logs': () => {
    const logs = (DATA.auditLogs || []).slice().reverse();
    const badgeMap = {Login:'badge-blue',Edit:'badge-yellow',Lock:'badge-red',Unlock:'badge-green',Create:'badge-green',Delete:'badge-red',Publish:'badge-green',Unpublish:'badge-yellow',Activate:'badge-green',Deactivate:'badge-red',Export:'badge-blue',Import:'badge-yellow',Reset:'badge-red',Acknowledge:'badge-blue',Logout:'badge-gray'};
    function fmtRel(ts){const d=Math.floor((Date.now()-ts)/1000);if(d<60)return d+'s ago';if(d<3600)return Math.floor(d/60)+'m ago';if(d<86400)return Math.floor(d/3600)+'h ago';return Math.floor(d/86400)+'d ago';}
    function rowsHtml(arr){
      if(!arr.length) return '<tr><td colspan="5" style="text-align:center;padding:32px;color:var(--gray-400);font-size:13px">No log entries found.</td></tr>';
      return arr.map(l=>`<tr> <td style="font-size:12px;color:var(--gray-400);white-space:nowrap" title="${new Date(l.ts).toLocaleString()}">${fmtRel(l.ts)}</td> <td style="font-weight:600">${l.user||'—'}</td> <td><span class="badge badge-gray" style="font-size:10px">${l.role||'—'}</span></td> <td><span class="badge ${badgeMap[l.action]||'badge-gray'}">${l.action}</span></td> <td style="font-size:13px">${l.detail}</td> </tr>`).join('');
    }
    return `
    <div class="page-title">Audit Logs</div> <div class="page-sub">System activity log — logins, edits, and administrative actions</div> <div class="search-bar"> <input type="text" id="audit-search" placeholder="Search logs..." style="flex:1;min-width:200px" oninput="filterAuditLogs()"/> <select id="audit-action-filter" style="padding:8px 12px;border:1.5px solid var(--gray-200);border-radius:8px;font-size:13px" onchange="filterAuditLogs()"> <option value="all">All Actions</option> <option value="Login">Login</option> <option value="Logout">Logout</option> <option value="Create">Create</option> <option value="Edit">Edit</option> <option value="Delete">Delete</option> <option value="Lock">Lock</option> <option value="Unlock">Unlock</option> <option value="Publish">Publish</option> <option value="Unpublish">Unpublish</option> <option value="Activate">Activate</option> <option value="Deactivate">Deactivate</option> <option value="Export">Export</option> <option value="Import">Import</option> <option value="Acknowledge">Acknowledge</option> </select> <select id="audit-role-filter" style="padding:8px 12px;border:1.5px solid var(--gray-200);border-radius:8px;font-size:13px" onchange="filterAuditLogs()"> <option value="all">All Roles</option> <option value="admin">Admin</option> <option value="registrar">Registrar</option> <option value="dept_head">Department Head</option> <option value="principal">School Administrator</option> <option value="faculty">Faculty</option> <option value="student">Student</option> </select> <button class="btn btn-outline btn-sm" onclick="exportAuditLogs()" style="display:inline-flex;align-items:center;gap:6px">⬇ Export CSV</button> <button class="btn btn-sm" onclick="clearAuditLogs()" style="background:#fee2e2;color:#dc2626;border:1.5px solid #dc2626;border-radius:8px;padding:8px 14px;font-size:13px;cursor:pointer"> Clear</button> </div> <div class="card"> <div class="card-header" style="justify-content:space-between"> <h3>Activity Feed</h3> <span class="badge badge-blue" id="audit-count-badge">${logs.length} entries</span> </div> <div class="table-wrap"> <table id="audit-table"> <thead><tr><th>Time</th><th>User</th><th>Role</th><th>Action</th><th>Details</th></tr></thead> <tbody id="audit-tbody">${rowsHtml(logs)}</tbody> </table> </div> </div>`;
  },

  /* ---- USER MANAGEMENT ---- */
  users: () => {
    const facultyRoleDefs = [
      { role:'admin',      label:'Administrator',  badge:'badge-red' },
      { role:'principal',  label:'School Administrator',      badge:'badge-purple' },
      { role:'registrar',  label:'Registrar',      badge:'badge-blue' },
      { role:'dept_head',  label:'Department Head', badge:'badge-yellow' },
      { role:'faculty',    label:'Faculty',        badge:'badge-green' },
    ];
    const facultyRoles = facultyRoleDefs.map(h=>h.role);
    const facultyUsers = DATA.users.filter(u => facultyRoles.includes(u.role))
      .sort((a,b) => facultyRoles.indexOf(a.role) - facultyRoles.indexOf(b.role));
    const studentUsers = DATA.users.filter(u => u.role === 'student');

    const roleBadge = (role) => {
      const def = facultyRoleDefs.find(h=>h.role===role);
      return def ? `<span class="badge ${def.badge}">${def.label}</span>` : `<span class="badge badge-gray">${role}</span>`;
    };

    return `
    <div class="page-title">User Management</div> <div class="page-sub">Manage system users and assign roles</div> <!-- Tabs --> <div style="display:flex;gap:4px;border-bottom:2px solid var(--gray-200);margin-bottom:20px"> <button id="um-tab-faculty" class="tab-btn ${STATE.usersTab==='faculty'?'active':''}" onclick="umSwitchTab('faculty')" style="border-bottom:2px solid ${STATE.usersTab==='faculty'?'var(--blue)':'transparent'};color:${STATE.usersTab==='faculty'?'var(--blue)':'var(--gray-400)'};margin-bottom:-2px">Faculty</button> <button id="um-tab-student" class="tab-btn ${STATE.usersTab==='student'?'active':''}" onclick="umSwitchTab('student')" style="border-bottom:2px solid ${STATE.usersTab==='student'?'var(--blue)':'transparent'};color:${STATE.usersTab==='student'?'var(--blue)':'var(--gray-400)'};margin-bottom:-2px">Student</button> </div> <!-- FACULTY PANEL --> <div id="um-panel-faculty" style="display:${STATE.usersTab==='faculty'?'block':'none'}"> <!-- Faculty Users Table --> <div class="action-bar" style="margin-bottom:12px"> <input type="text" id="um-fac-search" placeholder="Search faculty users..." oninput="umFilter()" style="padding:8px 12px;border:1.5px solid var(--gray-200);border-radius:8px;font-size:13px;flex:1;max-width:300px"/> <select id="um-fac-role-filter" onchange="umFilter()" style="padding:8px 12px;border:1.5px solid var(--gray-200);border-radius:8px;font-size:13px"> <option value="all">All Roles</option> ${facultyRoleDefs.map(h=>`<option value="${h.role}">${h.label}</option>`).join('')}
        </select> <button class="btn btn-primary btn-sm" onclick="openAddUserModal('faculty')">+ Add User</button> </div> <div class="card"> <div class="card-header"><h3>Faculty & Staff</h3><span class="badge badge-blue" id="um-fac-count">${facultyUsers.length} users</span></div> <div class="table-wrap"> <table> <thead><tr><th>Name</th><th>Email</th><th>Department</th><th>Role</th><th>Status</th><th>Actions</th></tr></thead> <tbody id="um-fac-tbody"> ${facultyUsers.map(u=>`<tr data-role="${u.role}" data-name="${u.name.toLowerCase()}"> <td><strong>${u.name}</strong></td> <td style="font-size:12px;color:var(--gray-500)">${u.email}</td> <td>${u.dept}</td> <td>${roleBadge(u.role)}</td> <td><span class="badge ${u.active?'badge-green':'badge-red'}">${u.active?'Active':'Inactive'}</span></td> <td style="display:flex;gap:6px;white-space:nowrap"> <button class="btn btn-sm btn-outline" onclick="openEditUserModal(${u.id})">Edit</button> ${u.role !== 'admin' ? `<button class="btn btn-sm ${u.active?'btn-danger':'btn-success'}" onclick="toggleUserStatus(${u.id})">${u.active?'Deactivate':'Activate'}</button>` : `<span style="font-size:11px;color:var(--gray-400);padding:6px 8px;display:inline-flex;align-items:center">Protected</span>`}
                </td> </tr>`).join('')}
            </tbody> </table> </div> </div> </div> <!-- STUDENT PANEL --> <div id="um-panel-student" style="display:${STATE.usersTab==='student'?'block':'none'}"> <div class="action-bar" style="margin-bottom:12px;flex-wrap:wrap;gap:8px"> <input type="text" id="um-stu-search" placeholder="Search students..." oninput="umFilterStudents()" style="padding:8px 12px;border:1.5px solid var(--gray-200);border-radius:8px;font-size:13px;flex:1;min-width:160px;max-width:260px"/> <select id="um-stu-course-filter" onchange="umPopulateStudentSectionFilter();umFilterStudents()" style="padding:8px 12px;border:1.5px solid var(--gray-200);border-radius:8px;font-size:13px"> <option value="all">All Courses</option> ${[...DATA.shsStrands,...DATA.collegeCourses].map(c=>`<option value="${c.name}">${c.name}</option>`).join('')} </select> <select id="um-stu-section-filter" onchange="umFilterStudents()" style="padding:8px 12px;border:1.5px solid var(--gray-200);border-radius:8px;font-size:13px"> <option value="all">All Sections</option> </select> <button class="btn btn-primary btn-sm" onclick="openAddUserModal('student')">+ Add Student</button> </div> <div class="card"> <div class="card-header"><h3>Students</h3><span class="badge badge-blue" id="um-stu-count">${studentUsers.length} users</span></div> <div class="table-wrap"> <table> <thead><tr><th>Name</th><th>Email</th><th>Course</th><th>Section</th><th>Status</th><th>Actions</th></tr></thead> <tbody id="um-stu-tbody"> ${studentUsers.length > 0 ? studentUsers.map(u=>{ const deptParts=(u.dept||'').split('||');
    let courseName, sectionName;
    if(deptParts.length>=2){
      courseName=deptParts[0]; sectionName=deptParts[1];
    } else {
      // Legacy format: "ABM-11A" — look up full course name
      const secLabel=deptParts[0]||'';
      const dashIdx=secLabel.indexOf('-');
      const strandId=dashIdx>-1?secLabel.substring(0,dashIdx):secLabel;
      const found=[...DATA.shsStrands,...DATA.collegeCourses].find(x=>x.id===strandId);
      courseName=found?found.name:secLabel;
      sectionName=secLabel;
    } return `<tr data-name="${u.name.toLowerCase()}" data-course="${courseName.toLowerCase()}" data-section="${sectionName.toLowerCase()}"> <td><strong>${u.name}</strong></td> <td style="font-size:12px;color:var(--gray-500)">${u.email}</td> <td style="font-size:13px">${courseName||u.dept}</td> <td>${sectionName||'—'}</td> <td><span class="badge ${u.active?'badge-green':'badge-red'}">${u.active?'Active':'Inactive'}</span></td> <td style="display:flex;gap:6px"> <button class="btn btn-sm btn-outline" onclick="openEditUserModal(${u.id})">Edit</button> <button class="btn btn-sm ${u.active?'btn-danger':'btn-success'}" onclick="toggleUserStatus(${u.id})">${u.active?'Deactivate':'Activate'}</button> </td> </tr>`; }).join('') : `<tr><td colspan="6" style="text-align:center;color:var(--gray-400);padding:32px">No student accounts found.</td></tr>`}
            </tbody> </table> </div> </div> </div>`;
  },

  /* ---- SETTINGS SHELL HELPER ---- */
  'user-profile': () => {
    const u = STATE.currentUser || {};
    const prof = u.profileData || {};
    const isStudent = STATE.currentRole === 'student';
    const deptParts = (u.dept||'').split('||');
    const courseName = isStudent ? (deptParts[0]||'') : (u.dept||'');
    const photoHtml = prof.photo
      ? `<img src="${prof.photo}" style="width:100%;height:100%;object-fit:cover;border-radius:50%"/>`
      : `<svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" style="width:56px;height:56px"><circle cx="40" cy="30" r="16" fill="#fff" fill-opacity=".85"/><ellipse cx="40" cy="62" rx="24" ry="14" fill="#fff" fill-opacity=".85"/></svg>`;
    const fmtBday = prof.birthday ? new Date(prof.birthday+'T00:00:00').toLocaleDateString('en-US',{month:'short',day:'2-digit',year:'numeric'}).toUpperCase() : '';
    return `
    <div class="user-profile-card">
      <div class="user-profile-top">
        <div class="user-profile-photo-wrap">
          <div class="user-profile-photo" onclick="document.getElementById('up-photo-input').click()">${photoHtml}</div>
          <input type="file" id="up-photo-input" accept="image/*" style="display:none" onchange="handleProfilePhotoChange(event)"/>
        </div>
        <div class="user-profile-change-photo" onclick="document.getElementById('up-photo-input').click()">📷 Change Photo</div>
        <div class="user-profile-name">${u.name||'—'}</div>
        ${prof.studentId ? `<div class="user-profile-id">${STATE.currentRole==='student' ? 'STUDENT ID' : 'EMPLOYEE ID'}: ${prof.studentId}</div>` : ''}
        <hr class="user-profile-divider"/>
        <div class="user-profile-course">${courseName}</div>
        <div class="user-profile-school">${prof.school||'STI College Naga'}</div>
        ${(prof.phone||prof.address||prof.birthday||u.email) ? `
        <div class="user-profile-other-title">Other Information</div>
        ${u.email ? `<div class="user-profile-info-row"><span class="icon">✉️</span>${u.email}</div>` : ''}
        ${prof.address ? `<div class="user-profile-info-row"><span class="icon">📍</span>${prof.address}</div>` : ''}
        ${prof.phone ? `<div class="user-profile-info-row"><span class="icon">📱</span>${prof.phone}</div>` : ''}
        ${fmtBday ? `<div class="user-profile-info-row"><span class="icon">🗓️</span>${fmtBday}</div>` : ''}
        ` : `<div style="font-size:13px;color:var(--gray-400);margin-top:8px">No additional info yet. <span style="color:var(--blue);cursor:pointer" onclick="navigateTo('settings-profile')">Fill out your profile →</span></div>`}
      </div>
    </div>`;
  },

  settings: () => PAGES['settings-system'](),

  'settings-profile': () => {
    const u = STATE.currentUser || {};
    const prof = u.profileData || {};
    const isStudent = STATE.currentRole === 'student';
    const idLabel = isStudent ? 'Student ID' : 'Employee ID';
    const idPlaceholder = isStudent ? 'e.g. 02000373647' : 'e.g. EMP-0001';
    const addrPlaceholder = isStudent ? 'e.g. Zone 2 Caroyroyan Pili Camarines Sur' : 'Your address';
    const phonePlaceholder = isStudent ? 'e.g. 09471027557' : 'e.g. 09XX XXX XXXX';
    const hasProfData = !!(prof.studentId || prof.address || prof.phone || prof.birthday);
    const photoHtml = prof.photo
      ? `<img src="${prof.photo}" style="width:100%;height:100%;object-fit:cover;border-radius:50%" alt="Profile"/>`
      : `<svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" style="width:46px;height:46px"><circle cx="40" cy="30" r="16" fill="#fff" fill-opacity=".9"/><ellipse cx="40" cy="62" rx="24" ry="14" fill="#fff" fill-opacity=".9"/></svg>`;
    // Read-only view rows
    const roStyle = 'width:100%;padding:9px 12px;border:1.5px solid var(--gray-200);border-radius:8px;font-size:14px;background:var(--gray-50);color:var(--gray-600)';
    const rwStyle = 'width:100%;padding:9px 12px;border:1.5px solid var(--gray-200);border-radius:8px;font-size:14px;box-sizing:border-box';
    const fmtBday = prof.birthday ? new Date(prof.birthday+'T00:00:00').toLocaleDateString('en-PH',{year:'numeric',month:'long',day:'numeric'}) : '';
    const schoolVal = isStudent ? (prof.school||'STI College Naga') : '';
    return settingsShell('settings-profile', `
    <div class="page-title" style="margin-bottom:4px">Profile</div>
    <p class="page-sub" style="margin-bottom:20px">Your personal information. Tap Edit to make changes.</p>
    <div class="grid-2" style="gap:16px">
      <div class="card">
        <div class="card-body" style="text-align:center;padding:32px 20px">
          <div class="user-profile-photo" style="width:88px;height:88px;margin:0 auto 10px;cursor:pointer" onclick="document.getElementById('prof-photo-input').click()">${photoHtml}</div>
          <div class="user-profile-change-photo" onclick="document.getElementById('prof-photo-input').click()" style="justify-content:center;margin-bottom:14px">📷 Change Photo</div>
          <input type="file" id="prof-photo-input" accept="image/*" style="display:none" onchange="handleProfilePhotoChange(event)"/>
          <div style="font-size:16px;font-weight:700">${u.name||'—'}</div>
          <div style="font-size:12px;color:var(--gray-400);margin-top:3px">${DATA.roles[STATE.currentRole]?.label}</div>
          <div style="font-size:12px;color:var(--gray-400);margin-top:2px">${u.email||'—'}</div>
          <div style="font-size:11px;color:var(--gray-300);margin-top:8px;font-style:italic">Name & email are managed by Admin</div>
        </div>
      </div>
      <div class="card">
        <div class="card-header" style="justify-content:space-between">
          <h3>Personal Information</h3>
          ${hasProfData
            ? `<button class="btn btn-outline btn-sm" id="prof-edit-btn" onclick="toggleProfileEdit(true)">Edit</button>`
            : ''}
        </div>
        <div class="card-body" id="prof-info-body">
          ${hasProfData ? `
          <div id="prof-view-mode">
            <div class="role-row"><span style="font-size:12px;color:var(--gray-500);font-weight:600;text-transform:uppercase;letter-spacing:.04em">${idLabel}</span><span style="font-size:13px;font-weight:600">${prof.studentId||'—'}</span></div>
            <div class="role-row"><span style="font-size:12px;color:var(--gray-500);font-weight:600;text-transform:uppercase;letter-spacing:.04em">Address</span><span style="font-size:13px;font-weight:600">${prof.address||'—'}</span></div>
            <div class="role-row"><span style="font-size:12px;color:var(--gray-500);font-weight:600;text-transform:uppercase;letter-spacing:.04em">Phone</span><span style="font-size:13px;font-weight:600">${prof.phone||'—'}</span></div>
            <div class="role-row"><span style="font-size:12px;color:var(--gray-500);font-weight:600;text-transform:uppercase;letter-spacing:.04em">Birthday</span><span style="font-size:13px;font-weight:600">${fmtBday||'—'}</span></div>
            ${isStudent ? `<div class="role-row"><span style="font-size:12px;color:var(--gray-500);font-weight:600;text-transform:uppercase;letter-spacing:.04em">School</span><span style="font-size:13px;font-weight:600">${schoolVal||'—'}</span></div>` : ''}
          </div>
          <div id="prof-edit-mode" style="display:none">
            <div class="form-group"><label>${idLabel}</label><input type="text" id="prof-student-id" value="${prof.studentId||''}" placeholder="${idPlaceholder}" style="${rwStyle}"/></div>
            <div class="form-group"><label>Address</label><input type="text" id="prof-address" value="${prof.address||''}" placeholder="${addrPlaceholder}" style="${rwStyle}"/></div>
            <div class="form-group"><label>Phone Number</label><input type="text" id="prof-phone" value="${prof.phone||''}" placeholder="${phonePlaceholder}" style="${rwStyle}"/></div>
            <div class="form-group"><label>Date of Birth</label><input type="date" id="prof-bday" value="${prof.birthday||''}" style="${rwStyle}"/></div>
            ${isStudent ? `<div class="form-group"><label>School</label><input type="text" id="prof-school" value="${schoolVal}" placeholder="e.g. STI College Naga" style="${rwStyle}"/></div>` : ''}
            <div style="display:flex;gap:8px;margin-top:4px">
              <button class="btn btn-primary btn-sm" onclick="saveProfileData()">Save</button>
              <button class="btn btn-secondary btn-sm" onclick="toggleProfileEdit(false)">Cancel</button>
            </div>
          </div>
          ` : `
          <div id="prof-edit-mode">
            <div class="form-group"><label>${idLabel}</label><input type="text" id="prof-student-id" value="" placeholder="${idPlaceholder}" style="${rwStyle}"/></div>
            <div class="form-group"><label>Address</label><input type="text" id="prof-address" value="" placeholder="${addrPlaceholder}" style="${rwStyle}"/></div>
            <div class="form-group"><label>Phone Number</label><input type="text" id="prof-phone" value="" placeholder="${phonePlaceholder}" style="${rwStyle}"/></div>
            <div class="form-group"><label>Date of Birth</label><input type="date" id="prof-bday" value="" style="${rwStyle}"/></div>
            ${isStudent ? `<div class="form-group"><label>School</label><input type="text" id="prof-school" value="STI College Naga" placeholder="e.g. STI College Naga" style="${rwStyle}"/></div>` : ''}
            <button class="btn btn-primary btn-sm" onclick="saveProfileData()" style="margin-top:4px">Save Profile</button>
          </div>
          `}
        </div>
      </div>
    </div>`);
  },

  'settings-system': () => {
    const ayOpts = (DATA.academicYears||[]).slice().reverse().map(ay=>`<option value="${ay}" ${ay===DATA.activeAY?'selected':''}>${ay}</option>`).join('');
    const termOpts = (DATA.academicTerms||[]).map(t=>`<option value="${t}" ${t===DATA.activeTerm?'selected':''}>${t}</option>`).join('');
    return settingsShell('settings-system', `
    <div class="page-title" style="margin-bottom:4px">System Settings</div>
    <p class="page-sub" style="margin-bottom:20px">Configure academic year and general system preferences.</p>
    <div class="card">
      <div class="card-header"><h3>Academic Year & Term</h3></div>
      <div class="card-body">
        <div class="form-group">
          <label>Academic Year</label>
          <select id="sys-ay-select" style="width:100%;padding:8px 12px;border:1.5px solid var(--gray-200);border-radius:8px;font-size:14px">${ayOpts}</select>
          <div style="font-size:11px;color:var(--gray-400);margin-top:4px">Years are managed in Course & Section → Academic Year & Term</div>
        </div>
        <div class="form-group">
          <label>Semester / Term</label>
          <select id="sys-term-select" style="width:100%;padding:8px 12px;border:1.5px solid var(--gray-200);border-radius:8px;font-size:14px">${termOpts}</select>
          <div style="font-size:11px;color:var(--gray-400);margin-top:4px">Terms are managed in Course & Section → Academic Year & Term</div>
        </div>
        <button class="btn btn-primary btn-sm" onclick="saveSystemSettings()">Save</button>
      </div>
    </div>
    <div class="card" style="margin-top:20px">
      <div class="card-header"><h3>🎨 Branding</h3></div>
      <div class="card-body">
        <div class="form-group">
          <label style="font-size:12px;font-weight:700;color:var(--gray-500);text-transform:uppercase;letter-spacing:.05em">System Name</label>
          <input type="text" id="branding-appname" value="${DATA.branding?.appName||'STIzen'}" placeholder="e.g. STIzen" style="width:100%;padding:8px 12px;border:1.5px solid var(--gray-200);border-radius:8px;font-size:14px;box-sizing:border-box"/>
        </div>
        <div class="form-group">
          <label style="font-size:12px;font-weight:700;color:var(--gray-500);text-transform:uppercase;letter-spacing:.05em">Header Logo <span style="font-weight:400;color:var(--gray-400)">(top-left navbar)</span></label>
          <div style="display:flex;align-items:center;gap:16px;flex-wrap:wrap">
            <div id="branding-logo-preview" style="height:72px;min-width:180px;max-width:320px;background:var(--gray-50);border:1.5px dashed var(--gray-300);border-radius:8px;display:flex;align-items:center;justify-content:center;overflow:hidden;padding:6px 14px">
              ${DATA.branding?.logoData
                ? `<img src="${DATA.branding.logoData}" style="max-height:60px;max-width:300px;object-fit:contain"/>`
                : `<span style="font-size:12px;color:var(--gray-400)">No logo uploaded</span>`}
            </div>
            <div style="display:flex;flex-direction:column;gap:8px">
              <label style="cursor:pointer">
                <input type="file" accept="image/*" style="display:none" onchange="handleBrandingLogoUpload(event)"/>
                <span class="btn btn-outline btn-sm">📁 Upload Header Logo</span>
              </label>
              ${DATA.branding?.logoData ? `<button class="btn btn-sm" style="border:1.5px solid var(--red);color:var(--red);background:#fff" onclick="removeBrandingLogo()">✕ Remove</button>` : ''}
            </div>
          </div>
          <div style="font-size:11px;color:var(--gray-400);margin-top:6px">Appears in the top-left navbar on the login page. PNG or SVG with transparent background recommended.</div>
        </div>
        <div class="form-group">
          <label style="font-size:12px;font-weight:700;color:var(--gray-500);text-transform:uppercase;letter-spacing:.05em">School Logo <span style="font-weight:400;color:var(--gray-400)">(login card)</span></label>
          <div style="display:flex;align-items:center;gap:16px;flex-wrap:wrap">
            <div id="branding-school-logo-preview" style="height:72px;min-width:180px;max-width:320px;background:var(--gray-50);border:1.5px dashed var(--gray-300);border-radius:8px;display:flex;align-items:center;justify-content:center;overflow:hidden;padding:6px 14px">
              ${DATA.branding?.schoolLogoData
                ? `<img src="${DATA.branding.schoolLogoData}" style="max-height:60px;max-width:300px;object-fit:contain"/>`
                : `<span style="font-size:12px;color:var(--gray-400)">No school logo uploaded</span>`}
            </div>
            <div style="display:flex;flex-direction:column;gap:8px">
              <label style="cursor:pointer">
                <input type="file" accept="image/*" style="display:none" onchange="handleSchoolLogoUpload(event)"/>
                <span class="btn btn-outline btn-sm">📁 Upload School Logo</span>
              </label>
              ${DATA.branding?.schoolLogoData ? `<button class="btn btn-sm" style="border:1.5px solid var(--red);color:var(--red);background:#fff" onclick="removeSchoolLogo()">✕ Remove</button>` : ''}
            </div>
          </div>
          <div style="font-size:11px;color:var(--gray-400);margin-top:6px">Appears at the top of the login card. Square logos work best.</div>
        </div>
        <div class="form-group">
          <label style="font-size:12px;font-weight:700;color:var(--gray-500);text-transform:uppercase;letter-spacing:.05em">Landing Page Background <span style="font-weight:400;color:var(--gray-400)">(login screen)</span></label>
          <div style="display:flex;align-items:center;gap:16px;flex-wrap:wrap">
            <div id="branding-lp-bg-preview" style="height:90px;min-width:220px;max-width:360px;background:var(--gray-50);border:1.5px dashed var(--gray-300);border-radius:8px;display:flex;align-items:center;justify-content:center;overflow:hidden;position:relative">
              ${DATA.branding?.lpBgData
                ? `<img src="${DATA.branding.lpBgData}" style="width:100%;height:100%;object-fit:cover;border-radius:6px"/>`
                : `<span style="font-size:12px;color:var(--gray-400)">No background uploaded</span>`}
            </div>
            <div style="display:flex;flex-direction:column;gap:8px">
              <label style="cursor:pointer">
                <input type="file" accept="image/*" style="display:none" onchange="handleLpBgUpload(event)"/>
                <span class="btn btn-outline btn-sm" style="display:inline-flex;align-items:center;gap:6px"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg> Upload Background</span>
              </label>
              ${DATA.branding?.lpBgData ? `<button class="btn btn-sm" style="border:1.5px solid var(--red);color:var(--red);background:#fff;display:inline-flex;align-items:center;gap:5px" onclick="removeLpBg()"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg> Remove</button>` : ''}
            </div>
          </div>
          <div style="font-size:11px;color:var(--gray-400);margin-top:6px">Replaces the default gradient background on the login page. Recommended: 1920×1080 or wider landscape image.</div>
        </div>
        <button class="btn btn-primary btn-sm" onclick="saveBranding()">Save Branding</button>
      </div>
    </div>`);
  },

  'settings-security': () => {
    const u = STATE.currentUser || {};
    const emailVal = u.email || '';
    return settingsShell('settings-security', `
    <div class="page-title" style="margin-bottom:4px">Security</div>
    <p class="page-sub" style="margin-bottom:20px">Manage your login credentials.</p>
    <div class="card">
      <div class="card-header"><h3>Login Credentials</h3></div>
      <div class="card-body">
        <div style="margin-bottom:16px">
          <div style="font-size:11px;font-weight:700;color:var(--gray-500);text-transform:uppercase;letter-spacing:.05em;margin-bottom:6px">Email</div>
          <div style="display:flex;align-items:center;gap:10px">
            <input type="email" id="sec-email-view" value="${emailVal}" readonly style="flex:1;padding:10px 14px;border:1.5px solid var(--gray-200);border-radius:8px;font-size:14px;background:var(--gray-50);color:var(--gray-600)"/>
            <button class="btn btn-outline btn-sm" onclick="toggleSecEmailEdit(true)">Edit</button>
          </div>
          <div id="sec-email-edit" style="display:none;margin-top:10px">
            <input type="email" id="sec-email-new" placeholder="New email" style="width:100%;padding:10px 14px;border:1.5px solid var(--gray-200);border-radius:8px;font-size:14px;box-sizing:border-box;margin-bottom:8px"/>
            <div style="display:flex;gap:8px">
              <button class="btn btn-primary btn-sm" onclick="saveSecurityEmail()">Save Email</button>
              <button class="btn btn-secondary btn-sm" onclick="toggleSecEmailEdit(false)">Cancel</button>
            </div>
          </div>
        </div>
        <div>
          <div style="font-size:11px;font-weight:700;color:var(--gray-500);text-transform:uppercase;letter-spacing:.05em;margin-bottom:6px">Password</div>
          <div style="display:flex;align-items:center;gap:10px">
            <div style="position:relative;flex:1">
              <input type="password" id="sec-pw-view" value="Pass@2024" readonly style="width:100%;padding:10px 44px 10px 14px;border:1.5px solid var(--gray-200);border-radius:8px;font-size:14px;background:var(--gray-50);letter-spacing:4px;box-sizing:border-box"/>
              <button onclick="toggleSecPwVisibility()" title="Show/Hide" style="position:absolute;right:10px;top:50%;transform:translateY(-50%);background:none;border:none;cursor:pointer;padding:4px;color:var(--gray-400);display:flex;align-items:center">
                <svg id="sec-pw-eye-icon" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
              </button>
            </div>
            <button class="btn btn-outline btn-sm" onclick="showResetModal()">Change</button>
          </div>
        </div>
      </div>
    </div>`);
  },

  'settings-notifications': () => settingsShell('settings-notifications', `
    <div class="page-title" style="margin-bottom:4px">Notifications</div> <p class="page-sub" style="margin-bottom:20px">Configure how and when you receive system notifications.</p> <div class="grid-2" style="gap:16px"> <div class="card"> <div class="card-header"><h3> Channels</h3></div> <div class="card-body"> ${[['Email Notifications','checked'],['SMS Alerts','checked'],['In-App Alerts','checked'],['Browser Push','']].map(([label,ch])=>`
          <div class="role-row"><span style="font-size:13px;font-weight:500">${label}</span> <label class="toggle"><input type="checkbox" ${ch}/><span class="toggle-slider"></span></label></div>`).join('')}
          <button class="btn btn-primary btn-sm" style="margin-top:16px">Save</button> </div> </div> <div class="card"> <div class="card-header"><h3> Events</h3></div> <div class="card-body"> ${[['Conflict Alerts','checked'],['Schedule Changes','checked'],['Auto-logout Warning','checked'],['New User Created','checked'],['Term Lock/Unlock','checked']].map(([label,ch])=>`
          <div class="role-row"><span style="font-size:13px;font-weight:500">${label}</span> <label class="toggle"><input type="checkbox" ${ch}/><span class="toggle-slider"></span></label></div>`).join('')}
        </div> </div> </div>`),

  'settings-data': () => settingsShell('settings-data', `
    <div class="page-title" style="margin-bottom:4px">Data Backup & Restore</div> <p class="page-sub" style="margin-bottom:20px">Export all your data to a file for safekeeping, or import a backup to restore it on any device.</p> <div class="grid-2" style="gap:16px"> <div class="card"> <div class="card-header"><h3> Export Data</h3></div> <div class="card-body"> <p style="font-size:13px;color:var(--gray-500);margin-bottom:16px">Download all your schedules, faculty, rooms, students, and settings as a <strong>.json</strong> backup file. Keep this safe — you can use it to restore your data on any device.</p> <button class="btn btn-primary" onclick="exportData()" style="width:100%">⬇ Download Backup File</button> </div> </div> <div class="card"> <div class="card-header"><h3> Import Data</h3></div> <div class="card-body"> <p style="font-size:13px;color:var(--gray-500);margin-bottom:16px">Upload a previously exported <strong>.json</strong> backup file to restore all your data. <span style="color:var(--red);font-weight:600">This will overwrite your current data.</span></p> <label style="display:block;width:100%"> <input type="file" id="import-file-input" accept=".json" style="display:none" onchange="importData(event)"/> <span class="btn btn-outline" style="width:100%;display:flex;justify-content:center;cursor:pointer">⬆ Choose Backup File</span> </label> </div> </div> </div>`),

  'settings-conflict': () => settingsShell('settings-conflict', `
    <div class="page-title" style="margin-bottom:4px">Conflict Rules</div> <p class="page-sub" style="margin-bottom:20px">Configure scheduling conflict detection and validation rules.</p> <div class="grid-2" style="gap:16px"> <div class="card"> <div class="card-header"><h3> Faculty Load Rules</h3></div> <div class="card-body"> <div class="form-group"><label>Max Faculty Hours/Week</label> <input type="number" value="30" style="width:100%;padding:8px 12px;border:1.5px solid var(--gray-200);border-radius:8px"/></div> <div class="form-group"><label>Minimum Break Between Classes (mins)</label> <input type="number" value="15" style="width:100%;padding:8px 12px;border:1.5px solid var(--gray-200);border-radius:8px"/></div> <div class="form-group"><label>Max Consecutive Teaching Hours</label> <input type="number" value="3" style="width:100%;padding:8px 12px;border:1.5px solid var(--gray-200);border-radius:8px"/></div> <button class="btn btn-primary btn-sm">Save Rules</button> </div> </div> <div class="card"> <div class="card-header"><h3> Room Conflict Rules</h3></div> <div class="card-body"> ${[['Block Double Booking','checked'],['Warn on Overlapping Sections','checked'],['Allow Split Rooms',''],['Strict Capacity Check','checked']].map(([label,ch])=>`
          <div class="role-row"><span style="font-size:13px;font-weight:500">${label}</span> <label class="toggle"><input type="checkbox" ${ch}/><span class="toggle-slider"></span></label></div>`).join('')}
          <button class="btn btn-primary btn-sm" style="margin-top:16px">Save Rules</button> </div> </div> </div>`),

  /* ---- SCHEDULE VERSIONS ---- */
  'schedule-versions': () => {
    const versions = (DATA.scheduleVersions||[]);
    const role = STATE.currentRole;
    const canRestore = (role==='admin'||role==='registrar');

    function fmtRel(ts){
      const d=Math.floor((Date.now()-ts)/1000);
      if(d<60) return d+'s ago';
      if(d<3600) return Math.floor(d/60)+'m ago';
      if(d<86400) return Math.floor(d/3600)+'h ago';
      return Math.floor(d/86400)+'d ago';
    }

    const typeColors = {
      'Class Scheduling': 'badge-blue',
      'Exam Scheduling':  'badge-yellow',
      'Both':           'badge-green',
    };

    const roleColors = { admin:'badge-red', registrar:'badge-blue', dept_head:'badge-yellow', faculty:'badge-gray' };

    const tableRows = versions.length ? versions.map((v,i)=>`
      <tr>
        <td style="font-size:12px;color:var(--gray-400);white-space:nowrap" title="${new Date(v.ts).toLocaleString()}">${fmtRel(v.ts)}<br><span style="font-size:11px">${new Date(v.ts).toLocaleDateString()}</span></td>
        <td style="font-size:13px;font-weight:600;max-width:220px">${v.description||'—'}</td>
        <td><span class="badge ${typeColors[v.changeType]||'badge-gray'}" style="font-size:10px">${v.changeType||'—'}</span></td>
        <td style="font-size:12px">${v.changedBy||'—'}<br><span class="badge ${roleColors[v.changedByRole]||'badge-gray'}" style="font-size:10px">${v.changedByRole||'—'}</span></td>
        <td style="font-size:12px">${v.ayTerm||'—'}</td>
        <td style="text-align:right;white-space:nowrap">
          <div style="display:inline-flex;gap:6px;flex-wrap:nowrap;align-items:center;justify-content:flex-end">
            <button class="btn btn-sm btn-outline" onclick="showVersionDiff(${v.id})" title="Compare with current" style="display:inline-flex;align-items:center;gap:5px;font-size:11px;font-weight:600;padding:5px 10px"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg> Diff</button>
            ${canRestore ? `<button class="btn btn-sm btn-primary" onclick="restoreScheduleVersion(${v.id})" title="Restore this version" style="display:inline-flex;align-items:center;gap:5px;font-size:11px;font-weight:600;padding:5px 10px"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg> Restore</button>` : ''}
            <button class="btn btn-sm btn-outline" onclick="exportVersionJSON(${v.id})" title="Export version" style="display:inline-flex;align-items:center;gap:5px;font-size:11px;font-weight:600;padding:5px 10px"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg> Export</button>
            ${role==='admin' ? `<button class="btn-trash" onclick="deleteScheduleVersion(${v.id})" title="Delete version"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4h6v2"/></svg></button>` : ''}
          </div>
        </td>
      </tr>`).join('') : `<tr><td colspan="6" style="text-align:center;padding:40px;color:var(--gray-400);font-size:14px">
        <div style="font-size:36px;margin-bottom:12px">🕓</div>
        <div style="font-weight:600;margin-bottom:4px">No version history yet</div>
        <div style="font-size:13px">Versions are automatically saved whenever schedules are added, edited, or deleted.</div>
      </td></tr>`;

    const shsCount = DATA.shsSchedule?.length||0;
    const colCount = DATA.collegeSchedule?.length||0;
    const examShs  = DATA.examSchedule?.shs?.length||0;
    const examCol  = DATA.examSchedule?.college?.length||0;

    return `
    <div class="page-title">Schedule Version History</div>
    <div class="page-sub">Track, compare, and restore previous versions of class and exam schedules.</div>

    <!-- Stats bar -->
    <div class="stats-grid" style="grid-template-columns:repeat(4,1fr);margin-bottom:20px">
      <div class="card stat-card" style="cursor:default">
        ${svgStatIcon('<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>','#2563eb','#eff6ff')}
        <div><div class="stat-value">${versions.length}</div><div class="stat-label">Saved Versions</div></div>
      </div>
      <div class="card stat-card" style="cursor:default">
        ${svgStatIcon('<path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect x="8" y="2" width="8" height="4" rx="1" ry="1"/><line x1="9" y1="12" x2="15" y2="12"/><line x1="9" y1="16" x2="15" y2="16"/>','#16a34a','#f0fdf4')}
        <div><div class="stat-value">${shsCount+colCount}</div><div class="stat-label">Class Entries (Live)</div></div>
      </div>
      <div class="card stat-card" style="cursor:default">
        ${svgStatIcon('<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="9" y1="13" x2="15" y2="13"/><line x1="9" y1="17" x2="15" y2="17"/>','#ca8a04','#fefce8')}
        <div><div class="stat-value">${examShs+examCol}</div><div class="stat-label">Exam Entries (Live)</div></div>
      </div>
      <div class="card stat-card" style="cursor:default">
        ${svgStatIcon('<rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>','#dc2626','#fef2f2')}
        <div><div class="stat-value">${MAX_VERSIONS}</div><div class="stat-label">Max Versions Kept</div></div>
      </div>
    </div>

    <!-- Manual snapshot button + clear -->
    <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:14px;flex-wrap:wrap;gap:10px">
      <div style="font-size:14px;font-weight:700;color:var(--gray-700)">${versions.length} version${versions.length!==1?'s':''} in history</div>
      <div style="display:flex;gap:8px">
        <button class="btn btn-primary btn-sm" onclick="manualScheduleSnapshot()" style="display:inline-flex;align-items:center;gap:6px"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg> Save Snapshot Now</button>
        ${role==='admin' && versions.length ? `<button class="btn btn-sm" style="display:inline-flex;align-items:center;gap:6px;background:#fee2e2;color:#dc2626;border:1.5px solid #dc2626;padding:6px 14px;border-radius:8px;font-size:12px;font-weight:600;cursor:pointer" onmouseover="this.style.background='#fecaca'" onmouseout="this.style.background='#fee2e2'" onclick="clearAllVersions()"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4h6v2"/></svg> Clear All</button>` : ''}
      </div>
    </div>

    <!-- Versions table -->
    <div class="card" style="overflow:hidden">
      <div style="overflow-x:auto">
        <table style="width:100%;border-collapse:collapse;font-size:13px">
          <thead>
            <tr style="background:#1e3a8a;color:#fff">
              <th style="padding:10px 12px;text-align:left;font-weight:600;font-size:11px;text-transform:uppercase;letter-spacing:.05em">Time</th>
              <th style="padding:10px 12px;text-align:left;font-weight:600;font-size:11px;text-transform:uppercase;letter-spacing:.05em">Description</th>
              <th style="padding:10px 12px;text-align:left;font-weight:600;font-size:11px;text-transform:uppercase;letter-spacing:.05em">Type</th>
              <th style="padding:10px 12px;text-align:left;font-weight:600;font-size:11px;text-transform:uppercase;letter-spacing:.05em">Changed By</th>
              <th style="padding:10px 12px;text-align:left;font-weight:600;font-size:11px;text-transform:uppercase;letter-spacing:.05em">AY / Term</th>
              <th style="padding:10px 12px;text-align:right;font-weight:600;font-size:11px;text-transform:uppercase;letter-spacing:.05em;width:1%;white-space:nowrap">Actions</th>
            </tr>
          </thead>
          <tbody id="versions-tbody">
            ${tableRows}
          </tbody>
        </table>
      </div>
    </div>`;
  },


  /* ---- FACULTY PORTAL ---- */
  'faculty-portal': () => {
    const u = STATE.currentUser;
    const facName = u?.name || '';
    const ayTerm = STATE.shsAYTerm || '2025-2026 2nd Semester';

    // Normalize name for fuzzy matching: lowercase, remove extra spaces and trailing periods
    const _normName = n => (n||'').toLowerCase().replace(/\.\s*/g,' ').replace(/\s+/g,' ').trim();
    const _facNameNorm = _normName(facName);
    // Find the exact name stored in schedule rows (may differ from user account name)
    const _allSchedNames = [...new Set([
      ...DATA.shsSchedule.map(s=>s.faculty),
      ...DATA.collegeSchedule.map(s=>s.faculty),
    ].filter(Boolean))];
    const _resolvedFacName = _allSchedNames.find(n=>n===facName) || _allSchedNames.find(n=>_normName(n)===_facNameNorm) || facName;

    // Fuzzy-match faculty record for units/load info
    const f = DATA.faculty.find(x=>x.name===facName)
           || DATA.faculty.find(x=>_normName(x.name)===_facNameNorm)
           || DATA.faculty.find(x=>_normName(x.name)===_normName(_resolvedFacName))
           || {units:0, max:30, name:facName, status:'Normal'};

    // Collect all class schedules assigned to this faculty across SHS and College
    const shsRows     = DATA.shsSchedule.filter(s=>(s.faculty===_resolvedFacName||_normName(s.faculty)===_facNameNorm) && (s.ayTerm||'2025-2026 2nd Semester')===ayTerm);
    const collegeRows = DATA.collegeSchedule.filter(s=>(s.faculty===_resolvedFacName||_normName(s.faculty)===_facNameNorm) && (s.ayTerm||'2025-2026 2nd Semester')===ayTerm);
    const allRows     = [...shsRows, ...collegeRows];

    // Collect exam schedule (as proctor or instructor)
    const shsExams     = (DATA.examSchedule?.shs||[]).filter(e=>(e.proctor===_resolvedFacName||e.instructor===_resolvedFacName||_normName(e.proctor)===_facNameNorm||_normName(e.instructor)===_facNameNorm) && (e.ayTerm||'2025-2026 2nd Semester')===ayTerm);
    const collegeExams = (DATA.examSchedule?.college||[]).filter(e=>(e.proctor===_resolvedFacName||e.instructor===_resolvedFacName||_normName(e.proctor)===_facNameNorm||_normName(e.instructor)===_facNameNorm) && (e.ayTerm||'2025-2026 2nd Semester')===ayTerm);
    const allExams     = [...shsExams, ...collegeExams];

    // ── Teaching load calculations ──
    function timeTo24(t){
      if(!t) return 0;
      const m = t.match(/(\d+):(\d+)\s*(AM|PM)/i);
      if(!m) return 0;
      let h=parseInt(m[1]), mn=parseInt(m[2]);
      if(m[3].toUpperCase()==='PM' && h!==12) h+=12;
      if(m[3].toUpperCase()==='AM' && h===12) h=0;
      return h*60+mn;
    }
    function getDurationHrs(s){ return Math.max(0,(timeTo24(s.end)-timeTo24(s.start))/60); }

    const DAY_LABELS = {M:'Monday',T:'Tuesday',W:'Wednesday',TH:'Thursday',F:'Friday',S:'Saturday'};
    const DAY_ORDER  = ['M','T','W','TH','F','S'];

    // Hours per day
    const hoursPerDay = {};
    DAY_ORDER.forEach(d=>{ hoursPerDay[d]=0; });
    allRows.forEach(s=>{
      const days = parseDays(s.day);
      const hrs  = getDurationHrs(s);
      days.forEach(d=>{ if(hoursPerDay[d]!==undefined) hoursPerDay[d]+=hrs; });
    });
    const totalWeeklyHrs = Object.values(hoursPerDay).reduce((a,b)=>a+b,0);
    const maxHrs = 30; // 30 units max
    const isOverload = (f.units||0) > (f.max||30);

    // Today's classes
    const dayMap = {0:'SUN',1:'M',2:'T',3:'W',4:'TH',5:'F',6:'S'};
    const todayCode = dayMap[new Date().getDay()];
    const todayClasses = allRows.filter(s=>parseDays(s.day).includes(todayCode));
    const proctorDuties = allExams.length;

    // Today's proctoring duties
    const todayNow = new Date();
    const todayProctoring = allExams.filter(e => {
      if(!e.date) return false;
      const d = new Date(e.date);
      return d.getFullYear()===todayNow.getFullYear() && d.getMonth()===todayNow.getMonth() && d.getDate()===todayNow.getDate();
    });

    // Formatted date for faculty cards
    const facDayNames = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
    const facDayCodeNames = {M:'Monday',T:'Tuesday',W:'Wednesday',TH:'Thursday',F:'Friday',S:'Saturday',SUN:'Sunday'};
    const facMonthNames = ['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC'];
    const facTodayLabel = `${(facDayCodeNames[todayCode]||facDayNames[todayNow.getDay()]).toUpperCase()} | ${facMonthNames[todayNow.getMonth()]} ${String(todayNow.getDate()).padStart(2,'0')}, ${todayNow.getFullYear()}`;
    const facEncodedDate = `ENCODED ON ${String(todayNow.getDate()).padStart(2,'0')} ${facMonthNames[todayNow.getMonth()]}, ${todayNow.getFullYear()}`;

    // Teaching history — group by ayTerm across all available data (use resolved name for fuzzy match)
    const historyMap = {};
    [...DATA.shsSchedule, ...DATA.collegeSchedule].filter(s=>s.faculty===_resolvedFacName||_normName(s.faculty)===_facNameNorm).forEach(s=>{
      const term = s.ayTerm||ayTerm;
      if(!historyMap[term]) historyMap[term] = {shs:0,college:0,sections:new Set()};
      if(DATA.shsSchedule.includes(s)) historyMap[term].shs++;
      else historyMap[term].college++;
      historyMap[term].sections.add(s.section);
    });

    return `
    <div class="page-title">Dashboard</div>
    <div class="page-sub">Welcome, ${facName||'Faculty Member'}</div>
    ${renderEventBoardSlider()}

    <!-- Stats -->
    <div class="stats-grid" style="grid-template-columns:repeat(4,1fr);margin-bottom:16px">
      <div class="card stat-card">${SVGI.units()} <div><div class="stat-value">${f.units||0}</div><div class="stat-label">Current Units</div></div></div>
      <div class="card stat-card">${SVGI.classToday()} <div><div class="stat-value">${todayClasses.length}</div><div class="stat-label">Classes Today</div></div></div>
      <div class="card stat-card">${SVGI.proctor()} <div><div class="stat-value">${proctorDuties}</div><div class="stat-label">Exam Duties</div></div></div>
      <div class="card stat-card">${isOverload?SVGI.alert():SVGI.checkCircle()} <div><div class="stat-value" style="color:${isOverload?'var(--red)':'inherit'}">${totalWeeklyHrs.toFixed(1)}h</div><div class="stat-label">Weekly Hours</div></div></div>
    </div>

    ${isOverload ? `<div class="warn-box" style="border-color:#dc2626;background:#fef2f2;color:#dc2626;margin-bottom:16px">⚠ <strong>Overload Warning:</strong> Your current load of ${f.units} units exceeds the maximum of ${f.max||30} units.</div>` : ''}

    <!-- Classes for Today -->
    <div class="card" style="margin-bottom:16px;overflow:hidden">
      <div style="background:#fff;padding:14px 20px 10px;border-bottom:2px solid var(--yellow,#f59e0b);display:flex;align-items:flex-start;justify-content:space-between">
        <div>
          <div style="font-size:15px;font-weight:800;color:var(--gray-800)">Classes for Today &nbsp;|&nbsp; ${facTodayLabel}</div>
          <div style="font-size:10px;font-weight:700;color:var(--gray-400);text-transform:uppercase;letter-spacing:.06em;margin-top:3px">${facEncodedDate}</div>
        </div>
        <button class="btn btn-sm btn-outline" onclick="navigateTo('faculty-shs-schedule')" style="font-size:11px;font-weight:700;letter-spacing:.05em;margin-top:2px">VIEW ALL</button>
      </div>
      <div class="table-wrap">
        <table>
          <thead><tr>
            <th style="font-size:10px;letter-spacing:.08em">SUBJECT</th>
            <th style="font-size:10px;letter-spacing:.08em">TIME</th>
            <th style="font-size:10px;letter-spacing:.08em">ROOM</th>
            <th style="font-size:10px;letter-spacing:.08em">SECTION</th>
          </tr></thead>
          <tbody>
            ${todayClasses.length===0
              ? `<tr><td colspan="4" style="font-weight:700;font-size:12px;padding:14px 16px;color:var(--gray-600)">YOUR SCHEDULE IS FREE TODAY.</td></tr>`
              : todayClasses.map(s=>`<tr>
                  <td><strong>${s.subject}</strong></td>
                  <td style="white-space:nowrap">${s.start} – ${s.end}</td>
                  <td>${s.room}</td>
                  <td>${s.section}</td>
                </tr>`).join('')}
          </tbody>
        </table>
      </div>
    </div>

    <!-- Proctoring for Today -->
    <div class="card" style="margin-bottom:16px;overflow:hidden">
      <div style="background:#fff;padding:14px 20px 10px;border-bottom:2px solid #dc2626;display:flex;align-items:flex-start;justify-content:space-between">
        <div>
          <div style="font-size:15px;font-weight:800;color:var(--gray-800)">Proctoring for Today &nbsp;|&nbsp; ${facTodayLabel}</div>
          <div style="font-size:10px;font-weight:700;color:var(--gray-400);text-transform:uppercase;letter-spacing:.06em;margin-top:3px">${facEncodedDate}</div>
        </div>
        <button class="btn btn-sm btn-outline" onclick="navigateTo('faculty-exam-schedule')" style="font-size:11px;font-weight:700;letter-spacing:.05em;margin-top:2px;border-color:#dc2626;color:#dc2626">VIEW ALL</button>
      </div>
      <div class="table-wrap">
        <table>
          <thead><tr>
            <th style="font-size:10px;letter-spacing:.08em">SUBJECT</th>
            <th style="font-size:10px;letter-spacing:.08em">TIME</th>
            <th style="font-size:10px;letter-spacing:.08em">ROOM</th>
            <th style="font-size:10px;letter-spacing:.08em">SECTION</th>
            <th style="font-size:10px;letter-spacing:.08em">ROLE</th>
          </tr></thead>
          <tbody>
            ${todayProctoring.length===0
              ? `<tr><td colspan="5" style="font-weight:700;font-size:12px;padding:14px 16px;color:var(--gray-600)">NO PROCTORING DUTIES TODAY.</td></tr>`
              : todayProctoring.map(e=>`<tr>
                  <td><strong>${e.subject}</strong></td>
                  <td style="white-space:nowrap">${e.time||'—'}</td>
                  <td>${e.room||'—'}</td>
                  <td>${e.section||'—'}</td>
                  <td><span class="badge ${e.proctor===_resolvedFacName||_normName(e.proctor)===_facNameNorm?'badge-yellow':'badge-blue'}" style="font-size:10px">${e.proctor===_resolvedFacName||_normName(e.proctor)===_facNameNorm?'Proctor':'Instructor'}</span></td>
                </tr>`).join('')}
          </tbody>
        </table>
      </div>
    </div>

    <!-- Weekly Calendar View -->
    <div class="card" style="margin-bottom:16px">
      <div class="card-header" style="justify-content:space-between">
        <h3>Weekly Schedule</h3>
        <div style="display:flex;gap:12px;align-items:center">
          <span style="display:flex;align-items:center;gap:5px;font-size:11px;font-weight:600;color:var(--blue)"><span style="width:10px;height:10px;border-radius:3px;background:var(--blue);display:inline-block"></span>SHS</span>
          <span style="display:flex;align-items:center;gap:5px;font-size:11px;font-weight:600;color:#16a34a"><span style="width:10px;height:10px;border-radius:3px;background:#16a34a;display:inline-block"></span>College</span>
        </div>
      </div>
      ${(()=>{
        if(!allRows.length) return '<div style="text-align:center;padding:48px 20px;color:var(--gray-400);font-size:13px">No classes scheduled for this term.</div>';
        // Auto-fit time range to actual class times ± 30 min buffer
        const allStarts = allRows.map(s=>timeTo24(s.start)).filter(v=>v>0);
        const allEnds   = allRows.map(s=>timeTo24(s.end)).filter(v=>v>0);
        const minT = allStarts.length ? Math.min(...allStarts) : 7*60;
        const maxT = allEnds.length   ? Math.max(...allEnds)   : 21*60;
        const SLOT_START = Math.max(6*60, Math.floor((minT-30)/60)*60);
        const SLOT_END   = Math.min(22*60, Math.ceil((maxT+30)/60)*60);
        const TOTAL_MINS = SLOT_END-SLOT_START;
        const PX_PER_MIN = 0.7, COL_W = 110, TIME_W = 50;
        const fmtTime = m => { const h=Math.floor(m/60),mn=m%60,ampm=h>=12?'PM':'AM'; return (h>12?h-12:h||12)+':'+(mn.toString().padStart(2,'0'))+' '+ampm; };
        const hours = []; for(let m=SLOT_START;m<=SLOT_END;m+=60) hours.push(m);
        const timeCol = '<div style="width:'+TIME_W+'px;flex-shrink:0;position:relative;height:'+(TOTAL_MINS*PX_PER_MIN)+'px">'+hours.map(m=>'<div style="position:absolute;top:'+((m-SLOT_START)*PX_PER_MIN)+'px;right:6px;font-size:9px;font-weight:600;color:var(--gray-400);line-height:1;transform:translateY(-50%)">'+fmtTime(m)+'</div>').join('')+'</div>';
        const dayCols = DAY_ORDER.map(day=>{
          const dayClasses=allRows.filter(s=>parseDays(s.day).includes(day));
          const blocks=dayClasses.map(s=>{
            const startM=timeTo24(s.start),endM=timeTo24(s.end);
            const top=Math.max(0,(startM-SLOT_START))*PX_PER_MIN;
            const height=Math.max(18,(endM-startM))*PX_PER_MIN;
            const isShs=DATA.shsSchedule.includes(s);
            const bg=isShs?'#eff6ff':'#f0fdf4',border=isShs?'#2563eb':'#16a34a',color=isShs?'#1e40af':'#15803d';
            return '<div style="position:absolute;left:2px;right:2px;top:'+top+'px;height:'+height+'px;background:'+bg+';border-left:3px solid '+border+';border-radius:0 4px 4px 0;padding:2px 4px;overflow:hidden;z-index:1" title="'+(s.subject||'')+' | '+s.start+'\u2013'+s.end+' | '+s.room+' | '+s.section+'">'
              +'<div style="font-size:9px;font-weight:700;color:'+color+';line-height:1.3;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">'+(s.subject||'\u2014')+'</div>'
              +(height>26?'<div style="font-size:8.5px;color:'+color+';opacity:.75;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">'+s.room+' \u00b7 '+s.section+'</div>':'')
              +(height>40?'<div style="font-size:8px;color:'+color+';opacity:.65">'+s.start+'\u2013'+s.end+'</div>':'')
              +'</div>';
          }).join('');
          return '<div style="flex:1;min-width:'+COL_W+'px;position:relative;height:'+(TOTAL_MINS*PX_PER_MIN)+'px;border-left:1px solid var(--gray-100)">'+hours.map(m=>'<div style="position:absolute;top:'+((m-SLOT_START)*PX_PER_MIN)+'px;left:0;right:0;border-top:1px solid var(--gray-100)"></div>').join('')+blocks+'</div>';
        }).join('');
        const todayDayCode=dayMap[new Date().getDay()];
        const dayHeaders=DAY_ORDER.map(d=>{
          const isToday=d===todayDayCode;
          return '<div style="flex:1;min-width:'+COL_W+'px;text-align:center;padding:6px 4px 5px;font-size:10px;font-weight:700;letter-spacing:.04em;color:'+(isToday?'#2563eb':'var(--gray-500)')+';border-left:1px solid var(--gray-100);'+(isToday?'background:var(--blue-light);':'')+'">'+(DAY_LABELS[d].substring(0,3).toUpperCase())+(isToday?' <span style="font-size:9px">\u25cf</span>':'')+'</div>';
        }).join('');
        const totalW=TIME_W+COL_W*6;
        return '<div style="overflow-x:auto"><div style="display:flex;min-width:'+totalW+'px"><div style="width:'+TIME_W+'px;flex-shrink:0"></div>'+dayHeaders+'</div><div style="display:flex;min-width:'+totalW+'px">'+timeCol+dayCols+'</div></div>';
      })()}
    </div>

    <!-- Teaching Load -->
    <div class="card" style="margin-bottom:16px">
      <div class="card-header" style="justify-content:space-between">
        <h3>Teaching Load</h3>
        <span class="badge ${isOverload?'badge-red':f.units>=(f.max||30)*0.9?'badge-yellow':'badge-green'}">${isOverload?'Overload':f.status||'Normal'}</span>
      </div>
      <div style="padding:16px 20px;display:grid;grid-template-columns:1fr 1fr;gap:16px">
        <div>
          <div style="font-size:11px;font-weight:700;color:var(--gray-500);text-transform:uppercase;letter-spacing:.05em;margin-bottom:10px">Hours Per Day</div>
          ${DAY_ORDER.map(d=>{
            const hrs = hoursPerDay[d]||0;
            const pct = Math.min(100, (hrs/8)*100);
            return `<div style="margin-bottom:8px">
              <div style="display:flex;justify-content:space-between;font-size:12px;font-weight:600;margin-bottom:3px">
                <span>${DAY_LABELS[d]}</span><span style="color:${hrs>6?'var(--red)':hrs>4?'var(--yellow)':'var(--gray-600)'}">${hrs>0?hrs.toFixed(1)+'h':'—'}</span>
              </div>
              <div style="height:6px;background:var(--gray-100);border-radius:4px;overflow:hidden">
                <div style="height:100%;width:${pct}%;background:${hrs>6?'#dc2626':hrs>4?'#ca8a04':'#2563eb'};border-radius:4px;transition:width .3s"></div>
              </div>
            </div>`;
          }).join('')}
        </div>
        <div>
          <div style="font-size:11px;font-weight:700;color:var(--gray-500);text-transform:uppercase;letter-spacing:.05em;margin-bottom:10px">Load Summary</div>
          <div style="display:flex;flex-direction:column;gap:10px">
            <div style="background:var(--gray-50);border-radius:10px;padding:12px 16px;display:flex;justify-content:space-between;align-items:center">
              <span style="font-size:13px;color:var(--gray-600)">Total Units</span>
              <strong style="font-size:16px">${f.units||0} / ${f.max||30}</strong>
            </div>
            <div style="background:var(--gray-50);border-radius:10px;padding:12px 16px;display:flex;justify-content:space-between;align-items:center">
              <span style="font-size:13px;color:var(--gray-600)">Weekly Hours</span>
              <strong style="font-size:16px">${totalWeeklyHrs.toFixed(1)}h</strong>
            </div>
            <div style="background:var(--gray-50);border-radius:10px;padding:12px 16px;display:flex;justify-content:space-between;align-items:center">
              <span style="font-size:13px;color:var(--gray-600)">SHS Classes</span>
              <strong style="font-size:16px">${shsRows.length}</strong>
            </div>
            <div style="background:var(--gray-50);border-radius:10px;padding:12px 16px;display:flex;justify-content:space-between;align-items:center">
              <span style="font-size:13px;color:var(--gray-600)">College Classes</span>
              <strong style="font-size:16px">${collegeRows.length}</strong>
            </div>
          </div>
          <div style="margin-top:14px">
            <div style="display:flex;justify-content:space-between;font-size:11px;font-weight:600;color:var(--gray-500);margin-bottom:4px">
              <span>Load Utilization</span><span>${f.max||30 > 0 ? Math.round(((f.units||0)/(f.max||30))*100) : 0}%</span>
            </div>
            <div style="height:10px;background:var(--gray-100);border-radius:6px;overflow:hidden">
              <div style="height:100%;width:${Math.min(100,f.max>0?((f.units||0)/(f.max||30))*100:0)}%;background:${isOverload?'#dc2626':(f.units||0)>=(f.max||30)*0.9?'#ca8a04':'#2563eb'};border-radius:6px;transition:width .3s"></div>
            </div>
          </div>
        </div>
      </div>
    </div>`;
  },

  /* ---- FACULTY PORTAL: SHS SCHEDULE ---- */
  'faculty-shs-schedule': () => {
    const u = STATE.currentUser;
    const facName = u?.name || '';
    const activeAYTerm = (DATA.activeAY||'2025-2026') + ' ' + (DATA.activeTerm||'2nd Semester');
    if(!STATE._facShsAYTerm) STATE._facShsAYTerm = activeAYTerm;
    const selectedAYTerm = STATE._facShsAYTerm;

    // Build all AY+Term combos — 2nd Sem first
    const archived = DATA.archivedAcademicYears||[];
    const years = (DATA.academicYears||[]).filter(ay=>!archived.includes(ay)).slice().reverse();
    const terms = (DATA.academicTerms||['1st Semester','2nd Semester']).slice().reverse();
    const allCombos = [];
    years.forEach(ay=>terms.forEach(t=>allCombos.push(ay+' '+t)));

    const ayTermOpts = allCombos.map(c=>`<option value="${c}" ${c===selectedAYTerm?'selected':''}>${c}</option>`).join('');

    const isCurrentTerm = selectedAYTerm === activeAYTerm;

    // Normalize name for fuzzy matching: lowercase, remove extra spaces and trailing periods
    const normName = n => (n||'').toLowerCase().replace(/\.\s*/g,' ').replace(/\s+/g,' ').trim();
    const facNameNorm = normName(facName);
    // Find the exact faculty name as stored in schedule rows (may differ slightly from user account name)
    const allFacInShsSched = [...new Set(DATA.shsSchedule.map(s=>s.faculty).filter(Boolean))];
    const resolvedFacName = allFacInShsSched.find(n => n === facName)
                         || allFacInShsSched.find(n => normName(n) === facNameNorm)
                         || facName;

    // Both faculty and dept_head: show only rows where they are the instructor
    const shsRows = DATA.shsSchedule.filter(s =>
      (s.faculty === resolvedFacName || normName(s.faculty) === facNameNorm) &&
      (s.ayTerm || activeAYTerm) === selectedAYTerm
    );

    // Published check: if any of their assigned sections is published
    const anyShsPublishedForFaculty = Object.keys(DATA.publishedSections||{}).some(key => {
      if(!key.startsWith('shs:')) return false;
      const sec = key.slice(4);
      return DATA.shsSchedule.some(s => s.section===sec && (s.faculty===resolvedFacName || normName(s.faculty)===facNameNorm) && (s.ayTerm||activeAYTerm)===selectedAYTerm);
    });
    const published = shsRows.some(s => isSectionPublished('shs', s.section, null, STATE.shsAYTerm)) || anyShsPublishedForFaculty || (shsRows.length === 0 && !isCurrentTerm);

    const buildSchedRow = s => `<tr>
      <td><strong>${s.subject||'—'}</strong></td>
      <td>${s.day||'—'}</td>
      <td>${s.start||'—'} – ${s.end||'—'}</td>
      <td>${s.room||'—'}</td>
      <td>${s.section||'—'}</td>
    </tr>`;

    const notPublishedBanner = `
      <div class="card"><div style="text-align:center;padding:60px 20px">
        <div style="font-size:52px;margin-bottom:14px">📋</div>
        <div style="font-size:17px;font-weight:700;margin-bottom:8px;color:var(--gray-800)">Schedule Not Yet Published</div>
        <div style="font-size:13px;color:var(--gray-400)">Your schedule will appear here once it has been published by the Academic Head.</div>
      </div></div>`;

    const tableHtml = (!published && isCurrentTerm) ? notPublishedBanner : `
      <div class="card">
        <div class="card-header" style="justify-content:space-between">
          <h3>Senior High School Schedule</h3>
          <span class="badge badge-blue">${shsRows.length} class${shsRows.length!==1?'es':''}</span>
        </div>
        <div class="table-wrap"><table>
          <thead><tr><th>Subject</th><th>Days</th><th>Time</th><th>Room</th><th>Section</th></tr></thead>
          <tbody>${shsRows.length ? shsRows.map(buildSchedRow).join('') : `<tr><td colspan="5" style="text-align:center;color:var(--gray-400);font-size:13px;padding:24px">No SHS class schedule assigned for this term.</td></tr>`}</tbody>
        </table></div>
      </div>`;

    return `
    <div class="page-title">SHS Class Scheduling</div>
    <div class="page-sub">${facName}</div>
    <div style="display:flex;align-items:center;gap:10px;margin-bottom:16px">
      <label style="font-size:13px;font-weight:600;color:var(--gray-600);white-space:nowrap">Academic Year & Term:</label>
      <select onchange="STATE._facShsAYTerm=this.value;renderPage('faculty-shs-schedule')" style="padding:8px 12px;border:1.5px solid var(--gray-300);border-radius:8px;font-size:13px;font-weight:600;background:#fff;cursor:pointer">
        ${ayTermOpts}
      </select>
    </div>
    ${tableHtml}`;
  },

  /* ---- FACULTY PORTAL: COLLEGE SCHEDULE ---- */
  'faculty-college-schedule': () => {
    const u = STATE.currentUser;
    const facName = u?.name || '';
    const activeAYTerm = (DATA.activeAY||'2025-2026') + ' ' + (DATA.activeTerm||'2nd Semester');
    if(!STATE._facColAYTerm) STATE._facColAYTerm = activeAYTerm;
    const selectedAYTerm = STATE._facColAYTerm;

    const archived = DATA.archivedAcademicYears||[];
    const years = (DATA.academicYears||[]).filter(ay=>!archived.includes(ay)).slice().reverse();
    const terms = (DATA.academicTerms||['1st Semester','2nd Semester']).slice().reverse(); // 2nd Sem first
    const allCombos = [];
    years.forEach(ay=>terms.forEach(t=>allCombos.push(ay+' '+t)));
    const ayTermOpts = allCombos.map(c=>`<option value="${c}" ${c===selectedAYTerm?'selected':''}>${c}</option>`).join('');

    const isCurrentTerm = selectedAYTerm === activeAYTerm;

    // Normalize name for fuzzy matching
    const normName = n => (n||'').toLowerCase().replace(/\.\s*/g,' ').replace(/\s+/g,' ').trim();
    const facNameNorm = normName(facName);
    // Resolve exact name as stored in college schedule rows
    const allFacInColSched = [...new Set(DATA.collegeSchedule.map(s=>s.faculty).filter(Boolean))];
    const resolvedFacName = allFacInColSched.find(n => n === facName)
                         || allFacInColSched.find(n => normName(n) === facNameNorm)
                         || facName;

    // Both faculty and dept_head: show only rows where they are the instructor
    const collegeRows = DATA.collegeSchedule.filter(s =>
      (s.faculty === resolvedFacName || normName(s.faculty) === facNameNorm) &&
      (s.ayTerm || activeAYTerm) === selectedAYTerm
    );

    const anyCollegePublishedForFaculty = Object.keys(DATA.publishedSections||{}).some(key => {
      if(!key.startsWith('college:')) return false;
      const sec = key.slice(8);
      return DATA.collegeSchedule.some(s => s.section===sec && (s.faculty===resolvedFacName || normName(s.faculty)===facNameNorm) && (s.ayTerm||activeAYTerm)===selectedAYTerm);
    });
    const published = collegeRows.some(s => isSectionPublished('college', s.section, null, STATE.collegeAYTerm)) || anyCollegePublishedForFaculty || (collegeRows.length === 0 && !isCurrentTerm);

    const buildSchedRow = s => `<tr>
      <td><strong>${s.subject||'—'}</strong></td>
      <td>${s.day||'—'}</td>
      <td>${s.start||'—'} – ${s.end||'—'}</td>
      <td>${s.room||'—'}</td>
      <td>${s.section||'—'}</td>
    </tr>`;

    const notPublishedBanner = `
      <div class="card"><div style="text-align:center;padding:60px 20px">
        <div style="font-size:52px;margin-bottom:14px">📋</div>
        <div style="font-size:17px;font-weight:700;margin-bottom:8px;color:var(--gray-800)">Schedule Not Yet Published</div>
        <div style="font-size:13px;color:var(--gray-400)">Your schedule will appear here once it has been published by the Academic Head.</div>
      </div></div>`;

    const tableHtml = (!published && isCurrentTerm) ? notPublishedBanner : `
      <div class="card">
        <div class="card-header" style="justify-content:space-between">
          <h3>Tertiary Class Schedule</h3>
          <span class="badge badge-green">${collegeRows.length} class${collegeRows.length!==1?'es':''}</span>
        </div>
        <div class="table-wrap"><table>
          <thead><tr><th>Subject</th><th>Days</th><th>Time</th><th>Room</th><th>Section</th></tr></thead>
          <tbody>${collegeRows.length ? collegeRows.map(buildSchedRow).join('') : `<tr><td colspan="5" style="text-align:center;color:var(--gray-400);font-size:13px;padding:24px">No Tertiary class schedule assigned for this term.</td></tr>`}</tbody>
        </table></div>
      </div>`;

    return `
    <div class="page-title">Tertiary Class Schedule</div>
    <div class="page-sub">${facName}</div>
    <div style="display:flex;align-items:center;gap:10px;margin-bottom:16px">
      <label style="font-size:13px;font-weight:600;color:var(--gray-600);white-space:nowrap">Academic Year & Term:</label>
      <select onchange="STATE._facColAYTerm=this.value;renderPage('faculty-college-schedule')" style="padding:8px 12px;border:1.5px solid var(--gray-300);border-radius:8px;font-size:13px;font-weight:600;background:#fff;cursor:pointer">
        ${ayTermOpts}
      </select>
    </div>
    ${tableHtml}`;
  },

  /* ---- FACULTY PORTAL: EXAM SCHEDULE & PROCTORING ---- */
  'faculty-exam-schedule': () => {
    const u = STATE.currentUser;
    const facName = u?.name || '';
    const activeAYTerm = (DATA.activeAY||'2025-2026') + ' ' + (DATA.activeTerm||'2nd Semester');
    if(!STATE._facExamAYTerm) STATE._facExamAYTerm = activeAYTerm;
    const selectedAYTerm = STATE._facExamAYTerm;

    const archived = DATA.archivedAcademicYears||[];
    const years = (DATA.academicYears||[]).filter(ay=>!archived.includes(ay)).slice().reverse();
    const terms = (DATA.academicTerms||['1st Semester','2nd Semester']).slice().reverse(); // 2nd Sem first
    const allCombos = [];
    years.forEach(ay=>terms.forEach(t=>allCombos.push(ay+' '+t)));
    const ayTermOpts = allCombos.map(c=>`<option value="${c}" ${c===selectedAYTerm?'selected':''}>${c}</option>`).join('');

    const isCurrentTerm = selectedAYTerm === activeAYTerm;

    // Normalize name for fuzzy matching: lowercase, remove extra spaces and trailing periods
    const normName = n => (n||'').toLowerCase().replace(/\.\s*/g,' ').replace(/\s+/g,' ').trim();
    const facNameNorm = normName(facName);
    // Resolve exact name as stored in exam rows
    const allExamFacNames = [...new Set([
      ...(DATA.examSchedule?.shs||[]).map(e=>e.proctor).filter(Boolean),
      ...(DATA.examSchedule?.shs||[]).map(e=>e.instructor).filter(Boolean),
      ...(DATA.examSchedule?.college||[]).map(e=>e.proctor).filter(Boolean),
      ...(DATA.examSchedule?.college||[]).map(e=>e.instructor).filter(Boolean),
    ])];
    const resolvedFacName = allExamFacNames.find(n=>n===facName) || allExamFacNames.find(n=>normName(n)===facNameNorm) || facName;

    const shsExams     = (DATA.examSchedule?.shs||[]).filter(e=>(e.proctor===resolvedFacName||e.instructor===resolvedFacName||normName(e.proctor)===facNameNorm||normName(e.instructor)===facNameNorm) && (e.ayTerm||activeAYTerm)===selectedAYTerm);
    const collegeExams = (DATA.examSchedule?.college||[]).filter(e=>(e.proctor===resolvedFacName||e.instructor===resolvedFacName||normName(e.proctor)===facNameNorm||normName(e.instructor)===facNameNorm) && (e.ayTerm||activeAYTerm)===selectedAYTerm);
    const allExams = [...shsExams, ...collegeExams];

    // published: true if any section in their exams is published, OR any published section exists (for faculty with exams)
    const anyExamSectionPublished = Object.keys(DATA.publishedSections||{}).length > 0;
    const _examPublished = allExams.some(e => {
      const isShs = DATA.shsStrands.some(s => (e.section||'').startsWith(s.id+'-'));
      return isSectionPublished(isShs?'shs':'college', e.section||'', null, STATE.examAYTerm);
    }) || (anyExamSectionPublished && allExams.length > 0) || (allExams.length === 0 && !isCurrentTerm);

    // Grading period filter — detect periods present in data, fallback to College set
    if(!STATE._facExamGrading) STATE._facExamGrading = 'All';
    const selectedGrading = STATE._facExamGrading;
    const gradingPeriods = ['All','Prelim','Midterm','Pre-Finals','Finals'];
    const gradingTabs = gradingPeriods.map(g=>{
      const isActive = selectedGrading === g;
      const count = g==='All' ? allExams.length : allExams.filter(e=>e.gradingPeriod===g).length;
      return `<button onclick="STATE._facExamGrading='${g}';renderPage('faculty-exam-schedule')"
        style="padding:7px 16px;border-radius:20px;border:1.5px solid ${isActive?'#2563eb':'var(--gray-200)'};
        background:${isActive?'#2563eb':'#fff'};color:${isActive?'#fff':'var(--gray-600)'};
        font-size:12px;font-weight:600;cursor:pointer;transition:all .15s;white-space:nowrap">
        ${g} ${count>0?`<span style="background:${isActive?'rgba(255,255,255,.25)':'var(--gray-100)'};border-radius:10px;padding:1px 7px;margin-left:3px;font-size:11px">${count}</span>`:''}
      </button>`;
    }).join('');

    const filteredExams = selectedGrading==='All' ? allExams : allExams.filter(e=>e.gradingPeriod===selectedGrading);
    const filteredShs = selectedGrading==='All' ? shsExams : shsExams.filter(e=>e.gradingPeriod===selectedGrading);
    const filteredCollege = selectedGrading==='All' ? collegeExams : collegeExams.filter(e=>e.gradingPeriod===selectedGrading);

    const buildExamRow = (e, type) => `<tr>
      <td><strong>${e.subject||'—'}</strong></td>
      <td><span class="badge ${type==='shs'?'badge-blue':'badge-green'}" style="font-size:10px">${type==='shs'?'SHS':'College'}</span></td>
      <td><span class="badge badge-gray" style="font-size:10px">${e.gradingPeriod||'—'}</span></td>
      <td>${e.date||'—'}</td>
      <td>${e.time||'—'}</td>
      <td>${e.room||'—'}</td>
      <td><span class="badge ${e.proctor===resolvedFacName||normName(e.proctor)===facNameNorm?'badge-yellow':'badge-blue'}" style="font-size:10px">${e.proctor===resolvedFacName||normName(e.proctor)===facNameNorm?'Proctor':'Instructor'}</span></td>
    </tr>`;

    const notPublishedBanner = `
      <div class="card"><div style="text-align:center;padding:60px 20px">
        <div style="font-size:52px;margin-bottom:14px">📋</div>
        <div style="font-size:17px;font-weight:700;margin-bottom:8px;color:var(--gray-800)">Exam Schedule Not Yet Published</div>
        <div style="font-size:13px;color:var(--gray-400)">Your exam duties will appear here once the schedule has been published by the Academic Head.</div>
      </div></div>`;

    const tableHtml = (!_examPublished && isCurrentTerm) ? notPublishedBanner : `
        </div>
        <div class="table-wrap"><table>
          <thead><tr><th>Subject</th><th>Level</th><th>Period</th><th>Date</th><th>Time</th><th>Room</th><th>Role</th></tr></thead>
          <tbody>${filteredExams.length
            ? [...filteredShs.map(e=>buildExamRow(e,'shs')), ...filteredCollege.map(e=>buildExamRow(e,'college'))].join('')
            : `<tr><td colspan="7" style="text-align:center;color:var(--gray-400);font-size:13px;padding:24px">No exam duties for this grading period.</td></tr>`}
          </tbody>
        </table></div>
      </div>`;

    return `
    <div class="page-title">Exam Scheduling & Proctoring</div>
    <div class="page-sub">${facName}</div>
    <div style="display:flex;align-items:center;gap:10px;margin-bottom:16px;flex-wrap:wrap">
      <label style="font-size:13px;font-weight:600;color:var(--gray-600);white-space:nowrap">Academic Year & Term:</label>
      <select onchange="STATE._facExamAYTerm=this.value;STATE._facExamGrading='All';renderPage('faculty-exam-schedule')" style="padding:8px 12px;border:1.5px solid var(--gray-300);border-radius:8px;font-size:13px;font-weight:600;background:#fff;cursor:pointer">
        ${ayTermOpts}
      </select>
      <div style="width:1px;height:24px;background:var(--gray-200)"></div>
      <label style="font-size:13px;font-weight:600;color:var(--gray-600);white-space:nowrap">Grading Period:</label>
      <select onchange="STATE._facExamGrading=this.value;renderPage('faculty-exam-schedule')" style="padding:8px 12px;border:1.5px solid var(--gray-300);border-radius:8px;font-size:13px;font-weight:600;background:#fff;cursor:pointer">
        ${['All','Prelim','Midterm','Pre-Finals','Finals'].map(g=>`<option value="${g}" ${selectedGrading===g?'selected':''}>${g}</option>`).join('')}
      </select>
    </div>
    ${tableHtml}`;
  },

  /* ---- FACULTY PORTAL: TEACHING HISTORY ---- */
  'faculty-history': () => {
    const u = STATE.currentUser;
    const facName = u?.name || '';
    const _normN = n => (n||'').toLowerCase().replace(/\.\s*/g,' ').replace(/\s+/g,' ').trim();
    const _facNameNorm = _normN(facName);
    const _allN = [...new Set([...DATA.shsSchedule,...DATA.collegeSchedule].map(s=>s.faculty).filter(Boolean))];
    const _resolvedName = _allN.find(n=>n===facName) || _allN.find(n=>_normN(n)===_facNameNorm) || facName;
    const historyMap = {};
    [...DATA.shsSchedule, ...DATA.collegeSchedule].filter(s=>s.faculty===_resolvedName||_normN(s.faculty)===_facNameNorm).forEach(s=>{
      const term = s.ayTerm||(STATE.shsAYTerm||'2025-2026 2nd Semester');
      if(!historyMap[term]) historyMap[term] = {shs:0,college:0,sections:new Set()};
      if(DATA.shsSchedule.includes(s)) historyMap[term].shs++;
      else historyMap[term].college++;
      historyMap[term].sections.add(s.section);
    });
    return `
    <div class="page-title">Teaching History</div>
    <div class="page-sub">${facName} — All Terms</div>
    <div class="card">
      <div class="card-header"><h3>Teaching History</h3></div>
      <div class="table-wrap"><table>
        <thead><tr><th>Academic Year & Term</th><th>SHS Classes</th><th>College Classes</th><th>Sections Handled</th></tr></thead>
        <tbody>${Object.keys(historyMap).length
          ? Object.entries(historyMap).sort((a,b)=>b[0].localeCompare(a[0])).map(([term,d])=>`<tr>
              <td><strong>${term}</strong></td>
              <td>${d.shs}</td>
              <td>${d.college}</td>
              <td style="font-size:12px;color:var(--gray-500)">${[...d.sections].join(', ')||'—'}</td>
            </tr>`).join('')
          : `<tr><td colspan="4" style="text-align:center;color:var(--gray-400);font-size:13px;padding:24px">No teaching history available.</td></tr>`}
        </tbody>
      </table></div>
    </div>`;
  },

  /* ---- STUDENT PORTAL ---- */
  /* ---- STUDENT PORTAL: OLD (redirect to new dashboard) ---- */
  'student-portal': () => { navigateTo('student-dashboard'); return ''; },

  /* ---- STUDENT PORTAL: DASHBOARD ---- */
  'student-dashboard': () => {
    const u = STATE.currentUser;
    const studentDept = u?.dept||'';
    const section = studentDept.includes('||') ? studentDept.split('||')[1] : '';
    const courseName = studentDept.includes('||') ? studentDept.split('||')[0] : '';
    const _secType = DATA.shsStrands.some(s=>section.startsWith(s.id+'-')) ? 'shs' : 'college';
    const published = isSectionPublished(_secType, section, null, STATE.shsAYTerm||STATE.collegeAYTerm);

    // Find "Next Class" — upcoming class today or next scheduled
    const dayMap = {0:'SUN',1:'M',2:'T',3:'W',4:'TH',5:'F',6:'S'};
    const today = new Date();
    const todayCode = dayMap[today.getDay()];
    const nowMins = today.getHours()*60 + today.getMinutes();

    // Determine if SHS or college section
    const isShs = DATA.shsStrands.some(s => section.startsWith(s.id+'-'));
    const schedSrc = isShs ? DATA.shsSchedule : DATA.collegeSchedule;
    const mySchedule = schedSrc.filter(s => s.section === section);

    function timeTo24(t){
      if(!t) return 0;
      const m = t.match(/(\d+):(\d+)\s*(AM|PM)/i);
      if(!m) return 0;
      let h = parseInt(m[1]), mn = parseInt(m[2]);
      if(m[3].toUpperCase()==='PM' && h!==12) h+=12;
      if(m[3].toUpperCase()==='AM' && h===12) h=0;
      return h*60+mn;
    }

    // Today's classes
    const todayClasses = mySchedule.filter(s => parseDays(s.day).includes(todayCode));
    todayClasses.sort((a,b)=>timeTo24(a.start)-timeTo24(b.start));

    // Next class card removed

    // Exam today
    const examSrc = isShs ? DATA.examSchedule.shs : DATA.examSchedule.college;
    const todayExams = published ? examSrc.filter(e => {
      if(e.section !== section) return false;
      if(!e.date) return false;
      const d = new Date(e.date);
      return d.getFullYear()===today.getFullYear() && d.getMonth()===today.getMonth() && d.getDate()===today.getDate();
    }) : [];

    // Formatted date for header
    const dayNames = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
    const dayCodeNames = {M:'Monday',T:'Tuesday',W:'Wednesday',TH:'Thursday',F:'Friday',S:'Saturday',SUN:'Sunday'};
    const monthNames = ['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC'];
    const todayLabel = `${(dayCodeNames[todayCode]||dayNames[today.getDay()]).toUpperCase()} | ${monthNames[today.getMonth()]} ${String(today.getDate()).padStart(2,'0')}, ${today.getFullYear()}`;
    const encodedDate = `ENCODED ON ${String(today.getDate()).padStart(2,'0')} ${monthNames[today.getMonth()]}, ${today.getFullYear()}`;

    // ── Weekly Calendar (same as faculty portal) ──
    const DAY_LABELS_STU = {M:'Monday',T:'Tuesday',W:'Wednesday',TH:'Thursday',F:'Friday',S:'Saturday'};
    const DAY_ORDER_STU  = ['M','T','W','TH','F','S'];
    function timeTo24Stu(t){
      if(!t) return 0;
      const m=t.match(/(\d+):(\d+)\s*(AM|PM)/i);
      if(!m) return 0;
      let h=parseInt(m[1]),mn=parseInt(m[2]);
      if(m[3].toUpperCase()==='PM'&&h!==12) h+=12;
      if(m[3].toUpperCase()==='AM'&&h===12) h=0;
      return h*60+mn;
    }

    const weeklyCalendar = (()=>{
      if(!published || !mySchedule.length) return `
        <div class="card" style="margin-bottom:16px">
          <div class="card-header" style="justify-content:space-between">
            <h3>Weekly Schedule</h3>
          </div>
          <div style="text-align:center;padding:48px 20px;color:var(--gray-400);font-size:13px">
            ${!published ? 'Schedule not yet published.' : 'No classes scheduled for this term.'}
          </div>
        </div>`;
      const allStarts=mySchedule.map(s=>timeTo24Stu(s.start)).filter(v=>v>0);
      const allEnds=mySchedule.map(s=>timeTo24Stu(s.end)).filter(v=>v>0);
      const minT=allStarts.length?Math.min(...allStarts):7*60;
      const maxT=allEnds.length?Math.max(...allEnds):21*60;
      const SLOT_START=Math.max(6*60,Math.floor((minT-30)/60)*60);
      const SLOT_END=Math.min(22*60,Math.ceil((maxT+30)/60)*60);
      const TOTAL_MINS=SLOT_END-SLOT_START;
      const PX_PER_MIN=0.7, COL_W=110, TIME_W=50;
      const fmtTime=m=>{const h=Math.floor(m/60),mn=m%60,ampm=h>=12?'PM':'AM';return (h>12?h-12:h||12)+':'+(mn.toString().padStart(2,'0'))+' '+ampm;};
      const hours=[]; for(let m=SLOT_START;m<=SLOT_END;m+=60) hours.push(m);
      const timeCol='<div style="width:'+TIME_W+'px;flex-shrink:0;position:relative;height:'+(TOTAL_MINS*PX_PER_MIN)+'px">'+hours.map(m=>'<div style="position:absolute;top:'+((m-SLOT_START)*PX_PER_MIN)+'px;right:6px;font-size:9px;font-weight:600;color:var(--gray-400);line-height:1;transform:translateY(-50%)">'+fmtTime(m)+'</div>').join('')+'</div>';
      const dayCols=DAY_ORDER_STU.map(day=>{
        const dayClasses=mySchedule.filter(s=>parseDays(s.day).includes(day));
        const blocks=dayClasses.map(s=>{
          const startM=timeTo24Stu(s.start),endM=timeTo24Stu(s.end);
          const top=Math.max(0,(startM-SLOT_START))*PX_PER_MIN;
          const height=Math.max(18,(endM-startM))*PX_PER_MIN;
          return '<div style="position:absolute;left:2px;right:2px;top:'+top+'px;height:'+height+'px;background:#f0fdf4;border-left:3px solid #16a34a;border-radius:0 4px 4px 0;padding:2px 4px;overflow:hidden;z-index:1" title="'+(s.subject||'')+' | '+s.start+'\u2013'+s.end+' | '+s.room+'">'
            +'<div style="font-size:9px;font-weight:700;color:#15803d;line-height:1.3;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">'+(s.subject||'\u2014')+'</div>'
            +(height>26?'<div style="font-size:8.5px;color:#15803d;opacity:.75;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">'+s.room+' \u00b7 '+s.faculty+'</div>':'')
            +(height>40?'<div style="font-size:8px;color:#15803d;opacity:.65">'+s.start+'\u2013'+s.end+'</div>':'')
            +'</div>';
        }).join('');
        return '<div style="flex:1;min-width:'+COL_W+'px;position:relative;height:'+(TOTAL_MINS*PX_PER_MIN)+'px;border-left:1px solid var(--gray-100)">'+hours.map(m=>'<div style="position:absolute;top:'+((m-SLOT_START)*PX_PER_MIN)+'px;left:0;right:0;border-top:1px solid var(--gray-100)"></div>').join('')+blocks+'</div>';
      }).join('');
      const dayHeaders=DAY_ORDER_STU.map(d=>{
        const isToday=d===todayCode;
        return '<div style="flex:1;min-width:'+COL_W+'px;text-align:center;padding:6px 4px 5px;font-size:10px;font-weight:700;letter-spacing:.04em;color:'+(isToday?'#16a34a':'var(--gray-500)')+';border-left:1px solid var(--gray-100);'+(isToday?'background:#f0fdf4;':'')+'">'+( DAY_LABELS_STU[d].substring(0,3).toUpperCase())+(isToday?' <span style="font-size:9px">\u25cf</span>':'')+'</div>';
      }).join('');
      const totalW=TIME_W+COL_W*6;
      return `<div class="card" style="margin-bottom:16px">
        <div class="card-header" style="justify-content:space-between">
          <h3>Weekly Schedule</h3>
          <button class="btn btn-sm btn-outline" onclick="navigateTo('student-class-schedule')" style="font-size:11px;font-weight:700;letter-spacing:.05em">VIEW ALL</button>
        </div>
        <div style="overflow-x:auto;padding-bottom:8px">
          <div style="display:flex;min-width:${totalW}px"><div style="width:${TIME_W}px;flex-shrink:0"></div>${dayHeaders}</div>
          <div style="display:flex;min-width:${totalW}px">${timeCol}${dayCols}</div>
        </div>
      </div>`;
    })();

    // Classes for Today card (styled like reference image)
    const classesTodayCard = `
    <div class="card" style="margin-bottom:20px;overflow:hidden">
      <div style="background:#fff;padding:14px 20px 10px;border-bottom:2px solid var(--yellow,#f59e0b);display:flex;align-items:flex-start;justify-content:space-between">
        <div>
          <div style="font-size:15px;font-weight:800;color:var(--gray-800)">Classes for Today &nbsp;|&nbsp; ${todayLabel}</div>
          <div style="font-size:10px;font-weight:700;color:var(--gray-400);text-transform:uppercase;letter-spacing:.06em;margin-top:3px">${encodedDate}</div>
        </div>
        <button class="btn btn-sm btn-outline" onclick="navigateTo('student-class-schedule')" style="font-size:11px;font-weight:700;letter-spacing:.05em;margin-top:2px">VIEW ALL</button>
      </div>
      <div class="table-wrap">
        <table>
          <thead><tr>
            <th style="font-size:10px;letter-spacing:.08em">SUBJECT</th>
            <th style="font-size:10px;letter-spacing:.08em">TIME</th>
            <th style="font-size:10px;letter-spacing:.08em">ROOM</th>
            <th style="font-size:10px;letter-spacing:.08em">PROFESSOR</th>
          </tr></thead>
          <tbody>
            ${!published
              ? `<tr><td colspan="4" style="text-align:center;color:var(--gray-400);font-size:12px;padding:18px;font-style:italic">Schedule not yet published.</td></tr>`
              : todayClasses.length===0
                ? `<tr><td colspan="4" style="font-weight:700;font-size:12px;padding:14px 16px;color:var(--gray-600)">YOUR SCHEDULE IS FREE TODAY.</td></tr>`
                : todayClasses.map(s=>`<tr>
                    <td><strong>${s.subject}</strong></td>
                    <td style="white-space:nowrap">${s.start} – ${s.end}</td>
                    <td>${s.room}</td>
                    <td>${s.faculty}</td>
                  </tr>`).join('')}
          </tbody>
        </table>
      </div>
    </div>`;

    // Exams for Today card
    const examsTodayCard = `
    <div class="card" style="margin-bottom:20px;overflow:hidden">
      <div style="background:#fff;padding:14px 20px 10px;border-bottom:2px solid #dc2626;display:flex;align-items:flex-start;justify-content:space-between">
        <div>
          <div style="font-size:15px;font-weight:800;color:var(--gray-800)">Exams for Today &nbsp;|&nbsp; ${todayLabel}</div>
          <div style="font-size:10px;font-weight:700;color:var(--gray-400);text-transform:uppercase;letter-spacing:.06em;margin-top:3px">${encodedDate}</div>
        </div>
        <button class="btn btn-sm btn-outline" onclick="navigateTo('student-exam-schedule')" style="font-size:11px;font-weight:700;letter-spacing:.05em;margin-top:2px;border-color:#dc2626;color:#dc2626">VIEW ALL</button>
      </div>
      <div class="table-wrap">
        <table>
          <thead><tr>
            <th style="font-size:10px;letter-spacing:.08em">SUBJECT</th>
            <th style="font-size:10px;letter-spacing:.08em">TIME</th>
            <th style="font-size:10px;letter-spacing:.08em">ROOM</th>
            <th style="font-size:10px;letter-spacing:.08em">PROCTOR</th>
          </tr></thead>
          <tbody>
            ${!published
              ? `<tr><td colspan="4" style="text-align:center;color:var(--gray-400);font-size:12px;padding:18px;font-style:italic">Schedule not yet published.</td></tr>`
              : todayExams.length===0
                ? `<tr><td colspan="4" style="font-weight:700;font-size:12px;padding:14px 16px;color:var(--gray-600)">NO EXAMS TODAY.</td></tr>`
                : todayExams.map(e=>`<tr>
                    <td><strong>${e.subject}</strong></td>
                    <td style="white-space:nowrap">${e.time||'—'}</td>
                    <td>${e.room||'—'}</td>
                    <td>${e.proctor||'—'}</td>
                  </tr>`).join('')}
          </tbody>
        </table>
      </div>
    </div>`;

    return `
    <div class="page-title">Dashboard</div>
    <div class="page-sub">Welcome back, ${u?.name?.split(',')[0] || 'Student'}! &nbsp;|&nbsp; ${section} &nbsp;·&nbsp; ${DATA.activeAY} ${DATA.activeTerm}</div>

    ${renderEventBoardSlider()}
    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-bottom:20px">
      <div class="card stat-card" style="cursor:pointer" onclick="navigateTo('student-class-schedule')">
        ${SVGI.book()}
        <div><div class="stat-value" style="font-size:16px">${mySchedule.length}</div><div class="stat-label">Classes This Term</div></div>
      </div>
      <div class="card stat-card" style="cursor:pointer" onclick="navigateTo('student-class-schedule')">
        ${SVGI.calendar()}
        <div><div class="stat-value" style="font-size:16px">${todayClasses.length}</div><div class="stat-label">Classes for Today</div></div>
      </div>
      <div class="card stat-card" style="cursor:pointer" onclick="navigateTo('student-exam-schedule')">
        ${SVGI.clipboard()}
        <div><div class="stat-value" style="font-size:16px">${todayExams.length}</div><div class="stat-label">Exams for Today</div></div>
      </div>
    </div>
    ${classesTodayCard}
    ${examsTodayCard}
    ${weeklyCalendar}`;
  },

  /* ---- STUDENT PORTAL: CLASS SCHEDULE ---- */
  'student-class-schedule': () => {
    const u = STATE.currentUser;
    const studentDept = u?.dept||'';
    const section = studentDept.includes('||') ? studentDept.split('||')[1] : '';
    const courseName = studentDept.includes('||') ? studentDept.split('||')[0] : '';
    const activeAYTerm = (DATA.activeAY||'2025-2026') + ' ' + (DATA.activeTerm||'2nd Semester');
    if(!STATE._studentClassAYTerm) STATE._studentClassAYTerm = activeAYTerm;
    const selectedAYTerm = STATE._studentClassAYTerm;
    const isCurrentTerm = selectedAYTerm === activeAYTerm;

    // Build AY+Term combos (matching faculty portal pattern)
    const archived = DATA.archivedAcademicYears||[];
    const years = (DATA.academicYears||[]).filter(ay=>!archived.includes(ay)).slice().reverse();
    const terms = (DATA.academicTerms||['1st Semester','2nd Semester']).slice().reverse();
    const allCombos = [];
    years.forEach(ay=>terms.forEach(t=>allCombos.push(ay+' '+t)));
    const ayTermOpts = allCombos.map(c=>`<option value="${c}" ${c===selectedAYTerm?'selected':''}>${c}</option>`).join('');

    const isShs = DATA.shsStrands.some(s => section.startsWith(s.id+'-'));
    const schedSrc = isShs ? DATA.shsSchedule : DATA.collegeSchedule;
    const mySchedule = schedSrc.filter(s => s.section === section && (s.ayTerm||activeAYTerm)===selectedAYTerm);
    const published = isSectionPublished(isShs?'shs':'college', section, null, selectedAYTerm);

    const scheduleHtml = (!published && isCurrentTerm) ? `
      <div class="card"><div class="card-body" style="text-align:center;padding:60px 20px">
        <div style="font-size:56px;margin-bottom:16px">📋</div>
        <div style="font-size:18px;font-weight:700;margin-bottom:8px">Schedule Not Yet Available</div>
        <div style="font-size:13px;color:var(--gray-400)">Your schedule will appear here once it has been published by the Academic Head.</div>
      </div></div>` :
      mySchedule.length === 0 ? `
      <div class="card"><div class="card-body" style="text-align:center;padding:60px 20px">
        <div style="font-size:56px;margin-bottom:16px">📭</div>
        <div style="font-size:18px;font-weight:700;margin-bottom:8px">No Classes Found</div>
        <div style="font-size:13px;color:var(--gray-400)">No class schedule entries for section ${section} in this term.</div>
      </div></div>` :
      `<div class="card">
        <div class="card-header">
          <h3>Weekly Class Schedule – ${section}</h3>
          <div style="display:flex;gap:8px">
            <button class="btn btn-sm btn-outline" style="border-color:var(--red);color:var(--red);display:inline-flex;align-items:center;gap:5px" onclick="studentExportClassSchedule()">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="9" y1="13" x2="15" y2="13"/><line x1="9" y1="17" x2="15" y2="17"/></svg> Download PDF
            </button>
          </div>
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Subject</th><th>Day</th><th>Time</th><th>Room</th><th>Instructor</th></tr></thead>
            <tbody>
              ${mySchedule.map(s=>`<tr>
                <td><strong>${s.subject}</strong></td>
                <td>${s.day}</td>
                <td>${s.start} – ${s.end}</td>
                <td>${s.room}</td>
                <td>${s.faculty}</td>
              </tr>`).join('')}
            </tbody>
          </table>
        </div>
      </div>`;

    return `
    <div class="page-title">Class Scheduling</div>
    <div class="page-sub">${section} — ${courseName}</div>
    <div style="display:flex;align-items:center;gap:10px;margin-bottom:16px">
      <label style="font-size:13px;font-weight:600;color:var(--gray-600);white-space:nowrap">Academic Year & Term:</label>
      <select onchange="STATE._studentClassAYTerm=this.value;renderPage('student-class-schedule')" style="padding:8px 12px;border:1.5px solid var(--gray-300);border-radius:8px;font-size:13px;font-weight:600;background:#fff;cursor:pointer">
        ${ayTermOpts}
      </select>
    </div>
    ${scheduleHtml}`;
  },

  /* ---- STUDENT PORTAL: EXAM SCHEDULE ---- */
  'student-exam-schedule': () => {
    const u = STATE.currentUser;
    const studentDept = u?.dept||'';
    const section = studentDept.includes('||') ? studentDept.split('||')[1] : '';
    const courseName = studentDept.includes('||') ? studentDept.split('||')[0] : '';
    const activeAYTerm = (DATA.activeAY||'2025-2026') + ' ' + (DATA.activeTerm||'2nd Semester');
    if(!STATE._studentExamAYTerm) STATE._studentExamAYTerm = activeAYTerm;
    const selectedAYTerm = STATE._studentExamAYTerm;
    const isCurrentTerm = selectedAYTerm === activeAYTerm;

    // Build AY+Term combos (matching faculty portal pattern)
    const archived = DATA.archivedAcademicYears||[];
    const years = (DATA.academicYears||[]).filter(ay=>!archived.includes(ay)).slice().reverse();
    const terms = (DATA.academicTerms||['1st Semester','2nd Semester']).slice().reverse();
    const allCombos = [];
    years.forEach(ay=>terms.forEach(t=>allCombos.push(ay+' '+t)));
    const ayTermOpts = allCombos.map(c=>`<option value="${c}" ${c===selectedAYTerm?'selected':''}>${c}</option>`).join('');

    const isShs = DATA.shsStrands.some(s => section.startsWith(s.id+'-'));
    const examSrc = isShs ? DATA.examSchedule.shs : DATA.examSchedule.college;
    const myExams = examSrc.filter(e => e.section === section && (e.ayTerm||activeAYTerm)===selectedAYTerm);
    const published = isSectionPublished(isShs?'shs':'college', section, null, selectedAYTerm);

    // Grading period options
    const gradingOpts = isShs
      ? ['Midterm','Finals']
      : ['Prelim','Midterm','Pre-Finals','Finals'];

    const currentGrading = STATE._studentExamGrading || gradingOpts[0];
    STATE._studentExamGrading = currentGrading;

    const filteredExams = myExams.filter(e => e.gradingPeriod === currentGrading);
    const writtenExams = filteredExams.filter(e => e.examType==='Written' || !e.examType);
    const practicalExams = filteredExams.filter(e => e.examType==='Practical');

    const buildExamTable = (label, rows, headerColor) => {
      if(!rows.length) return `<div style="padding:14px 0;color:var(--gray-400);font-size:13px;font-style:italic">(No ${label} entries for this period)</div>`;
      return `
        <div style="margin-bottom:4px;font-size:12px;font-weight:700;color:#fff;background:${headerColor};padding:8px 14px;border-radius:6px 6px 0 0;letter-spacing:.05em;text-transform:uppercase">${label}</div>
        <div class="table-wrap" style="margin-bottom:20px;border-radius:0 0 8px 8px;border:1.5px solid var(--gray-200)">
          <table>
            <thead><tr><th>Subject</th><th>Date</th><th>Time</th><th>Room</th><th>Instructor</th><th>Proctor</th></tr></thead>
            <tbody>
              ${rows.map(e=>`<tr>
                <td><strong>${e.subject}</strong></td>
                <td>${e.date}</td>
                <td>${e.time}</td>
                <td>${e.room}</td>
                <td>${e.instructor||e.proctor||'—'}</td>
                <td>${e.proctor||'—'}</td>
              </tr>`).join('')}
            </tbody>
          </table>
        </div>`;
    };

    const examContent = (!published && isCurrentTerm) ? `
      <div class="card"><div class="card-body" style="text-align:center;padding:60px 20px">
        <div style="font-size:56px;margin-bottom:16px">📋</div>
        <div style="font-size:18px;font-weight:700;margin-bottom:8px">Exam Schedule Not Yet Available</div>
        <div style="font-size:13px;color:var(--gray-400)">Your exam schedule will appear here once published.</div>
      </div></div>` : `
      <div class="card">
        <div class="card-header" style="justify-content:space-between;flex-wrap:wrap;gap:10px">
          <h3>${currentGrading} Examination Schedule – ${section}</h3>
          <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
            <button class="btn btn-sm btn-outline" style="border-color:var(--red);color:var(--red);display:inline-flex;align-items:center;gap:5px" onclick="studentExportExamSchedule()">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="9" y1="13" x2="15" y2="13"/><line x1="9" y1="17" x2="15" y2="17"/></svg> Download PDF
            </button>
          </div>
        </div>
        <div class="card-body" style="padding-top:8px">
          ${buildExamTable('Written Exams', writtenExams, '#1e3a8a')}
          ${buildExamTable('Practical Exams', practicalExams, '#374151')}
        </div>
      </div>`;

    return `
    <div class="page-title">Exam Scheduling</div>
    <div class="page-sub">${section} — ${courseName}</div>
    <div style="display:flex;align-items:center;gap:10px;margin-bottom:16px;flex-wrap:wrap">
      <label style="font-size:13px;font-weight:600;color:var(--gray-600);white-space:nowrap">Academic Year & Term:</label>
      <select onchange="STATE._studentExamAYTerm=this.value;STATE._studentExamGrading=null;renderPage('student-exam-schedule')" style="padding:8px 12px;border:1.5px solid var(--gray-300);border-radius:8px;font-size:13px;font-weight:600;background:#fff;cursor:pointer">
        ${ayTermOpts}
      </select>
      <div style="width:1px;height:24px;background:var(--gray-200)"></div>
      <label style="font-size:13px;font-weight:600;color:var(--gray-600);white-space:nowrap">Grading Period:</label>
      <select onchange="STATE._studentExamGrading=this.value;renderPage('student-exam-schedule')" style="padding:8px 12px;border:1.5px solid var(--gray-300);border-radius:8px;font-size:13px;font-weight:600;background:#fff;cursor:pointer">
        ${gradingOpts.map(g=>`<option value="${g}" ${g===currentGrading?'selected':''}>${g}</option>`).join('')}
      </select>
    </div>
    ${examContent}`;
  },

  /* ---- STUDENT PORTAL: MY PROFILE ---- */
  'student-profile': () => {
    const u = STATE.currentUser;
    const studentDept = u?.dept||'';
    const section = studentDept.includes('||') ? studentDept.split('||')[1] : '—';
    const courseName = studentDept.includes('||') ? studentDept.split('||')[0] : '—';
    const pd = u?.profileData || {};
    const photo = pd.photo;
    const initials = (u?.name||'S').split(' ').map(w=>w[0]).join('').substring(0,2).toUpperCase();

    return `
    <div class="page-title">My Profile</div>
    <div class="page-sub">View and update your personal information</div>
    <div class="card" style="max-width:640px">
      <div class="card-body" style="padding:28px">
        <!-- Avatar + name row -->
        <div style="display:flex;align-items:center;gap:20px;margin-bottom:28px">
          <div style="position:relative">
            <div style="width:76px;height:76px;border-radius:50%;background:var(--blue);color:#fff;display:flex;align-items:center;justify-content:center;font-size:24px;font-weight:700;overflow:hidden;flex-shrink:0">
              ${photo ? `<img src="${photo}" style="width:100%;height:100%;object-fit:cover"/>` : initials}
            </div>
            <label title="Change photo" style="position:absolute;bottom:0;right:0;width:24px;height:24px;background:var(--blue);border-radius:50%;display:flex;align-items:center;justify-content:center;cursor:pointer;border:2px solid #fff">
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>
              <input type="file" accept="image/*" style="display:none" onchange="handleProfilePhotoChange(event)"/>
            </label>
          </div>
          <div>
            <div style="font-size:18px;font-weight:800;color:var(--gray-900)">${u?.name||'—'}</div>
            <div style="font-size:13px;color:var(--gray-500);margin-top:2px">${u?.email||'—'}</div>
            <span class="badge badge-blue" style="margin-top:6px">Student</span>
          </div>
        </div>

        <!-- Read-only view -->
        <div id="prof-view-mode">
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-bottom:16px">
            <div>
              <div style="font-size:11px;font-weight:700;color:var(--gray-500);text-transform:uppercase;letter-spacing:.05em;margin-bottom:4px">Course / Strand</div>
              <div style="font-size:14px;font-weight:600;color:var(--gray-800)">${courseName}</div>
            </div>
            <div>
              <div style="font-size:11px;font-weight:700;color:var(--gray-500);text-transform:uppercase;letter-spacing:.05em;margin-bottom:4px">Section</div>
              <div style="font-size:14px;font-weight:600;color:var(--gray-800)">${section}</div>
            </div>
            <div>
              <div style="font-size:11px;font-weight:700;color:var(--gray-500);text-transform:uppercase;letter-spacing:.05em;margin-bottom:4px">Student ID</div>
              <div style="font-size:14px;color:var(--gray-700)">${pd.studentId||'—'}</div>
            </div>
            <div>
              <div style="font-size:11px;font-weight:700;color:var(--gray-500);text-transform:uppercase;letter-spacing:.05em;margin-bottom:4px">Phone</div>
              <div style="font-size:14px;color:var(--gray-700)">${pd.phone||'—'}</div>
            </div>
            <div>
              <div style="font-size:11px;font-weight:700;color:var(--gray-500);text-transform:uppercase;letter-spacing:.05em;margin-bottom:4px">Birthday</div>
              <div style="font-size:14px;color:var(--gray-700)">${pd.birthday||'—'}</div>
            </div>
            <div>
              <div style="font-size:11px;font-weight:700;color:var(--gray-500);text-transform:uppercase;letter-spacing:.05em;margin-bottom:4px">School</div>
              <div style="font-size:14px;color:var(--gray-700)">${pd.school||'STI College Naga'}</div>
            </div>
            <div style="grid-column:span 2">
              <div style="font-size:11px;font-weight:700;color:var(--gray-500);text-transform:uppercase;letter-spacing:.05em;margin-bottom:4px">Address</div>
              <div style="font-size:14px;color:var(--gray-700)">${pd.address||'—'}</div>
            </div>
          </div>
          <button id="prof-edit-btn" class="btn btn-primary" onclick="toggleProfileEdit(true)">✏️ Edit Profile</button>
        </div>

        <!-- Edit mode -->
        <div id="prof-edit-mode" style="display:none">
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-bottom:16px">
            <div>
              <label style="display:block;font-size:11px;font-weight:700;color:var(--gray-500);text-transform:uppercase;letter-spacing:.05em;margin-bottom:6px">Student ID</label>
              <input type="text" id="prof-student-id" value="${pd.studentId||''}" placeholder="e.g. STI-2024-0001" style="width:100%;padding:10px 14px;border:1.5px solid var(--gray-200);border-radius:8px;font-size:14px;box-sizing:border-box"/>
            </div>
            <div>
              <label style="display:block;font-size:11px;font-weight:700;color:var(--gray-500);text-transform:uppercase;letter-spacing:.05em;margin-bottom:6px">Phone</label>
              <input type="text" id="prof-phone" value="${pd.phone||''}" placeholder="+63 9XX XXX XXXX" style="width:100%;padding:10px 14px;border:1.5px solid var(--gray-200);border-radius:8px;font-size:14px;box-sizing:border-box"/>
            </div>
            <div>
              <label style="display:block;font-size:11px;font-weight:700;color:var(--gray-500);text-transform:uppercase;letter-spacing:.05em;margin-bottom:6px">Birthday</label>
              <input type="date" id="prof-bday" value="${pd.birthday||''}" style="width:100%;padding:10px 14px;border:1.5px solid var(--gray-200);border-radius:8px;font-size:14px;box-sizing:border-box"/>
            </div>
            <div>
              <label style="display:block;font-size:11px;font-weight:700;color:var(--gray-500);text-transform:uppercase;letter-spacing:.05em;margin-bottom:6px">School</label>
              <input type="text" id="prof-school" value="${pd.school||'STI College Naga'}" style="width:100%;padding:10px 14px;border:1.5px solid var(--gray-200);border-radius:8px;font-size:14px;box-sizing:border-box"/>
            </div>
            <div style="grid-column:span 2">
              <label style="display:block;font-size:11px;font-weight:700;color:var(--gray-500);text-transform:uppercase;letter-spacing:.05em;margin-bottom:6px">Address</label>
              <input type="text" id="prof-address" value="${pd.address||''}" placeholder="e.g. Brgy. San Francisco, Naga City" style="width:100%;padding:10px 14px;border:1.5px solid var(--gray-200);border-radius:8px;font-size:14px;box-sizing:border-box"/>
            </div>
          </div>
          <div style="display:flex;gap:10px">
            <button class="btn btn-primary" onclick="saveProfileData()">Save Changes</button>
            <button class="btn btn-secondary" onclick="toggleProfileEdit(false)">Cancel</button>
          </div>
        </div>
      </div>
    </div>`;
  },

  /* ---- EVENT BOARD (Admin only) ---- */
  'event-board': () => {
    if(STATE.currentRole !== 'admin'){ return `<div class="page-title">Access Denied</div>`; }
    const events = (DATA.eventBoard||[]).slice().reverse();
    return `
    <div style="margin-bottom:14px">
      <button onclick="navigateTo('dashboard')" style="display:inline-flex;align-items:center;gap:6px;background:none;border:1.5px solid var(--gray-300);border-radius:8px;padding:6px 14px;font-size:13px;font-weight:600;color:var(--gray-600);cursor:pointer;transition:all .15s" onmouseover="this.style.background='var(--gray-100)'" onmouseout="this.style.background='none'">
        ← Back to Dashboard
      </button>
    </div>
    <div class="page-title" style="margin-bottom:2px">Event Board</div>
    <div class="page-sub" style="margin-bottom:20px">Post event posters and announcements — visible to all users on their dashboard.</div>

    <div class="card" style="margin-bottom:20px">
      <div class="card-header"><h3>Post New Event</h3><span style="font-size:12px;color:var(--gray-400);font-weight:500">${(DATA.eventBoard||[]).length}/2 events posted</span></div>
      <div class="card-body">
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-bottom:14px">
          <div>
            <label style="display:block;font-size:11px;font-weight:700;color:var(--gray-500);text-transform:uppercase;letter-spacing:.05em;margin-bottom:6px">Event Title <span style="color:#dc2626">*</span></label>
            <input type="text" id="eb-title" placeholder="e.g. Foundation Week 2025" style="width:100%;padding:10px 14px;border:1.5px solid var(--gray-200);border-radius:8px;font-size:14px;box-sizing:border-box"/>
          </div>
          <div>
            <label style="display:block;font-size:11px;font-weight:700;color:var(--gray-500);text-transform:uppercase;letter-spacing:.05em;margin-bottom:6px">Short Description</label>
            <input type="text" id="eb-desc" placeholder="e.g. Join us on Nov 15 at the gymnasium!" style="width:100%;padding:10px 14px;border:1.5px solid var(--gray-200);border-radius:8px;font-size:14px;box-sizing:border-box"/>
          </div>
        </div>
        <div style="margin-bottom:16px">
          <label style="display:block;font-size:11px;font-weight:700;color:var(--gray-500);text-transform:uppercase;letter-spacing:.05em;margin-bottom:6px">Event Poster / Image</label>
          <label id="eb-drop-zone" style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;border:2px dashed var(--gray-300);border-radius:10px;padding:32px;cursor:pointer;background:var(--gray-50);transition:border-color .2s" ondragover="event.preventDefault();this.style.borderColor='var(--blue)'" ondragleave="this.style.borderColor='var(--gray-300)'" ondrop="ebHandleDrop(event)">
            <div id="eb-preview-wrap" style="display:none;width:100%;text-align:center">
              <img id="eb-preview" style="max-height:200px;border-radius:8px;object-fit:contain"/>
              <div style="margin-top:8px;font-size:12px;color:var(--gray-400)">Click or drag to replace</div>
            </div>
            <div id="eb-placeholder" style="text-align:center">
              <div style="font-size:32px;margin-bottom:6px">🖼️</div>
              <div style="font-size:13px;font-weight:600;color:var(--gray-600)">Click to upload or drag & drop</div>
              <div style="font-size:11px;color:var(--gray-400);margin-top:4px">PNG, JPG, GIF up to 5MB</div>
            </div>
            <input type="file" id="eb-file" accept="image/*" style="display:none" onchange="ebHandleFile(event)"/>
          </label>
        </div>
        <button class="btn btn-primary" onclick="ebPostEvent()">Post to Event Board</button>
      </div>
    </div>

    <div class="card">
      <div class="card-header" style="justify-content:space-between">
        <h3>Posted Events (${events.length})</h3>
        ${events.length ? `<button class="btn btn-sm btn-outline" style="border-color:var(--red);color:var(--red)" onclick="confirmAction('Clear All Events','Remove all posted events? This cannot be undone.',()=>{DATA.eventBoard=[];saveDB();renderPage('event-board');},{danger:true,confirmLabel:'Clear All'})">Clear All</button>` : ''}
      </div>
      <div class="card-body">
        ${events.length === 0
          ? `<div style="text-align:center;padding:48px 0;color:var(--gray-400);font-size:14px">No events posted yet. Use the form above to add one!</div>`
          : `<div style="display:grid;grid-template-columns:repeat(2,1fr);gap:20px">
              ${events.map(ev => `
                <div style="border:1.5px solid var(--gray-200);border-radius:12px;overflow:hidden;background:#fff;position:relative;box-shadow:0 2px 8px rgba(0,0,0,.06)">
                  ${ev.imageData ? `<img src="${ev.imageData}" style="width:100%;height:280px;object-fit:cover"/>` : `<div style="height:200px;background:var(--blue-light);display:flex;align-items:center;justify-content:center;font-size:48px">📢</div>`}
                  <div style="padding:16px">
                    <div style="font-weight:700;font-size:16px;color:var(--gray-800);margin-bottom:6px">${ev.title}</div>
                    ${ev.description ? `<div style="font-size:13px;color:var(--gray-500);margin-bottom:8px">${ev.description}</div>` : ''}
                    <div style="font-size:12px;color:var(--gray-400);margin-bottom:12px">Posted ${ev.postedAt}</div>
                    <div style="display:flex;gap:8px;align-items:center">
                      <button class="btn btn-sm" style="background:var(--blue,#2563eb);color:#fff;border:none;border-radius:6px;padding:6px 16px;cursor:pointer;font-size:13px;font-weight:600" onclick="ebEditEvent('${ev.id}')">Edit</button>
                      <button class="btn btn-sm" style="background:var(--red,#dc2626);color:#fff;border:none;border-radius:6px;padding:6px 16px;cursor:pointer;font-size:13px;font-weight:600" onclick="ebDeleteEvent('${ev.id}')">Delete</button>
                    </div>
                  </div>
                </div>`).join('')}
            </div>`}
      </div>
    </div>`;
  },

  /* ---- PROFILE ---- */

  /* ================================================================
     DEPARTMENT HEAD PORTAL
     ================================================================ */

  'dh-dashboard': () => {
    const u = STATE.currentUser;
    const dhName = u?.name || '';
    const f = DATA.faculty.find(x=>x.name===dhName) || {units:0, max:30, name:dhName, status:'Normal'};
    const ayTerm = STATE.shsAYTerm || '2025-2026 2nd Semester';

    // Collect all class schedules assigned to this dept head across SHS and College
    const shsRows     = DATA.shsSchedule.filter(s=>s.faculty===dhName && (s.ayTerm||'2025-2026 2nd Semester')===ayTerm);
    const collegeRows = DATA.collegeSchedule.filter(s=>s.faculty===dhName && (s.ayTerm||'2025-2026 2nd Semester')===ayTerm);
    const allRows     = [...shsRows, ...collegeRows];

    // Collect exam schedule (as proctor or instructor)
    const shsExams     = (DATA.examSchedule?.shs||[]).filter(e=>(e.proctor===dhName||e.instructor===dhName) && (e.ayTerm||'2025-2026 2nd Semester')===ayTerm);
    const collegeExams = (DATA.examSchedule?.college||[]).filter(e=>(e.proctor===dhName||e.instructor===dhName) && (e.ayTerm||'2025-2026 2nd Semester')===ayTerm);
    const allExams     = [...shsExams, ...collegeExams];

    // ── Teaching load calculations ──
    function timeTo24(t){
      if(!t) return 0;
      const m = t.match(/(\d+):(\d+)\s*(AM|PM)/i);
      if(!m) return 0;
      let h=parseInt(m[1]), mn=parseInt(m[2]);
      if(m[3].toUpperCase()==='PM' && h!==12) h+=12;
      if(m[3].toUpperCase()==='AM' && h===12) h=0;
      return h*60+mn;
    }
    function getDurationHrs(s){ return Math.max(0,(timeTo24(s.end)-timeTo24(s.start))/60); }

    const DAY_LABELS = {M:'Monday',T:'Tuesday',W:'Wednesday',TH:'Thursday',F:'Friday',S:'Saturday'};
    const DAY_ORDER  = ['M','T','W','TH','F','S'];

    // Hours per day
    const hoursPerDay = {};
    DAY_ORDER.forEach(d=>{ hoursPerDay[d]=0; });
    allRows.forEach(s=>{
      const days = parseDays(s.day);
      const hrs  = getDurationHrs(s);
      days.forEach(d=>{ if(hoursPerDay[d]!==undefined) hoursPerDay[d]+=hrs; });
    });
    const totalWeeklyHrs = Object.values(hoursPerDay).reduce((a,b)=>a+b,0);
    const isOverload = (f.units||0) > (f.max||30);

    // Today's classes
    const dayMap = {0:'SUN',1:'M',2:'T',3:'W',4:'TH',5:'F',6:'S'};
    const todayCode = dayMap[new Date().getDay()];
    const todayClasses = allRows.filter(s=>parseDays(s.day).includes(todayCode));
    const proctorDuties = allExams.length;

    // Today's proctoring duties
    const todayNow = new Date();
    const todayProctoring = allExams.filter(e => {
      if(!e.date) return false;
      const d = new Date(e.date);
      return d.getFullYear()===todayNow.getFullYear() && d.getMonth()===todayNow.getMonth() && d.getDate()===todayNow.getDate();
    });

    // Formatted date
    const facDayNames = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
    const facDayCodeNames2 = {M:'Monday',T:'Tuesday',W:'Wednesday',TH:'Thursday',F:'Friday',S:'Saturday',SUN:'Sunday'};
    const facMonthNames = ['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC'];
    const facTodayLabel = `${(facDayCodeNames2[todayCode]||facDayNames[todayNow.getDay()]).toUpperCase()} | ${facMonthNames[todayNow.getMonth()]} ${String(todayNow.getDate()).padStart(2,'0')}, ${todayNow.getFullYear()}`;
    const facEncodedDate = `ENCODED ON ${String(todayNow.getDate()).padStart(2,'0')} ${facMonthNames[todayNow.getMonth()]}, ${todayNow.getFullYear()}`;

    return `
    <div class="page-title">Dashboard</div>
    <div class="page-sub">Welcome, ${dhName||'Department Head'}</div>
    ${renderEventBoardSlider()}

    <!-- Stats -->
    <div class="stats-grid" style="grid-template-columns:repeat(4,1fr);margin-bottom:16px">
      <div class="card stat-card">${SVGI.units()} <div><div class="stat-value">${f.units||0}</div><div class="stat-label">Current Units</div></div></div>
      <div class="card stat-card">${SVGI.classToday()} <div><div class="stat-value">${todayClasses.length}</div><div class="stat-label">Classes Today</div></div></div>
      <div class="card stat-card">${SVGI.proctor()} <div><div class="stat-value">${proctorDuties}</div><div class="stat-label">Exam Duties</div></div></div>
      <div class="card stat-card">${isOverload?SVGI.alert():SVGI.checkCircle()} <div><div class="stat-value" style="color:${isOverload?'var(--red)':'inherit'}">${totalWeeklyHrs.toFixed(1)}h</div><div class="stat-label">Weekly Hours</div></div></div>
    </div>

    ${isOverload ? `<div class="warn-box" style="border-color:#dc2626;background:#fef2f2;color:#dc2626;margin-bottom:16px">⚠ <strong>Overload Warning:</strong> Your current load of ${f.units} units exceeds the maximum of ${f.max||30} units.</div>` : ''}

    <!-- Classes for Today -->
    <div class="card" style="margin-bottom:16px;overflow:hidden">
      <div style="background:#fff;padding:14px 20px 10px;border-bottom:2px solid var(--yellow,#f59e0b);display:flex;align-items:flex-start;justify-content:space-between">
        <div>
          <div style="font-size:15px;font-weight:800;color:var(--gray-800)">Classes for Today &nbsp;|&nbsp; ${facTodayLabel}</div>
          <div style="font-size:10px;font-weight:700;color:var(--gray-400);text-transform:uppercase;letter-spacing:.06em;margin-top:3px">${facEncodedDate}</div>
        </div>
        <button class="btn btn-sm btn-outline" onclick="navigateTo('dh-schedule')" style="font-size:11px;font-weight:700;letter-spacing:.05em;margin-top:2px">VIEW ALL</button>
      </div>
      <div class="table-wrap">
        <table>
          <thead><tr>
            <th style="font-size:10px;letter-spacing:.08em">SUBJECT</th>
            <th style="font-size:10px;letter-spacing:.08em">TIME</th>
            <th style="font-size:10px;letter-spacing:.08em">ROOM</th>
            <th style="font-size:10px;letter-spacing:.08em">SECTION</th>
          </tr></thead>
          <tbody>
            ${todayClasses.length===0
              ? `<tr><td colspan="4" style="font-weight:700;font-size:12px;padding:14px 16px;color:var(--gray-600)">YOUR SCHEDULE IS FREE TODAY.</td></tr>`
              : todayClasses.map(s=>`<tr>
                  <td><strong>${s.subject}</strong></td>
                  <td style="white-space:nowrap">${s.start} – ${s.end}</td>
                  <td>${s.room}</td>
                  <td>${s.section}</td>
                </tr>`).join('')}
          </tbody>
        </table>
      </div>
    </div>

    <!-- Proctoring for Today -->
    <div class="card" style="margin-bottom:16px;overflow:hidden">
      <div style="background:#fff;padding:14px 20px 10px;border-bottom:2px solid #dc2626;display:flex;align-items:flex-start;justify-content:space-between">
        <div>
          <div style="font-size:15px;font-weight:800;color:var(--gray-800)">Proctoring for Today &nbsp;|&nbsp; ${facTodayLabel}</div>
          <div style="font-size:10px;font-weight:700;color:var(--gray-400);text-transform:uppercase;letter-spacing:.06em;margin-top:3px">${facEncodedDate}</div>
        </div>
        <button class="btn btn-sm btn-outline" onclick="navigateTo('dh-exam')" style="font-size:11px;font-weight:700;letter-spacing:.05em;margin-top:2px;border-color:#dc2626;color:#dc2626">VIEW ALL</button>
      </div>
      <div class="table-wrap">
        <table>
          <thead><tr>
            <th style="font-size:10px;letter-spacing:.08em">SUBJECT</th>
            <th style="font-size:10px;letter-spacing:.08em">TIME</th>
            <th style="font-size:10px;letter-spacing:.08em">ROOM</th>
            <th style="font-size:10px;letter-spacing:.08em">SECTION</th>
            <th style="font-size:10px;letter-spacing:.08em">ROLE</th>
          </tr></thead>
          <tbody>
            ${todayProctoring.length===0
              ? `<tr><td colspan="5" style="font-weight:700;font-size:12px;padding:14px 16px;color:var(--gray-600)">NO PROCTORING DUTIES TODAY.</td></tr>`
              : todayProctoring.map(e=>`<tr>
                  <td><strong>${e.subject}</strong></td>
                  <td style="white-space:nowrap">${e.time||'—'}</td>
                  <td>${e.room||'—'}</td>
                  <td>${e.section||'—'}</td>
                  <td><span class="badge ${e.proctor===dhName?'badge-yellow':'badge-blue'}" style="font-size:10px">${e.proctor===dhName?'Proctor':'Instructor'}</span></td>
                </tr>`).join('')}
          </tbody>
        </table>
      </div>
    </div>

    <!-- Weekly Calendar View -->
    <div class="card" style="margin-bottom:16px">
      <div class="card-header" style="justify-content:space-between">
        <h3>Weekly Schedule</h3>
        <div style="display:flex;gap:12px;align-items:center">
          <span style="display:flex;align-items:center;gap:5px;font-size:11px;font-weight:600;color:var(--blue)"><span style="width:10px;height:10px;border-radius:3px;background:var(--blue);display:inline-block"></span>SHS</span>
          <span style="display:flex;align-items:center;gap:5px;font-size:11px;font-weight:600;color:#16a34a"><span style="width:10px;height:10px;border-radius:3px;background:#16a34a;display:inline-block"></span>College</span>
        </div>
      </div>
      ${(()=>{
        if(!allRows.length) return '<div style="text-align:center;padding:48px 20px;color:var(--gray-400);font-size:13px">No classes scheduled for this term.</div>';
        // Auto-fit time range to actual class times ± 30 min buffer
        const allStarts = allRows.map(s=>timeTo24(s.start)).filter(v=>v>0);
        const allEnds   = allRows.map(s=>timeTo24(s.end)).filter(v=>v>0);
        const minT = allStarts.length ? Math.min(...allStarts) : 7*60;
        const maxT = allEnds.length   ? Math.max(...allEnds)   : 21*60;
        const SLOT_START = Math.max(6*60, Math.floor((minT-30)/60)*60);
        const SLOT_END   = Math.min(22*60, Math.ceil((maxT+30)/60)*60);
        const TOTAL_MINS = SLOT_END-SLOT_START;
        const PX_PER_MIN = 0.7, COL_W = 110, TIME_W = 50;
        const fmtTime = m => { const h=Math.floor(m/60),mn=m%60,ampm=h>=12?'PM':'AM'; return (h>12?h-12:h||12)+':'+(mn.toString().padStart(2,'0'))+' '+ampm; };
        const hours = []; for(let m=SLOT_START;m<=SLOT_END;m+=60) hours.push(m);
        const timeCol = '<div style="width:'+TIME_W+'px;flex-shrink:0;position:relative;height:'+(TOTAL_MINS*PX_PER_MIN)+'px">'+hours.map(m=>'<div style="position:absolute;top:'+((m-SLOT_START)*PX_PER_MIN)+'px;right:6px;font-size:9px;font-weight:600;color:var(--gray-400);line-height:1;transform:translateY(-50%)">'+fmtTime(m)+'</div>').join('')+'</div>';
        const dayCols = DAY_ORDER.map(day=>{
          const dayClasses=allRows.filter(s=>parseDays(s.day).includes(day));
          const blocks=dayClasses.map(s=>{
            const startM=timeTo24(s.start),endM=timeTo24(s.end);
            const top=Math.max(0,(startM-SLOT_START))*PX_PER_MIN;
            const height=Math.max(18,(endM-startM))*PX_PER_MIN;
            const isShs=DATA.shsSchedule.includes(s);
            const bg=isShs?'#eff6ff':'#f0fdf4',border=isShs?'#2563eb':'#16a34a',color=isShs?'#1e40af':'#15803d';
            return '<div style="position:absolute;left:2px;right:2px;top:'+top+'px;height:'+height+'px;background:'+bg+';border-left:3px solid '+border+';border-radius:0 4px 4px 0;padding:2px 4px;overflow:hidden;z-index:1" title="'+(s.subject||'')+' | '+s.start+'\u2013'+s.end+' | '+s.room+' | '+s.section+'">'
              +'<div style="font-size:9px;font-weight:700;color:'+color+';line-height:1.3;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">'+(s.subject||'\u2014')+'</div>'
              +(height>26?'<div style="font-size:8.5px;color:'+color+';opacity:.75;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">'+s.room+' \u00b7 '+s.section+'</div>':'')
              +(height>40?'<div style="font-size:8px;color:'+color+';opacity:.65">'+s.start+'\u2013'+s.end+'</div>':'')
              +'</div>';
          }).join('');
          return '<div style="flex:1;min-width:'+COL_W+'px;position:relative;height:'+(TOTAL_MINS*PX_PER_MIN)+'px;border-left:1px solid var(--gray-100)">'+hours.map(m=>'<div style="position:absolute;top:'+((m-SLOT_START)*PX_PER_MIN)+'px;left:0;right:0;border-top:1px solid var(--gray-100)"></div>').join('')+blocks+'</div>';
        }).join('');
        const todayDayCode=dayMap[new Date().getDay()];
        const dayHeaders=DAY_ORDER.map(d=>{
          const isToday=d===todayDayCode;
          return '<div style="flex:1;min-width:'+COL_W+'px;text-align:center;padding:6px 4px 5px;font-size:10px;font-weight:700;letter-spacing:.04em;color:'+(isToday?'#2563eb':'var(--gray-500)')+';border-left:1px solid var(--gray-100);'+(isToday?'background:var(--blue-light);':'')+'">'+(DAY_LABELS[d].substring(0,3).toUpperCase())+(isToday?' <span style="font-size:9px">\u25cf</span>':'')+'</div>';
        }).join('');
        const totalW=TIME_W+COL_W*6;
        return '<div style="overflow-x:auto"><div style="display:flex;min-width:'+totalW+'px"><div style="width:'+TIME_W+'px;flex-shrink:0"></div>'+dayHeaders+'</div><div style="display:flex;min-width:'+totalW+'px">'+timeCol+dayCols+'</div></div>';
      })()}
    </div>

    <!-- Teaching Load -->
    <div class="card" style="margin-bottom:16px">
      <div class="card-header" style="justify-content:space-between">
        <h3>Teaching Load</h3>
        <span class="badge ${isOverload?'badge-red':f.units>=(f.max||30)*0.9?'badge-yellow':'badge-green'}">${isOverload?'Overload':f.status||'Normal'}</span>
      </div>
      <div style="padding:16px 20px;display:grid;grid-template-columns:1fr 1fr;gap:16px">
        <div>
          <div style="font-size:11px;font-weight:700;color:var(--gray-500);text-transform:uppercase;letter-spacing:.05em;margin-bottom:10px">Hours Per Day</div>
          ${DAY_ORDER.map(d=>{
            const hrs = hoursPerDay[d]||0;
            const pct = Math.min(100, (hrs/8)*100);
            return `<div style="margin-bottom:8px">
              <div style="display:flex;justify-content:space-between;font-size:12px;font-weight:600;margin-bottom:3px">
                <span>${DAY_LABELS[d]}</span><span style="color:${hrs>6?'var(--red)':hrs>4?'var(--yellow)':'var(--gray-600)'}">${hrs>0?hrs.toFixed(1)+'h':'—'}</span>
              </div>
              <div style="height:6px;background:var(--gray-100);border-radius:4px;overflow:hidden">
                <div style="height:100%;width:${pct}%;background:${hrs>6?'#dc2626':hrs>4?'#ca8a04':'#2563eb'};border-radius:4px;transition:width .3s"></div>
              </div>
            </div>`;
          }).join('')}
        </div>
        <div>
          <div style="font-size:11px;font-weight:700;color:var(--gray-500);text-transform:uppercase;letter-spacing:.05em;margin-bottom:10px">Load Summary</div>
          <div style="display:flex;flex-direction:column;gap:10px">
            <div style="background:var(--gray-50);border-radius:10px;padding:12px 16px;display:flex;justify-content:space-between;align-items:center">
              <span style="font-size:13px;color:var(--gray-600)">Total Units</span>
              <strong style="font-size:16px">${f.units||0} / ${f.max||30}</strong>
            </div>
            <div style="background:var(--gray-50);border-radius:10px;padding:12px 16px;display:flex;justify-content:space-between;align-items:center">
              <span style="font-size:13px;color:var(--gray-600)">Weekly Hours</span>
              <strong style="font-size:16px">${totalWeeklyHrs.toFixed(1)}h</strong>
            </div>
            <div style="background:var(--gray-50);border-radius:10px;padding:12px 16px;display:flex;justify-content:space-between;align-items:center">
              <span style="font-size:13px;color:var(--gray-600)">SHS Classes</span>
              <strong style="font-size:16px">${shsRows.length}</strong>
            </div>
            <div style="background:var(--gray-50);border-radius:10px;padding:12px 16px;display:flex;justify-content:space-between;align-items:center">
              <span style="font-size:13px;color:var(--gray-600)">College Classes</span>
              <strong style="font-size:16px">${collegeRows.length}</strong>
            </div>
          </div>
          <div style="margin-top:14px">
            <div style="display:flex;justify-content:space-between;font-size:11px;font-weight:600;color:var(--gray-500);margin-bottom:4px">
              <span>Load Utilization</span><span>${f.max||30 > 0 ? Math.round(((f.units||0)/(f.max||30))*100) : 0}%</span>
            </div>
            <div style="height:10px;background:var(--gray-100);border-radius:6px;overflow:hidden">
              <div style="height:100%;width:${Math.min(100,f.max>0?((f.units||0)/(f.max||30))*100:0)}%;background:${isOverload?'#dc2626':(f.units||0)>=(f.max||30)*0.9?'#ca8a04':'#2563eb'};border-radius:6px;transition:width .3s"></div>
            </div>
          </div>
        </div>
      </div>
    </div>`;
  },



  'dh-schedule': () => {
    const dhType = getDeptType();
    const isShs = dhType === 'shs';
    const ayTerm = isShs ? (STATE.shsAYTerm||'2025-2026 2nd Semester') : (STATE.collegeAYTerm||'2025-2026 2nd Semester');
    const deptLabel = isShs ? 'Senior High School' : 'Tertiary';

    if(!STATE.dhSchedSection) {
      STATE.dhSchedSection = isShs
        ? (DATA.shsStrands[0]?.id+'-'+DATA.shsStrands[0]?.sections[0]?.name||'')
        : (DATA.collegeCourses[0]?.id+'-'+DATA.collegeCourses[0]?.sections[0]?.name||'');
    }
    const section = STATE.dhSchedSection;
    const src = isShs ? DATA.shsSchedule : DATA.collegeSchedule;
    const isTermLocked = DATA.termLocked;
    const isSecLocked = isSectionLocked(dhType, section);
    const _dhSchedLockedByRole = getSectionLockedBy(dhType, section);
    const _dhSchedLockedByName = getSectionLockedByName(dhType, section);
    // Dept head can edit only if THEY locked it
    const _dhSchedIsEditing = isSecLocked && _dhSchedLockedByRole === 'dept_head';
    const canEdit = !isTermLocked && _dhSchedIsEditing;
    const sectionOpts = buildDhSectionOptions(section);

    const rows = src.filter(s=>(s.ayTerm||'2025-2026 2nd Semester')===ayTerm && (!section||s.section===section));
    const conflicts = rows.filter(s=>s.conflict==='conflict'||s.conflict==='warn').length;
    const colspan = canEdit ? 8 : 7;
    const rowsHtml = rows.map(s=>scheduleRow(s, canEdit, dhType)).join('') || `<tr><td colspan="${colspan}" style="text-align:center;color:var(--gray-400);font-size:13px;padding:24px">No class schedule entries for this section.</td></tr>`;

    const inlineAddRow = _dhSchedIsEditing ? `
      <tfoot><tr id="${dhType}-add-row" style="background:var(--blue-light)">
        <td>${buildInlineSubjectField(dhType, section, 'new-'+dhType+'-subject')}</td>
        <td style="white-space:nowrap">
          <input type="hidden" id="new-${dhType}-day" value="M"/>
          <div class="day-picker sm" id="new-${dhType}-day-picker">
            <button type="button" class="dp-btn active" data-day="M" onclick="toggleDayBtn(this,'new-${dhType}-day')">M</button>
            <button type="button" class="dp-btn" data-day="T" onclick="toggleDayBtn(this,'new-${dhType}-day')">T</button>
            <button type="button" class="dp-btn" data-day="W" onclick="toggleDayBtn(this,'new-${dhType}-day')">W</button>
            <button type="button" class="dp-btn" data-day="TH" onclick="toggleDayBtn(this,'new-${dhType}-day')">TH</button>
            <button type="button" class="dp-btn" data-day="F" onclick="toggleDayBtn(this,'new-${dhType}-day')">F</button>
            <button type="button" class="dp-btn" data-day="S" onclick="toggleDayBtn(this,'new-${dhType}-day')">S</button>
          </div>
        </td>
        <td style="white-space:nowrap">
          <select id="new-${dhType}-start" onchange="checkInlineConflict('${dhType}')" style="padding:6px 4px;border:1.5px solid var(--gray-300);border-radius:6px;font-size:11px;width:90px">${buildTimeOptions('7:00 AM')}</select>
          <span style="font-size:11px;color:var(--gray-500)">–</span>
          <select id="new-${dhType}-end" onchange="checkInlineConflict('${dhType}')" style="padding:6px 4px;border:1.5px solid var(--gray-300);border-radius:6px;font-size:11px;width:90px">${buildEndTimeOptions('8:00 AM')}</select>
        </td>
        <td><select id="new-${dhType}-room" onchange="checkInlineConflict('${dhType}')" style="width:100%;padding:6px 8px;border:1.5px solid var(--gray-300);border-radius:6px;font-size:12px">${buildRoomOptions()}</select></td>
        <td><select id="new-${dhType}-faculty" onchange="checkInlineConflict('${dhType}')" style="width:100%;padding:6px 8px;border:1.5px solid var(--gray-300);border-radius:6px;font-size:12px">${DATA.faculty.map(f=>`<option value="${f.name}">${f.name}</option>`).join('')}</select></td>
        <td><input type="hidden" id="new-${dhType}-section" value="${section}"/><span class="badge badge-gray">New</span></td>
        <td></td>
        <td style="white-space:nowrap">
          <div style="display:flex;gap:6px;align-items:center;justify-content:flex-end">
            <button class="btn btn-primary btn-sm" onclick="addInlineEntry('${dhType}')" title="Add Row">+ Add</button>
            <button class="btn btn-sm" onclick="autoSuggest('${dhType}')" title="Auto-Suggest a conflict-free slot" style="background:var(--blue-light);color:var(--blue);border:1.5px solid var(--blue-mid);padding:6px 8px;border-radius:6px;display:inline-flex;align-items:center;justify-content:center">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"/></svg>
            </button>
          </div>
        </td>
      </tr></tfoot>` : '';

    // Banner logic — same as admin/registrar view
    const bannerHtml = (()=>{
      if(isTermLocked) return '<div class="warn-box">⚠ Academic term is locked. Contact Admin to unlock before making changes.</div>';
      if(isSecLocked){
        if(_dhSchedLockedByRole === 'dept_head') return `<div class="warn-box" style="border-color:var(--yellow);background:#fffbeb;color:#92400e">✏️ You are currently editing this schedule. Others viewing this section can see you are in progress. Click <strong>Done Editing</strong> when finished.</div>`;
        const editorName = _dhSchedLockedByName || (_dhSchedLockedByRole==='registrar'?'Registrar':'Admin');
        return `<div class="warn-box" style="border-color:var(--yellow);background:#fffbeb;color:#92400e">✏️ <strong>${editorName}</strong> is currently creating/editing the class schedule for <strong>${section}</strong>. Please wait until they click "Done Editing".</div>`;
      }
      return '';
    })();

    return `<div class="page-title">${deptLabel} Class Scheduling</div>
      <div class="page-sub">Manage class schedules for your ${deptLabel} department sections</div>
      ${bannerHtml}
      ${conflicts>0 ? '<div class="warn-box">⚠ '+conflicts+' schedule conflict'+(conflicts!==1?'s':'')+' detected in this section.</div>' : ''}
      <div class="action-bar" style="flex-wrap:wrap;gap:10px;align-items:center">
        <label style="font-size:13px;font-weight:600;color:var(--gray-700);white-space:nowrap">Academic Year &amp; Term:</label>
        <select style="${AY_SELECT_STYLE}" onchange="${isShs?'STATE.shsAYTerm':'STATE.collegeAYTerm'}=this.value;navigateTo('dh-schedule')">${buildAYTermOptions(ayTerm)}</select>
        <div style="width:1px;background:var(--gray-200);align-self:stretch;margin:0 4px"></div>
        <label style="font-size:13px;font-weight:600;color:var(--gray-700);white-space:nowrap">${isShs?'Strand &amp; Section:':'Course &amp; Section:'}</label>
        <select onchange="STATE.dhSchedSection=this.value;navigateTo('dh-schedule')" style="${AY_SELECT_STYLE}">${sectionOpts}</select>
        <label style="font-size:13px;font-weight:600;color:var(--gray-700);white-space:nowrap">Day:</label>
        <select id="${dhType}-day-filter" onchange="filterSchedule('${dhType}',document.getElementById('${dhType}-section-filter')?.value||'all')" style="${AY_SELECT_STYLE}">
          <option value="all" selected>Entire Week</option>
          <option value="Monday">Monday (M)</option>
          <option value="Tuesday">Tuesday (T)</option>
          <option value="Wednesday">Wednesday (W)</option>
          <option value="Thursday">Thursday (TH)</option>
          <option value="Friday">Friday (F)</option>
          <option value="Saturday">Saturday (S)</option>
        </select>
        <button class="btn btn-outline btn-sm" onclick="exportSchedule('${dhType}','excel')" style="display:inline-flex;align-items:center;gap:6px"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M3 15h18M9 3v18"/></svg> Excel</button>
        <button class="btn btn-outline btn-sm" onclick="exportSchedule('${dhType}','pdf')" style="display:inline-flex;align-items:center;gap:6px;border-color:var(--red);color:var(--red)"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="9" y1="13" x2="15" y2="13"/><line x1="9" y1="17" x2="15" y2="17"/></svg> PDF</button>
      </div>
      <div class="card ${isTermLocked?'locked-overlay':''}">
        <div class="card-header" style="justify-content:space-between">
          <h3 id="${dhType}-schedule-title">${section||deptLabel} — Class Schedule</h3>
          <div style="display:flex;align-items:center;gap:10px">
            ${(()=>{
              if(isTermLocked) return `<span style="font-size:12px;font-weight:600;color:var(--gray-400)">🔒 Term Locked</span>`;
              const _dhIsPublished = isSectionPublished(dhType, section, null, STATE.shsAYTerm||STATE.collegeAYTerm);
              if(!isSecLocked){
                if(_dhIsPublished) return `<span style="display:inline-flex;align-items:center;gap:6px;background:#f0fdf4;color:#16a34a;border:1.5px solid #16a34a;border-radius:8px;padding:8px 16px;font-size:13px;font-weight:600"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg> Published</span>`;
                return `<button onclick="dhCreateSchedule('${dhType}','${section}')" style="display:inline-flex;align-items:center;gap:7px;background:var(--blue-light);color:var(--blue);border:1.5px solid var(--blue-mid);border-radius:8px;padding:8px 16px;font-size:13px;font-weight:600;cursor:pointer;transition:all .15s" onmouseover="this.style.background='var(--blue-mid)'" onmouseout="this.style.background='var(--blue-light)'"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg> Create Schedule</button>`;
              } else if(_dhSchedLockedByRole === 'dept_head') {
                return `<button onclick="openGenerateDraftDirectly('${dhType}','${section}')" style="display:inline-flex;align-items:center;gap:6px;background:var(--blue-light);color:var(--blue);border:1.5px solid var(--blue-mid);border-radius:8px;padding:8px 16px;font-size:13px;font-weight:600;cursor:pointer;transition:all .15s" onmouseover="this.style.opacity='0.88'" onmouseout="this.style.opacity='1'"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83"/></svg> Generate Draft</button>`;
              } else if(_dhSchedLockedByRole === 'dept_head'){
                return `<button onclick="dhDoneEditingSchedule('${dhType}','${section}')" style="display:inline-flex;align-items:center;gap:7px;background:#fff;color:#dc2626;border:1.5px solid #dc2626;border-radius:8px;padding:8px 16px;font-size:13px;font-weight:600;cursor:pointer;transition:all .15s" onmouseover="this.style.background='#fef2f2'" onmouseout="this.style.background='#fff'"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg> Done Editing</button>`;
              } else {
                return ``;
              }
            })()}
          </div>
        </div>
        <div class="table-wrap">
          <table id="${dhType}-table">
            <thead><tr><th>Subject</th><th>Days</th><th>Time</th><th>Room</th><th>Instructor</th><th>Section</th><th>Status</th>${canEdit?'<th>Actions</th>':''}</tr></thead>
            <tbody id="${dhType}-tbody">${rowsHtml}</tbody>
            ${inlineAddRow}
          </table>
        </div>
        <div id="${dhType}-inline-warn" class="hidden" style="margin:0 20px 14px;padding:10px 14px;border-radius:8px;font-size:12px;font-weight:600;border:1.5px solid var(--yellow);background:var(--yellow-light);color:var(--yellow)"></div>
      </div>`;
  },

  'dh-exam': () => {
    const dhType = getDeptType();
    const isShs = dhType === 'shs';
    const deptLabel = isShs ? 'Senior High School' : 'Tertiary';
    const examTab = isShs ? 'shs' : 'college';
    const _examSchedType = isShs ? 'exam-shs' : 'exam-college';
    const ayTerm = STATE.examAYTerm || '2025-2026 2nd Semester';

    if(!STATE.dhExamSection){
      STATE.dhExamSection = isShs
        ? (DATA.shsStrands[0]?.id+'-'+DATA.shsStrands[0]?.sections[0]?.name||'')
        : (DATA.collegeCourses[0]?.id+'-'+DATA.collegeCourses[0]?.sections[0]?.name||'');
    }
    if(!STATE.dhExamGrading) STATE.dhExamGrading = isShs ? 'Midterm' : 'Prelim';

    const section = STATE.dhExamSection;
    const grading = STATE.dhExamGrading;
    const examSrc = isShs ? (DATA.examSchedule?.shs||[]) : (DATA.examSchedule?.college||[]);
    const isTermLocked = DATA.termLocked;
    const isSecLocked = isSectionLocked(_examSchedType, section);
    const _dhExamLockedByRole = getSectionLockedBy(_examSchedType, section);
    const _dhExamLockedByName = getSectionLockedByName(_examSchedType, section);
    const _dhExamIsEditing = isSecLocked && _dhExamLockedByRole === 'dept_head';
    // Dept head can edit only when THEY locked it
    const canEdit = !isTermLocked && _dhExamIsEditing;

    const rows = examSrc.filter(e=>e.section===section && e.gradingPeriod===grading && (e.ayTerm||'2025-2026 2nd Semester')===ayTerm);
    const written = rows.filter(e=>e.examType==='Written'||!e.examType);
    const practical = rows.filter(e=>e.examType==='Practical');
    const sectionOpts = buildDhSectionOptions(section);

    const gradingOpts = (isShs
      ? ['Midterm','Finals']
      : ['Prelim','Midterm','Pre-Finals','Finals']
    ).map(g=>`<option value="${g}"${g===grading?' selected':''}>${g}</option>`).join('');

    const actionTh = canEdit ? '<th>Actions</th>' : '';
    const colCount = canEdit ? 8 : 7;

    const buildExRow = (e) => {
      const isValidated = (e.status==='Validated'||e.status==='Confirmed') && e.room && e.proctor;
      const statusBadge = isValidated ? `<span class="badge badge-green">Validated</span>` : `<span class="badge badge-gray">${e.status||'Pending'}</span>`;
      const instructor = e.instructor || e.proctor || '—';
      let actionCell = '';
      if(canEdit){
        actionCell = `<td style="white-space:nowrap;display:flex;gap:6px">
          <button class="btn btn-sm btn-outline" onclick="openExamEditModal(${e.id},'${examTab}')">Edit</button>
          <button class="btn-trash" onclick="deleteExamEntry(${e.id},'${examTab}')" title="Delete"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="14" height="14"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4h6v2"/></svg></button>
        </td>`;
      }
      return `<tr data-id="${e.id}" data-examtype="${e.examType||'Written'}" data-period="${e.gradingPeriod||''}">
        <td><strong>${e.subject||'—'}</strong></td>
        <td>${e.date||'—'}</td>
        <td>${e.time||'—'}</td>
        <td>${e.room||'—'}</td>
        <td>${instructor}</td>
        <td>${e.proctor||'—'}</td>
        <td>${statusBadge}</td>
        ${actionCell}
      </tr>`;
    };

    const newSubjectId = `new-exam-${examTab}-subject`;
    const newDateId    = `new-exam-${examTab}-date`;
    const newTimeId    = `new-exam-${examTab}-time`;
    const newRoomId    = `new-exam-${examTab}-room`;
    const newProctorId = `new-exam-${examTab}-proctor`;

    const addWrittenRow = _dhExamIsEditing ? `
      <tfoot><tr style="background:var(--blue-light)">
        <td>${buildInlineSubjectField(isShs?'shs':'college', section, newSubjectId)}</td>
        <td><input type="date" id="${newDateId}" style="padding:6px 8px;border:1.5px solid var(--gray-300);border-radius:6px;font-size:12px;width:100%"/></td>
        <td style="white-space:nowrap">
          <select id="${newTimeId}-start" style="padding:6px 4px;border:1.5px solid var(--gray-300);border-radius:6px;font-size:11px;width:90px">${buildTimeOptions('7:00 AM')}</select>
          <span style="font-size:11px;color:var(--gray-500)">–</span>
          <select id="${newTimeId}-end" style="padding:6px 4px;border:1.5px solid var(--gray-300);border-radius:6px;font-size:11px;width:90px">${buildEndTimeOptions('8:00 AM')}</select>
        </td>
        <td><select id="${newRoomId}" style="padding:6px 8px;border:1.5px solid var(--gray-300);border-radius:6px;font-size:12px;width:100%">${DATA.rooms.map(r=>`<option value="${r.id}">${r.id}</option>`).join('')}</select></td>
        <td><select id="${newProctorId}-instructor" style="padding:6px 8px;border:1.5px solid var(--gray-300);border-radius:6px;font-size:12px;width:100%">${DATA.faculty.map(f=>`<option value="${f.name}">${f.name}</option>`).join('')}</select></td>
        <td><select id="${newProctorId}" style="padding:6px 8px;border:1.5px solid var(--gray-300);border-radius:6px;font-size:12px;width:100%">${DATA.faculty.map(f=>`<option value="${f.name}">${f.name}</option>`).join('')}</select></td>
        <td><span class="badge badge-gray">New</span></td>
        <td><button class="btn btn-primary btn-sm" onclick="addExamEntry('${examTab}','Written','${section}','${grading}')">+ Add</button></td>
      </tr></tfoot>` : '';

    const addPracticalRow = _dhExamIsEditing ? `
      <tfoot><tr style="background:var(--blue-light)">
        <td>${buildInlineSubjectField(isShs?'shs':'college', section, newSubjectId+'-p')}</td>
        <td><input type="date" id="${newDateId}-p" style="padding:6px 8px;border:1.5px solid var(--gray-300);border-radius:6px;font-size:12px;width:100%"/></td>
        <td style="white-space:nowrap">
          <select id="${newTimeId}-p-start" style="padding:6px 4px;border:1.5px solid var(--gray-300);border-radius:6px;font-size:11px;width:90px">${buildTimeOptions('7:00 AM')}</select>
          <span style="font-size:11px;color:var(--gray-500)">–</span>
          <select id="${newTimeId}-p-end" style="padding:6px 4px;border:1.5px solid var(--gray-300);border-radius:6px;font-size:11px;width:90px">${buildEndTimeOptions('8:00 AM')}</select>
        </td>
        <td><select id="${newRoomId}-p" style="padding:6px 8px;border:1.5px solid var(--gray-300);border-radius:6px;font-size:12px;width:100%">${DATA.rooms.map(r=>`<option value="${r.id}">${r.id}</option>`).join('')}</select></td>
        <td><select id="${newProctorId}-p-instructor" style="padding:6px 8px;border:1.5px solid var(--gray-300);border-radius:6px;font-size:12px;width:100%">${DATA.faculty.map(f=>`<option value="${f.name}">${f.name}</option>`).join('')}</select></td>
        <td><select id="${newProctorId}-p" style="padding:6px 8px;border:1.5px solid var(--gray-300);border-radius:6px;font-size:12px;width:100%">${DATA.faculty.map(f=>`<option value="${f.name}">${f.name}</option>`).join('')}</select></td>
        <td><span class="badge badge-gray">New</span></td>
        <td><button class="btn btn-primary btn-sm" onclick="addExamEntry('${examTab}','Practical','${section}','${grading}')">+ Add</button></td>
      </tr></tfoot>` : '';

    const _dhExamIsPublished = isSectionPublished(_examSchedType, section, null, STATE.examAYTerm);
    const lockBtnHtml = (()=>{
      if(isTermLocked) return `<span style="font-size:12px;font-weight:600;color:var(--gray-400)">🔒 Term Locked</span>`;
      if(!isSecLocked){
        if(_dhExamIsPublished) return `<span style="display:inline-flex;align-items:center;gap:6px;background:#f0fdf4;color:#16a34a;border:1.5px solid #16a34a;border-radius:8px;padding:8px 16px;font-size:13px;font-weight:600"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg> Published</span>`;
        return `<button onclick="dhCreateSchedule('${_examSchedType}','${section}')" style="display:inline-flex;align-items:center;gap:7px;background:var(--blue-light);color:var(--blue);border:1.5px solid var(--blue-mid);border-radius:8px;padding:8px 16px;font-size:13px;font-weight:600;cursor:pointer;transition:all .15s" onmouseover="this.style.background='var(--blue-mid)'" onmouseout="this.style.background='var(--blue-light)'"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg> Create Schedule</button>`;
      } else if(_dhExamLockedByRole === 'dept_head'){
        return `<button onclick="dhDoneEditingSchedule('${_examSchedType}','${section}')" style="display:inline-flex;align-items:center;gap:7px;background:#fff;color:#dc2626;border:1.5px solid #dc2626;border-radius:8px;padding:8px 16px;font-size:13px;font-weight:600;cursor:pointer;transition:all .15s" onmouseover="this.style.background='#fef2f2'" onmouseout="this.style.background='#fff'"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg> Done Editing</button>`;
      } else {
        return ``;
      }
    })();

    // Banner — same logic as admin exam view
    const examBannerHtml = (()=>{
      if(isTermLocked) return '<div class="warn-box">⚠ Academic term is locked. Contact Admin to unlock before making changes.</div>';
      if(isSecLocked){
        if(_dhExamLockedByRole === 'dept_head') return `<div class="warn-box" style="border-color:var(--yellow);background:#fffbeb;color:#92400e">✏️ You are currently editing this exam schedule. Others can see you are in progress. Click <strong>Done Editing</strong> when finished.</div>`;
        const editorName = _dhExamLockedByName || (_dhExamLockedByRole==='registrar'?'Registrar':'Admin');
        return `<div class="warn-box" style="border-color:var(--yellow);background:#fffbeb;color:#92400e">✏️ <strong>${editorName}</strong> is currently creating/editing the exam schedule for <strong>${section}</strong>. Please wait until they click "Done Editing".</div>`;
      }
      return '';
    })();

    return `<div class="page-title">${deptLabel} Exam Scheduling</div>
      <div class="page-sub">Create and manage exam schedules for your ${deptLabel} department sections</div>
      ${examBannerHtml}
      <div class="action-bar" style="flex-wrap:wrap;gap:10px;align-items:center">
        <label style="font-size:13px;font-weight:600;color:var(--gray-700);white-space:nowrap">Academic Year &amp; Term:</label>
        <select style="${AY_SELECT_STYLE}" onchange="STATE.examAYTerm=this.value;navigateTo('dh-exam')">${buildAYTermOptions(ayTerm)}</select>
        <div style="width:1px;background:var(--gray-200);align-self:stretch;margin:0 4px"></div>
        <label style="font-size:13px;font-weight:600;color:var(--gray-700);white-space:nowrap">Grading Period:</label>
        <select style="${AY_SELECT_STYLE}" onchange="STATE.dhExamGrading=this.value;navigateTo('dh-exam')">${gradingOpts}</select>
        <label style="font-size:13px;font-weight:600;color:var(--gray-700);white-space:nowrap">${isShs?'Strand &amp; Section:':'Course &amp; Section:'}</label>
        <select onchange="STATE.dhExamSection=this.value;navigateTo('dh-exam')" style="${AY_SELECT_STYLE}">${sectionOpts}</select>
        <button class="btn btn-outline btn-sm" onclick="exportExam('${examTab}','excel')" style="display:inline-flex;align-items:center;gap:6px"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M3 15h18M9 3v18"/></svg> Excel</button>
        <button class="btn btn-outline btn-sm" onclick="exportExam('${examTab}','pdf')" style="display:inline-flex;align-items:center;gap:6px;border-color:var(--red);color:var(--red)"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="9" y1="13" x2="15" y2="13"/><line x1="9" y1="17" x2="15" y2="17"/></svg> PDF</button>
      </div>

      <!-- WRITTEN EXAMS -->
      <div class="card" style="margin-bottom:16px">
        <div class="card-header" style="justify-content:space-between">
          <h3> ${section} Exam Schedule</h3>
          <div style="display:flex;align-items:center;gap:10px">
            ${lockBtnHtml}
          </div>
        </div>
        <div class="table-wrap"><table id="${examTab}-exam-table">
          <thead><tr><th>Subject</th><th>Date</th><th>Time</th><th>Room</th><th>Instructor</th><th>Proctor</th><th>Status</th>${actionTh}</tr></thead>
          <tbody>${written.length ? written.map(buildExRow).join('') : `<tr><td colspan="${colCount}" style="text-align:center;color:var(--gray-400);font-size:13px;padding:24px">No written exams scheduled.</td></tr>`}</tbody>
          ${addWrittenRow}
        </table></div>
      </div>

      <!-- PRACTICAL EXAMS -->
      <div class="card">
        <div class="card-header" style="justify-content:space-between">
          <h3> Practical Exams</h3>
          <div style="display:flex;align-items:center;gap:10px">
          </div>
        </div>
        <div class="table-wrap"><table id="${examTab}-exam-table-practical">
          <thead><tr><th>Subject</th><th>Date</th><th>Time</th><th>Room</th><th>Instructor</th><th>Proctor</th><th>Status</th>${actionTh}</tr></thead>
          <tbody>${practical.length ? practical.map(buildExRow).join('') : `<tr><td colspan="${colCount}" style="text-align:center;color:var(--gray-400);font-size:13px;padding:24px">No practical exams scheduled.</td></tr>`}</tbody>
          ${addPracticalRow}
        </table></div>
      </div>`;
  },

  'dh-subjects': () => {
    const dhType = getDeptType();
    const isShs = dhType === 'shs';
    const deptLabel = isShs ? 'Senior High School' : 'Tertiary';

    if(!STATE.subjShsStrand) STATE.subjShsStrand = DATA.shsStrands[0]?.id || 'ABM';
    if(!STATE.subjShsGrade)  STATE.subjShsGrade  = '11';
    if(!STATE.subjColCourse) STATE.subjColCourse = DATA.collegeCourses[0]?.id || 'BSIT';
    if(!STATE.subjColYear)   STATE.subjColYear   = '1';
    if(!STATE.subjAYTerm)    STATE.subjAYTerm    = STATE.shsAYTerm || '2025-2026 2nd Semester';

    const shsGrades = ['11','12'];
    const shsStrandOpts = DATA.shsStrands.map(s=>`<option value="${s.id}"${s.id===STATE.subjShsStrand?' selected':''}>${s.name} (${s.id})</option>`).join('');
    const shsGradeOpts  = shsGrades.map(g=>`<option value="${g}"${g===STATE.subjShsGrade?' selected':''}>Grade ${g}</option>`).join('');
    const shsKey = STATE.subjShsStrand + '-' + STATE.subjShsGrade;
    const colCourseOpts = DATA.collegeCourses.map(c=>`<option value="${c.id}"${c.id===STATE.subjColCourse?' selected':''}>${c.name} (${c.id})</option>`).join('');
    const colYears = ['1','2','3','4'];
    const colYearOpts = colYears.map(y=>`<option value="${y}"${y===STATE.subjColYear?' selected':''}>Year ${y}</option>`).join('');
    const colKey = STATE.subjColCourse + '-' + STATE.subjColYear;

    const renderDhSubjectList = (type, groupKey) => {
      if(!DATA.subjects) DATA.subjects = { shs:{}, college:{} };
      if(!DATA.subjects[type]) DATA.subjects[type] = {};
      const list = DATA.subjects[type][groupKey] || [];
      const addId = 'new-subj-' + type + '-' + groupKey;
      const applies = type==='shs'
        ? (DATA.shsStrands.find(x=>x.id===STATE.subjShsStrand)?.sections||[]).filter(sec=>sec.name.startsWith(STATE.subjShsGrade)).map(sec=>STATE.subjShsStrand+'-'+sec.name).join(', ')||'—'
        : (DATA.collegeCourses.find(c=>c.id===STATE.subjColCourse)?.sections||[]).filter(sec=>sec.name.replace(/[A-Za-z]/g,'')===STATE.subjColYear).map(sec=>STATE.subjColCourse+'-'+sec.name).join(', ')||'—';
      return `
        <div style="display:flex;gap:8px;margin-bottom:14px">
          <input type="text" id="${addId}" placeholder="e.g. Introduction to Computing" style="flex:1;padding:9px 14px;border:1.5px solid var(--gray-200);border-radius:8px;font-size:13px"/>
          <button class="btn btn-primary" onclick="addSubject('${type}','${groupKey}')">+ Add Subject</button>
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>#</th><th>Subject Name</th><th>Applies To</th><th style="text-align:center">Actions</th></tr></thead>
            <tbody>
              ${list.length ? list.map((s,i)=>`<tr>
                <td style="color:var(--gray-400);font-size:12px">${i+1}</td>
                <td><strong>${s}</strong></td>
                <td style="font-size:12px;color:var(--gray-500)">${applies}</td>
                <td style="text-align:center"><button class="btn-trash" onclick="deleteSubject('${type}','${groupKey}',${i})" title="Remove"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="14" height="14"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg></button></td>
              </tr>`).join('')
              : `<tr><td colspan="4" style="text-align:center;color:var(--gray-400);padding:24px;font-size:13px">No subjects yet. Add one above.</td></tr>`}
            </tbody>
          </table>
        </div>`;
    };

    const panelHtml = isShs ? `
      <div style="display:flex;gap:10px;margin-bottom:14px;flex-wrap:wrap;align-items:center">
        <div>
          <label style="font-size:11px;font-weight:700;color:var(--gray-500);text-transform:uppercase;letter-spacing:.05em;display:block;margin-bottom:4px">Strand</label>
          <select onchange="STATE.subjShsStrand=this.value;navigateTo('dh-subjects')" style="padding:8px 12px;border:1.5px solid var(--gray-200);border-radius:8px;font-size:13px">${shsStrandOpts}</select>
        </div>
        <div>
          <label style="font-size:11px;font-weight:700;color:var(--gray-500);text-transform:uppercase;letter-spacing:.05em;display:block;margin-bottom:4px">Grade Level</label>
          <select onchange="STATE.subjShsGrade=this.value;navigateTo('dh-subjects')" style="padding:8px 12px;border:1.5px solid var(--gray-200);border-radius:8px;font-size:13px">${shsGradeOpts}</select>
        </div>
        <div style="margin-top:18px;font-size:12px;color:var(--gray-400)">
          Applies to: ${(DATA.shsStrands.find(s=>s.id===STATE.subjShsStrand)?.sections||[]).filter(sec=>sec.name.startsWith(STATE.subjShsGrade)).map(sec=>STATE.subjShsStrand+'-'+sec.name).join(', ')||'—'}
        </div>
      </div>
      ${renderDhSubjectList('shs', shsKey)}`
    : `
      <div style="display:flex;gap:10px;margin-bottom:14px;flex-wrap:wrap;align-items:center">
        <div>
          <label style="font-size:11px;font-weight:700;color:var(--gray-500);text-transform:uppercase;letter-spacing:.05em;display:block;margin-bottom:4px">Course</label>
          <select onchange="STATE.subjColCourse=this.value;STATE.subjColYear='1';navigateTo('dh-subjects')" style="padding:8px 12px;border:1.5px solid var(--gray-200);border-radius:8px;font-size:13px">${colCourseOpts}</select>
        </div>
        <div>
          <label style="font-size:11px;font-weight:700;color:var(--gray-500);text-transform:uppercase;letter-spacing:.05em;display:block;margin-bottom:4px">Year Level</label>
          <select onchange="STATE.subjColYear=this.value;navigateTo('dh-subjects')" style="padding:8px 12px;border:1.5px solid var(--gray-200);border-radius:8px;font-size:13px">${colYearOpts}</select>
        </div>
        <div style="margin-top:18px;font-size:12px;color:var(--gray-400)">
          Applies to: ${(DATA.collegeCourses.find(c=>c.id===STATE.subjColCourse)?.sections||[]).filter(sec=>sec.name.replace(/[A-Za-z]/g,'')===STATE.subjColYear).map(sec=>STATE.subjColCourse+'-'+sec.name).join(', ')||'—'}
        </div>
      </div>
      ${renderDhSubjectList('college', colKey)}`;

    return `
    <div class="page-title">${deptLabel} Subject Management</div>
    <div class="page-sub">Manage subject lists for your ${deptLabel} department — shared across class and exam scheduling</div>
    <div class="card" style="padding:20px">${panelHtml}</div>`;
  },

  'dh-faculty': () => {
    const dhType = getDeptType();
    const isShs = dhType === 'shs';
    const deptLabel = isShs ? 'Senior High School' : 'Tertiary';
    const ayTerm = STATE.shsAYTerm || '2025-2026 2nd Semester';
    // Filter faculty to this dept head's dept type
    const allFaculty = DATA.faculty.slice().sort((a,b)=>a.name.localeCompare(b.name));
    const faculty = allFaculty.filter(f=>{
      const d = (f.dept||'').toUpperCase();
      return isShs ? d.includes('SHS') : (d.includes('BSIT')||d.includes('BSHM')||d.includes('COLLEGE')||d.includes('TERTIARY'));
    });
    // If no dept-specific faculty, show all (graceful fallback)
    const displayFaculty = faculty.length > 0 ? faculty : allFaculty;
    displayFaculty.forEach(f=>{ f.units=computeFacultyUnits(f.name,ayTerm); f.status=computeFacultyStatus(f.units,f.max||30); });
    const overCount  = displayFaculty.filter(f=>f.status==='Over').length;
    const underCount = displayFaculty.filter(f=>f.status==='Under').length;
    const schedSrc = isShs ? DATA.shsSchedule : DATA.collegeSchedule;
    const rows = displayFaculty.map(f=>{
      const entries = schedSrc.filter(s=>s.faculty===f.name&&(s.ayTerm||'2025-2026 2nd Semester')===ayTerm);
      const subjects = [...new Set(entries.map(s=>s.subject))].join(', ')||'—';
      return '<tr><td><strong>'+f.name+'</strong></td><td><span class="badge badge-gray" style="font-size:10px">'+(f.dept||'—')+'</span></td><td>'+f.units+'/'+(f.max||30)+'</td><td><span class="badge '+(f.status==='Over'?'badge-red':f.status==='Under'?'badge-yellow':f.status==='Full'?'badge-blue':'badge-green')+'">'+f.status+'</span></td><td style="font-size:12px;color:var(--gray-600);max-width:220px">'+subjects+'</td></tr>';
    });
    return '<div class="page-title">Faculty — '+deptLabel+' Department</div>'
      + '<div class="page-sub">View faculty teaching loads for your department — read-only</div>'
      + '<div class="stats-grid" style="grid-template-columns:repeat(3,1fr);margin-bottom:20px">'
        + '<div class="card stat-card">'+SVGI.faculty()+'<div><div class="stat-value">'+displayFaculty.length+'</div><div class="stat-label">Dept Faculty</div></div></div>'
        + '<div class="card stat-card">'+SVGI.alert()+'<div><div class="stat-value">'+overCount+'</div><div class="stat-label">Overloaded</div></div></div>'
        + '<div class="card stat-card">'+SVGI.units()+'<div><div class="stat-value">'+underCount+'</div><div class="stat-label">Under-assigned</div></div></div>'
      + '</div>'
      + '<div class="card"><div class="card-header" style="justify-content:space-between"><h3>👥 '+deptLabel+' Faculty — '+ayTerm+'</h3>'
        + '<button class="btn btn-outline btn-sm" onclick="dhExportFacultyLoad()">⬇ Export Load Sheet</button></div>'
        + '<div class="table-wrap"><table><thead><tr><th>Name</th><th>Department</th><th>Units</th><th>Status</th><th>Assigned Subjects</th></tr></thead>'
        + '<tbody>'+(rows.length ? rows.join('') : '<tr><td colspan="5" style="text-align:center;color:var(--gray-400);padding:32px">No faculty records found for this department.</td></tr>')+'</tbody></table></div></div>';
  },

  'dh-sections': () => {
    const dhType = getDeptType();
    const isShs = dhType === 'shs';
    const deptLabel = isShs ? 'Senior High School' : 'Tertiary';
    const allSections = [];
    if(isShs){
      DATA.shsStrands.forEach(strand=>{
        strand.sections.forEach(sec=>{
          const secId = strand.id+'-'+sec.name;
          const schedCount = DATA.shsSchedule.filter(s=>s.section===secId).length;
          const gradeMatch = sec.name.match(/^(\d+)/);
          const grade = gradeMatch ? parseInt(gradeMatch[1]) : 11;
          allSections.push({id:secId, program:strand.name, type:'SHS', merged:sec.merged||false, schedCount, studentCount: grade===11?22:19});
        });
      });
    } else {
      DATA.collegeCourses.forEach(course=>{
        course.sections.forEach(sec=>{
          const secId = course.id+'-'+sec.name;
          const schedCount = DATA.collegeSchedule.filter(s=>s.section===secId).length;
          const sm = {'BSIT-1A':34,'BSIT-1B':30,'BSIT-2A':25,'BSIT-2B':23,'BSIT-3':19,'BSIT-4':14,'BSHM-1A':28,'BSHM-1B':26,'BSHM-2A':22,'BSHM-2B':20,'BSHM-3':17,'BSHM-4':13};
          allSections.push({id:secId, program:course.name, type:'Tertiary', merged:sec.merged||false, schedCount, studentCount: sm[secId]||0});
        });
      });
    }
    const totalStudents = allSections.reduce((s,x)=>s+x.studentCount,0);
    const scheduledCount = allSections.filter(s=>s.schedCount>0).length;
    const rows = allSections.map(s=>'<tr><td><strong>'+s.id+'</strong></td><td style="font-size:12px;color:var(--gray-600)">'+s.program+'</td><td><span class="badge '+(s.type==='SHS'?'badge-blue':'badge-green')+'">'+s.type+'</span></td><td>'+(s.merged?'<span class="badge badge-yellow">Merged</span>':'<span class="badge badge-gray">Regular</span>')+'</td><td style="text-align:center"><span class="badge badge-blue">'+s.schedCount+' subject'+(s.schedCount!==1?'s':'')+'</span></td><td style="text-align:center"><strong>'+s.studentCount+'</strong></td></tr>').join('');
    return '<div class="page-title">Sections — '+deptLabel+' Department</div>'
      + '<div class="page-sub">View section assignments, capacity, and enrollment — read-only</div>'
      + '<div class="stats-grid" style="grid-template-columns:repeat(3,1fr);margin-bottom:20px">'
        + '<div class="card stat-card">'+SVGI.grid()+'<div><div class="stat-value">'+allSections.length+'</div><div class="stat-label">Total Sections</div></div></div>'
        + '<div class="card stat-card">'+SVGI.checkCircle()+'<div><div class="stat-value">'+scheduledCount+'</div><div class="stat-label">Scheduled Sections</div></div></div>'
        + '<div class="card stat-card">'+SVGI.users()+'<div><div class="stat-value">'+totalStudents+'</div><div class="stat-label">Total Students</div></div></div>'
      + '</div>'
      + '<div class="card"><div class="card-header"><h3>📋 '+deptLabel+' Sections — Enrollment &amp; Schedule Overview</h3></div>'
        + '<div class="table-wrap"><table><thead><tr><th>Section</th><th>Program</th><th>Type</th><th>Merged</th><th style="text-align:center">Subjects Scheduled</th><th style="text-align:center">Students</th></tr></thead><tbody>'+rows+'</tbody></table></div></div>';
  },

  'dh-reports': () => {
    const dhType = getDeptType();
    const isShs = dhType === 'shs';
    const deptLabel = isShs ? 'Senior High School' : 'Tertiary';
    const ayTerm = STATE.shsAYTerm || '2025-2026 2nd Semester';
    if(!STATE.dhRptSection) STATE.dhRptSection = isShs
      ? (DATA.shsStrands[0]?.id+'-'+DATA.shsStrands[0]?.sections[0]?.name||'')
      : (DATA.collegeCourses[0]?.id+'-'+DATA.collegeCourses[0]?.sections[0]?.name||'');
    const secOpts = buildDhSectionOptions(STATE.dhRptSection);
    return '<div class="page-title">Reports &amp; Exports — '+deptLabel+'</div>'
      + '<div class="page-sub">Export schedules and faculty load sheets for your '+deptLabel+' department</div>'
      + '<div class="grid-2" style="gap:16px">'
        + '<div class="card"><div class="card-header"><h3>📅 Class Schedule Export</h3></div><div class="card-body">'
          + '<p style="font-size:13px;color:var(--gray-500);margin-bottom:16px">Export the class schedule for a specific section as a PDF or Excel file.</p>'
          + '<div style="display:flex;flex-direction:column;gap:12px">'
            + '<div><label style="display:block;font-size:11px;font-weight:700;color:var(--gray-500);text-transform:uppercase;letter-spacing:.05em;margin-bottom:6px">'+(isShs?'Strand &amp; Section':'Course &amp; Section')+'</label>'
              + '<select id="dh-rpt-section-sel" onchange="STATE.dhRptSection=this.value" style="width:100%;'+AY_SELECT_STYLE+'">'+secOpts+'</select></div>'
            + '<div style="display:flex;gap:10px">'
              + '<button class="btn btn-outline" style="flex:1;display:inline-flex;align-items:center;justify-content:center;gap:6px;border-color:var(--blue);color:var(--blue)" onclick="dhRptExportSchedule(\'excel\')"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M3 15h18M9 3v18"/></svg> Excel</button>'
              + '<button class="btn btn-outline" style="flex:1;display:inline-flex;align-items:center;justify-content:center;gap:6px;border-color:var(--red);color:var(--red)" onclick="dhRptExportSchedule(\'pdf\')"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg> PDF</button>'
            + '</div>'
          + '</div></div></div>'
        + '<div class="card"><div class="card-header"><h3>👥 Faculty Load Sheet Export</h3></div><div class="card-body">'
          + '<p style="font-size:13px;color:var(--gray-500);margin-bottom:16px">Download a complete faculty load sheet for the current academic term.</p>'
          + '<div style="background:var(--blue-light);border-radius:10px;padding:14px;margin-bottom:16px">'
            + '<div style="font-size:12px;font-weight:700;color:var(--blue);margin-bottom:4px">Current Term</div>'
            + '<div style="font-size:14px;font-weight:600;color:var(--gray-800)">'+ayTerm+'</div>'
            + '<div style="font-size:12px;color:var(--gray-500);margin-top:4px">'+deptLabel+' Department</div>'
          + '</div>'
          + '<button class="btn btn-primary" style="width:100%;display:inline-flex;align-items:center;justify-content:center;gap:8px" onclick="dhExportFacultyLoad()"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg> Download Faculty Load Sheet</button>'
        + '</div></div>'
      + '</div>';
  },

  /* ---- ALL NOTIFICATIONS PAGE ---- */
  'notifications': () => {
    if(!DATA.notifications) DATA.notifications = [];
    const role   = STATE.currentRole;
    const userId = STATE.currentUser?.id;
    const visible = DATA.notifications.filter(n =>
      n.roles.includes(role) && isNotifVisibleToUser(n) && !isDismissed(n)
    );

    const typeIcon = {
      schedule_drafted:'📝',schedule_changed:'✏️',schedule_conflict:'⚠️',
      schedule_review:'🔍',schedule_updated:'📋',schedule_published:'✅',
      section_updated:'📌',schedule_approved:'✔️',schedule_rejected:'❌',
      schedule_required:'🔔',faculty_conflict:'👤',faculty_updated:'👥',
      exam_assigned:'📝',class_published:'📣',schedule_change:'🔄',
      announcement:'📢',default:'🔔',
    };

    function fmtTs(ts){
      const d = new Date(ts);
      return d.toLocaleDateString('en-PH',{month:'short',day:'numeric',year:'numeric'})
        + ' · ' + d.toLocaleTimeString('en-PH',{hour:'2-digit',minute:'2-digit'});
    }
    function fmtRel(ts){
      const d = Math.floor((Date.now()-ts)/1000);
      if(d<60) return 'just now';
      if(d<3600) return Math.floor(d/60)+'m ago';
      if(d<86400) return Math.floor(d/3600)+'h ago';
      return Math.floor(d/86400)+'d ago';
    }

    const unreadCount = visible.filter(n=>!n.readBy.includes(userId)).length;

    const rows = visible.length === 0
      ? `<div style="padding:64px 24px;text-align:center;color:var(--gray-400)">
           <div style="font-size:48px;margin-bottom:12px">🔔</div>
           <div style="font-size:15px;font-weight:600;margin-bottom:4px">No notifications</div>
           <div style="font-size:13px">You're all caught up!</div>
         </div>`
      : visible.map(n => {
          const isUnread = !n.readBy.includes(userId);
          const icon = typeIcon[n.type] || typeIcon.default;
          return `<div class="notif-page-item ${isUnread?'notif-page-unread':''}" onclick="markNotifRead(${n.id});this.classList.remove('notif-page-unread');this.querySelector('.notif-page-dot')?.remove();updateNotifBell()">
            <div class="notif-page-icon">${icon}</div>
            <div class="notif-page-body">
              <div class="notif-page-title">${n.title}${isUnread?'<span class="notif-page-dot"></span>':''}</div>
              <div class="notif-page-msg">${n.message}</div>
              <div class="notif-page-meta">
                <span>${fmtTs(n.ts)}</span>
                <span style="color:var(--gray-300)">·</span>
                <span>${fmtRel(n.ts)}</span>
              </div>
            </div>
          </div>`;
        }).join('');

    return `
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:4px;flex-wrap:wrap;gap:10px">
        <div>
          <div class="page-title" style="margin-bottom:2px">🔔 Notifications</div>
          <div class="page-sub">All notifications for your role</div>
        </div>
        <div style="display:flex;gap:8px">
          ${unreadCount>0?`<button class="btn btn-outline btn-sm" onclick="markAllRead();renderPage('notifications')">Mark all read</button>`:''}
          ${visible.length>0?`<button class="btn btn-secondary btn-sm" onclick="clearAllNotifications();renderPage('notifications')">Clear all</button>`:''}
        </div>
      </div>
      <div class="card" style="margin-top:16px;overflow:hidden;padding:0">
        ${visible.length>0?`<div style="padding:12px 20px;border-bottom:1px solid var(--gray-100);display:flex;align-items:center;gap:8px">
          <span style="font-size:12px;font-weight:600;color:var(--gray-500)">${visible.length} notification${visible.length!==1?'s':''}</span>
          ${unreadCount>0?`<span style="background:var(--blue-light);color:var(--blue);font-size:10px;font-weight:700;padding:2px 8px;border-radius:999px">${unreadCount} unread</span>`:''}
        </div>`:''}
        <div class="notif-page-list">${rows}</div>
      </div>`;
  },

};


/* ============================================================
   EVENT BOARD FUNCTIONS
   ============================================================ */
let _ebImageData = null;
let _ebSlideIdx = 0;
let _ebSlideTimer = null;
let _ebPaused = false;

function ebTogglePause(){
  _ebPaused = !_ebPaused;
  const btn   = document.getElementById('eb-pause-btn');
  const icon  = document.getElementById('eb-pause-icon');
  if(_ebPaused){
    clearInterval(_ebSlideTimer);
    _ebSlideTimer = null;
    if(icon)  icon.innerHTML  = `<polygon points="5,3 19,12 5,21"/>`;
    if(btn)   btn.title = 'Play slideshow';
  } else {
    ebStartAutoSlide();
    if(icon)  icon.innerHTML  = `<rect x="5" y="3" width="4" height="18"/><rect x="15" y="3" width="4" height="18"/>`;
    if(btn)   btn.title = 'Pause slideshow';
  }
}

function ebGoSlide(idx){
  const track = document.getElementById('eb-slider-track');
  if(!track) return;
  const total = track.children.length;
  _ebSlideIdx = ((idx % total) + total) % total;
  track.style.transform = `translateX(-${_ebSlideIdx * 100}%)`;
  document.querySelectorAll('.eb-dot').forEach((d,i)=>{
    d.style.background = i===_ebSlideIdx ? '#fff' : 'rgba(255,255,255,.4)';
  });
}
function ebNextSlide(){ ebGoSlide(_ebSlideIdx + 1); }
function ebPrevSlide(){ ebGoSlide(_ebSlideIdx - 1); }

function ebStartAutoSlide(){
  clearInterval(_ebSlideTimer);
  const track = document.getElementById('eb-slider-track');
  if(!track || track.children.length <= 1) return;
  _ebSlideTimer = setInterval(()=>ebGoSlide(_ebSlideIdx + 1), 4000);
}


function renderEventBoardSlider(){
  const events = (DATA.eventBoard||[]).slice().reverse();
  if(!events.length) return `<div style="position:relative;margin-bottom:20px;border-radius:14px;overflow:hidden;height:260px;background:linear-gradient(135deg,#1e3a5f 0%,#2563eb 100%);display:flex;align-items:center;justify-content:center;box-shadow:0 4px 20px rgba(0,0,0,.12)"><div style="text-align:center;color:#fff"><div style="font-size:48px;margin-bottom:12px">📢</div><div style="font-size:18px;font-weight:700;margin-bottom:6px">Event Board</div><div style="font-size:13px;opacity:.7">No announcements posted yet.</div></div></div>`;
  const slides = events.map((ev,i)=>`<div class="eb-slide" style="min-width:100%;height:100%;position:relative;flex-shrink:0;display:flex;flex-direction:column;">${ev.imageData?`<div style="flex:1;overflow:hidden;position:relative"><img src="${ev.imageData}" style="width:100%;height:100%;object-fit:cover;object-position:center;display:block;position:absolute;inset:0"/></div>`:`<div style="flex:1;background:linear-gradient(135deg,#1e3a5f,#2563eb);display:flex;align-items:center;justify-content:center"><div style="font-size:80px">📢</div></div>`}<div style="background:rgba(15,23,42,0.92);padding:10px 20px;flex-shrink:0"><div style="color:#fff;font-size:15px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${ev.title}</div>${ev.description?`<div style="color:rgba(255,255,255,.72);font-size:12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${ev.description}</div>`:''}</div></div>`).join('');
  _ebPaused = false;
  const dots = events.length>1?`<div style="position:absolute;bottom:52px;right:14px;display:flex;gap:6px;z-index:5">${events.map((_,i)=>`<div class="eb-dot" data-idx="${i}" onclick="ebGoSlide(${i})" style="width:7px;height:7px;border-radius:50%;background:${i===0?'#fff':'rgba(255,255,255,.4)'};cursor:pointer;transition:background .2s;box-shadow:0 1px 3px rgba(0,0,0,.4)"></div>`).join('')}</div>`:'';
  const arrows = events.length>1?`<button onclick="ebPrevSlide()" style="position:absolute;left:10px;top:calc(50% - 20px);transform:translateY(-50%);z-index:5;background:rgba(0,0,0,.4);border:none;border-radius:50%;width:34px;height:34px;color:#fff;font-size:20px;cursor:pointer;display:flex;align-items:center;justify-content:center;line-height:1" onmouseover="this.style.background='rgba(0,0,0,.7)'" onmouseout="this.style.background='rgba(0,0,0,.4)'">‹</button><button onclick="ebNextSlide()" style="position:absolute;right:10px;top:calc(50% - 20px);transform:translateY(-50%);z-index:5;background:rgba(0,0,0,.4);border:none;border-radius:50%;width:34px;height:34px;color:#fff;font-size:20px;cursor:pointer;display:flex;align-items:center;justify-content:center;line-height:1" onmouseover="this.style.background='rgba(0,0,0,.7)'" onmouseout="this.style.background='rgba(0,0,0,.4)'">›</button>`:'';
  return `<div style="position:relative;margin-bottom:20px;border-radius:14px;overflow:hidden;height:340px;box-shadow:0 4px 20px rgba(0,0,0,.13);background:#111"><div id="eb-slider-track" style="display:flex;height:100%;transition:transform .4s cubic-bezier(.4,0,.2,1)">${slides}</div>${arrows}${dots}</div>`;
}

function ebHandleFile(event){
  const file = event.target.files[0];
  if(!file) return;
  ebReadImage(file);
}

function ebHandleDrop(event){
  event.preventDefault();
  document.getElementById('eb-drop-zone').style.borderColor = 'var(--gray-300)';
  const file = event.dataTransfer.files[0];
  if(!file || !file.type.startsWith('image/')) return showToast('Please drop an image file','error');
  ebReadImage(file);
}

/* Compress image via canvas before storing — prevents localStorage quota errors */
function ebCompressImage(dataUrl, maxW, maxH, quality, callback){
  const img = new Image();
  img.onload = function(){
    let w = img.width, h = img.height;
    if(w > maxW){ h = Math.round(h * maxW / w); w = maxW; }
    if(h > maxH){ w = Math.round(w * maxH / h); h = maxH; }
    const canvas = document.createElement('canvas');
    canvas.width = w; canvas.height = h;
    canvas.getContext('2d').drawImage(img, 0, 0, w, h);
    callback(canvas.toDataURL('image/jpeg', quality));
  };
  img.src = dataUrl;
}

function ebReadImage(file){
  if(file.size > 5 * 1024 * 1024){ showToast('Image must be under 5MB','error'); return; }
  const reader = new FileReader();
  reader.onload = function(e){
    ebCompressImage(e.target.result, 1920, 1080, 0.92, function(compressed){
      _ebImageData = compressed;
      const preview = document.getElementById('eb-preview');
      const previewWrap = document.getElementById('eb-preview-wrap');
      const placeholder = document.getElementById('eb-placeholder');
      if(preview){ preview.src = _ebImageData; }
      if(previewWrap) previewWrap.style.display = '';
      if(placeholder) placeholder.style.display = 'none';
    });
  };
  reader.readAsDataURL(file);
}

function ebPostEvent(){
  const title = (document.getElementById('eb-title')?.value||'').trim();
  const desc  = (document.getElementById('eb-desc')?.value||'').trim();
  if(!title){ showToast('Please enter an event title','error'); return; }
  if(!_ebImageData){ showToast('Please upload an event poster image','error'); return; }
  if(!DATA.eventBoard) DATA.eventBoard = [];
  if(DATA.eventBoard.length >= 2){ showToast('Maximum of 2 events allowed. Please delete one before adding a new event.','error'); return; }
  const now = new Date();
  const postedAt = now.toLocaleDateString('en-PH',{year:'numeric',month:'short',day:'numeric',hour:'2-digit',minute:'2-digit'});
  DATA.eventBoard.push({
    id: 'ev_' + Date.now(),
    title,
    description: desc,
    imageData: _ebImageData,
    postedBy: STATE.currentUser?.name || 'Admin',
    postedAt
  });
  _ebImageData = null;
  saveDB();
  addAuditLog('Add', `Event posted: "${title}"`);
  showToast('Event posted successfully!','success');
  renderPage('event-board');
}

function ebDeleteEvent(id){
  confirmAction('Delete Event', 'Are you sure you want to delete this event? This action cannot be undone.', ()=>{
    DATA.eventBoard = (DATA.eventBoard||[]).filter(ev=>ev.id!==id);
    saveDB();
    addAuditLog('Delete','Event deleted');
    showToast('Event deleted','info');
    renderPage('event-board');
  }, {danger:true, confirmLabel:'Delete'});
}

function ebEditEvent(id){
  const ev = (DATA.eventBoard||[]).find(e=>e.id===id);
  if(!ev) return showToast('Event not found','error');
  window._ebEditImageData = null; // will use ev.imageData unless replaced

  const imgPreviewHtml = ev.imageData
    ? `<div id="eb-edit-preview-wrap" style="width:100%;text-align:center">
         <img id="eb-edit-preview" src="${ev.imageData}" style="max-height:200px;border-radius:8px;object-fit:contain"/>
         <div style="margin-top:8px;font-size:12px;color:var(--gray-400)">Click or drag to replace</div>
       </div>
       <div id="eb-edit-placeholder" style="display:none;text-align:center">
         <div style="font-size:32px;margin-bottom:6px">🖼️</div>
         <div style="font-size:13px;font-weight:600;color:var(--gray-600)">Click to upload or drag & drop</div>
         <div style="font-size:11px;color:var(--gray-400);margin-top:4px">PNG, JPG, GIF up to 5MB</div>
       </div>`
    : `<div id="eb-edit-preview-wrap" style="display:none;width:100%;text-align:center">
         <img id="eb-edit-preview" style="max-height:200px;border-radius:8px;object-fit:contain"/>
         <div style="margin-top:8px;font-size:12px;color:var(--gray-400)">Click or drag to replace</div>
       </div>
       <div id="eb-edit-placeholder" style="text-align:center">
         <div style="font-size:32px;margin-bottom:6px">🖼️</div>
         <div style="font-size:13px;font-weight:600;color:var(--gray-600)">Click to upload or drag & drop</div>
         <div style="font-size:11px;color:var(--gray-400);margin-top:4px">PNG, JPG, GIF up to 5MB</div>
       </div>`;

  // Remove any existing edit modal
  const existing = document.getElementById('eb-edit-modal');
  if(existing) existing.remove();

  const modalEl = document.createElement('div');
  modalEl.id = 'eb-edit-modal';
  modalEl.className = 'modal-overlay show';
  modalEl.innerHTML = `
    <div class="modal" style="max-width:640px;width:100%">
      <div class="modal-header" style="background:var(--blue,#2563eb);border-radius:12px 12px 0 0;padding:20px 24px;display:flex;align-items:center;justify-content:space-between">
        <h3 style="color:#fff;font-size:16px;font-weight:700;margin:0">Edit Event</h3>
        <button class="modal-close" onclick="closeModal('eb-edit-modal')" style="color:#fff;opacity:.8;font-size:22px;background:none;border:none;cursor:pointer;line-height:1">×</button>
      </div>
      <div class="modal-body" style="padding:24px">
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-bottom:14px">
          <div>
            <label style="display:block;font-size:11px;font-weight:700;color:var(--gray-500);text-transform:uppercase;letter-spacing:.05em;margin-bottom:6px">Event Title <span style="color:#dc2626">*</span></label>
            <input type="text" id="eb-edit-title" value="${ev.title.replace(/"/g,'&quot;')}" style="width:100%;padding:10px 14px;border:1.5px solid var(--gray-200);border-radius:8px;font-size:14px;box-sizing:border-box"/>
          </div>
          <div>
            <label style="display:block;font-size:11px;font-weight:700;color:var(--gray-500);text-transform:uppercase;letter-spacing:.05em;margin-bottom:6px">Short Description</label>
            <input type="text" id="eb-edit-desc" value="${(ev.description||'').replace(/"/g,'&quot;')}" style="width:100%;padding:10px 14px;border:1.5px solid var(--gray-200);border-radius:8px;font-size:14px;box-sizing:border-box"/>
          </div>
        </div>
        <div>
          <label style="display:block;font-size:11px;font-weight:700;color:var(--gray-500);text-transform:uppercase;letter-spacing:.05em;margin-bottom:6px">Event Poster / Image</label>
          <label id="eb-edit-drop-zone" style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;border:2px dashed var(--gray-300);border-radius:10px;padding:32px;cursor:pointer;background:var(--gray-50);transition:border-color .2s"
            ondragover="event.preventDefault();this.style.borderColor='var(--blue)'"
            ondragleave="this.style.borderColor='var(--gray-300)'"
            ondrop="ebEditHandleDrop(event)">
            ${imgPreviewHtml}
            <input type="file" id="eb-edit-file" accept="image/*" style="display:none" onchange="ebEditHandleFile(event)"/>
          </label>
        </div>
      </div>
      <div class="modal-footer" style="padding:16px 24px;border-top:1px solid var(--gray-100);display:flex;justify-content:flex-end;gap:10px">
        <button class="btn btn-secondary" onclick="closeModal('eb-edit-modal')" style="padding:10px 20px;border-radius:8px">Cancel</button>
        <button class="btn btn-primary" onclick="ebSaveEditEvent('${id}')" style="padding:10px 24px;border-radius:8px;background:var(--blue,#2563eb)">Save Changes</button>
      </div>
    </div>`;
  document.body.appendChild(modalEl);
}

function ebEditHandleFile(event){
  const file = event.target.files[0];
  if(!file) return;
  ebEditReadImage(file);
}

function ebEditHandleDrop(event){
  event.preventDefault();
  document.getElementById('eb-edit-drop-zone').style.borderColor = 'var(--gray-300)';
  const file = event.dataTransfer.files[0];
  if(!file || !file.type.startsWith('image/')) return showToast('Please drop an image file','error');
  ebEditReadImage(file);
}

function ebEditReadImage(file){
  if(file.size > 5 * 1024 * 1024){ showToast('Image must be under 5MB','error'); return; }
  const reader = new FileReader();
  reader.onload = function(e){
    ebCompressImage(e.target.result, 1920, 1080, 0.92, function(compressed){
      window._ebEditImageData = compressed;
      const preview = document.getElementById('eb-edit-preview');
      const previewWrap = document.getElementById('eb-edit-preview-wrap');
      const placeholder = document.getElementById('eb-edit-placeholder');
      if(preview){ preview.src = window._ebEditImageData; }
      if(previewWrap) previewWrap.style.display = '';
      if(placeholder) placeholder.style.display = 'none';
    });
  };
  reader.readAsDataURL(file);
}

function ebSaveEditEvent(id){
  const title = (document.getElementById('eb-edit-title')?.value||'').trim();
  const desc  = (document.getElementById('eb-edit-desc')?.value||'').trim();
  if(!title){ showToast('Please enter an event title','error'); return; }
  const ev = (DATA.eventBoard||[]).find(e=>e.id===id);
  if(!ev){ showToast('Event not found','error'); return; }
  ev.title = title;
  ev.description = desc;
  if(window._ebEditImageData) ev.imageData = window._ebEditImageData;
  // if no new image uploaded, keep existing ev.imageData unchanged
  window._ebEditImageData = null;
  saveDB();
  addAuditLog('Edit', `Event updated: "${title}"`);
  showToast('Event updated successfully!','success');
  closeModal('eb-edit-modal');
  renderPage('event-board');
}

/* ============================================================
   STUDENT PORTAL EXPORT FUNCTIONS
   ============================================================ */
function studentExportClassSchedule(){
  const u = STATE.currentUser;
  const studentDept = u?.dept||'';
  const section = studentDept.includes('||') ? studentDept.split('||')[1] : '';
  const courseName = studentDept.includes('||') ? studentDept.split('||')[0] : '';
  const activeAYTerm = (DATA.activeAY||'2025-2026') + ' ' + (DATA.activeTerm||'2nd Semester');
  const selectedAYTerm = STATE._studentClassAYTerm || activeAYTerm;
  const [exportAY, ...termParts] = selectedAYTerm.split(' ');
  const exportTerm = termParts.join(' ');
  const isShs = DATA.shsStrands.some(s => section.startsWith(s.id+'-'));
  const schedSrc = isShs ? DATA.shsSchedule : DATA.collegeSchedule;
  const rows = schedSrc.filter(s => s.section === section && (s.ayTerm||activeAYTerm)===selectedAYTerm);
  const win = window.open('','_blank','width=900,height=700');
  win.document.write(`<!DOCTYPE html><html><head><title>Class Schedule – ${section}</title>
  <style>
    *{box-sizing:border-box;margin:0;padding:0}
    body{font-family:Arial,sans-serif;font-size:12px;padding:24px;color:#111}
    h1{text-align:center;font-size:15px;font-weight:700;text-transform:uppercase;letter-spacing:.04em;margin-bottom:20px}
    .header-box{background:#1e3a8a;color:#fff;text-align:center;padding:10px 16px;border-radius:4px;margin-bottom:14px}
    .header-box h2{font-size:13px;font-weight:700;margin-bottom:2px}
    .header-box p{font-size:12px}
    table{width:100%;border-collapse:collapse;margin-bottom:16px;font-size:11px}
    th{padding:7px 8px;background:#1e3a8a;color:#fff;text-align:center;font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.04em;border:1px solid #ccc}
    td{padding:6px 8px;border:1px solid #ddd;vertical-align:middle}
    tr:nth-child(even) td{background:#f9f9f9}
    .footer{text-align:center;margin-top:12px}
    .footer p{font-size:11px;font-weight:700;margin-bottom:2px}
    .footer small{font-size:10px;color:#555}
    @media print{body{padding:12px}@page{margin:1.2cm}}
  </style></head><body>
  <h1>Weekly Class Schedule</h1>
  <div class="header-box">
    <h2>${exportAY} — ${exportTerm}</h2>
    <p>${courseName}</p>
  </div>
  <div style="display:flex;align-items:center;gap:12px;margin-bottom:14px">
    <span style="font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:.06em">Section Code:</span>
    <span style="border:2px solid #111;padding:5px 20px;font-size:14px;font-weight:700;min-width:120px;text-align:center;display:inline-block">${section}</span>
  </div>
  <table>
    <thead><tr><th>Subject</th><th>Day</th><th>Time</th><th>Room</th><th>Instructor</th></tr></thead>
    <tbody>
      ${rows.map((s,i)=>`<tr><td style="font-weight:600">${s.subject}</td><td style="text-align:center">${s.day}</td><td>${s.start} – ${s.end}</td><td style="text-align:center;font-weight:700">${s.room}</td><td>${s.faculty}</td></tr>`).join('')}
    </tbody>
  </table>
  <div class="footer"><p>${isShs?'Senior High School Department':'College Department'}</p><small>${exportTerm} | ${exportAY}</small></div>
  <script>window.onload=()=>window.print();<\/script></body></html>`);
  win.document.close();
}

function studentExportExamSchedule(){
  const u = STATE.currentUser;
  const studentDept = u?.dept||'';
  const section = studentDept.includes('||') ? studentDept.split('||')[1] : '';
  const courseName = studentDept.includes('||') ? studentDept.split('||')[0] : '';
  const activeAYTerm = (DATA.activeAY||'2025-2026') + ' ' + (DATA.activeTerm||'2nd Semester');
  const selectedAYTerm = STATE._studentExamAYTerm || activeAYTerm;
  const [exportAY, ...termParts] = selectedAYTerm.split(' ');
  const exportTerm = termParts.join(' ');
  const isShs = DATA.shsStrands.some(s => section.startsWith(s.id+'-'));
  const examSrc = isShs ? DATA.examSchedule.shs : DATA.examSchedule.college;
  const myExams = examSrc.filter(e => e.section === section && (e.ayTerm||activeAYTerm)===selectedAYTerm);
  const gradingPeriod = STATE._studentExamGrading || (isShs ? 'Midterm' : 'Prelim');
  const filtered = myExams.filter(e => e.gradingPeriod === gradingPeriod);
  const written = filtered.filter(e => e.examType==='Written'||!e.examType);
  const practical = filtered.filter(e => e.examType==='Practical');

  const buildTable = (label, rows, bg) => {
    if(!rows.length) return `<p style="color:#888;font-size:12px;font-style:italic;margin:4px 0 12px">(No ${label} entries)</p>`;
    return `<table>
      <thead><tr><th style="background:${bg};color:#fff;width:200px">${label}</th><th style="background:${bg};color:#fff">DATE</th><th style="background:${bg};color:#fff">TIME</th><th style="background:${bg};color:#fff;width:60px">ROOM</th><th style="background:${bg};color:#fff">Instructor</th><th style="background:${bg};color:#fff">Proctor</th></tr></thead>
      <tbody>${rows.map((e,i)=>`<tr style="background:${i%2===0?'#fff':'#f9f9f9'}"><td style="font-weight:600;background:#FFF59D">${e.subject}</td><td>${e.date}</td><td>${e.time}</td><td style="font-weight:700;text-align:center">${e.room}</td><td>${e.instructor||e.proctor||'—'}</td><td style="background:#FFCCBC;font-weight:700">${e.proctor||'—'}</td></tr>`).join('')}</tbody>
    </table>`;
  };

  const win = window.open('','_blank','width=900,height=750');
  win.document.write(`<!DOCTYPE html><html><head><title>Exam Schedule – ${section}</title>
  <style>
    *{box-sizing:border-box;margin:0;padding:0}
    body{font-family:Arial,sans-serif;font-size:12px;padding:24px;color:#111}
    h1{text-align:center;font-size:15px;font-weight:700;text-transform:uppercase;letter-spacing:.04em;margin-bottom:20px}
    .header-box{background:#607D8B;color:#fff;text-align:center;padding:10px 16px;border-radius:4px;margin-bottom:14px}
    .header-box h2{font-size:13px;font-weight:700;margin-bottom:2px}
    .header-box p{font-size:12px;font-weight:600}
    table{width:100%;border-collapse:collapse;margin-bottom:16px;font-size:11px}
    th{padding:7px 8px;text-align:center;font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.04em;border:1px solid #ccc}
    td{padding:6px 8px;border:1px solid #ddd;vertical-align:middle}
    .footer{text-align:center;margin-top:8px}
    .footer p{font-size:11px;font-weight:700;margin-bottom:2px}
    .footer small{font-size:10px;color:#555}
    @media print{body{padding:12px}@page{margin:1.2cm}}
  </style></head><body>
  <h1>Schedule of Periodical Examinations</h1>
  <div class="header-box">
    <h2>${exportTerm}, AY ${exportAY}</h2>
    <p>Departmental ${gradingPeriod} EXAM</p>
  </div>
  <div style="display:flex;align-items:center;gap:12px;margin-bottom:14px">
    <span style="font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:.06em">Section Code:</span>
    <span style="border:2px solid #111;padding:5px 20px;font-size:14px;font-weight:700;min-width:120px;text-align:center;display:inline-block">${section}</span>
  </div>
  ${buildTable('WRITTEN EXAMS', written, '#007BFF')}
  ${buildTable('PRACTICAL EXAMS', practical, '#607D8B')}
  <div class="footer"><p>${isShs?'Senior High School Department':'College Department'}</p><small>${gradingPeriod} | ${exportTerm}</small></div>
  <script>window.onload=()=>window.print();<\/script></body></html>`);
  win.document.close();
}


/* ── Day-code helpers (supports full names + short codes: M,T,W,TH,F,S and combos MT,TTH,THF…) ── */
function parseDays(code){
  if(!code) return [];
  const fullMap = {Monday:['M'],Tuesday:['T'],Wednesday:['W'],Thursday:['TH'],Friday:['F'],Saturday:['S']};
  if(fullMap[code]) return fullMap[code];
  const result=[]; let i=0;
  while(i<code.length){
    if(code.substring(i,i+2)==='TH'){result.push('TH');i+=2;}
    else{result.push(code[i]);i++;}
  }
  return result;
}
function daysOverlap(code1,code2){
  if(!code1||!code2) return false;
  const d1=parseDays(code1), d2=parseDays(code2);
  return d1.some(d=>d2.includes(d));
}

function scheduleRow(s, canEdit, type){
  const cMap = {none:'badge-green',warn:'badge-yellow',conflict:'badge-yellow'};
  const cLabel = {none:'Validated',warn:'Overload',conflict:'Overload'};
  const secLocked = isSectionLocked(type, s.section);
  const lockedBy = getSectionLockedBy(type, s.section);
  const role = STATE.currentRole;
  const ownsLock = secLocked && ((role === 'registrar' && lockedBy === 'registrar') || (role === 'admin' && lockedBy === 'admin') || (role === 'dept_head' && lockedBy === 'dept_head'));
  const showActions = canEdit;
  const isRegistrarOrAdmin = (role === 'registrar' || role === 'admin');
  let actionCell = '';
  if(showActions){
    if(ownsLock){
      actionCell = `<td style="display:flex;gap:6px;flex-wrap:wrap"> <button class="btn btn-sm btn-outline" onclick="openEditModal(${s.id},'${type}')">Edit</button> <button class="btn-trash" onclick="deleteEntry(${s.id},'${type}')" title="Delete"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg></button> </td>`;
    } else if(secLocked){
      actionCell = `<td><span style="font-size:11px;color:var(--red,#dc2626);font-weight:600;display:inline-flex;align-items:center;gap:4px">🔒 Locked</span></td>`;
    }
  } else if(isRegistrarOrAdmin){
    // Always render an empty td to keep column alignment when section is published
    actionCell = `<td></td>`;
  }
  return `<tr data-id="${s.id}"> <td><strong>${s.subject}</strong></td> <td>${s.day}</td> <td>${s.start} – ${s.end}</td> <td>${s.room}</td> <td>${s.faculty}</td> <td><span class="badge ${cMap[s.conflict]}">${cLabel[s.conflict]}</span></td> ${actionCell}
  </tr>`;
}

function examRow(e, canEdit, type){
  const isValidated = (e.status === 'Validated' || e.status === 'Confirmed') && e.room && e.proctor;
  const statusBadge = isValidated ? `<span class="badge badge-green">Validated</span>` : `<span class="badge badge-gray">—</span>`;
  const t = type || 'shs';
  const instructor = e.instructor || e.proctor || '—';
  const schedType = t === 'shs' ? 'exam-shs' : 'exam-college';
  const secLocked = isSectionLocked(schedType, e.section);
  let actionCell = '';
  if(canEdit){
    if(secLocked){
      actionCell = `<td><span style="font-size:11px;color:var(--red,#dc2626);font-weight:600;display:inline-flex;align-items:center;gap:4px">🔒 Locked</span></td>`;
    } else {
      actionCell = `<td style="display:flex;gap:6px;align-items:center"> <button class="btn btn-sm btn-outline" onclick="openEditExamModal(${e.id},'${t}')">Edit</button> <button class="btn-trash" onclick="deleteExamEntry(${e.id},'${t}')" title="Delete"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="14" height="14"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg></button> </td>`;
    }
  }
  return `<tr data-id="${e.id}" data-examtype="${e.examType||'Written'}" data-period="${e.gradingPeriod||''}"> <td><strong>${e.subject}</strong></td> <td>${e.date}</td> <td>${e.time}</td> <td>${e.room}</td> <td>${instructor}</td> <td>${e.proctor}</td> <td>${statusBadge}</td> ${actionCell}
  </tr>`;
}


function openEditExamModal(id, type){
  const src = type==='shs' ? DATA.examSchedule.shs : DATA.examSchedule.college;
  const e = src.find(x=>x.id===id);
  if(!e) return;
  const schedType = type==='shs' ? 'exam-shs' : 'exam-college';
  if(isSectionLocked(schedType, e.section)){ showToast(`Section ${e.section} is locked. Toggle to unlock first.`,'error'); return; }
  // Build a simple edit modal dynamically
  const existingModal = document.getElementById('exam-edit-modal');
  if(existingModal) existingModal.remove();
  const roomOpts = DATA.rooms.map(r=>`<option value="${r.id}"${r.id===e.room?' selected':''}>${r.id}</option>`).join('');
  const statusOpts = ['Validated'].map(s=>`<option${s===e.status?' selected':''}>${s}</option>`).join('');
  const modal = document.createElement('div');
  modal.id = 'exam-edit-modal';
  modal.className = 'modal-overlay show';
  modal.innerHTML = `
  <div class="modal" style="max-width:480px"> <div class="modal-header"> <h3>Edit Exam Entry</h3> <button class="modal-close" onclick="document.getElementById('exam-edit-modal').remove()">×</button> </div> <div class="modal-body"> <div class="grid-2" style="gap:12px"> <div class="form-group" style="margin:0;grid-column:span 2"> <label>Subject</label> <input type="text" id="ee-subject" value="${e.subject}" style="width:100%;padding:10px 14px;border:1.5px solid var(--gray-200);border-radius:8px"/> </div> <div class="form-group" style="margin:0"> <label>Date</label> <input type="date" id="ee-date" value="${e.date}" style="width:100%;padding:10px 14px;border:1.5px solid var(--gray-200);border-radius:8px"/> </div> <div class="form-group" style="margin:0"> <label>Time</label> <input type="text" id="ee-time" value="${e.time}" placeholder="e.g. 7:00 AM–9:00 AM" style="width:100%;padding:10px 14px;border:1.5px solid var(--gray-200);border-radius:8px"/> </div> <div class="form-group" style="margin:0"> <label>Room</label> <select id="ee-room" style="width:100%;padding:10px 14px;border:1.5px solid var(--gray-200);border-radius:8px">${roomOpts}</select> </div> <div class="form-group" style="margin:0"> <label>Instructor</label> <input type="text" id="ee-instructor" value="${e.instructor||e.proctor||''}" style="width:100%;padding:10px 14px;border:1.5px solid var(--gray-200);border-radius:8px"/> </div> <div class="form-group" style="margin:0"> <label>Proctor</label> <input type="text" id="ee-proctor" value="${e.proctor||''}" style="width:100%;padding:10px 14px;border:1.5px solid var(--gray-200);border-radius:8px"/> </div> <div class="form-group" style="margin:0;grid-column:span 2"> <label>Status</label> <select id="ee-status" style="width:100%;padding:10px 14px;border:1.5px solid var(--gray-200);border-radius:8px">${statusOpts}</select> </div> </div> </div> <div class="modal-footer"> <button class="btn btn-secondary" onclick="document.getElementById('exam-edit-modal').remove()">Cancel</button> <button class="btn btn-primary" onclick="saveExamEdit(${id},'${type}')">Save Changes</button> </div> </div>`;
  document.body.appendChild(modal);
}

function saveExamEdit(id, type){
  const src = type==='shs' ? DATA.examSchedule.shs : DATA.examSchedule.college;
  const e = src.find(x=>x.id===id);
  if(!e){ showToast('Exam entry not found','error'); return; }
  const _eeSubj = document.getElementById('ee-subject').value;
  const _eeDate = document.getElementById('ee-date').value;
  const _eeTime = document.getElementById('ee-time').value;
  const _eeRoom = document.getElementById('ee-room').value;
  const _eeInstr = document.getElementById('ee-instructor').value;
  const _eeProctor = document.getElementById('ee-proctor').value;
  // Preventive validation
  const _eeConflict = checkExamConflict(src, { date: _eeDate, time: _eeTime, room: _eeRoom, instructor: _eeInstr, proctor: _eeProctor, section: e.section, gradingPeriod: e.gradingPeriod }, id);
  if(_eeConflict){
    const reasons = [];
    if(_eeConflict.room === _eeRoom) reasons.push('Room');
    if(_eeConflict.proctor === _eeProctor || _eeConflict.instructor === _eeInstr) reasons.push('Proctor/Instructor');
    if(_eeConflict.section === e.section) reasons.push('Section');
    showToast(`⛔ Cannot save — ${reasons.join('/')} conflict with "${_eeConflict.subject}" (${_eeConflict.section}, ${_eeConflict.date} ${_eeConflict.time})`, 'error');
    return;
  }
  e.subject    = _eeSubj;
  e.date       = _eeDate;
  e.time       = _eeTime;
  e.room       = _eeRoom;
  e.instructor = _eeInstr;
  e.proctor    = _eeProctor;
  e.status  = (e.room && e.proctor) ? 'Validated' : 'Pending';
  saveDB();
  notifyExamAssigned(e.section, e.subject, e.instructor||'', e.proctor||'');
  document.getElementById('exam-edit-modal').remove();
  navigateTo('exam');
}

function generateSeating(){
  const names = ['J. Cruz','M. Lim','C. Santos','A. Reyes','P. Garcia','T. Mendoza',
    'L. Tan','R. Uy','J. Go','M. Dy','C. Chua','A. Sy','K. Co','S. Lao','W. Ong',
    'B. Yap','D. Ng','F. Lee','H. Kim','I. Park','J. Choi','K. Bae','L. Kang',
    'M. Han','N. Lee','O. Cho','P. Yoon','Q. Jung','R. Oh','S. Kwon'];
  return names.map((n,i)=>`<div class="seat occupied" title="Seat ${i+1}">${n}</div>`).join('')
    + Array(10).fill(0).map((_,i)=>`<div class="seat empty" title="Empty">—</div>`).join('');
}

/* ============================================================
   DEPT HEAD EXAM HELPERS
   ============================================================ */

/* ============================================================
   EXAM CONFLICT CHECKER (Preventive Validation 2.3.1)
   Checks: same room + same date + overlapping time
           OR same proctor/instructor + same date + overlapping time
           OR same section + same date + overlapping time (grading period scoped)
   Returns the first conflicting entry or null.
   ============================================================ */
function checkExamConflict(src, { date, time, room, instructor, proctor, section, gradingPeriod }, excludeId){
  if(!date || !time) return null;
  // Parse time range "HH:MM AM–HH:MM AM"
  const parseExamTime = t => {
    if(!t) return [0,0];
    const parts = t.replace(/–/g,'–').split('–');
    return [timeToNum(parts[0]?.trim()), timeToNum(parts[1]?.trim())];
  };
  const [newS, newE] = parseExamTime(time);
  if(!newS && !newE) return null;

  return src.find(e => {
    if(excludeId != null && e.id === excludeId) return false;
    if(e.date !== date) return false;
    const [eS, eE] = parseExamTime(e.time);
    if(!timesOverlap2(eS, eE, newS, newE)) return false;
    const sameRoom      = room      && e.room      && e.room      === room;
    const sameProctor   = proctor   && e.proctor   && e.proctor   === proctor;
    const sameInstructor= instructor&& e.instructor&& e.instructor=== instructor;
    const sameSection   = section   && e.section   && e.section   === section
                          && (e.gradingPeriod||'') === (gradingPeriod||'');
    return sameRoom || sameProctor || sameInstructor || sameSection;
  }) || null;
}
// Numeric overlap (already have timesOverlap using AM/PM strings; this one works on plain numbers)
function timesOverlap2(s1, e1, s2, e2){ return s1 < e2 && s2 < e1; }
function addExamEntry(type, examType, section, grading){
  const src = type==='shs' ? DATA.examSchedule.shs : DATA.examSchedule.college;
  const tab = type;
  const subjectEl = document.getElementById('new-exam-'+tab+'-subject');
  const dateEl    = document.getElementById('new-exam-'+tab+'-date');
  const timeStartEl = document.getElementById('new-exam-'+tab+'-time-start');
  const timeEndEl   = document.getElementById('new-exam-'+tab+'-time-end');
  const roomEl    = document.getElementById('new-exam-'+tab+'-room');
  const instrEl   = document.getElementById('new-exam-'+tab+'-proctor-instructor');
  const proctorEl = document.getElementById('new-exam-'+tab+'-proctor');
  const subject = subjectEl?.value || '';
  const date    = dateEl?.value || '';
  if(!subject){ showToast('Please enter a subject','error'); return; }
  const time = (timeStartEl?.value||'7:00 AM') + '–' + (timeEndEl?.value||'9:00 AM');
  const newId = Math.max(...src.map(e=>e.id||0), 0) + 1;
  const ayTerm = STATE.examAYTerm || '2025-2026 2nd Semester';
  const _examRoom = roomEl?.value || '';
  const _examInstr = instrEl?.value || '';
  const _examProctor = proctorEl?.value || '';
  // Preventive validation
  const _dhExamConflict = checkExamConflict(src, { date, time: (timeStartEl?.value||'7:00 AM')+'–'+(timeEndEl?.value||'9:00 AM'), room: _examRoom, instructor: _examInstr, proctor: _examProctor, section, gradingPeriod: grading }, null);
  if(_dhExamConflict){
    const reasons = [];
    if(_dhExamConflict.room === _examRoom) reasons.push('Room');
    if(_dhExamConflict.proctor === _examProctor || _dhExamConflict.instructor === _examInstr) reasons.push('Proctor/Instructor');
    if(_dhExamConflict.section === section) reasons.push('Section');
    showToast(`⛔ Cannot add — ${reasons.join('/')} conflict with "${_dhExamConflict.subject}" (${_dhExamConflict.section}, ${_dhExamConflict.date} ${_dhExamConflict.time})`, 'error');
    return;
  }
  src.push({
    id: newId, subject, date, time,
    room: _examRoom,
    instructor: _examInstr,
    proctor: _examProctor,
    section, gradingPeriod: grading,
    examType: examType || 'Written',
    status: 'Pending',
    ayTerm
  });
  saveDB();
  addAuditLog('Create', `Dept Head added ${examType} exam: ${subject} for ${section}`);
  notifyExamAssigned(section, subject, _examInstr, _examProctor);
  navigateTo('dh-exam');
}

function addPracticalExamPrompt(type, section, grading){
  // Build a quick add modal for practical exams
  const existingModal = document.getElementById('practical-exam-modal');
  if(existingModal) existingModal.remove();
  const roomOpts = DATA.rooms.map(r=>`<option value="${r.id}">${r.id}</option>`).join('');
  const facOpts = DATA.faculty.map(f=>`<option value="${f.name}">${f.name}</option>`).join('');
  const modal = document.createElement('div');
  modal.id = 'practical-exam-modal';
  modal.className = 'modal-overlay show';
  modal.innerHTML = `
  <div class="modal" style="max-width:500px">
    <div class="modal-header"><h3>Add Practical Exam</h3><button class="modal-close" onclick="document.getElementById('practical-exam-modal').remove()">×</button></div>
    <div class="modal-body">
      <div class="grid-2" style="gap:12px">
        <div class="form-group" style="margin:0;grid-column:span 2">
          <label>Subject</label>
          <input type="text" id="pe-subject" placeholder="e.g. Computer Programming" style="width:100%;padding:10px 14px;border:1.5px solid var(--gray-200);border-radius:8px"/>
        </div>
        <div class="form-group" style="margin:0"><label>Date</label><input type="date" id="pe-date" style="width:100%;padding:10px 14px;border:1.5px solid var(--gray-200);border-radius:8px"/></div>
        <div class="form-group" style="margin:0">
          <label>Time</label>
          <div style="display:flex;align-items:center;gap:6px">
            <select id="pe-time-start" style="flex:1;padding:10px 8px;border:1.5px solid var(--gray-200);border-radius:8px;font-size:13px">${buildTimeOptions('7:00 AM')}</select>
            <span>–</span>
            <select id="pe-time-end" style="flex:1;padding:10px 8px;border:1.5px solid var(--gray-200);border-radius:8px;font-size:13px">${buildEndTimeOptions('9:00 AM')}</select>
          </div>
        </div>
        <div class="form-group" style="margin:0"><label>Room</label><select id="pe-room" style="width:100%;padding:10px 14px;border:1.5px solid var(--gray-200);border-radius:8px">${roomOpts}</select></div>
        <div class="form-group" style="margin:0"><label>Instructor</label><select id="pe-instructor" style="width:100%;padding:10px 14px;border:1.5px solid var(--gray-200);border-radius:8px">${facOpts}</select></div>
        <div class="form-group" style="margin:0;grid-column:span 2"><label>Proctor</label><select id="pe-proctor" style="width:100%;padding:10px 14px;border:1.5px solid var(--gray-200);border-radius:8px">${facOpts}</select></div>
      </div>
    </div>
    <div class="modal-footer">
      <button class="btn btn-secondary" onclick="document.getElementById('practical-exam-modal').remove()">Cancel</button>
      <button class="btn btn-primary" onclick="savePracticalExam('${type}','${section}','${grading}')">Add Practical Exam</button>
    </div>
  </div>`;
  document.body.appendChild(modal);
}

function savePracticalExam(type, section, grading){
  const subject = document.getElementById('pe-subject')?.value?.trim();
  if(!subject){ showToast('Please enter a subject','error'); return; }
  const src = type==='shs' ? DATA.examSchedule.shs : DATA.examSchedule.college;
  const newId = Math.max(...src.map(e=>e.id||0), 0) + 1;
  const time = (document.getElementById('pe-time-start')?.value||'7:00 AM') + '–' + (document.getElementById('pe-time-end')?.value||'9:00 AM');
  const _peDate = document.getElementById('pe-date')?.value||'';
  const _peRoom = document.getElementById('pe-room')?.value||'';
  const _peInstr = document.getElementById('pe-instructor')?.value||'';
  const _peProctor = document.getElementById('pe-proctor')?.value||'';
  // Preventive validation
  const _peConflict = checkExamConflict(src, { date: _peDate, time, room: _peRoom, instructor: _peInstr, proctor: _peProctor, section, gradingPeriod: grading }, null);
  if(_peConflict){
    const reasons = [];
    if(_peConflict.room === _peRoom) reasons.push('Room');
    if(_peConflict.proctor === _peProctor || _peConflict.instructor === _peInstr) reasons.push('Proctor/Instructor');
    if(_peConflict.section === section) reasons.push('Section');
    showToast(`⛔ Cannot add — ${reasons.join('/')} conflict with "${_peConflict.subject}" (${_peConflict.section}, ${_peConflict.date} ${_peConflict.time})`, 'error');
    return;
  }
  src.push({
    id: newId, subject,
    date: _peDate,
    time,
    room: _peRoom,
    instructor: _peInstr,
    proctor: _peProctor,
    section, gradingPeriod: grading,
    examType: 'Practical',
    status: 'Pending',
    ayTerm: STATE.examAYTerm||'2025-2026 2nd Semester'
  });
  captureScheduleVersion(`Added exam: ${subject} (${section})`, 'Exam Scheduling');
  saveDB();
  addAuditLog('Create', `Dept Head added Practical exam: ${subject} for ${section}`);
  notifyExamAssigned(section, subject, _peInstr, _peProctor);
  document.getElementById('practical-exam-modal')?.remove();
  navigateTo('dh-exam');
}

function deleteExamEntry(id, type){
  const src = type==='shs' ? DATA.examSchedule.shs : DATA.examSchedule.college;
  const entry = src.find(e=>e.id===id);
  if(!entry){ showToast('Entry not found','error'); return; }
  confirmAction('Delete Exam Entry', 'Are you sure you want to delete this exam entry?', ()=>{
    const toDelete = src.find(e=>e.id===id);
    captureScheduleVersion(`Deleted exam: ${toDelete?.subject||'entry'} (${toDelete?.section||''})`, 'Exam Scheduling');
    const idx = src.findIndex(e=>e.id===id);
    if(idx>-1) src.splice(idx,1);
    saveDB();
    addAuditLog('Delete', `Deleted ${type.toUpperCase()} exam entry`);
    navigateTo(STATE.currentPage);
  });
}

function openExamEditModal(id, type){
  const src = type==='shs' ? DATA.examSchedule.shs : DATA.examSchedule.college;
  const e = src.find(x=>x.id===id);
  if(!e) return;
  const schedType = type==='shs' ? 'exam-shs' : 'exam-college';
  if(isSectionLocked(schedType, e.section)){ showToast(`Section ${e.section} is locked. Toggle to unlock first.`,'error'); return; }
  const existingModal = document.getElementById('exam-edit-modal');
  if(existingModal) existingModal.remove();
  const roomOpts = DATA.rooms.map(r=>`<option value="${r.id}"${r.id===e.room?' selected':''}>${r.id}</option>`).join('');
  const facOpts = DATA.faculty.map(f=>`<option value="${f.name}"${f.name===(e.instructor||e.proctor)?` selected`:''}>${f.name}</option>`).join('');
  const proctorOpts = DATA.faculty.map(f=>`<option value="${f.name}"${f.name===e.proctor?' selected':''}>${f.name}</option>`).join('');
  const modal = document.createElement('div');
  modal.id = 'exam-edit-modal';
  modal.className = 'modal-overlay show';
  modal.innerHTML = `
  <div class="modal" style="max-width:480px">
    <div class="modal-header"><h3>Edit Exam Entry</h3><button class="modal-close" onclick="document.getElementById('exam-edit-modal').remove()">×</button></div>
    <div class="modal-body">
      <div class="grid-2" style="gap:12px">
        <div class="form-group" style="margin:0;grid-column:span 2"><label>Subject</label><input type="text" id="ee-subject" value="${e.subject||''}" style="width:100%;padding:10px 14px;border:1.5px solid var(--gray-200);border-radius:8px"/></div>
        <div class="form-group" style="margin:0"><label>Date</label><input type="date" id="ee-date" value="${e.date||''}" style="width:100%;padding:10px 14px;border:1.5px solid var(--gray-200);border-radius:8px"/></div>
        <div class="form-group" style="margin:0"><label>Time</label><input type="text" id="ee-time" value="${e.time||''}" placeholder="e.g. 7:00 AM–9:00 AM" style="width:100%;padding:10px 14px;border:1.5px solid var(--gray-200);border-radius:8px"/></div>
        <div class="form-group" style="margin:0"><label>Room</label><select id="ee-room" style="width:100%;padding:10px 14px;border:1.5px solid var(--gray-200);border-radius:8px">${roomOpts}</select></div>
        <div class="form-group" style="margin:0"><label>Instructor</label><select id="ee-instructor" style="width:100%;padding:10px 14px;border:1.5px solid var(--gray-200);border-radius:8px">${facOpts}</select></div>
        <div class="form-group" style="margin:0;grid-column:span 2"><label>Proctor</label><select id="ee-proctor" style="width:100%;padding:10px 14px;border:1.5px solid var(--gray-200);border-radius:8px">${proctorOpts}</select></div>
      </div>
    </div>
    <div class="modal-footer">
      <button class="btn btn-secondary" onclick="document.getElementById('exam-edit-modal').remove()">Cancel</button>
      <button class="btn btn-primary" onclick="saveDhExamEdit(${id},'${type}')">Save Changes</button>
    </div>
  </div>`;
  document.body.appendChild(modal);
}

function saveDhExamEdit(id, type){
  const src = type==='shs' ? DATA.examSchedule.shs : DATA.examSchedule.college;
  const e = src.find(x=>x.id===id);
  if(!e){ showToast('Exam entry not found','error'); return; }
  const _dhEeSubj  = document.getElementById('ee-subject')?.value||e.subject;
  const _dhEeDate  = document.getElementById('ee-date')?.value||e.date;
  const _dhEeTime  = document.getElementById('ee-time')?.value||e.time;
  const _dhEeRoom  = document.getElementById('ee-room')?.value||e.room;
  const _dhEeInstr = document.getElementById('ee-instructor')?.value||e.instructor;
  const _dhEeProctor = document.getElementById('ee-proctor')?.value||e.proctor;
  // Preventive validation
  const _dhEeConflict = checkExamConflict(src, { date: _dhEeDate, time: _dhEeTime, room: _dhEeRoom, instructor: _dhEeInstr, proctor: _dhEeProctor, section: e.section, gradingPeriod: e.gradingPeriod }, id);
  if(_dhEeConflict){
    const reasons = [];
    if(_dhEeConflict.room === _dhEeRoom) reasons.push('Room');
    if(_dhEeConflict.proctor === _dhEeProctor || _dhEeConflict.instructor === _dhEeInstr) reasons.push('Proctor/Instructor');
    if(_dhEeConflict.section === e.section) reasons.push('Section');
    showToast(`⛔ Cannot save — ${reasons.join('/')} conflict with "${_dhEeConflict.subject}" (${_dhEeConflict.section}, ${_dhEeConflict.date} ${_dhEeConflict.time})`, 'error');
    return;
  }
  e.subject    = _dhEeSubj;
  e.date       = _dhEeDate;
  e.time       = _dhEeTime;
  e.room       = _dhEeRoom;
  e.instructor = _dhEeInstr;
  e.proctor    = _dhEeProctor;
  e.status     = (e.room && e.proctor) ? 'Validated' : 'Pending';
  captureScheduleVersion(`Edited exam: ${e.subject} (${e.section})`, 'Exam Scheduling');
  saveDB();
  document.getElementById('exam-edit-modal')?.remove();
  navigateTo(STATE.currentPage);
}


/* ============================================================
   INTERACTIVITY FUNCTIONS
   ============================================================ */
function switchTab(groupId, targetId, btn){
  const group = document.getElementById(groupId);
  group.querySelectorAll('.tab-btn').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');
  // Find sibling panes (next siblings after the tab bar)
  const panes = document.querySelectorAll(`#${targetId}`);
  // Hide all tab-pane siblings
  const allPanes = document.querySelectorAll('.tab-pane');
  allPanes.forEach(p=>{
    if(p.id.startsWith(groupId.replace('-tabs','')) || 
       p.id.startsWith('sched-') || p.id.startsWith('exam-') || p.id.startsWith('faculty-') || p.id.startsWith('student-'))
      p.classList.remove('active');
  });
  document.getElementById(targetId)?.classList.add('active');
}

function filterSchedule(type, section){
  // Save the selected section into STATE before re-rendering
  if(section && section !== 'all'){
    if(type === 'shs') STATE.shsSection = section;
    else STATE.collegeSection = section;
  }
  // Full page re-render: guarantees banner, toggle, add-row, and overlay
  // are always 100% consistent with DATA.lockedSections for THIS section only.
  renderPage(type === 'shs' ? 'shs-schedule' : 'college-schedule');
  // Sync subject dropdown
  const resolvedSection = (section && section !== 'all') ? section
    : (type === 'shs' ? STATE.shsSection : STATE.collegeSection) || '';
  if(resolvedSection) refreshSubjectDropdown('schedule', type, resolvedSection);
}

function updateScheduleTitle(type, section){
  const titleEl = document.getElementById(type+'-schedule-title');
  if(!titleEl) return;
  if(!section || section === 'all'){
    titleEl.textContent = type==='shs' ? 'Senior High School Class Schedule' : 'Tertiary Class Schedule';
    return;
  }
  titleEl.textContent = section + ' Class Schedule';
}

function updateExamTitle(type, section){
  const titleEl = document.getElementById('exam-'+type+'-title');
  if(!titleEl) return;
  if(!section || section === 'all'){
    titleEl.textContent = type==='shs' ? 'SHS Exam Schedule' : 'Tertiary Exam Schedule';
    return;
  }
  titleEl.textContent = section + ' Exam Schedule';
}



function buildModalSubjectField(type, sectionId, selectedSubject){
  const wrap = document.getElementById('sm-subject-wrap');
  if(!wrap) return;
  const hasSub = hasSubjectsForSection(type, sectionId);
  if(hasSub){
    const opts = getSubjectOptions(type, sectionId, selectedSubject||'');
    wrap.innerHTML = `<select id="sm-subject" onchange="checkModalConflict()" style="width:100%;padding:10px 14px;border:1.5px solid var(--gray-200);border-radius:8px">${opts}</select>`;
  } else {
    wrap.innerHTML = `<input type="text" id="sm-subject" placeholder="e.g. Mathematics" oninput="checkModalConflict()" value="${(selectedSubject||'').replace(/"/g,'&quot;')}" style="width:100%;padding:10px 14px;border:1.5px solid var(--gray-200);border-radius:8px"/>`;
  }
}

function buildModalSectionOpts(type, selectedSection, selectedFaculty, selectedRoom){
  // Faculty
  const facSel = document.getElementById('sm-faculty');
  if(facSel){
    facSel.innerHTML = DATA.faculty.map(f=>`<option value="${f.name}"${f.name===selectedFaculty?' selected':''}>${f.name}</option>`).join('');
  }
  // Room
  const roomSel = document.getElementById('sm-room');
  if(roomSel){
    roomSel.innerHTML = DATA.rooms.map(r=>`<option value="${r.id}"${r.id===selectedRoom?' selected':''}>${r.id} – ${r.name}</option>`).join('');
  }
  // Section
  const sel = document.getElementById('sm-section');
  if(!sel) return;
  let opts = '';
  if(!type || type==='shs'){
    DATA.shsStrands.forEach(s=>s.sections.forEach(sec=>{
      const v = s.id+'-'+sec.name;
      opts += `<option value="${v}"${v===selectedSection?' selected':''}>${v}</option>`;
    }));
  }
  if(!type || type==='college'){
    DATA.collegeCourses.forEach(c=>c.sections.forEach(sec=>{
      const v = c.id+'-'+sec.name;
      opts += `<option value="${v}"${v===selectedSection?' selected':''}>${v}${sec.merged?' (Merged)':''}</option>`;
    }));
  }
  sel.innerHTML = opts || '<option value="">No sections available</option>';
  // Refresh subject dropdown whenever section changes
  sel.onchange = function(){
    checkModalConflict();
    const t = document.getElementById('schedule-modal')?.dataset?.editType || type || 'shs';
    buildModalSubjectField(t, this.value, '');
  };
}

function openScheduleModal(type){
  document.getElementById('sched-modal-title').textContent = 'Add Schedule Entry – '+type.toUpperCase();
  // Clear all form fields
  setDayPicker('sm-day-picker', 'M');
  document.getElementById('sm-start').innerHTML = buildModalStartTimes('7:00 AM');
  document.getElementById('sm-start').value = '7:00 AM';
  updateModalEndTimes('8:00 AM');
  // For dept head: lock section options to their dept only
  if(STATE.currentRole === 'dept_head'){
    const dhType = getDeptType();
    buildModalSectionOpts(dhType);
  } else {
    buildModalSectionOpts(type);
  }
  // Read the section that was actually selected in the dropdown (after it's built)
  const resolvedSection = document.getElementById('sm-section')?.value
    || (type==='shs'
      ? (STATE.shsSection || (DATA.shsStrands[0]?.id+'-'+DATA.shsStrands[0]?.sections[0]?.name||''))
      : (STATE.collegeSection || (DATA.collegeCourses[0]?.id+'-'+DATA.collegeCourses[0]?.sections[0]?.name||'')));
  buildModalSubjectField(type, resolvedSection, '');
  document.getElementById('sm-conflict-alert').classList.add('hidden');
  document.getElementById('sm-suggest-card').classList.add('hidden');
  // Clear edit context
  const modal = document.getElementById('schedule-modal');
  modal.dataset.editId = '';
  modal.dataset.editType = type;
  modal.classList.add('show');
  // Always show Generate Draft button for new entries
  const draftBtn = document.getElementById('sm-generate-draft-btn');
  if(draftBtn) draftBtn.style.display = 'inline-flex';
}

/* ============================================================
   GENERATE DRAFT SCHEDULE
   ============================================================ */
let _draftModal_type = '';
let _draftModal_section = '';
let _pendingDraftEntries = [];

function openGenerateDraftDirectly(type, section){
  // Called directly from the page button (after Create Schedule locks the section)
  _draftModal_type    = type;
  _draftModal_section = section;
  _pendingDraftEntries = [];
  const prev = document.getElementById('gd-preview');
  const warn = document.getElementById('gd-warn');
  if(prev) prev.style.display='none';
  if(warn) warn.style.display='none';
  document.getElementById('generate-draft-modal').classList.add('show');
}

function openGenerateDraftModal(){
  const modal = document.getElementById('schedule-modal');
  const type    = modal.dataset.editType || 'shs';
  const section = document.getElementById('sm-section')?.value || '';
  _draftModal_type    = type;
  _draftModal_section = section;
  _pendingDraftEntries = [];
  // Reset preview/warn
  const prev = document.getElementById('gd-preview');
  const warn = document.getElementById('gd-warn');
  if(prev){ prev.style.display='none'; }
  if(warn){ warn.style.display='none'; }
  // Close the add modal (don't save), open draft modal
  document.getElementById('schedule-modal').classList.remove('show');
  document.getElementById('generate-draft-modal').classList.add('show');
}

function _gdGetSubjectsForSection(type, section){
  // Get subjects list for the section from DATA.subjects
  if(type === 'shs'){
    const dashIdx = section.indexOf('-');
    if(dashIdx < 0) return [];
    const strandId = section.substring(0, dashIdx);
    const afterStrand = section.replace(strandId+'-','');
    // key like ABM-11 or ABM-12 (strip letter suffix A/B)
    const gradeNum = afterStrand.replace(/[A-Za-z]+$/,'');
    const key = strandId + '-' + (isNaN(parseInt(gradeNum)) ? afterStrand : gradeNum);
    return DATA.subjects?.shs?.[key] || [];
  } else {
    const dashIdx = section.indexOf('-');
    if(dashIdx < 0) return [];
    const courseId = section.substring(0, dashIdx);
    const afterCourse = section.replace(courseId+'-','');
    // key like BSIT-1 or BSIT-2 (strip letter suffix A/B)
    const yearNum = afterCourse.replace(/[A-Za-z]+$/,'');
    const key = courseId + '-' + (isNaN(parseInt(yearNum)) ? afterCourse : yearNum);
    return DATA.subjects?.college?.[key] || [];
  }
}

function _gdGetAvailableFaculty(type, day, start, end, existingEntries, excludeAssigned){
  // Faculty available for the time slot (not already teaching at this time/day)
  const src = type==='shs' ? DATA.shsSchedule : DATA.collegeSchedule;
  const allEntries = [...src, ...existingEntries];
  return DATA.faculty.filter(f => {
    if(!f.active && f.active !== undefined) return false;
    // Check not already assigned at this time
    const busy = allEntries.some(e =>
      e.faculty === f.name && daysOverlap(e.day, day) && timesOverlap(e.start, e.end, start, end)
    );
    if(busy) return false;
    // Check faculty load limits
    const currentUnits = allEntries.filter(e => e.faculty === f.name).length;
    const maxUnits = f.maxUnits || 6;
    if(currentUnits >= maxUnits) return false;
    // Exclude already assigned subjects in this draft
    if(excludeAssigned && excludeAssigned.has(f.name)){
      // Allow faculty to teach multiple subjects
    }
    return true;
  });
}

function _gdGetAvailableRoom(type, day, start, end, existingEntries){
  const src = type==='shs' ? DATA.shsSchedule : DATA.collegeSchedule;
  const allEntries = [...src, ...existingEntries];
  return DATA.rooms.find(r => {
    if(r.status !== 'Available') return false;
    const busy = allEntries.some(e =>
      e.room === r.id && daysOverlap(e.day, day) && timesOverlap(e.start, e.end, start, end)
    );
    return !busy;
  });
}

function _gdAddMinutesToTime(timeStr, minutes){
  // Convert "8:00 AM" + 90 → "9:30 AM"
  const num = timeToNum(timeStr);
  const totalH = num + minutes/60;
  let h = Math.floor(totalH);
  let m = Math.round((totalH - h) * 60);
  if(m === 60){ h++; m = 0; }
  const ampm = h < 12 ? 'AM' : 'PM';
  const h12 = h > 12 ? h-12 : (h === 0 ? 12 : h);
  const mStr = m === 0 ? '00' : '30';
  return `${h12}:${mStr} ${ampm}`;
}

function _gdDaysFromPattern(pattern){
  // Returns array of day codes for a pattern like "MWF" → ["M","W","F"]
  const map = {
    'MWF': ['M','W','F'],
    'TTH': ['T','TH'],
    'MTH': ['M','T','TH'],
    'MTWF': ['M','T','W','F'],
    'DAILY': ['M','T','W','TH','F'],
  };
  return map[pattern] || ['M','W','F'];
}

function _gdGenerateDraftEntries(previewOnly){
  const type    = _draftModal_type;
  const section = _draftModal_section;
  const pattern  = document.getElementById('gd-days-pattern')?.value || 'MWF';
  const startTime = document.getElementById('gd-start-time')?.value || '8:00 AM';
  const duration = parseInt(document.getElementById('gd-duration')?.value || '90');
  const breakMins= parseInt(document.getElementById('gd-break')?.value || '30');

  const subjects = _gdGetSubjectsForSection(type, section);
  if(!subjects.length){
    return { entries: [], warnings: ['No subjects found for this section. Please add subjects first in Subject Management.'] };
  }

  // pattern is the day value stored per entry (e.g. "MWF", "TTH")
  // Each subject gets the full pattern as its day (matches how daysOverlap works)
  const ayTerm = type === 'shs' ? STATE.shsAYTerm : STATE.collegeAYTerm;
  const warnings = [];
  const entries  = [];
  const assignedFaculty = new Set();

  // Check existing entries for this section to avoid duplicates
  const src = type === 'shs' ? DATA.shsSchedule : DATA.collegeSchedule;
  const existingSubjects = new Set(
    src.filter(e => e.section === section && e.ayTerm === ayTerm).map(e => e.subject)
  );

  // Subjects to schedule (skip already scheduled)
  const toSchedule = subjects.filter(s => !existingSubjects.has(s));
  if(!toSchedule.length){
    return { entries: [], warnings: ['All subjects for this section are already scheduled.'] };
  }

  // Each subject is assigned the selected day pattern with sequential time slots
  let currentTime = startTime;
  let nextId = Math.max(...[...src.map(e=>e.id), 0], 0) + 1;

  for(const subject of toSchedule){
    const day = pattern; // e.g. "MWF", "TTH", "DAILY"
    const start = currentTime;
    const end   = _gdAddMinutesToTime(start, duration);

    // Check if end time is past 9PM
    if(timeToNum(end) > timeToNum('9:00 PM')){
      warnings.push(`Could not schedule "${subject}" — no more time slots available (past 9:00 PM).`);
      continue;
    }

    // Find available faculty
    const availFaculty = _gdGetAvailableFaculty(type, day, start, end, entries, assignedFaculty);
    const faculty = availFaculty[0];
    if(!faculty){
      warnings.push(`No available faculty for "${subject}" (${day} ${start}–${end}). Assign manually after applying.`);
    }

    // Find available room
    const room = _gdGetAvailableRoom(type, day, start, end, entries);
    if(!room){
      warnings.push(`No available room for "${subject}" (${day} ${start}–${end}). Assign manually after applying.`);
    }

    // Check section time conflict
    const secConflict = [...src, ...entries].some(e =>
      e.section === section && daysOverlap(e.day, day) && timesOverlap(e.start, e.end, start, end)
    );
    if(secConflict){
      warnings.push(`Time conflict for section on ${day} ${start}–${end} for "${subject}". Adjusting to next slot.`);
      currentTime = _gdAddMinutesToTime(end, breakMins);
      continue;
    }

    entries.push({
      id: nextId++,
      subject,
      faculty: faculty ? faculty.name : '— Unassigned —',
      room: room ? room.id : '— No Room —',
      day,
      start,
      end,
      section,
      conflict: 'none',
      ayTerm: ayTerm || '2025-2026 2nd Semester',
      isDraft: true
    });

    if(faculty) assignedFaculty.add(faculty.name);
    // Advance time slot for next subject
    currentTime = _gdAddMinutesToTime(end, breakMins);
  }

  return { entries, warnings };
}

function previewDraftSchedule(){
  const { entries, warnings } = _gdGenerateDraftEntries(true);
  _pendingDraftEntries = entries;
  const prev = document.getElementById('gd-preview');
  const prevList = document.getElementById('gd-preview-list');
  const warn = document.getElementById('gd-warn');

  if(entries.length){
    let html = '';
    entries.forEach((e,i) => {
      const dayLabel = {'M':'Mon','T':'Tue','W':'Wed','TH':'Thu','F':'Fri','S':'Sat','MTH':'Mon/Tue/Thu','MWF':'Mon/Wed/Fri','TTH':'Tue/Thu','MTWF':'Mon-Wed-Fri','DAILY':'Mon-Fri'}[e.day] || e.day;
      html += `<div style="padding:7px 0;border-bottom:1px solid #bbf7d0;display:grid;grid-template-columns:1fr auto;align-items:center;gap:8px">
        <div>
          <div style="font-weight:700;font-size:12px;color:#166534">${i+1}. ${e.subject}</div>
          <div style="font-size:11px;color:#15803d;margin-top:2px">📅 ${dayLabel} &nbsp; 🕐 ${e.start} – ${e.end} &nbsp; 👤 ${e.faculty}</div>
        </div>
        <span style="font-size:11px;color:#166534;background:#dcfce7;border-radius:5px;padding:2px 7px;white-space:nowrap">${e.room}</span>
      </div>`;
    });
    prevList.innerHTML = html + `<div style="margin-top:10px;font-size:11px;color:#15803d;font-weight:600">${entries.length} subject(s) ready to schedule. Click <strong>Apply Draft</strong> to save.</div>`;
    prev.style.display = 'block';
  } else {
    prev.style.display = 'none';
  }

  if(warnings.length){
    warn.innerHTML = '⚠️ ' + warnings.join('<br>⚠️ ');
    warn.style.display = 'block';
  } else {
    warn.style.display = 'none';
  }

  if(!entries.length && !warnings.length){
    showToast('Nothing to schedule.','info');
  }
}

function applyDraftSchedule(){
  if(!_pendingDraftEntries.length){
    // Auto-generate if preview not done yet
    const { entries, warnings } = _gdGenerateDraftEntries(false);
    _pendingDraftEntries = entries;
    if(warnings.length) console.warn('Draft warnings:', warnings);
  }
  if(!_pendingDraftEntries.length){
    showToast('No draft entries to apply. Check subjects or preview first.','error');
    return;
  }
  const src = _draftModal_type === 'shs' ? DATA.shsSchedule : DATA.collegeSchedule;
  // Remove isDraft flag and push
  _pendingDraftEntries.forEach(e => {
    delete e.isDraft;
    src.push(e);
  });
  saveDB();
  addAuditLog('Draft', `Auto-generated draft schedule for ${_draftModal_type.toUpperCase()} section ${_draftModal_section} — ${_pendingDraftEntries.length} entries`);
  closeModal('generate-draft-modal');
  _pendingDraftEntries = [];
  showToast(`✅ Draft applied! ${src.filter(e=>e.section===_draftModal_section).length} entries now in schedule.`,'success');
  const pageMap = { shs:'shs-schedule', college:'college-schedule' };
  renderPage(pageMap[_draftModal_type] || STATE.currentPage);
}

/* End time options: starts from 8:00 AM (never shows 7:00 or 7:30) */
function buildEndTimeOptions(selected=''){
  let out = '';
  for(let h=8;h<=21;h++){
    for(let m=0;m<60;m+=30){
      if(h===21&&m>0) break;
      const h12=h>12?h-12:(h===0?12:h);
      const ampm=h<12?'AM':'PM';
      const label=`${h===12?12:h12}:${m===0?'00':'30'} ${ampm}`;
      out+=`<option${label===selected?' selected':''}>${label}</option>`;
    }
  }
  return out;
}

function buildModalStartTimes(selected){
  let out = '';
  for(let h=7;h<=20;h++){
    for(let m=0;m<60;m+=30){
      const h12=h>12?h-12:(h===0?12:h);
      const ampm=h<12?'AM':'PM';
      const label=`${h===12?12:h12}:${m===0?'00':'30'} ${ampm}`;
      out += `<option${label===selected?' selected':''}>${label}</option>`;
    }
  }
  return out;
}

function updateModalEndTimes(forceEnd=''){
  const startSel = document.getElementById('sm-start');
  const endSel   = document.getElementById('sm-end');
  if(!startSel || !endSel) return;
  const startVal = startSel.value;
  const prevEnd  = forceEnd || endSel.value;
  // End time: strictly after start, and minimum 8:00 AM
  const minNum = Math.max(timeToNum('8:00 AM'), timeToNum(startVal) + 0.0001);
  let out = '';
  let firstVal = '';
  for(let h=7;h<=21;h++){
    for(let m=0;m<60;m+=30){
      if(h===21&&m>0) break;
      const h12=h>12?h-12:(h===0?12:h);
      const ampm=h<12?'AM':'PM';
      const label=`${h===12?12:h12}:${m===0?'00':'30'} ${ampm}`;
      if(timeToNum(label) > timeToNum(startVal) && timeToNum(label) >= timeToNum('8:00 AM')){
        if(!firstVal) firstVal = label;
        out += `<option${label===prevEnd?' selected':''}>${label}</option>`;
      }
    }
  }
  endSel.innerHTML = out;
  if(prevEnd && endSel.value !== prevEnd) endSel.value = firstVal;
}

function openEditModal(id, type){
  const source = type==='shs' ? DATA.shsSchedule : DATA.collegeSchedule;
  const entry = source.find(s=>s.id===id);
  if(!entry) return;
  if(isSectionLocked(type, entry.section)){
    const lockedBy = getSectionLockedBy(type, entry.section);
    const role = STATE.currentRole;
    const ownsLock = (role==='registrar'&&lockedBy==='registrar')||(role==='admin'&&lockedBy==='admin')||(role==='dept_head'&&lockedBy==='dept_head');
    if(!ownsLock){ showToast(`Section ${entry.section} is locked. Toggle to unlock first.`,'error'); return; }
  }
  document.getElementById('sched-modal-title').textContent = 'Edit Schedule Entry';
  document.getElementById('sm-faculty').value = entry.faculty;
  document.getElementById('sm-room').value    = entry.room;
  document.getElementById('sm-start').innerHTML = buildModalStartTimes(entry.start);
  document.getElementById('sm-start').value   = entry.start;
  // Rebuild end time options based on saved start, pre-select saved end
  updateModalEndTimes(entry.end);
  document.getElementById('sm-end').value     = entry.end;
  // Day: use day picker (handles both single days and combinations like MTW, TTH etc.)
  setDayPicker('sm-day-picker', entry.day);
  buildModalSectionOpts(type, entry.section, entry.faculty, entry.room);
  // Populate subject field (dropdown if subjects exist, text if not)
  buildModalSubjectField(type, entry.section, entry.subject);
  // Store editing context
  document.getElementById('schedule-modal').dataset.editId   = id;
  document.getElementById('schedule-modal').dataset.editType = type;
  document.getElementById('sm-conflict-alert').classList.add('hidden');
  document.getElementById('schedule-modal').classList.add('show');
  // Hide Generate Draft button in edit mode
  const draftBtn2 = document.getElementById('sm-generate-draft-btn');
  if(draftBtn2) draftBtn2.style.display = 'none';
}

function saveScheduleEntry(){
  const subj = document.getElementById('sm-subject').value;
  if(!subj){ showToast('Please enter a subject','error'); return; }
  const modal   = document.getElementById('schedule-modal');
  const rawEditId = modal.dataset.editId;
  const editId  = rawEditId ? parseInt(rawEditId, 10) : null;
  const editType= modal.dataset.editType;
  if(editId && editType){
    const source = editType==='shs' ? DATA.shsSchedule : DATA.collegeSchedule;
    const entry  = source.find(s=>s.id===editId);
    if(entry && isSectionLocked(editType, entry.section)){
      const lockedBy = getSectionLockedBy(editType, entry.section);
      const role = STATE.currentRole;
      const ownsLock = (role==='registrar'&&lockedBy==='registrar')||(role==='admin'&&lockedBy==='admin')||(role==='dept_head'&&lockedBy==='dept_head');
      if(!ownsLock){ showToast(`Section ${entry.section} is locked. Toggle to unlock first.`,'error'); closeModal('schedule-modal'); return; }
    }
    if(entry){
      entry.subject = subj;
      entry.faculty = document.getElementById('sm-faculty').value;
      entry.room    = document.getElementById('sm-room').value;
      entry.day     = document.getElementById('sm-day').value;
      entry.start   = document.getElementById('sm-start').value;
      entry.end     = document.getElementById('sm-end').value;
      entry.section = document.getElementById('sm-section').value;
      // Re-evaluate conflict status
      const hasConflict = source.some(s => s.id !== editId &&
        s.day === entry.day && timesOverlap(s.start, s.end, entry.start, entry.end) &&
        (s.faculty === entry.faculty || s.room === entry.room || s.section === entry.section)
      );
      if(hasConflict){
        const cf = source.find(s => s.id !== editId && daysOverlap(s.day, entry.day) && timesOverlap(s.start, s.end, entry.start, entry.end) && (s.faculty === entry.faculty || s.room === entry.room || s.section === entry.section));
        const reasons = [];
        if(cf){ if(cf.faculty===entry.faculty) reasons.push('Faculty'); if(cf.room===entry.room) reasons.push('Room'); if(cf.section===entry.section) reasons.push('Section'); }
        showToast('⛔ Cannot save — '+reasons.join('/')+' conflict'+(cf?' with "'+cf.subject+'" ('+cf.section+', '+cf.day+' '+cf.start+'–'+cf.end+')'  :''), 'error');
        return;
      }
      entry.conflict = 'none';
      captureScheduleVersion(`Edited: ${entry.subject} (${entry.section})`, 'Class Scheduling');
      saveDB();
      // Notifications
      notifyScheduleEntry(editType, entry.section, entry.subject, entry.faculty, true);
      if(STATE.currentRole==='dept_head'||STATE.currentRole==='registrar'||STATE.currentRole==='admin'){
        notifyScheduleChanged(editType, entry.section, STATE.currentRole, STATE.currentUser?.name||'System');
      }
      closeModal('schedule-modal');
      navigateTo(STATE.currentPage);
      return;
    }
  }
  // New entry – actually push into the data store
  const type = modal.dataset.editType || 'shs';
  const src  = type === 'shs' ? DATA.shsSchedule : DATA.collegeSchedule;
  const newId = Math.max(...src.map(s => s.id), 0) + 1;
  const faculty  = document.getElementById('sm-faculty').value;
  const room     = document.getElementById('sm-room').value;
  const day      = document.getElementById('sm-day').value;
  const start    = document.getElementById('sm-start').value;
  const end      = document.getElementById('sm-end').value;
  const section  = document.getElementById('sm-section').value;
  const ayTerm   = type === 'shs' ? STATE.shsAYTerm : STATE.collegeAYTerm;
  // Preventive validation — hard block if any conflict exists
  const conflictEntry = src.find(s => daysOverlap(s.day, day) && timesOverlap(s.start, s.end, start, end) &&
    (s.faculty === faculty || s.room === room || s.section === section)
  );
  if(conflictEntry){
    const reasons = [];
    if(conflictEntry.faculty === faculty) reasons.push('Faculty');
    if(conflictEntry.room === room)       reasons.push('Room');
    if(conflictEntry.section === section) reasons.push('Section');
    showToast('⛔ Cannot save — '+reasons.join('/')+' conflict with "'+conflictEntry.subject+'" ('+conflictEntry.section+', '+conflictEntry.day+' '+conflictEntry.start+'–'+conflictEntry.end+')', 'error');
    return;
  }
  src.push({ id: newId, subject: subj, faculty, room, day, start, end, section, conflict: 'none', ayTerm: ayTerm || '2025-2026 2nd Semester' });
  captureScheduleVersion(`Added: ${subj} (${section})`, 'Class Scheduling');
  saveDB();
  // Notifications
  notifyScheduleEntry(type, section, subj, faculty, false);
  if(hasConflict) notifyScheduleConflict(type, section, subj);
  closeModal('schedule-modal');
  navigateTo(STATE.currentPage);
}

function deleteEntry(id, type){
  const src = type==='shs' ? DATA.shsSchedule : DATA.collegeSchedule;
  const entry = src.find(s=>s.id===id);
  if(entry && isSectionLocked(type, entry.section)){
    const lockedBy = getSectionLockedBy(type, entry.section);
    const role = STATE.currentRole;
    const ownsLock = (role==='registrar'&&lockedBy==='registrar')||(role==='admin'&&lockedBy==='admin')||(role==='dept_head'&&lockedBy==='dept_head');
    if(!ownsLock){ showToast(`Section ${entry.section} is locked. Toggle to unlock first.`,'error'); return; }
  }
  confirmAction('Delete Entry', 'Are you sure you want to delete this schedule entry?', ()=>{
    const src = type==='shs' ? DATA.shsSchedule : DATA.collegeSchedule;
    const toDelete = src.find(s=>s.id===id);
    captureScheduleVersion(`Deleted: ${toDelete?.subject||'entry'} (${toDelete?.section||''})`, 'Class Scheduling');
    const idx = src.findIndex(s=>s.id===id);
    if(idx>-1) src.splice(idx,1);
    saveDB();
    addAuditLog('Delete', `Deleted ${type.toUpperCase()} schedule entry`);
    navigateTo(STATE.currentPage);
  });
}

/* ============================================================
   FACULTY MANAGEMENT FUNCTIONS
   ============================================================ */
/* ============================================================
   FACULTY UNIT COMPUTATION
   Counts distinct subject-section pairs assigned to a faculty
   in the class schedule for the selected AY/Term.
   Each unique subject-section = 3 units.
   ============================================================ */
function computeFacultyUnits(name, ayTerm){
  const allSched = [...DATA.shsSchedule, ...DATA.collegeSchedule];
  const entries = allSched.filter(s => s.faculty === name &&
    (s.ayTerm || '2025-2026 2nd Semester') === ayTerm
  );
  // Group by subject+section to avoid double-counting same class on multiple days
  const unique = new Set(entries.map(s => `${s.subject}||${s.section}`));
  return unique.size * 3;
}

function computeFacultyStatus(units, max){
  if(units > max)       return 'Over';
  if(units === max)     return 'Full';
  if(units >= max*0.5)  return 'OK';
  return 'Under';
}

function filterFacultyList(){
  const dept = STATE.facultyDept;
  const ayTerm = STATE.facultyAYTerm || '2025-2026 2nd Semester';
  const filtered = DATA.faculty.filter(f=>{
    const d = (f.dept||'').toUpperCase();
    if(dept==='SHS')  return d.startsWith('SHS');
    if(dept==='BSIT') return d.startsWith('BSIT');
    if(dept==='BSHM') return d.startsWith('BSHM');
    return true;
  });
  // Sort alphabetically by name (Last, First)
  filtered.sort((a,b)=>a.name.localeCompare(b.name));
  // Compute live units for each faculty
  filtered.forEach(f=>{
    f.units  = computeFacultyUnits(f.name, ayTerm);
    f.status = computeFacultyStatus(f.units, f.max||30);
  });
  const tbody = document.getElementById('faculty-list-tbody');
  const title = document.getElementById('fac-list-title');
  if(title) title.textContent = `‍ ${dept} Faculty — ${ayTerm}`;
  const canEdit = STATE.currentRole==='admin';
  if(tbody) tbody.innerHTML = filtered.map(f=>`<tr id="fac-row-${f.id}"> <td><strong>${f.name}</strong></td> <td><span class="badge badge-gray" style="font-size:10px">${f.dept||'—'}</span></td> <td>${f.units}/${f.max||30}</td> <td><span class="badge ${f.status==='Over'?'badge-red':f.status==='Under'?'badge-yellow':f.status==='Full'?'badge-blue':'badge-green'}">${f.status}</span></td> ${canEdit?`<td style="text-align:center"> <button class="btn btn-sm btn-outline" onclick="openEditFacultyModal(${f.id})"> Edit</button> <button class="btn-trash" onclick="deleteFaculty(${f.id})" title="Delete"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="14" height="14"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4h6v2"/></svg></button> </td>`:''}
  </tr>`).join('');
  // update stat cards
  const ts = document.getElementById('fac-stat-total');
  const os = document.getElementById('fac-stat-over');
  const us = document.getElementById('fac-stat-under');
  if(ts) ts.textContent = filtered.length;
  if(os) os.textContent = filtered.filter(f=>f.status==='Over').length;
  if(us) us.textContent = filtered.filter(f=>f.status==='Under').length;
}

function addInlineFaculty(){
  const lastEl  = document.getElementById('new-fac-lastname');
  const firstEl = document.getElementById('new-fac-firstname');
  const miEl    = document.getElementById('new-fac-mi');
  const deptEl  = document.getElementById('new-fac-dept');
  const maxEl   = document.getElementById('new-fac-max');
  const lastName  = lastEl?.value?.trim();
  const firstName = firstEl?.value?.trim();
  const mi        = miEl?.value?.trim();
  const dept      = deptEl?.value || 'SHS';
  const max       = parseInt(maxEl?.value)||30;
  if(!lastName || !firstName){ showToast('Please enter Last Name and First Name','error'); return; }
  const miPart = mi ? ' ' + (mi.endsWith('.') ? mi : mi + '.') : '';
  const name = lastName + ', ' + firstName + miPart;
  if(DATA.faculty.find(f=>f.name.toLowerCase()===name.toLowerCase())){
    showToast('Faculty name already exists','error'); return;
  }
  const ayTerm = STATE.facultyAYTerm || '2025-2026 2nd Semester';
  const units  = computeFacultyUnits(name, ayTerm);
  const status = computeFacultyStatus(units, max);
  const newId  = Math.max(...DATA.faculty.map(f=>f.id),0)+1;
  DATA.faculty.push({id:newId, name, dept, units, max, status, middleInitial: mi});
  DATA.faculty.sort((a,b)=>a.name.localeCompare(b.name));
  saveDB();
  addAuditLog('Create', `New faculty added: ${name} (${dept})`);
  if(lastEl)  lastEl.value='';
  if(firstEl) firstEl.value='';
  if(miEl)    miEl.value='';
  if(maxEl)   maxEl.value='30';
  filterFacultyList();
}

function openEditFacultyModal(id){
  const f = DATA.faculty.find(x=>x.id===id);
  if(!f) return;
  // Name format: "LastName, FirstName MI." — parse by comma
  let lastName = '', firstName = '';
  if(f.name.includes(',')) {
    const commaIdx = f.name.indexOf(',');
    lastName  = f.name.substring(0, commaIdx).trim();
    let rawFirst = f.name.substring(commaIdx + 1).trim();
    // Strip trailing MI (e.g. "A.") from firstName since it is stored separately
    const miMatch = rawFirst.match(/^(.*?)\s+([A-Z]\.)\s*$/);
    if(miMatch && (!f.middleInitial || f.middleInitial === miMatch[2].replace('.',''))){
      firstName = miMatch[1].trim();
    } else {
      firstName = rawFirst;
    }
  } else {
    // Fallback for legacy names stored as "First Last"
    const parts = f.name.trim().split(' ');
    firstName = parts[0] || '';
    lastName  = parts.slice(1).join(' ');
  }
  document.getElementById('fac-edit-id').value        = id;
  document.getElementById('fac-edit-firstname').value = firstName;
  document.getElementById('fac-edit-lastname').value  = lastName;
  document.getElementById('fac-edit-middleinitial').value = f.middleInitial || '';
  const deptSel = document.getElementById('fac-edit-dept');
  let matched = false;
  for(let opt of deptSel.options){ if(opt.value === f.dept){ opt.selected = true; matched = true; break; } }
  if(!matched) deptSel.options[0].selected = true;
  document.getElementById('fac-edit-max').value = f.max||30;
  document.getElementById('fac-edit-modal').classList.add('show');
}

function saveEditFaculty(){
  const id        = parseInt(document.getElementById('fac-edit-id').value);
  const f         = DATA.faculty.find(x=>x.id===id);
  if(!f) return;
  const firstName   = document.getElementById('fac-edit-firstname').value.trim();
  const lastName    = document.getElementById('fac-edit-lastname').value.trim();
  const middleInit  = document.getElementById('fac-edit-middleinitial').value.trim();
  const dept        = document.getElementById('fac-edit-dept').value;
  const max         = parseInt(document.getElementById('fac-edit-max').value)||30;
  if(!firstName || !lastName){ showToast('First Name and Last Name cannot be empty','error'); return; }
  const miPart = middleInit ? ' ' + (middleInit.endsWith('.') ? middleInit : middleInit + '.') : '';
  const name = lastName + ', ' + firstName + miPart;
  const ayTerm = STATE.facultyAYTerm || '2025-2026 2nd Semester';
  f.name   = name;
  f.middleInitial = middleInit;
  f.dept   = dept;
  f.max    = max;
  f.units  = computeFacultyUnits(name, ayTerm);
  f.status = computeFacultyStatus(f.units, max);
  saveDB();
  addAuditLog('Edit', `Faculty updated: ${name} (${dept})`);
  if(f.units > max) notifyFacultyLoadConflict(name, dept);
  closeModal('fac-edit-modal');
  filterFacultyList();
}

function deleteFaculty(id){
  confirmAction('Delete Faculty', 'Remove this faculty member from the list?', ()=>{
    const idx = DATA.faculty.findIndex(f=>f.id===id);
    if(idx>-1) DATA.faculty.splice(idx,1);
    saveDB();
    addAuditLog('Delete', `Faculty removed`);
    filterFacultyList();
  });
}

/* ============================================================
   DAY PICKER HELPERS
   ============================================================ */
const DAY_ORDER = ['M','T','W','TH','F','S'];

function toggleDayBtn(btn, hiddenId){
  btn.classList.toggle('active');
  const picker = btn.closest('.day-picker');
  const active = new Set([...picker.querySelectorAll('.dp-btn.active')].map(b=>b.dataset.day));
  const combined = DAY_ORDER.filter(d=>active.has(d)).join('');
  const inp = document.getElementById(hiddenId);
  if(inp) inp.value = combined || 'M';
  checkModalConflict();
  if(hiddenId === 'new-shs-day')     checkInlineConflict('shs');
  if(hiddenId === 'new-college-day') checkInlineConflict('college');
}

function setDayPicker(pickerId, day){
  const picker = document.getElementById(pickerId);
  const hiddenId = pickerId.replace('-picker','');
  if(!picker) return;
  // day may be combined like "MWF" or "TTH" — activate matching buttons
  picker.querySelectorAll('.dp-btn').forEach(b => {
    // Check if this day code appears in the combined string
    // Match whole tokens only (e.g. 'T' should not match inside 'TH')
    const tokens = DAY_ORDER.filter(d => {
      const idx = day.indexOf(d);
      if(idx === -1) return false;
      // Make sure the match isn't part of a longer token (e.g. 'T' inside 'TH')
      const after = day[idx + d.length];
      return !(d === 'T' && after === 'H');
    });
    b.classList.toggle('active', tokens.includes(b.dataset.day));
  });
  const inp = document.getElementById(hiddenId);
  if(inp) inp.value = day;
}

/* ============================================================
   INLINE SUBJECT FIELD BUILDER + SYNC
   Builds the subject <select> for the add-row footer.
   Always renders a <select> — either with the subjects from
   Subject Management, or a single "no subjects" option with a
   manual-entry fallback. This way the DOM element is always
   consistent and refreshSubjectDropdown can update it in-place.
   ============================================================ */
function buildInlineSubjectField(type, sectionId, fieldId){
  const id   = fieldId || ('new-' + type + '-subject');
  const key  = getSubjectKeyFromSection(type, sectionId);
  const list = (key && DATA.subjects?.[type]?.[key]) || [];
  const SEL_STYLE = 'width:100%;padding:6px 8px;border:1.5px solid var(--gray-300);border-radius:6px;font-size:12px';
  const opts = list.map(s=>`<option value="${s}">${s}</option>`).join('');
  return `<select id="${id}" data-subj-type="${type}" data-subj-section="${sectionId}" style="${SEL_STYLE}">${opts}</select>`;
}

function refreshSubjectDropdown(context, type, section){
  if(!section || section === 'all') return;
  const key  = getSubjectKeyFromSection(type, section);
  const list = (key && DATA.subjects?.[type]?.[key]) || [];
  const SEL_STYLE = 'width:100%;padding:6px 8px;border:1.5px solid var(--gray-300);border-radius:6px;font-size:12px';

  const buildOpts = () => list.map(s=>`<option value="${s}">${s}</option>`).join('');

  const syncSelect = (id) => {
    const el = document.getElementById(id);
    if(!el) return;
    if(el.tagName !== 'SELECT'){
      const sel = document.createElement('select');
      sel.id = id; sel.style.cssText = SEL_STYLE;
      sel.setAttribute('data-subj-type', type);
      sel.setAttribute('data-subj-section', section);
      sel.innerHTML = buildOpts();
      el.parentElement.replaceChild(sel, el);
    } else {
      el.innerHTML = buildOpts();
      el.setAttribute('data-subj-section', section);
    }
  };

  if(context === 'schedule'){
    syncSelect('new-' + type + '-subject');
    // Update hidden section field so addInlineEntry saves to the right section
    const secHidden = document.getElementById('new-' + type + '-section');
    if(secHidden) secHidden.value = section;
  } else if(context === 'exam'){
    syncSelect('new-exam-' + type + '-subject');
    syncSelect('new-exam-' + type + '-subject-p');
  }
}

/* ============================================================
   SUBJECT MANAGEMENT FUNCTIONS
   ============================================================ */
function addSubject(type, groupId){
  const inp = document.getElementById('new-subj-'+type+'-'+groupId);
  if(!inp) return;
  const val = inp.value.trim();
  if(!val){ showToast('Please enter a subject name','error'); return; }
  if(!DATA.subjects) DATA.subjects = { shs:{}, college:{} };
  if(!DATA.subjects[type]) DATA.subjects[type] = {};
  if(!DATA.subjects[type][groupId]) DATA.subjects[type][groupId] = [];
  if(DATA.subjects[type][groupId].map(s=>s.toLowerCase()).includes(val.toLowerCase())){
    showToast('Subject already exists in this list','error'); return;
  }
  DATA.subjects[type][groupId].push(val);
  DATA.subjects[type][groupId].sort((a,b)=>a.localeCompare(b));
  saveDB();
  addAuditLog('Create', 'Subject added: '+val+' ('+type.toUpperCase()+'/'+groupId+')');
  showToast('Subject "'+val+'" added successfully!','success');
  navigateTo('subjects');
}

function deleteSubject(type, groupId, index){
  confirmAction('Remove Subject','Remove this subject from the list?', ()=>{
    if(!DATA.subjects?.[type]?.[groupId]) return;
    const removed = DATA.subjects[type][groupId].splice(index, 1);
    saveDB();
    addAuditLog('Delete', 'Subject removed: '+(removed[0]||'')+'('+type.toUpperCase()+'/'+groupId+')');
    navigateTo('subjects');
  });
}

function getSubjectKeyFromSection(type, sectionId){
  // sectionId e.g. 'BSIT-1A', 'BSIT-3', 'ABM-11A', 'ABM-12B'
  const dashIdx = sectionId.indexOf('-');
  if(dashIdx === -1) return '';
  const courseId = sectionId.substring(0, dashIdx);
  const secName  = sectionId.substring(dashIdx + 1);
  const yearNum  = secName.replace(/[A-Za-z]/g, '');
  return courseId + '-' + yearNum;
}

function getSubjectOptions(type, sectionId, selected){
  const key = getSubjectKeyFromSection(type, sectionId);
  if(!key || !DATA.subjects?.[type]?.[key]) return '<option value="">— No subjects yet —</option>';
  const opts = DATA.subjects[type][key].map(s=>`<option value="${s}"${s===selected?' selected':''}>${s}</option>`).join('');
  return '<option value="">Select subject...</option>' + opts + '<option value="__custom__">Other (type manually)...</option>';
}

function hasSubjectsForSection(type, sectionId){
  const key = getSubjectKeyFromSection(type, sectionId);
  return key && (DATA.subjects?.[type]?.[key]?.length > 0);
}

function addInlineEntry(type){
  const currentSec = type==='shs'
    ? (STATE.shsSection||(DATA.shsStrands[0]?.id+'-'+DATA.shsStrands[0]?.sections[0]?.name)||'')
    : (STATE.collegeSection||(DATA.collegeCourses[0]?.id+'-'+DATA.collegeCourses[0]?.sections[0]?.name)||'');
  if(isSectionLocked(type, currentSec)){
    const lockedBy = getSectionLockedBy(type, currentSec);
    const role = STATE.currentRole;
    const ownsLock = (role === 'registrar' && lockedBy === 'registrar')
                  || (role === 'admin'     && lockedBy === 'admin')
                  || (role === 'dept_head' && lockedBy === 'dept_head');
    if(!ownsLock){ showToast(`Section ${currentSec} is locked. Toggle to unlock first.`,'error'); return; }
  }
  const prefix = 'new-'+type+'-';
  const subj = document.getElementById(prefix+'subject')?.value?.trim();
  if(!subj || subj === '__custom__'){ showToast('Please enter or select a subject','error'); return; }
  const faculty = document.getElementById(prefix+'faculty')?.value;
  const room    = document.getElementById(prefix+'room')?.value;
  const day     = document.getElementById(prefix+'day')?.value;
  const start   = document.getElementById(prefix+'start')?.value;
  const end     = document.getElementById(prefix+'end')?.value;
  const section = document.getElementById(prefix+'section')?.value;
  const src = type==='shs' ? DATA.shsSchedule : DATA.collegeSchedule;
  const newId = Math.max(...src.map(s=>s.id), 0) + 1;
  const ayTerm = type==='shs' ? STATE.shsAYTerm : STATE.collegeAYTerm;
  // Preventive validation — hard block only on room/section conflicts; faculty-only = overload (allowed)
  const allConflicts = src.filter(s => daysOverlap(s.day, day) && timesOverlap(s.start, s.end, start, end) &&
    (s.faculty === faculty || s.room === room || s.section === section)
  );
  const hardConflict = allConflicts.find(s => s.room === room || s.section === section);
  if(hardConflict){
    const conflictInline = hardConflict;
    const reasons = [];
    if(conflictInline.faculty === faculty) reasons.push('Faculty');
    if(conflictInline.room === room)       reasons.push('Room');
    if(conflictInline.section === section) reasons.push('Section');
    const lines = allConflicts.map(s => {
      const r = [];
      if(s.faculty === faculty) r.push('Faculty');
      if(s.room === room)       r.push('Room');
      if(s.section === section) r.push('Section');
      return '<div style="margin-top:5px;padding:5px 8px;background:rgba(220,38,38,.06);border-radius:6px;font-size:11px"><strong>'+s.subject+'</strong> &nbsp;·&nbsp; '+s.section+' &nbsp;·&nbsp; '+s.day+' '+s.start+'–'+s.end+' &nbsp;·&nbsp; Room '+s.room+' &nbsp;·&nbsp; '+s.faculty+' <span style="margin-left:4px;padding:2px 6px;background:#fef2f2;border:1px solid #dc2626;border-radius:4px;font-size:10px;color:#dc2626;font-weight:700">'+r.join(' / ')+' Conflict</span></div>';
    });
    const warnBox = document.getElementById(type+'-inline-warn');
    if(warnBox){
      warnBox.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0;margin-top:1px"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg><div><strong>⛔ Cannot add — conflict with '+allConflicts.length+' existing entr'+(allConflicts.length>1?'ies':'y')+':</strong>'+lines.join('')+'</div>';
      warnBox.style.cssText = 'display:flex;align-items:flex-start;gap:6px;margin-top:8px;padding:10px 12px;border-radius:8px;font-size:12px;font-weight:600;background:var(--red-light,#fef2f2);border:1.5px solid var(--red,#dc2626);color:var(--red,#dc2626)';
      warnBox.classList.remove('hidden');
    }
    return;
  }
  src.push({id:newId, subject:subj, faculty, room, day, start, end, section, conflict: 'none', ayTerm: ayTerm || '2025-2026 2nd Semester'});
  captureScheduleVersion(`Added: ${subj} (${section})`, 'Class Scheduling');
  saveDB();
  addAuditLog('Create', `Added ${type.toUpperCase()} schedule: ${subj} (${section}) — ${day} ${start}–${end}, Room ${room}`);
  navigateTo(STATE.currentPage);
}

function filterShsByStrand(strand){
  const sectionSel = document.getElementById('shs-section-filter');
  if(!sectionSel) return;
  const strands = strand==='all' ? DATA.shsStrands : DATA.shsStrands.filter(s=>s.id===strand);
  let opts = '';
  let firstVal = '';
  strands.forEach(s=>s.sections.forEach(sec=>{
    const v = s.id+'-'+sec.name;
    if(!firstVal) firstVal = v;
    opts += `<option value="${v}">${v}</option>`;
  }));
  sectionSel.innerHTML = opts;
  sectionSel.value = firstVal;
  filterSchedule('shs', firstVal || 'all');
}

function filterCollegeByCourse(course){
  const sectionSel = document.getElementById('college-section-filter');
  if(!sectionSel) return;
  const courses = course==='all' ? DATA.collegeCourses : DATA.collegeCourses.filter(c=>c.id===course);
  let opts = '';
  let firstVal = '';
  courses.forEach(c=>c.sections.forEach(sec=>{
    const v = c.id+'-'+sec.name;
    if(!firstVal) firstVal = v;
    opts += `<option value="${v}">${v}${sec.merged?' (Merged)':''}</option>`;
  }));
  sectionSel.innerHTML = opts;
  sectionSel.value = firstVal;
  filterSchedule('college', firstVal || 'all');
}

/* ============================================================
   EXAM SCHEDULING FUNCTIONS
   ============================================================ */
function filterExam(type, section){
  // Save the selected section into STATE before re-rendering
  if(section && section !== 'all'){
    if(type === 'shs') STATE.examShsSection = section;
    else STATE.examCollegeSection = section;
  }
  // Full page re-render: guarantees banner, toggle, add-row are always
  // consistent with DATA.lockedSections for THIS section only.
  renderPage('exam');
  // Sync subject dropdown
  const resolvedSection = (section && section !== 'all') ? section
    : (type === 'shs' ? STATE.examShsSection : STATE.examCollegeSection) || '';
  if(resolvedSection) refreshSubjectDropdown('exam', type, resolvedSection);
}

function filterExamByStrand(strand){
  const sectionSel = document.getElementById('exam-shs-section-filter');
  if(!sectionSel) return;
  const strands = strand==='all' ? DATA.shsStrands : DATA.shsStrands.filter(s=>s.id===strand);
  let opts = '';
  let firstVal = '';
  strands.forEach(s=>s.sections.forEach(sec=>{
    const v=s.id+'-'+sec.name;
    if(!firstVal) firstVal = v;
    opts += `<option value="${v}">${v}</option>`;
  }));
  sectionSel.innerHTML = opts;
  sectionSel.value = firstVal;
  filterExam('shs', firstVal || 'all');
}

function filterExamByCourse(course){
  const sectionSel = document.getElementById('exam-college-section-filter');
  if(!sectionSel) return;
  const courses = course==='all' ? DATA.collegeCourses : DATA.collegeCourses.filter(c=>c.id===course);
  let opts = '';
  let firstVal = '';
  courses.forEach(c=>c.sections.forEach(sec=>{
    const v=c.id+'-'+sec.name;
    if(!firstVal) firstVal = v;
    opts += `<option value="${v}">${v}${sec.merged?' (Merged)':''}</option>`;
  }));
  sectionSel.innerHTML = opts;
  sectionSel.value = firstVal;
  filterExam('college', firstVal || 'all');
}

function addExamEntry(type, examType){
  const schedType = type==='shs' ? 'exam-shs' : 'exam-college';
  const sectionFilterEl = document.getElementById('exam-'+type+'-section-filter');
  const section = sectionFilterEl?.value || (type==='shs'
    ? DATA.shsStrands[0]?.id+'-'+DATA.shsStrands[0]?.sections[0]?.name
    : DATA.collegeCourses[0]?.id+'-'+DATA.collegeCourses[0]?.sections[0]?.name);
  if(isSectionLocked(schedType, section)){ showToast(`Section ${section} is locked. Toggle to unlock first.`,'error'); return; }
  const eType  = examType || 'Written';
  const suffix = eType === 'Practical' ? '-p' : '';
  const prefix = 'new-exam-'+type+'-';
  let subj = document.getElementById(prefix+'subject'+suffix)?.value?.trim();
  if(!subj || subj === '__custom__'){ showToast('Please enter or select a subject','error'); return; }
  const date    = document.getElementById(prefix+'date'+suffix)?.value;
  const tStart  = document.getElementById(prefix+'time'+suffix+'-start')?.value || '';
  const tEnd    = document.getElementById(prefix+'time'+suffix+'-end')?.value || '';
  const time    = tStart && tEnd ? `${tStart}–${tEnd}` : (tStart || tEnd || '');
  const room    = document.getElementById(prefix+'room'+suffix)?.value;
  const instructor = document.getElementById(prefix+'proctor'+suffix+'-instructor')?.value || '';
  const proctor = document.getElementById(prefix+'proctor'+suffix)?.value;
  if(!date){ showToast('Please select a date','error'); return; }
  const src = type==='shs' ? DATA.examSchedule.shs : DATA.examSchedule.college;
  const newId = Math.max(...src.map(e=>e.id), 0) + 1;
  const gradingEl = document.getElementById('exam-'+type+'-grading-filter');
  const period    = (gradingEl && gradingEl.value !== 'all') ? gradingEl.value : (type==='shs' ? 'Midterm' : 'Prelim');
  // Preventive validation
  const _adminExamConflict = checkExamConflict(src, { date, time, room, instructor, proctor, section, gradingPeriod: period }, null);
  if(_adminExamConflict){
    const reasons = [];
    if(_adminExamConflict.room === room) reasons.push('Room');
    if(_adminExamConflict.proctor === proctor || _adminExamConflict.instructor === instructor) reasons.push('Proctor/Instructor');
    if(_adminExamConflict.section === section) reasons.push('Section');
    showToast(`⛔ Cannot add — ${reasons.join('/')} conflict with "${_adminExamConflict.subject}" (${_adminExamConflict.section}, ${_adminExamConflict.date} ${_adminExamConflict.time})`, 'error');
    return;
  }
  src.push({id:newId, subject:subj, section, date, time, room, instructor, proctor, status: (room && proctor) ? 'Validated' : 'Pending', examType:eType, gradingPeriod:period, ayTerm:STATE.examAYTerm});
  captureScheduleVersion(`Added exam: ${subj} (${section})`, 'Exam Scheduling');
  saveDB();
  navigateTo('exam');
}

function deleteExamEntry(id, type){
  const src = type==='shs' ? DATA.examSchedule.shs : DATA.examSchedule.college;
  const entry = src.find(e=>e.id===id);
  const schedType = type==='shs' ? 'exam-shs' : 'exam-college';
  if(entry && isSectionLocked(schedType, entry.section)){ showToast(`Section ${entry.section} is locked. Toggle to unlock first.`,'error'); return; }
  confirmAction('Delete Exam Entry','Are you sure you want to delete this exam entry?',()=>{
    const src = type==='shs' ? DATA.examSchedule.shs : DATA.examSchedule.college;
    const toDelete = src.find(e=>e.id===id);
    captureScheduleVersion(`Deleted exam: ${toDelete?.subject||'entry'} (${toDelete?.section||''})`, 'Exam Scheduling');
    const idx = src.findIndex(e=>e.id===id);
    if(idx>-1) src.splice(idx,1);
    saveDB();
    navigateTo('exam');
  });
}

function exportExam(type, format){
  const src = type==='shs' ? DATA.examSchedule.shs : DATA.examSchedule.college;
  const filterEl  = document.getElementById('exam-'+type+'-section-filter');
  const gradingEl = document.getElementById('exam-'+type+'-grading-filter');
  const selectedSection = filterEl && filterEl.value && filterEl.value !== 'all' ? filterEl.value : '';
  const selectedPeriod  = gradingEl && gradingEl.value !== 'all' ? gradingEl.value : '';
  const defaultTitle = type==='shs' ? 'SHS Exam Schedule' : 'Tertiary Exam Schedule';
  const sectionLabel = selectedSection || 'All Sections';
  const periodLabel  = selectedPeriod  || (type==='shs' ? 'Midterm & Finals' : 'All Grading Periods');
  // Filter rows
  let rows = src;
  if(selectedSection) rows = rows.filter(e=>e.section===selectedSection);
  if(selectedPeriod)  rows = rows.filter(e=>e.gradingPeriod===selectedPeriod);
  const writtenRows   = rows.filter(e=>e.examType==='Written'||!e.examType);
  const practicalRows = rows.filter(e=>e.examType==='Practical');

  if(format==='excel'){
    const headers = ['Exam Type','Subject','Section','Date','Time','Room','Instructor','Proctor','Grading Period'];
    const csv = [headers.join(','), ...rows.map(e=>[e.examType||'Written',e.subject,e.section,e.date,e.time,e.room,e.instructor||e.proctor,e.proctor,e.gradingPeriod||''].map(v=>`"${v}"`).join(','))].join('\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8;'}));
    a.download = (selectedSection||'ExamSchedule').replace(/ /g,'_')+'.csv';
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
  } else {
    // PDF/Print — match sample format
    const deptLabel  = type==='shs' ? 'Senior High School Department' : 'Information Technology Department';
    const sectionCode = selectedSection || '—';
    const buildTable = (label, dataRows, headerBg) => {
      if(!dataRows.length) return `<p style="color:#888;font-size:12px;font-style:italic;margin:4px 0 12px">(No ${label} entries)</p>`;
      return `
        <table> <thead> <tr> <th style="background:${headerBg};color:#fff;width:200px">${label}</th> <th style="background:${headerBg};color:#fff">DATE</th> <th style="background:${headerBg};color:#fff">TIME</th> <th style="background:${headerBg};color:#fff;width:60px">ROOM</th> <th style="background:${headerBg};color:#fff">Instructor</th> <th style="background:${headerBg};color:#fff">Proctor</th> </tr> </thead> <tbody> ${dataRows.map((e,i)=>`<tr style="background:${i%2===0?'#fff':'#f9f9f9'}"> <td style="font-weight:600;background:#FFF59D">${e.subject}</td> <td>${e.date}</td> <td>${e.time}</td> <td style="font-weight:700;text-align:center">${e.room}</td> <td>${e.instructor||e.proctor}</td> <td style="background:#FFCCBC;font-weight:700">${e.proctor}</td> </tr>`).join('')}
          </tbody> </table>`;
    };
    const win = window.open('','_blank','width=900,height=750');
    win.document.write(`<!DOCTYPE html><html><head><title>Exam Schedule – ${sectionCode}</title> <style> *{box-sizing:border-box;margin:0;padding:0}
      body{font-family:Arial,sans-serif;font-size:12px;padding:24px;color:#111}
      h1{text-align:center;font-size:15px;font-weight:700;text-transform:uppercase;letter-spacing:.04em;margin-bottom:20px}
      .header-box{background:#607D8B;color:#fff;text-align:center;padding:10px 16px;border-radius:4px;margin-bottom:14px}
      .header-box h2{font-size:13px;font-weight:700;margin-bottom:2px}
      .header-box p{font-size:12px;font-weight:600}
      .section-row{display:flex;align-items:center;gap:12px;margin-bottom:14px}
      .section-row label{font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:.06em}
      .section-box{border:2px solid #111;padding:5px 20px;font-size:14px;font-weight:700;min-width:120px;text-align:center}
      table{width:100%;border-collapse:collapse;margin-bottom:16px;font-size:11px}
      th{padding:7px 8px;text-align:center;font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.04em;border:1px solid #ccc}
      td{padding:6px 8px;border:1px solid #ddd;vertical-align:middle}
      .footer{text-align:center;margin-top:8px}
      .footer p{font-size:11px;font-weight:700;margin-bottom:2px}
      .footer small{font-size:10px;color:#555}
      @media print{body{padding:12px}@page{margin:1.2cm}}
    </style></head><body> <h1>Schedule of Periodical Examinations</h1> <div class="header-box"> <h2>2nd Term, AY 2025–2026</h2> <p>Departmental ${periodLabel} EXAM</p> </div> <div class="section-row"> <label>Section Code:</label> <div class="section-box">${sectionCode}</div> </div> ${buildTable('WRITTEN EXAMS', writtenRows, '#007BFF')}
    ${buildTable('PRACTICAL EXAMS', practicalRows, '#607D8B')}
    <div class="footer"> <p>${deptLabel}</p> <small>${periodLabel} | 2nd Semester</small> </div> <script>window.onload=()=>window.print();<\/script> </body></html>`);
    win.document.close();
  }
}

/* ============================================================
   COURSE MANAGEMENT
   ============================================================ */
function renderCourseManagementPage(){ return ""; }

function renderStrandList(){
  if(!DATA.shsStrands.length) return `<div class="card"><div class="card-body" style="text-align:center;padding:40px;color:var(--gray-400)">No strands yet. Click "+ Add Strand" to begin.</div></div>`;

  // Build all rows: for each strand, sorted sections by year number
  let rows = '';
  DATA.shsStrands.forEach(strand => {
    const sorted = [...strand.sections].sort((a,b)=>{
      const na = parseInt(a.name)||0, nb = parseInt(b.name)||0;
      return na!==nb ? na-nb : a.name.localeCompare(b.name);
    });
    if(!sorted.length){
      rows += `<tr> <td><span class="badge badge-blue">${strand.id}</span></td> <td>${strand.name}</td> <td style="color:var(--gray-400);font-style:italic">No sections</td> <td></td><td></td> <td style="white-space:nowrap"> <button class="btn btn-sm btn-outline" onclick="openEditStrandModal('${strand.id}')"> Edit</button> <button class="btn btn-sm btn-secondary" onclick="openAddSectionModal('${strand.id}','shs')" style="margin-left:4px">+ Section</button> <button class="btn-trash" onclick="deleteStrand('${strand.id}')" title="Delete" style="margin-left:4px"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg></button> </td> </tr>`;
    } else {
      sorted.forEach((sec, idx) => {
        rows += `<tr> ${idx===0 ? `<td rowspan="${sorted.length}" style="vertical-align:middle;border-right:1px solid var(--gray-200)"><span class="badge badge-blue">${strand.id}</span></td> <td rowspan="${sorted.length}" style="vertical-align:middle;font-weight:600;border-right:1px solid var(--gray-200)">${strand.name}</td>` : ''}
          <td style="font-weight:600;font-family:'DM Mono',monospace">${strand.id}-${sec.name}</td> <td>${sec.merged ? `<span class="badge badge-yellow">Merged</span>${sec.mergeNote ? `<span style="font-size:11px;color:var(--gray-500);margin-left:6px">${sec.mergeNote}</span>` : ''}` : '<span class="badge badge-green">Regular</span>'}</td> <td style="white-space:nowrap"> <button class="btn-icon" style="font-size:12px" onclick="openEditSectionModal('${strand.id}','shs',${strand.sections.indexOf(sec)})" title="Edit section"></button> <button class="btn-icon" style="color:var(--red);font-size:14px" onclick="deleteSection('${strand.id}','shs',${strand.sections.indexOf(sec)})" title="Delete section">×</button> </td> ${idx===0 ? `<td rowspan="${sorted.length}" style="vertical-align:middle;white-space:nowrap;border-left:1px solid var(--gray-200)"> <button class="btn btn-sm btn-outline" onclick="openEditStrandModal('${strand.id}')"> Edit</button> <button class="btn btn-sm btn-secondary" onclick="openAddSectionModal('${strand.id}','shs')" style="margin-left:4px">+ Section</button> <button class="btn-trash" onclick="deleteStrand('${strand.id}')" title="Delete strand" style="margin-left:4px"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg></button> </td>` : ''}
        </tr>`;
      });
    }
  });

  return `<div class="card"> <div class="table-wrap"> <table> <thead><tr> <th style="width:80px">Code</th> <th>Strand Name</th> <th>Section</th> <th>Type</th> <th>Section Actions</th> <th>Strand Actions</th> </tr></thead> <tbody>${rows}</tbody> </table> </div> </div>`;
}

function renderCourseList(){
  if(!DATA.collegeCourses.length) return `<div class="card"><div class="card-body" style="text-align:center;padding:40px;color:var(--gray-400)">No courses yet. Click "+ Add Course" to begin.</div></div>`;

  let rows = '';
  DATA.collegeCourses.forEach(course => {
    const sorted = [...course.sections].sort((a,b)=>{
      const na = parseInt(a.name)||0, nb = parseInt(b.name)||0;
      return na!==nb ? na-nb : a.name.localeCompare(b.name);
    });
    if(!sorted.length){
      rows += `<tr> <td><span class="badge badge-blue">${course.id}</span></td> <td>${course.name}</td> <td style="color:var(--gray-400);font-style:italic">No sections</td> <td></td><td></td> <td style="white-space:nowrap"> <button class="btn btn-sm btn-outline" onclick="openEditCourseModal('${course.id}')"> Edit</button> <button class="btn btn-sm btn-secondary" onclick="openAddSectionModal('${course.id}','college')" style="margin-left:4px">+ Section</button> <button class="btn-trash" onclick="deleteCollegeCourse('${course.id}')" title="Delete" style="margin-left:4px"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg></button> </td> </tr>`;
    } else {
      sorted.forEach((sec, idx) => {
        const origIdx = course.sections.indexOf(sec);
        rows += `<tr> ${idx===0 ? `<td rowspan="${sorted.length}" style="vertical-align:middle;border-right:1px solid var(--gray-200)"><span class="badge badge-blue">${course.id}</span></td> <td rowspan="${sorted.length}" style="vertical-align:middle;font-weight:600;border-right:1px solid var(--gray-200)">${course.name}</td>` : ''}
          <td style="font-weight:600;font-family:'DM Mono',monospace">${course.id}-${sec.name}</td> <td>${sec.merged ? `<span class="badge badge-yellow">Merged</span>${sec.mergedNote ? `<span style="font-size:11px;color:var(--gray-500);margin-left:6px">${sec.mergedNote}</span>` : ''}` : '<span class="badge badge-green">Regular</span>'}</td> <td style="white-space:nowrap"> <button class="btn-icon" style="font-size:12px" onclick="openEditSectionModal('${course.id}','college',${origIdx})" title="Edit section"></button> <button class="btn-icon" style="color:var(--red);font-size:14px" onclick="deleteSection('${course.id}','college',${origIdx})" title="Delete section">×</button> </td> ${idx===0 ? `<td rowspan="${sorted.length}" style="vertical-align:middle;white-space:nowrap;border-left:1px solid var(--gray-200)"> <button class="btn btn-sm btn-outline" onclick="openEditCourseModal('${course.id}')"> Edit</button> <button class="btn btn-sm btn-secondary" onclick="openAddSectionModal('${course.id}','college')" style="margin-left:4px">+ Section</button> <button class="btn-trash" onclick="deleteCollegeCourse('${course.id}')" title="Delete course" style="margin-left:4px"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg></button> </td>` : ''}
        </tr>`;
      });
    }
  });

  return `<div class="card"> <div class="table-wrap"> <table> <thead><tr> <th style="width:80px">Code</th> <th>Course Name</th> <th>Section</th> <th>Type</th> <th>Section Actions</th> <th>Course Actions</th> </tr></thead> <tbody>${rows}</tbody> </table> </div> </div>`;
}

function refreshCMPanel(){
  // Refresh overview table
  const tbody = document.getElementById('sections-tbody');
  if(tbody){
    const role = STATE.currentRole;
    const canEdit = (role === 'admin');
    const allSections = [];
    DATA.shsStrands.forEach(strand => {
      strand.sections.forEach(sec => {
        const secId = strand.id + '-' + sec.name;
        const schedCount = DATA.shsSchedule.filter(s => s.section === secId).length;
        const conflicts  = DATA.shsSchedule.filter(s => s.section === secId && s.conflict === 'conflict').length;
        const warnings   = DATA.shsSchedule.filter(s => s.section === secId && s.conflict === 'warn').length;
        const status = conflicts > 0 ? 'conflict' : warnings > 0 ? 'warn' : 'clear';
        allSections.push({ id:secId, program:strand.name, type:'SHS', merged:sec.merged||false, mergedNote:sec.mergedNote||'', schedCount, conflicts, warnings, status });
      });
    });
    DATA.collegeCourses.forEach(course => {
      course.sections.forEach(sec => {
        const secId = course.id + '-' + sec.name;
        const schedCount = DATA.collegeSchedule.filter(s => s.section === secId).length;
        const conflicts  = DATA.collegeSchedule.filter(s => s.section === secId && s.conflict === 'conflict').length;
        const warnings   = DATA.collegeSchedule.filter(s => s.section === secId && s.conflict === 'warn').length;
        const status = conflicts > 0 ? 'conflict' : warnings > 0 ? 'warn' : 'clear';
        allSections.push({ id:secId, program:course.name, type:'Tertiary', merged:sec.merged||false, mergedNote:sec.mergedNote||'', schedCount, conflicts, warnings, status });
      });
    });
    // Group by program
    const groups = [];
    allSections.forEach(sec => {
      const last = groups[groups.length - 1];
      if(last && last.program === sec.program) { last.items.push(sec); }
      else { groups.push({ program: sec.program, items: [sec] }); }
    });
    tbody.innerHTML = groups.map(g => g.items.map((sec, idx) => `<tr data-program="${sec.program.toLowerCase()}" data-type="${sec.type}" data-secid="${sec.id.toLowerCase()}" data-status="${sec.status}"> ${idx === 0
        ? `<td rowspan="${g.items.length}" style="font-weight:700;color:var(--gray-700);vertical-align:middle;border-right:1px solid var(--gray-200);width:180px;padding:8px 14px;font-size:13px">${sec.program}</td>`
        : ''}
      <td><strong>${sec.id}</strong></td> <td><span class="badge ${sec.type==='SHS'?'badge-blue':'badge-green'}">${sec.type}</span></td> <td>${sec.merged ? `<span class="badge badge-yellow" title="${sec.mergedNote}">Merged</span>` : '<span class="badge badge-gray">Regular</span>'}</td> <td style="text-align:center"><span class="badge badge-blue">${sec.schedCount} subject${sec.schedCount!==1?'s':''}</span></td> <td> ${sec.status==='conflict'
          ? `<span class="conflict-red"><span class="dot dot-red"></span>Conflict (${sec.conflicts})</span>`
          : sec.status==='warn'
          ? `<span class="conflict-yellow"><span class="dot dot-yellow"></span>Warning (${sec.warnings})</span>`
          : `<span class="conflict-green"><span class="dot dot-green"></span>Clear</span>`}
      </td> ${canEdit ? `<td style="text-align:center;white-space:nowrap"> <button class="btn btn-sm btn-outline" onclick="openEditSectionFromOverview('${sec.id}')" title="Edit Section"> Edit</button> <button class="btn-trash" style="margin-left:6px" onclick="deleteSectionFromOverview('${sec.id}')" title="Delete Section"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg></button> </td>` : ''}
    </tr>`).join('')).join('');

    // Also update stat cards if present
    const totalSections = allSections.length;
    const conflictCount = allSections.filter(s=>s.status==='conflict').length;
    const warnCount     = allSections.filter(s=>s.status==='warn').length;
    const clearCount    = allSections.filter(s=>s.status==='clear').length;
    const cards = document.querySelectorAll('.stat-card .stat-value');
    if(cards.length >= 4){
      cards[0].textContent = totalSections;
      cards[1].textContent = clearCount;
      cards[2].textContent = warnCount;
      cards[3].textContent = conflictCount;
    }
  }
}

function switchCMTab(tab, btn){
  document.querySelectorAll('#cm-tabs .tab-btn').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');
  document.getElementById('cm-shs-panel').style.display     = tab==='shs'?'':'none';
  document.getElementById('cm-college-panel').style.display = tab==='college'?'':'none';
  document.getElementById('cm-ayterm-panel').style.display  = tab==='ayterm'?'':'none';
}

/* --- Academic Year CRUD --- */
function openAddAYModal(){
  document.getElementById('cm-ay-value').value = '';
  document.getElementById('cm-ay-modal').classList.add('show');
}
function saveAY(){
  const val = document.getElementById('cm-ay-value').value.trim();
  if(!val){ showToast('Please enter an academic year','error'); return; }
  if(!/^\d{4}-\d{4}$/.test(val)){ showToast('Format must be YYYY-YYYY (e.g. 2026-2027)','error'); return; }
  if(!DATA.academicYears) DATA.academicYears = [];
  if(DATA.academicYears.includes(val)){ showToast('Academic year already exists','error'); return; }
  DATA.academicYears.push(val);
  DATA.academicYears.sort();
  saveDB();
  closeModal('cm-ay-modal');
  refreshAYTermPanel();
}
function deleteAY(idx){
  const ay = DATA.academicYears[idx];
  confirmAction('Delete Academic Year',`Remove "${ay}" from the dropdown?`,()=>{
    DATA.academicYears.splice(idx,1);
    saveDB();
    refreshAYTermPanel();
  });
}

/* --- Term CRUD --- */
function openAddTermModal(){
  document.getElementById('cm-term-value').value = '';
  document.getElementById('cm-term-modal').classList.add('show');
}
function saveTerm(){
  const val = document.getElementById('cm-term-value').value.trim();
  if(!val){ showToast('Please enter a term name','error'); return; }
  if(!DATA.academicTerms) DATA.academicTerms = [];
  if(DATA.academicTerms.includes(val)){ showToast('Term already exists','error'); return; }
  DATA.academicTerms.push(val);
  saveDB();
  closeModal('cm-term-modal');
  refreshAYTermPanel();
}
function deleteTerm(idx){
  const t = DATA.academicTerms[idx];
  confirmAction('Delete Term',`Remove "${t}" from the dropdown?`,()=>{
    DATA.academicTerms.splice(idx,1);
    saveDB();
    refreshAYTermPanel();
  });
}
function refreshAYTermPanel(){
  const role = STATE.currentRole;
  const canEdit = (role === 'admin');
  const ayWrapper = document.getElementById('cm-ay-wrapper');
  const termList  = document.getElementById('cm-term-list');

  if(ayWrapper){
    const arc          = DATA.archivedAcademicYears || [];
    const activeYears  = (DATA.academicYears||[]).filter(ay => !arc.includes(ay));
    const archivedYears= (DATA.academicYears||[]).filter(ay =>  arc.includes(ay));

    const activeRows = activeYears.length
      ? activeYears.map(ay=>`<tr><td><strong>${ay}</strong></td>${canEdit?`<td style="text-align:right;padding-right:12px"><button onclick="toggleArchiveAY('${ay}')" style="font-size:11px;padding:4px 12px;border-radius:6px;cursor:pointer;background:#fef9c3;color:#854d0e;border:1px solid #fde047;font-weight:600">Archive</button></td>`:''}</tr>`).join('')
      : `<tr><td colspan="2" style="text-align:center;color:var(--gray-400);padding:20px;font-size:13px">No active academic years.</td></tr>`;

    const archivedSection = archivedYears.length ? `
      <div style="margin-top:16px;border-top:1px solid var(--gray-100);padding-top:14px">
        <div style="font-size:11px;font-weight:700;color:var(--gray-400);text-transform:uppercase;letter-spacing:.06em;margin-bottom:8px;padding:0 4px">Archived Years</div>
        <table><thead><tr><th>Academic Year</th>${canEdit?'<th style="text-align:right;padding-right:16px">Actions</th>':''}</tr></thead><tbody>
          ${archivedYears.map(ay=>`<tr style="opacity:.6"><td><strong>${ay}</strong> <span style="font-size:10px;background:#fef3c7;color:#92400e;padding:2px 7px;border-radius:20px;font-weight:600;margin-left:6px">Archived</span></td>${canEdit?`<td style="text-align:right;padding-right:12px"><button onclick="toggleArchiveAY('${ay}')" style="font-size:11px;padding:4px 12px;border-radius:6px;cursor:pointer;background:#dcfce7;color:#16a34a;border:1px solid #86efac;font-weight:600">Unarchive</button></td>`:''}</tr>`).join('')}
        </tbody></table>
      </div>` : '';

    ayWrapper.innerHTML = `
      <table><thead><tr><th>Academic Year</th>${canEdit?'<th style="text-align:right;padding-right:16px">Actions</th>':''}</tr></thead>
        <tbody id="cm-ay-list">${activeRows}</tbody>
      </table>
      ${archivedSection}`;
  }

  if(termList) termList.innerHTML = (DATA.academicTerms||[]).map((t,i)=>`<tr><td><strong>${t}</strong></td>${canEdit?`<td style="text-align:center"><button class="btn-trash" onclick="deleteTerm(${i})" title="Delete"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg></button></td>`:''}</tr>`).join('');
}

function toggleArchiveAY(ay){
  if(!DATA.archivedAcademicYears) DATA.archivedAcademicYears = [];
  const isArc = DATA.archivedAcademicYears.indexOf(ay) > -1;
  const msg = isArc
    ? 'Unarchive "' + ay + '"? It will appear again in dropdowns.'
    : 'Archive "' + ay + '"? It will be hidden from dropdowns but records are kept.';
  confirmAction(isArc?'Unarchive':'Archive', msg, function(){
    if(isArc) DATA.archivedAcademicYears.splice(DATA.archivedAcademicYears.indexOf(ay),1);
    else DATA.archivedAcademicYears.push(ay);
    saveDB();
    addAuditLog(isArc?'Activate':'Archive', 'Academic Year "' + ay + '" ' + (isArc?'unarchived':'archived'));
    showToast('"' + ay + '" ' + (isArc?'unarchived':'archived') + '.','success');
    refreshAYTermPanel();
  });
}

/* --- Strand CRUD --- */
function openAddStrandModal(){
  document.getElementById('cm-strand-modal-title').textContent = 'Add SHS Strand';
  document.getElementById('cm-strand-edit-id').value = '';
  document.getElementById('cm-strand-id').value = '';
  document.getElementById('cm-strand-id').disabled = false;
  document.getElementById('cm-strand-name').value = '';
  document.getElementById('cm-strand-modal').classList.add('show');
}
function openEditStrandModal(id){
  const s = DATA.shsStrands.find(x=>x.id===id);
  if(!s) return;
  document.getElementById('cm-strand-modal-title').textContent = 'Edit SHS Strand';
  document.getElementById('cm-strand-edit-id').value = id;
  document.getElementById('cm-strand-id').value = id;
  document.getElementById('cm-strand-id').disabled = true;
  document.getElementById('cm-strand-name').value = s.name;
  document.getElementById('cm-strand-modal').classList.add('show');
}
function saveStrand(){
  const editId  = document.getElementById('cm-strand-edit-id').value;
  const code    = document.getElementById('cm-strand-id').value.trim().toUpperCase();
  const name    = document.getElementById('cm-strand-name').value.trim();
  if(!code || !name){ showToast('Please fill in all fields','error'); return; }
  if(editId){
    const s = DATA.shsStrands.find(x=>x.id===editId);
    if(s) s.name = name;
    saveDB();
  } else {
    if(DATA.shsStrands.find(x=>x.id===code)){ showToast('Strand code already exists','error'); return; }
    DATA.shsStrands.push({ id:code, name, sections:[] });
    saveDB();
  }
  closeModal('cm-strand-modal');
  refreshCMPanel();
}
function deleteStrand(id){
  confirmAction('Delete Strand', `Delete strand "${id}" and all its sections?`, ()=>{
    DATA.shsStrands = DATA.shsStrands.filter(x=>x.id!==id);
    saveDB();
    refreshCMPanel();
  });
}

/* --- Course CRUD --- */
function openAddCourseModal(){
  document.getElementById('cm-course-modal-title').textContent = 'Add Tertiary Course';
  document.getElementById('cm-course-edit-id').value = '';
  document.getElementById('cm-course-id').value = '';
  document.getElementById('cm-course-id').disabled = false;
  document.getElementById('cm-course-name').value = '';
  document.getElementById('cm-course-modal').classList.add('show');
}
function openEditCourseModal(id){
  const c = DATA.collegeCourses.find(x=>x.id===id);
  if(!c) return;
  document.getElementById('cm-course-modal-title').textContent = 'Edit Tertiary Course';
  document.getElementById('cm-course-edit-id').value = id;
  document.getElementById('cm-course-id').value = id;
  document.getElementById('cm-course-id').disabled = true;
  document.getElementById('cm-course-name').value = c.name;
  document.getElementById('cm-course-modal').classList.add('show');
}
function saveCourse(){
  const editId = document.getElementById('cm-course-edit-id').value;
  const code   = document.getElementById('cm-course-id').value.trim().toUpperCase();
  const name   = document.getElementById('cm-course-name').value.trim();
  if(!code || !name){ showToast('Please fill in all fields','error'); return; }
  if(editId){
    const c = DATA.collegeCourses.find(x=>x.id===editId);
    if(c) c.name = name;
    saveDB();
  } else {
    if(DATA.collegeCourses.find(x=>x.id===code)){ showToast('Course code already exists','error'); return; }
    DATA.collegeCourses.push({ id:code, name, sections:[] });
    saveDB();
  }
  closeModal('cm-course-modal');
  refreshCMPanel();
}
function deleteCollegeCourse(id){
  confirmAction('Delete Course', `Delete course "${id}" and all its sections?`, ()=>{
    DATA.collegeCourses = DATA.collegeCourses.filter(x=>x.id!==id);
    saveDB();
    refreshCMPanel();
  });
}

/* --- Section CRUD --- */
function openAddSectionModal(parentId, type){
  document.getElementById('cm-section-modal-title').textContent = `Add Section – ${parentId}`;
  document.getElementById('cm-sec-parent-id').value  = parentId;
  document.getElementById('cm-sec-parent-type').value = type;
  document.getElementById('cm-sec-edit-idx').value   = '';
  document.getElementById('cm-sec-name').value       = '';
  document.getElementById('cm-sec-merged').checked   = false;
  document.getElementById('cm-sec-merge-note').value = '';
  document.getElementById('cm-merge-note-wrap').classList.add('hidden');
  document.getElementById('cm-section-modal').classList.add('show');
}
function openEditSectionModal(parentId, type, idx){
  const arr = type==='shs' ? DATA.shsStrands : DATA.collegeCourses;
  const parent = arr.find(x=>x.id===parentId);
  if(!parent) return;
  const sec = parent.sections[idx];
  document.getElementById('cm-section-modal-title').textContent = `Edit Section – ${parentId}-${sec.name}`;
  document.getElementById('cm-sec-parent-id').value   = parentId;
  document.getElementById('cm-sec-parent-type').value = type;
  document.getElementById('cm-sec-edit-idx').value    = idx;
  document.getElementById('cm-sec-name').value        = sec.name;
  document.getElementById('cm-sec-merged').checked    = !!sec.merged;
  document.getElementById('cm-sec-merge-note').value  = sec.mergedNote||'';
  document.getElementById('cm-merge-note-wrap').classList.toggle('hidden', !sec.merged);
  document.getElementById('cm-section-modal').classList.add('show');
}
function toggleMergeNote(checked){
  document.getElementById('cm-merge-note-wrap').classList.toggle('hidden', !checked);
}
function saveSection(){
  const parentId  = document.getElementById('cm-sec-parent-id').value;
  const type      = document.getElementById('cm-sec-parent-type').value;
  const editIdxRaw= document.getElementById('cm-sec-edit-idx').value;
  const secName   = document.getElementById('cm-sec-name').value.trim();
  const merged    = document.getElementById('cm-sec-merged').checked;
  const mergeNote = document.getElementById('cm-sec-merge-note').value.trim();
  if(!secName){ showToast('Please enter a section name','error'); return; }
  const arr    = type==='shs' ? DATA.shsStrands : DATA.collegeCourses;
  const parent = arr.find(x=>x.id===parentId);
  if(!parent){ showToast('Parent not found','error'); return; }
  if(editIdxRaw !== ''){
    const idx = parseInt(editIdxRaw);
    parent.sections[idx] = { name:secName, merged, mergedNote: merged ? mergeNote : '' };
    saveDB();
  } else {
    if(parent.sections.find(s=>s.name===secName)){ showToast('Section already exists','error'); return; }
    parent.sections.push({ name:secName, merged, mergedNote: merged ? mergeNote : '' });
    saveDB();
  }
  closeModal('cm-section-modal');
  refreshCMPanel();
}
function deleteSection(parentId, type, idx){
  const arr = type==='shs' ? DATA.shsStrands : DATA.collegeCourses;
  const parent = arr.find(x=>x.id===parentId);
  if(!parent) return;
  const secName = parent.sections[idx]?.name;
  confirmAction('Delete Section', `Delete section "${parentId}-${secName}"?`, ()=>{
    parent.sections.splice(idx,1);
    saveDB();
    refreshCMPanel();
  });
}

/* ============================================================
   OVERVIEW TABLE – EDIT / DELETE / ADD HELPERS
   ============================================================ */
function openAddNewCourseFromOverview(){
  document.getElementById('cm-add-new-modal').classList.add('show');
}

function openAddNewSectionFromOverview(){
  // Populate the picker dropdown with all strands + courses
  const sel = document.getElementById('cm-section-picker-parent');
  let opts = '';
  if(DATA.shsStrands.length){
    opts += `<optgroup label="── SHS Strands ──">`;
    DATA.shsStrands.forEach(s => { opts += `<option value="shs|${s.id}">${s.id} – ${s.name}</option>`; });
    opts += `</optgroup>`;
  }
  if(DATA.collegeCourses.length){
    opts += `<optgroup label="── Tertiary Courses ──">`;
    DATA.collegeCourses.forEach(c => { opts += `<option value="college|${c.id}">${c.id} – ${c.name}</option>`; });
    opts += `</optgroup>`;
  }
  sel.innerHTML = opts || '<option value="">No courses available</option>';
  document.getElementById('cm-add-section-picker-modal').classList.add('show');
}

function proceedAddSectionFromPicker(){
  const val = document.getElementById('cm-section-picker-parent').value;
  if(!val){ showToast('Please select a course or strand','error'); return; }
  const [type, parentId] = val.split('|');
  closeModal('cm-add-section-picker-modal');
  openAddSectionModal(parentId, type);
}

function openEditSectionFromOverview(secId){
  // secId format: "PARENTID-SECNAME" e.g. "ABM-11A" or "BSIT-1A"
  // Try SHS first
  for(const strand of DATA.shsStrands){
    const idx = strand.sections.findIndex(s => strand.id+'-'+s.name === secId);
    if(idx !== -1){ openEditSectionModal(strand.id, 'shs', idx); return; }
  }
  // Try Tertiary
  for(const course of DATA.collegeCourses){
    const idx = course.sections.findIndex(s => course.id+'-'+s.name === secId);
    if(idx !== -1){ openEditSectionModal(course.id, 'college', idx); return; }
  }
}

function deleteSectionFromOverview(secId){
  // Try SHS first
  for(const strand of DATA.shsStrands){
    const idx = strand.sections.findIndex(s => strand.id+'-'+s.name === secId);
    if(idx !== -1){ deleteSection(strand.id, 'shs', idx); return; }
  }
  // Try Tertiary
  for(const course of DATA.collegeCourses){
    const idx = course.sections.findIndex(s => course.id+'-'+s.name === secId);
    if(idx !== -1){ deleteSection(course.id, 'college', idx); return; }
  }
}

/* ============================================================
   TIME UTILITIES
   ============================================================ */
function timeToNum(t){
  if(!t) return 0;
  const [time, mer] = t.split(' ');
  let [h, m] = time.split(':').map(Number);
  if(mer === 'PM' && h !== 12) h += 12;
  if(mer === 'AM' && h === 12) h = 0;
  return h + m / 60;
}
function timesOverlap(s1, e1, s2, e2){
  return timeToNum(s1) < timeToNum(e2) && timeToNum(s2) < timeToNum(e1);
}

/* ============================================================
   AUTO-SUGGEST
   ============================================================ */
function autoSuggest(type){
  const source = type === 'shs' ? DATA.shsSchedule : DATA.collegeSchedule;
  const prefix  = 'new-' + type + '-';

  // Read currently selected values from inline row
  const selSubject = document.getElementById(prefix + 'subject')?.value?.trim();
  const selFaculty = document.getElementById(prefix + 'faculty')?.value;
  const selRoom    = document.getElementById(prefix + 'room')?.value;
  const selSection = document.getElementById(prefix + 'section')?.value;
  const selDay     = document.getElementById(prefix + 'day')?.value;

  const times    = ['7:00 AM','7:30 AM','8:00 AM','8:30 AM','9:00 AM','9:30 AM','10:00 AM','10:30 AM',
                    '11:00 AM','11:30 AM','12:00 PM','12:30 PM','1:00 PM','1:30 PM','2:00 PM','2:30 PM',
                    '3:00 PM','3:30 PM','4:00 PM','4:30 PM','5:00 PM','5:30 PM'];
  const durations = [60, 90, 120, 150, 180]; // minutes to try
  const days = ['M','T','W','TH','F'];

  // ── SUBJECT TYPE DETECTION ──
  const subjectLower = (selSubject || '').toLowerCase();
  const isPE      = /\bpe\b|pathfit|physical ed|fitness|gym/i.test(subjectLower);
  const isLab     = /\blab\b|laboratory|programming|systems|network|computer|web|mobile|capstone|database/i.test(subjectLower);

  // ── DETERMINE CANDIDATE SECTION ──
  const allSections = type === 'shs'
    ? DATA.shsStrands.flatMap(s => s.sections.map(sec => s.id + '-' + sec.name))
    : DATA.collegeCourses.flatMap(c => c.sections.map(sec => c.id + '-' + sec.name));
  const targetSection = selSection || allSections[0] || '';

  // ── DETERMINE CANDIDATE FACULTY ──
  // Prefer currently selected; otherwise find dept-matched least-loaded faculty
  let targetFaculty = null;
  if(selFaculty && DATA.faculty.find(f => f.name === selFaculty)){
    targetFaculty = DATA.faculty.find(f => f.name === selFaculty);
  } else {
    // Match faculty dept to section course prefix
    const coursePrefix = targetSection.split('-')[0] || '';
    const relevantFac = DATA.faculty.filter(f => {
      if(type === 'shs') return f.dept === 'SHS' || f.dept.startsWith('SHS');
      // For tertiary: prefer faculty whose dept matches the course
      return !f.dept.startsWith('SHS') && (f.dept === coursePrefix || f.dept.includes(coursePrefix) || !f.dept);
    });
    const pool = relevantFac.length > 0 ? relevantFac : DATA.faculty.filter(f => !f.dept.startsWith('SHS'));
    const facLoad = {};
    pool.forEach(f => { facLoad[f.name] = source.filter(x => x.faculty === f.name).length; });
    targetFaculty = [...pool].sort((a,b) => (facLoad[a.name]||0) - (facLoad[b.name]||0))[0] || DATA.faculty[0];
  }

  // ── DETERMINE CANDIDATE ROOM POOL ──
  let roomPool;
  if(isPE){
    // PE / PATHFIT → GYM or 4F rooms only
    roomPool = DATA.rooms.filter(r => r.status === 'Available' && (/^4F$/i.test(r.id) || /gym/i.test(r.id) || /^4F$/i.test(r.name)));
    if(!roomPool.length) roomPool = DATA.rooms.filter(r => r.status === 'Available' && (r.id === '4F' || (r.name||'').toLowerCase().includes('gym') || (r.name||'').toLowerCase().includes('4f')));
  } else if(isLab){
    // Lab / programming / tech → Computer labs
    roomPool = DATA.rooms.filter(r => r.status === 'Available' && (r.type === 'Computer' || /comlab|computer lab|lab/i.test(r.name||'')));
    if(!roomPool.length) roomPool = DATA.rooms.filter(r => r.status === 'Available'); // fallback
  } else {
    // Regular rooms
    roomPool = DATA.rooms.filter(r => r.status === 'Available' && r.type !== 'Computer');
    if(!roomPool.length) roomPool = DATA.rooms.filter(r => r.status === 'Available');
  }

  // ── FIND A CONFLICT-FREE SLOT ──
  let suggestion = null;
  outer: for(const day of days){
    for(const start of times){
      for(const dur of durations){
        // Build end time
        const startNum = timeToNum(start);
        const endNum   = startNum + dur;
        if(endNum > timeToNum('9:00 PM')) continue;
        const end = numToTime(endNum);

        // Faculty free?
        const facBusy = source.some(s => s.faculty === targetFaculty.name &&
          daysOverlap(s.day, day) && timesOverlap(s.start, s.end, start, end));
        if(facBusy) continue;

        // Section free?
        const secBusy = source.some(s => s.section === targetSection &&
          daysOverlap(s.day, day) && timesOverlap(s.start, s.end, start, end));
        if(secBusy) continue;

        // Find a free room from the pool
        const availRoom = roomPool.find(r =>
          !source.some(s => s.room === r.id && daysOverlap(s.day, day) && timesOverlap(s.start, s.end, start, end))
        );
        if(!availRoom) continue;

        suggestion = { day, start, end, faculty: targetFaculty.name, room: availRoom.id, section: targetSection };
        break outer;
      }
    }
  }

  if(!suggestion){
    showToast('No conflict-free slot found for the current constraints.', 'error');
    return;
  }

  // ── FILL INLINE ROW ──
  // Set day picker
  const dayPicker = document.getElementById(prefix + 'day-picker');
  if(dayPicker){
    dayPicker.querySelectorAll('.dp-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.day === suggestion.day);
    });
    const hiddenDay = document.getElementById(prefix + 'day');
    if(hiddenDay) hiddenDay.value = suggestion.day;
  }
  // Set start/end time
  const startSel = document.getElementById(prefix + 'start');
  const endSel   = document.getElementById(prefix + 'end');
  if(startSel){
    [...startSel.options].forEach(o => o.selected = o.value === suggestion.start);
  }
  if(endSel){
    [...endSel.options].forEach(o => o.selected = o.value === suggestion.end);
  }
  // Set faculty
  const facSel = document.getElementById(prefix + 'faculty');
  if(facSel && [...facSel.options].some(o => o.value === suggestion.faculty)){
    facSel.value = suggestion.faculty;
  }
  // Set room
  const roomSel = document.getElementById(prefix + 'room');
  if(roomSel && [...roomSel.options].some(o => o.value === suggestion.room)){
    roomSel.value = suggestion.room;
  }

  // Trigger conflict check to confirm
  checkInlineConflict(type);

  showToast(`✨ Suggested: ${suggestion.day} ${suggestion.start}–${suggestion.end} · Room ${suggestion.room} · ${suggestion.faculty}`, 'success');
}

function numToTime(num){
  const h = Math.floor(num / 60);
  const m = num % 60;
  const ampm = h < 12 ? 'AM' : 'PM';
  const h12 = h === 0 ? 12 : h > 12 ? h - 12 : h;
  return `${h12}:${m.toString().padStart(2,'0')} ${ampm}`;
}

/* ============================================================
   CONFLICT CHECKING
   ============================================================ */
function checkModalConflict(){
  const faculty  = document.getElementById('sm-faculty')?.value;
  const room     = document.getElementById('sm-room')?.value;
  const day      = document.getElementById('sm-day')?.value;
  const start    = document.getElementById('sm-start')?.value;
  const end      = document.getElementById('sm-end')?.value;
  const section  = document.getElementById('sm-section')?.value;
  const modal    = document.getElementById('schedule-modal');
  const rawEditId = modal.dataset.editId;
  const editId   = rawEditId ? parseInt(rawEditId, 10) : null;
  const editType = modal.dataset.editType || 'shs';
  const saveBtn  = modal.querySelector('.modal-footer .btn-primary');
  const alertEl  = document.getElementById('sm-conflict-alert');

  const blockSave = (msg, isError) => {
    alertEl.innerHTML = msg;
    alertEl.style.background = isError ? 'var(--red-light,#fef2f2)' : 'var(--yellow-light,#fefce8)';
    alertEl.style.borderColor = isError ? 'var(--red,#dc2626)' : 'var(--yellow,#ca8a04)';
    alertEl.style.color       = isError ? 'var(--red,#dc2626)' : 'var(--yellow,#ca8a04)';
    alertEl.classList.remove('hidden');
    if(saveBtn){ saveBtn.disabled = true; saveBtn.style.opacity = '0.45'; saveBtn.style.cursor = 'not-allowed'; }
  };
  const allowSave = () => {
    alertEl.innerHTML = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg> No conflicts detected — this slot is clear.';
    alertEl.style.background = 'var(--green-light,#f0fdf4)';
    alertEl.style.borderColor = 'var(--green,#16a34a)';
    alertEl.style.color       = 'var(--green,#16a34a)';
    alertEl.classList.remove('hidden');
    if(saveBtn){ saveBtn.disabled = false; saveBtn.style.opacity = ''; saveBtn.style.cursor = ''; }
  };

  if(!faculty || !room || !day || !start || !end){
    alertEl.classList.add('hidden');
    if(saveBtn){ saveBtn.disabled = false; saveBtn.style.opacity = ''; saveBtn.style.cursor = ''; }
    return;
  }
  if(timeToNum(end) <= timeToNum(start)){
    blockSave('<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg> End time must be after start time.', true);
    return;
  }
  const source = editType === 'shs' ? DATA.shsSchedule : DATA.collegeSchedule;
  const conflicts = source.filter(s => {
    if(editId !== null && s.id === editId) return false;
    return daysOverlap(s.day, day) && timesOverlap(s.start, s.end, start, end) &&
      (s.faculty === faculty || s.room === room || s.section === section);
  });
  if(conflicts.length){
    const lines = [];
    let hasHard = false;
    conflicts.forEach(s => {
      const reasons = [];
      if(s.faculty === faculty) reasons.push('Faculty');
      if(s.room === room)       reasons.push('Room');
      if(s.section === section) reasons.push('Section');
      const isHard = (s.room === room || s.section === section);
      if(isHard) hasHard = true;
      lines.push('<div style="margin-top:6px;padding:6px 8px;background:rgba('+(isHard?'220,38,38':'202,138,4')+', .06);border-radius:6px;font-size:11px"> <strong>'+s.subject+'</strong> &nbsp;·&nbsp; '+s.section+' &nbsp;·&nbsp; '+s.day+' '+s.start+'–'+s.end+' &nbsp;·&nbsp; Room '+s.room+' &nbsp;·&nbsp; '+s.faculty+' <span style="margin-left:4px;padding:2px 6px;background:'+(isHard?'#fef2f2':'#fefce8')+';border:1px solid '+(isHard?'#dc2626':'#ca8a04')+';border-radius:4px;font-size:10px;color:'+(isHard?'#dc2626':'#ca8a04')+';font-weight:700">'+reasons.join(' / ')+' '+(isHard?'Conflict':'Overload')+'</span></div>');
    });
    if(hasHard){
      blockSave('<div style="display:flex;align-items:flex-start;gap:6px"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0;margin-top:1px"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg><div><strong>Cannot save — conflict with '+conflicts.length+' existing entr'+(conflicts.length>1?'ies':'y')+':</strong>'+lines.join('')+'</div></div>', true);
    } else {
      blockSave('<div style="display:flex;align-items:flex-start;gap:6px"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0;margin-top:1px"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg><div><strong>⚠️ Overload warning — faculty already scheduled at this time:</strong>'+lines.join('')+'<div style="margin-top:6px;font-size:11px;opacity:.8">This is acceptable. You may still save.</div></div></div>', false);
      allowSave();
    }
  } else {
    allowSave();
  }
}

function checkInlineConflict(type){
  const p       = 'new-' + type + '-';
  const faculty  = document.getElementById(p + 'faculty')?.value;
  const room     = document.getElementById(p + 'room')?.value;
  const day      = document.getElementById(p + 'day')?.value;
  const start    = document.getElementById(p + 'start')?.value;
  const end      = document.getElementById(p + 'end')?.value;
  const section  = document.getElementById(p + 'section')?.value;
  const warnEl   = document.getElementById(type + '-inline-warn');
  if(!warnEl) return;
  if(!faculty || !room || !day || !start || !end || !section){ warnEl.classList.add('hidden'); return; }
  const source = type === 'shs' ? DATA.shsSchedule : DATA.collegeSchedule;
  const conflicts = source.filter(s => daysOverlap(s.day, day) && timesOverlap(s.start, s.end, start, end) &&
    (s.faculty === faculty || s.room === room || s.section === section)
  );
  if(conflicts.length){
    const lines = [];
    let hasHardConflict = false;
    conflicts.forEach(s => {
      const reasons = [];
      if(s.faculty === faculty) reasons.push('Faculty');
      if(s.room === room)       reasons.push('Room');
      if(s.section === section) reasons.push('Section');
      // Hard conflict = room or section overlap; faculty-only = overload (acceptable)
      if(s.room === room || s.section === section) hasHardConflict = true;
      const isHard = (s.room === room || s.section === section);
      lines.push('<div style="margin-top:5px;padding:5px 8px;background:rgba('+(isHard?'220,38,38':'202,138,4')+', .06);border-radius:6px;font-size:11px"> <strong>'+s.subject+'</strong> &nbsp;·&nbsp; '+s.section+' &nbsp;·&nbsp; '+s.day+' '+s.start+'–'+s.end+' &nbsp;·&nbsp; Room '+s.room+' &nbsp;·&nbsp; '+s.faculty+' <span style="margin-left:4px;padding:2px 6px;background:'+(isHard?'#fef2f2':'#fefce8')+';border:1px solid '+(isHard?'#dc2626':'#ca8a04')+';border-radius:4px;font-size:10px;color:'+(isHard?'#dc2626':'#ca8a04')+';font-weight:700">'+reasons.join(' / ')+' '+(isHard?'Conflict':'Overload')+'</span></div>');
    });
    const isError = hasHardConflict;
    warnEl.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0;margin-top:1px">'+(isError?'<circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/>':'<path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>')+'</svg><div><strong>'+(isError?'⛔ Cannot add':'⚠️ Overload warning')+' — '+(isError?'conflict':'faculty overload')+' with '+conflicts.length+' existing entr'+(conflicts.length>1?'ies':'y')+':</strong>'+lines.join('')+'</div>';
    warnEl.style.cssText = 'display:flex;align-items:flex-start;gap:6px;margin-top:8px;padding:10px 12px;border-radius:8px;font-size:12px;font-weight:600;background:'+(isError?'var(--red-light,#fef2f2)':'var(--yellow-light,#fefce8)')+';border:1.5px solid '+(isError?'var(--red,#dc2626)':'var(--yellow,#ca8a04)')+';color:'+(isError?'var(--red,#dc2626)':'var(--yellow,#ca8a04)');
    warnEl.classList.remove('hidden');
    clearTimeout(warnEl._t);
    const addBtn = warnEl.closest('tfoot')?.querySelector('.btn-primary');
    if(isError){
      if(addBtn){ addBtn.disabled = true; addBtn.style.opacity = '0.45'; addBtn.style.cursor = 'not-allowed'; }
    } else {
      if(addBtn){ addBtn.disabled = false; addBtn.style.opacity = ''; addBtn.style.cursor = ''; }
    }
  } else {
    warnEl.innerHTML = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg> No conflicts — this slot is clear.';
    warnEl.style.cssText = 'display:flex;align-items:center;gap:6px;margin-top:8px;padding:10px 12px;border-radius:8px;font-size:12px;font-weight:600;background:var(--green-light,#f0fdf4);border:1.5px solid var(--green,#16a34a);color:var(--green,#16a34a)';
    warnEl.classList.remove('hidden');
    clearTimeout(warnEl._t);
    warnEl._t = setTimeout(() => warnEl.classList.add('hidden'), 3000);
    const addBtn = warnEl.closest('tfoot')?.querySelector('.btn-primary');
    if(addBtn){ addBtn.disabled = false; addBtn.style.opacity = ''; addBtn.style.cursor = ''; }
  }
}

/* ============================================================
   EXPORT FUNCTIONS
   ============================================================ */
function exportSchedule(type, format){
  const source = type==='shs' ? DATA.shsSchedule : DATA.collegeSchedule;
  const filterEl = document.getElementById(type+'-section-filter');
  const selectedSection = filterEl && filterEl.value && filterEl.value !== 'all' ? filterEl.value : '';
  const title = selectedSection ? `${selectedSection} Class Schedule` : (type==='shs' ? 'Senior High School Class Schedule' : 'Tertiary Class Schedule');
  const tbody = document.getElementById(type+'-tbody');
  let rows = source;
  if(tbody){
    const visibleIds = Array.from(tbody.querySelectorAll('tr[data-id]')).map(r=>parseInt(r.getAttribute('data-id')));
    if(visibleIds.length > 0) rows = source.filter(s=>visibleIds.includes(s.id));
  }
  // Use the selected AY/Term from STATE (reliable, updated on dropdown change)
  const termLabel = (type==='shs' ? STATE.shsAYTerm : STATE.collegeAYTerm) || 'AY 2025–2026 | 2nd Semester';
  if(format==='excel'){
    const headers = ['Subject','Faculty','Room','Day','Start','End','Section'];
    const csv = [headers.join(','), ...rows.map(s=>[s.subject,s.faculty,s.room,s.day,s.start,s.end,s.section].map(v=>`"${v}"`).join(','))].join('\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8;'}));
    a.download = title.replace(/ /g,'_')+'.csv';
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
  } else {
    const sectionCode  = selectedSection || 'All Sections';
    const deptLabel    = type==='shs' ? 'Senior High School Department' : 'Information Technology Department';
    const win = window.open('','_blank','width=900,height=750');
    win.document.write(`<!DOCTYPE html><html><head><title>${title}</title> <style> *{box-sizing:border-box;margin:0;padding:0}
      body{font-family:Arial,sans-serif;font-size:12px;padding:24px;color:#111}
      h1{text-align:center;font-size:15px;font-weight:700;text-transform:uppercase;letter-spacing:.04em;margin-bottom:20px}
      .header-box{background:#607D8B;color:#fff;text-align:center;padding:10px 16px;border-radius:4px;margin-bottom:14px}
      .header-box h2{font-size:13px;font-weight:700;margin-bottom:2px}
      .header-box p{font-size:12px;font-weight:600}
      table{width:100%;border-collapse:collapse;margin-bottom:16px;font-size:11px}
      th{background:#007BFF;color:#fff;padding:7px 8px;text-align:center;font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.04em;border:1px solid #0056b3}
      th:first-child{text-align:left}
      td{padding:6px 8px;border:1px solid #ddd;vertical-align:middle}
      td:first-child{font-weight:600;background:#FFF59D}
      .footer{text-align:center;margin-top:8px}
      .footer p{font-size:11px;font-weight:700;margin-bottom:2px}
      .footer small{font-size:10px;color:#555}
      @media print{body{padding:12px}@page{margin:1.2cm}}
    </style></head><body> <h1>Class Schedule</h1> <div class="header-box"> <h2>${termLabel}</h2> <p>${sectionCode}</p> </div> <table> <thead><tr> <th>SUBJECT</th><th>FACULTY</th><th>ROOM</th><th>DAY</th><th>TIME</th><th>SECTION</th> </tr></thead> <tbody> ${rows.map((s,i)=>`<tr style="background:${i%2===0?'#fff':'#f9f9f9'}"> <td style="font-weight:600;background:#FFF59D">${s.subject}</td> <td>${s.faculty}</td> <td style="text-align:center;font-weight:700">${s.room}</td> <td>${s.day}</td> <td>${s.start} – ${s.end}</td> <td>${s.section}</td> </tr>`).join('')}
      </tbody> </table> <div class="footer"> <p>${deptLabel}</p> <small>${termLabel}</small> </div> <script>window.onload=()=>window.print();<\/script> </body></html>`);
    win.document.close();
  }
}

function deleteRoom(id){
  confirmAction('Delete Room', `Remove room ${id} from the list?`, ()=>{
    const idx = DATA.rooms.findIndex(r=>r.id===id);
    if(idx>-1) DATA.rooms.splice(idx,1);
    saveDB();
    navigateTo(STATE.currentPage);
  });
}

function toggleRoom(id, checked){
  const room = DATA.rooms.find(r=>r.id===id);
  if(room){
    room.status = checked ? 'Available' : 'Maintenance';
    saveDB();
    // Update badge in table row
    const badge = document.getElementById('room-badge-'+id);
    if(badge){
      badge.className = `badge ${checked?'badge-green':'badge-red'}`;
      badge.textContent = room.status;
    }
    // Update stat counters
    const avail = document.getElementById('stat-available');
    const maint  = document.getElementById('stat-maintenance');
    if(avail) avail.textContent = DATA.rooms.filter(r=>r.status==='Available').length;
    if(maint)  maint.textContent  = DATA.rooms.filter(r=>r.status==='Maintenance').length;
  }
}

function generateRoomId(name){
  if(!name) return '';
  const n = name.trim();
  // "Room 101" / "Room 201" etc → RM101, RM201
  let m = n.match(/^room\s+(\d+)$/i);
  if(m) return 'RM' + m[1];
  // "Comlab 1" / "Computer Lab 1" → GRF01, MEZ03, etc.
  m = n.match(/^(?:comlab|computer\s*lab)\s*(\d+)$/i);
  if(m){
    const num = parseInt(m[1]);
    const comlabIds = ['GRF01','MEZ03'];
    return comlabIds[num-1] || ('CL'+num);
  }
  // "Lab 201" → L201
  m = n.match(/^lab\s+(\d+)$/i);
  if(m) return 'L' + m[1];
  // "4th Floor" / "3rd Floor" / "2nd Floor" → 4F, 3F, 2F
  m = n.match(/^(\d+)(?:st|nd|rd|th)?\s+floor$/i);
  if(m) return m[1] + 'F';
  // "Floor 4" → 4F
  m = n.match(/^floor\s+(\d+)$/i);
  if(m) return m[1] + 'F';
  // Generic fallback: take uppercase letters + digits, trim to 6 chars
  return n.replace(/[^a-zA-Z0-9]/g,'').toUpperCase().slice(0,6);
}

function previewRoomId(name){
  const idField = document.getElementById('room-field-id');
  if(idField) idField.value = generateRoomId(name);
}

function openRoomModal(id){
  const isEdit = !!id;
  document.getElementById('room-modal-title').textContent = isEdit ? 'Edit Room' : 'Add Room';
  document.getElementById('room-edit-id').value = id || '';
  if(isEdit){
    const r = DATA.rooms.find(x=>x.id===id);
    if(!r) return;
    document.getElementById('room-field-name').value     = r.name;
    document.getElementById('room-field-id').value       = r.id;
    document.getElementById('room-field-type').value     = r.type;
    document.getElementById('room-field-capacity').value = r.capacity;
    document.getElementById('room-field-status').value   = r.status;
  } else {
    document.getElementById('room-field-name').value     = '';
    document.getElementById('room-field-id').value       = '';
    document.getElementById('room-field-type').value     = 'Regular';
    document.getElementById('room-field-capacity').value = '40';
    document.getElementById('room-field-status').value   = 'Available';
  }
  document.getElementById('room-modal').classList.add('show');
}

function saveRoom(){
  const editId   = document.getElementById('room-edit-id').value;
  const name     = document.getElementById('room-field-name').value.trim();
  const type     = document.getElementById('room-field-type').value;
  const capacity = parseInt(document.getElementById('room-field-capacity').value) || 40;
  const status   = document.getElementById('room-field-status').value;
  if(!name){ showToast('Please enter a Room Name','error'); return; }
  const rid = generateRoomId(name);
  if(!rid){ showToast('Could not generate a Room ID from that name','error'); return; }
  if(editId){
    // Edit existing — update all fields, keep original ID
    const r = DATA.rooms.find(x=>x.id===editId);
    if(!r){ showToast('Room not found','error'); return; }
    // If the generated ID changed and conflicts with another room, warn
    if(rid !== editId && DATA.rooms.find(x=>x.id===rid)){
      showToast(`Generated ID "${rid}" already exists. Please use a different name.`,'error'); return;
    }
    // Update ID in all schedule references if it changed
    if(rid !== editId){
      [...DATA.shsSchedule, ...DATA.collegeSchedule].forEach(s=>{ if(s.room===editId) s.room=rid; });
      [...DATA.examSchedule.shs, ...DATA.examSchedule.college].forEach(e=>{ if(e.room===editId) e.room=rid; });
      r.id = rid;
    }
    r.name = name; r.type = type; r.capacity = capacity; r.status = status;
    saveDB();
  } else {
    // Add new
    if(DATA.rooms.find(x=>x.id===rid)){
      showToast(`Room ID "${rid}" already exists. Try a different name or number.`,'error'); return;
    }
    DATA.rooms.push({id:rid, name, type, capacity, status});
    // Sort rooms alphabetically after adding
    DATA.rooms.sort((a,b)=>a.id.localeCompare(b.id, undefined, {numeric:true, sensitivity:'base'}));
    saveDB();
  }
  closeModal('room-modal');
  navigateTo('rooms');
}

function toggleTermLock(){
  confirmAction(
    DATA.termLocked ? 'Unlock Academic Term' : 'Lock Academic Term',
    DATA.termLocked ? 'Unlock the academic term to allow schedule edits?' : 'Lock the academic term? No edits will be allowed.',
    ()=>{
      DATA.termLocked = !DATA.termLocked;
      saveDB();
      addAuditLog(DATA.termLocked?'Lock':'Unlock', `Academic term ${DATA.termLocked?'locked':'unlocked'}`);
      navigateTo('dashboard');
    }
  );
}

/* toggleSectionLock(schedType, section)
   schedType = 'shs' | 'college' | 'exam-shs' | 'exam-college'
   section   = e.g. 'BSIT-1A', 'ABM-11A'
   Locked sections: DATA.lockedSections['shs:BSIT-1A'] = { lockedBy: 'registrar' }
*/
function toggleSectionLock(schedType, section){
  if(!DATA.lockedSections) DATA.lockedSections = {};
  const key = schedType + ':' + section;
  const lockData = DATA.lockedSections[key];
  const isLocked = !!lockData;
  const role = STATE.currentRole;
  const userName = STATE.currentUser?.name || role;
  const pageMap = { 'shs':'shs-schedule','college':'college-schedule','exam-shs':'exam','exam-college':'exam',
                    'dh-shs':'dh-schedule','dh-college':'dh-schedule','exam-dh-shs':'dh-exam','exam-dh-college':'dh-exam' };
  if(isLocked){
    // Only the role who locked it (or admin) can unlock it
    const lockedBy = (typeof lockData === 'object') ? lockData.lockedBy : 'admin';
    if(role !== lockedBy && role !== 'admin'){
      const locker = (typeof lockData==='object' && lockData.lockedByName) ? lockData.lockedByName : lockedBy;
      showToast(`Only ${locker} who locked this section can unlock it.`, 'error');
      return;
    }
    delete DATA.lockedSections[key];
    saveDB();
    addAuditLog('Unlock', `${schedType.toUpperCase()} section ${section} unlocked by ${role}`);
    // If admin unlocked a dept_head draft → notify dept_head schedule is being reviewed
    if(role === 'admin'){
      notifyDeptHeadFeedback(userName, schedType, section, true);
    }
    renderPage(pageMap[schedType] || STATE.currentPage);
  } else {
    DATA.lockedSections[key] = { lockedBy: role, lockedByName: userName, lockedAt: new Date().toLocaleString() };
    saveDB();
    addAuditLog('Lock', `${schedType.toUpperCase()} section ${section} locked by ${role} (${userName})`);
    // If registrar locks → notify admin a schedule is ready for review
    if(role === 'registrar'){
      pushNotification('schedule_review','Schedule Ready for Review',
        `Registrar ${userName} has finalized the ${schedType.toUpperCase()} schedule for section ${section} and it is ready for your review.`,
        ['admin'], { section });
    }
    renderPage(pageMap[schedType] || STATE.currentPage);
  }
}

function isSectionLocked(schedType, section){
  if(!DATA.lockedSections) return false;
  return !!DATA.lockedSections[schedType + ':' + section];
}

function getSectionLockedBy(schedType, section){
  if(!DATA.lockedSections) return null;
  const d = DATA.lockedSections[schedType + ':' + section];
  if(!d) return null;
  return (typeof d === 'object') ? d.lockedBy : 'admin';
}

function getSectionLockedByName(schedType, section){
  if(!DATA.lockedSections) return null;
  const d = DATA.lockedSections[schedType + ':' + section];
  if(!d) return null;
  return (typeof d === 'object' && d.lockedByName) ? d.lockedByName : null;
}

function isSectionPublished(type, section, grading, ayTerm){
  if(!DATA.publishedSections) return false;
  const isExam = type.startsWith('exam-');
  if(isExam){
    const g = grading || (type==='exam-shs' ? STATE.examShsGrading : STATE.examCollegeGrading) || 'Prelim';
    const at = ayTerm || STATE.examAYTerm || '2025-2026 2nd Semester';
    return !!DATA.publishedSections[type + ':' + section + ':' + g + ':' + at];
  }
  const at = ayTerm || (type==='shs' ? STATE.shsAYTerm : STATE.collegeAYTerm) || '2025-2026 2nd Semester';
  return !!DATA.publishedSections[type + ':' + section + ':' + at];
}

function publishSection(type, section, grading, ayTerm){
  if(!DATA.publishedSections) DATA.publishedSections = {};
  const isExam = type.startsWith('exam-');
  const g = isExam ? (grading || (type==='exam-shs' ? STATE.examShsGrading : STATE.examCollegeGrading) || 'Prelim') : null;
  const at = isExam
    ? (ayTerm || STATE.examAYTerm || '2025-2026 2nd Semester')
    : (ayTerm || (type==='shs' ? STATE.shsAYTerm : STATE.collegeAYTerm) || '2025-2026 2nd Semester');
  const key = isExam ? (type + ':' + section + ':' + g + ':' + at) : (type + ':' + section + ':' + at);
  const lockKey = type + ':' + section;
  const isCurrentlyPublished = !!DATA.publishedSections[key];

  function _doPublishToggle(){
    const isNowPublished = !DATA.publishedSections[key];
    if(isNowPublished){
      DATA.publishedSections[key] = true;
      if(!DATA.lockedSections) DATA.lockedSections = {};
      const lockData = DATA.lockedSections[lockKey];
      if(lockData && (typeof lockData === 'object' ? lockData.lockedBy : lockData) === 'admin'){
        delete DATA.lockedSections[lockKey];
        addAuditLog('Unlock', `${type.toUpperCase()} section ${section} auto-unlocked on publish`);
      }
    } else {
      delete DATA.publishedSections[key];
    }
    saveDB();
    const periodLabel = g ? ` (${g})` : '';
    addAuditLog(isNowPublished?'Publish':'Unpublish', `${type.toUpperCase()} section ${section}${periodLabel} schedule ${isNowPublished?'published':'unpublished'}`);
    if(isNowPublished) notifySchedulePublished(type, section);
    const pageMap = { 'shs':'shs-schedule', 'college':'college-schedule', 'exam-shs':'exam', 'exam-college':'exam' };
    renderPage(pageMap[type] || STATE.currentPage);
  }

  if(isCurrentlyPublished){
    const periodLabel = g ? ` (${g})` : '';
    confirmAction(
      'Unpublish Schedule',
      `Are you sure you want to unpublish the schedule for ${section}${periodLabel}? Students and faculty will no longer be able to view it.`,
      _doPublishToggle,
      { danger: true, confirmLabel: 'Yes, Unpublish' }
    );
  } else {
    _doPublishToggle();
  }
}

function adminCreateSchedule(type, section){
  if(!DATA.lockedSections) DATA.lockedSections = {};
  const key = type + ':' + section;
  if(DATA.lockedSections[key]){
    showToast('Section is already locked by someone else.','error'); return;
  }
  const userName = STATE.currentUser?.name || 'Administrator';
  DATA.lockedSections[key] = { lockedBy: 'admin', lockedByName: userName, lockedAt: new Date().toLocaleString() };
  saveDB();
  addAuditLog('Lock', `${type.toUpperCase()} section ${section} — Admin started creating/editing schedule`);
  showToast('Section locked. You can now edit the schedule.','success');
  const _adminPageMap = { 'shs':'shs-schedule', 'college':'college-schedule', 'exam-shs':'exam', 'exam-college':'exam' };
  renderPage(_adminPageMap[type] || STATE.currentPage);
}

/* Department Head: Create Schedule — locks section, enters editing mode */
function dhCreateSchedule(schedType, section){
  if(!DATA.lockedSections) DATA.lockedSections = {};
  const key = schedType + ':' + section;
  if(DATA.lockedSections[key]){
    showToast('This section is already locked.', 'error'); return;
  }
  const userName = STATE.currentUser?.name || 'Department Head';
  DATA.lockedSections[key] = { lockedBy: 'dept_head', lockedByName: userName, lockedAt: new Date().toLocaleString() };
  saveDB();
  addAuditLog('Lock', `${schedType.toUpperCase()} section ${section} — Dept Head "${userName}" started creating schedule`);
  showToast('Schedule creation started. Section is now locked for editing.', 'success');
  // Navigate to correct page
  const pageMap = {
    'shs':'dh-schedule', 'college':'dh-schedule',
    'exam-shs':'dh-exam', 'exam-college':'dh-exam',
    'exam-dh-shs':'dh-exam', 'exam-dh-college':'dh-exam'
  };
  renderPage(pageMap[schedType] || STATE.currentPage);
}

/* Department Head: Done Editing — unlocks section */
function dhDoneEditingSchedule(schedType, section){
  if(!DATA.lockedSections) DATA.lockedSections = {};
  const key = schedType + ':' + section;
  const lockData = DATA.lockedSections[key];
  if(!lockData){
    showToast('Section is not locked.', 'error'); return;
  }
  const userName = STATE.currentUser?.name || 'Department Head';
  delete DATA.lockedSections[key];
  saveDB();
  addAuditLog('Unlock', `${schedType.toUpperCase()} section ${section} — Dept Head "${userName}" finished editing`);
  notifyScheduleDrafted(schedType, section, userName);
  showToast('Schedule saved. Section is now unlocked.', 'success');
  const pageMap = {
    'shs':'dh-schedule', 'college':'dh-schedule',
    'exam-shs':'dh-exam', 'exam-college':'dh-exam',
    'exam-dh-shs':'dh-exam', 'exam-dh-college':'dh-exam'
  };
  renderPage(pageMap[schedType] || STATE.currentPage);
}

function randomizeSeating(){
  const chart = document.getElementById('seating-chart');
  if(!chart) return;
  const seats = Array.from(chart.querySelectorAll('.seat.occupied'));
  const names = seats.map(s=>s.textContent);
  // Shuffle
  for(let i=names.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1));
    [names[i],names[j]]=[names[j],names[i]];
  }
  seats.forEach((s,i)=>s.textContent=names[i]);
}

function publishSchedule(){
  DATA.schedulePublished = !DATA.schedulePublished;
  saveDB();
  addAuditLog(DATA.schedulePublished?'Publish':'Unpublish', DATA.schedulePublished?'Schedule published':'Schedule unpublished');
  navigateTo('student-portal');
}

function acknowledgLoad(){
  const now = new Date().toLocaleString();
  document.getElementById('ack-area').innerHTML = `
    <div class="badge-green badge" style="padding:10px 16px;font-size:13px"> Load acknowledged on ${now}
    </div>`;
  addAuditLog('Acknowledge', 'Faculty load acknowledged on '+new Date().toLocaleString());
}

function saveProfile(){
  const fname = document.getElementById('pf-fname').value;
  const lname = document.getElementById('pf-lname').value;
  STATE.currentUser.name = `${fname} ${lname}`;
  updateHeader();
  closeModal('profile-modal');
}

/* ============================================================
   CHARTS
   ============================================================ */
function initCharts(){
  setTimeout(()=>{
    const currentTerm = STATE.shsAYTerm || '2025-2026 2nd Semester';
    // === FACULTY LOAD CHART (live) ===
    const fc = document.getElementById('faculty-chart');
    if(fc){
      DATA.faculty.forEach(f=>{
        f.units  = computeFacultyUnits(f.name, currentTerm);
        f.status = computeFacultyStatus(f.units, f.max||30);
      });
      if(STATE.charts.faculty) STATE.charts.faculty.destroy();
      STATE.charts.faculty = new Chart(fc,{
        type:'bar',
        data:{
          labels: DATA.faculty.map(f=>{
            if(f.name.includes(',')) return f.name.substring(0, f.name.indexOf(',')).trim();
            const parts = f.name.trim().split(' ');
            return parts.length > 1 ? parts.slice(1).join(' ') : parts[0];
          }),
          datasets:[{
            label:'Current Units',
            data: DATA.faculty.map(f=>f.units),
            backgroundColor: DATA.faculty.map(f=>f.status==='Over'?'#fee2e2':f.status==='Under'?'#fef9c3':'#dcfce7'),
            borderColor: DATA.faculty.map(f=>f.status==='Over'?'#dc2626':f.status==='Under'?'#ca8a04':'#16a34a'),
            borderWidth:2,borderRadius:6
          }]
        },
        options:{
          responsive:true,maintainAspectRatio:false,
          plugins:{legend:{display:false}},
          scales:{y:{beginAtZero:true,max:Math.max(35,...DATA.faculty.map(f=>f.max||30))+5}}
        }
      });
    }
    // === SCHEDULE DISTRIBUTION CHART (Validated vs Overload, live) ===
    const rc = document.getElementById('room-chart');
    if(rc){
      const allSched = [...(DATA.shsSchedule||[]), ...(DATA.collegeSchedule||[])]
        .filter(s=>(s.ayTerm||'2025-2026 2nd Semester')===currentTerm);
      const sectionMap = {};
      allSched.forEach(s=>{
        if(!s.section) return;
        if(!sectionMap[s.section]) sectionMap[s.section] = {validated:0, overload:0};
        if(s.conflict==='conflict'||s.conflict==='warn') sectionMap[s.section].overload++;
        else sectionMap[s.section].validated++;
      });
      const secLabels = Object.keys(sectionMap);
      if(STATE.charts.room) STATE.charts.room.destroy();
      STATE.charts.room = new Chart(rc,{
        type:'bar',
        data:{
          labels: secLabels.length ? secLabels : ['No Data'],
          datasets:[
            {label:'Validated', data: secLabels.length ? secLabels.map(k=>sectionMap[k].validated) : [0], backgroundColor:'#dcfce7', borderColor:'#16a34a', borderWidth:2, borderRadius:4},
            {label:'Overload',  data: secLabels.length ? secLabels.map(k=>sectionMap[k].overload)  : [0], backgroundColor:'#fef9c3', borderColor:'#ca8a04', borderWidth:2, borderRadius:4},
          ]
        },
        options:{
          responsive:true,maintainAspectRatio:false,
          scales:{x:{stacked:true},y:{stacked:true,beginAtZero:true,ticks:{stepSize:1}}},
          plugins:{legend:{position:'bottom'}}
        }
      });
    }
  },100);
}

function initDashboardCharts(){
  setTimeout(()=>{
    const dc = document.getElementById('dash-room-chart');
    if(dc){
      const currentTerm = (DATA.activeAY||'2025-2026') + ' ' + (DATA.activeTerm||'2nd Semester');
      const allSched = [...(DATA.shsSchedule||[]), ...(DATA.collegeSchedule||[])]
        .filter(s=>(s.ayTerm||'2025-2026 2nd Semester')===currentTerm);

      if(!allSched.length){
        if(STATE.charts.dashRoom) STATE.charts.dashRoom.destroy();
        STATE.charts.dashRoom = new Chart(dc,{
          type:'line',
          data:{labels:['No data'],datasets:[{label:'Subjects Scheduled',data:[0],borderColor:'#2563eb',backgroundColor:'rgba(37,99,235,0.08)',fill:true,tension:0.4,pointRadius:4}]},
          options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false},tooltip:{enabled:false}},scales:{y:{beginAtZero:true,ticks:{stepSize:1}}}}
        });
        return;
      }

      // Count subjects scheduled per room for the whole term
      const roomCount = {};
      allSched.forEach(s=>{ if(s.room) roomCount[s.room] = (roomCount[s.room]||0) + 1; });
      const roomLabels = Object.keys(roomCount).sort();
      const roomData   = roomLabels.map(r=>roomCount[r]);

      if(STATE.charts.dashRoom) STATE.charts.dashRoom.destroy();
      STATE.charts.dashRoom = new Chart(dc,{
        type:'line',
        data:{
          labels: roomLabels,
          datasets:[{
            label:'Subjects Scheduled',
            data: roomData,
            borderColor:'#2563eb',
            backgroundColor:'rgba(37,99,235,0.10)',
            borderWidth:2.5,
            fill:true,
            tension:0.4,
            pointBackgroundColor:'#2563eb',
            pointBorderColor:'#fff',
            pointBorderWidth:2,
            pointRadius:5,
            pointHoverRadius:7
          }]
        },
        options:{
          responsive:true, maintainAspectRatio:false,
          plugins:{
            legend:{display:false},
            tooltip:{callbacks:{label:(item)=>`${item.raw} subject(s)`}}
          },
          scales:{
            y:{beginAtZero:true, ticks:{stepSize:1}, title:{display:true,text:'No. of Subjects'}},
            x:{ticks:{maxRotation:45,minRotation:30}}
          }
        }
      });
    }
  },100);
}

/* ============================================================
   SESSION RESTORE ON PAGE LOAD / REFRESH
   ============================================================ */
document.addEventListener('DOMContentLoaded', function(){
  // Always load persisted data first so passwords/users are available at login
  loadDB();
  applyBranding();
  try {
    const raw = localStorage.getItem('stizen_session_v1');
    if(!raw) return;
    const sess = JSON.parse(raw);
    if(!sess || !sess.role || !DATA.roles[sess.role]) return;
    // Restore state
    STATE.currentRole = sess.role;
    STATE._pendingUserId = sess.userId; // resolve after loadDB
    // Hide login, show app
    document.getElementById('login-page').style.display = 'none';
    launchApp(sess.page);
  } catch(e){
    // Corrupted session — stay on login page
    clearSession();
  }
});


function switchCSMTab(tab, btn){
  ['overview','ayterm'].forEach(t=>{
    const p = document.getElementById('csm-'+t+'-panel');
    if(p) p.style.display = t===tab ? '' : 'none';
  });
  document.querySelectorAll('#csm-tabs .tab-btn').forEach(b=>b.classList.remove('active'));
  if(btn) btn.classList.add('active');
}

function renderStrandTableRows(canEdit){
  if(!DATA.shsStrands.length) return `<tr><td colspan="5" style="text-align:center;padding:30px;color:var(--gray-400)">No strands yet. Click "+ Add Strand" to begin.</td></tr>`;
  let rows = '';
  DATA.shsStrands.forEach(strand => {
    const sorted = [...strand.sections].sort((a,b)=>a.name.localeCompare(b.name));
    if(!sorted.length){
      rows += `<tr> <td><span class="badge badge-blue">${strand.id}</span></td> <td>${strand.name}</td> <td style="color:var(--gray-400);font-style:italic">No sections</td> <td>—</td> <td style="text-align:center;white-space:nowrap"> ${canEdit?`<button class="btn btn-sm btn-outline" onclick="openEditStrandModal('${strand.id}')"> Edit</button> <button class="btn btn-sm btn-secondary" onclick="openAddSectionModal('${strand.id}','shs')" style="margin-left:4px">+ Section</button> <button class="btn-trash" onclick="deleteStrand('${strand.id}')" style="margin-left:4px" title="Delete strand"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg></button>`:'—'}
        </td> </tr>`;
    } else {
      sorted.forEach((sec,idx)=>{
        rows += `<tr> ${idx===0?`<td rowspan="${sorted.length}" style="vertical-align:middle;border-right:1px solid var(--gray-200)"><span class="badge badge-blue">${strand.id}</span></td> <td rowspan="${sorted.length}" style="vertical-align:middle;font-weight:600;border-right:1px solid var(--gray-200)">${strand.name}</td>`:''}
          <td style="font-weight:600;font-family:'DM Mono',monospace">${strand.id}-${sec.name}</td> <td>${sec.merged?`<span class="badge badge-yellow">Merged</span>`:'<span class="badge badge-gray">Regular</span>'}</td> ${idx===0?`<td rowspan="${sorted.length}" style="vertical-align:middle;text-align:center;white-space:nowrap;border-left:1px solid var(--gray-200)"> ${canEdit?`<button class="btn btn-sm btn-outline" onclick="openEditStrandModal('${strand.id}')"> Edit</button> <button class="btn btn-sm btn-secondary" onclick="openAddSectionModal('${strand.id}','shs')" style="margin-left:4px">+ Section</button> <button class="btn-trash" onclick="deleteStrand('${strand.id}')" style="margin-left:4px" title="Delete"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg></button>`:'—'}
          </td>`:''}
        </tr>`;
      });
    }
  });
  return rows;
}

function renderCourseTableRows(canEdit){
  if(!DATA.collegeCourses.length) return `<tr><td colspan="5" style="text-align:center;padding:30px;color:var(--gray-400)">No courses yet. Click "+ Add Course" to begin.</td></tr>`;
  let rows = '';
  DATA.collegeCourses.forEach(course => {
    const sorted = [...course.sections].sort((a,b)=>a.name.localeCompare(b.name));
    if(!sorted.length){
      rows += `<tr> <td><span class="badge badge-green">${course.id}</span></td> <td>${course.name}</td> <td style="color:var(--gray-400);font-style:italic">No sections</td> <td>—</td> <td style="text-align:center;white-space:nowrap"> ${canEdit?`<button class="btn btn-sm btn-outline" onclick="openEditCourseModal('${course.id}')"> Edit</button> <button class="btn btn-sm btn-secondary" onclick="openAddSectionModal('${course.id}','college')" style="margin-left:4px">+ Section</button> <button class="btn-trash" onclick="deleteCourse('${course.id}')" style="margin-left:4px" title="Delete course"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg></button>`:'—'}
        </td> </tr>`;
    } else {
      sorted.forEach((sec,idx)=>{
        rows += `<tr> ${idx===0?`<td rowspan="${sorted.length}" style="vertical-align:middle;border-right:1px solid var(--gray-200)"><span class="badge badge-green">${course.id}</span></td> <td rowspan="${sorted.length}" style="vertical-align:middle;font-weight:600;border-right:1px solid var(--gray-200)">${course.name}</td>`:''}
          <td style="font-weight:600;font-family:'DM Mono',monospace">${course.id}-${sec.name}</td> <td>${sec.merged?`<span class="badge badge-yellow">Merged</span>`:'<span class="badge badge-gray">Regular</span>'}</td> ${idx===0?`<td rowspan="${sorted.length}" style="vertical-align:middle;text-align:center;white-space:nowrap;border-left:1px solid var(--gray-200)"> ${canEdit?`<button class="btn btn-sm btn-outline" onclick="openEditCourseModal('${course.id}')"> Edit</button> <button class="btn btn-sm btn-secondary" onclick="openAddSectionModal('${course.id}','college')" style="margin-left:4px">+ Section</button> <button class="btn-trash" onclick="deleteCourse('${course.id}')" style="margin-left:4px" title="Delete"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg></button>`:'—'}
          </td>`:''}
        </tr>`;
      });
    }
  });
  return rows;
}


function umSwitchTab(tab){
  STATE.usersTab = tab;
  ['faculty','student'].forEach(t=>{
    const panel = document.getElementById('um-panel-'+t);
    if(panel) panel.style.display = t===tab?'block':'none';
    const btn = document.getElementById('um-tab-'+t);
    if(btn){
      btn.classList.toggle('active', t===tab);
      btn.style.borderBottom = t===tab?'2px solid var(--blue)':'2px solid transparent';
      btn.style.color = t===tab?'var(--blue)':'var(--gray-400)';
      btn.style.marginBottom = t===tab?'-2px':'0';
    }
  });
}

function umFilter(){
  const search = (document.getElementById('um-fac-search')?.value||'').toLowerCase();
  const roleF  = document.getElementById('um-fac-role-filter')?.value||'all';
  const tbody  = document.getElementById('um-fac-tbody');
  if(!tbody) return;
  let visible = 0;
  tbody.querySelectorAll('tr').forEach(row=>{
    const name = row.dataset.name||'';
    const role = row.dataset.role||'';
    const matchSearch = !search || name.includes(search);
    const matchRole   = roleF==='all' || role===roleF;
    const show = matchSearch && matchRole;
    row.style.display = show?'':'none';
    if(show) visible++;
  });
  const cnt = document.getElementById('um-fac-count');
  if(cnt) cnt.textContent = visible+' user'+(visible!==1?'s':'');
}

function umFilterStudents(){
  const search  = (document.getElementById('um-stu-search')?.value||'').toLowerCase();
  const courseF = (document.getElementById('um-stu-course-filter')?.value||'all').toLowerCase();
  const secF    = (document.getElementById('um-stu-section-filter')?.value||'all').toLowerCase();
  const tbody   = document.getElementById('um-stu-tbody');
  if(!tbody) return;
  let visible = 0;
  tbody.querySelectorAll('tr').forEach(row=>{
    const name    = row.dataset.name||'';
    const course  = row.dataset.course||'';
    const section = row.dataset.section||'';
    const matchSearch  = !search  || name.includes(search);
    const matchCourse  = courseF==='all' || course===courseF;
    const matchSection = secF==='all'    || section===secF;
    const show = matchSearch && matchCourse && matchSection;
    row.style.display = show?'':'none';
    if(show) visible++;
  });
  const cnt = document.getElementById('um-stu-count');
  if(cnt) cnt.textContent = visible+' user'+(visible!==1?'s':'');
}

function umPopulateStudentSectionFilter(){
  const courseName = document.getElementById('um-stu-course-filter')?.value||'all';
  const secSel     = document.getElementById('um-stu-section-filter');
  if(!secSel) return;
  secSel.innerHTML = '<option value="all">All Sections</option>';
  if(courseName === 'all') return;
  const source = DATA.shsStrands.find(s=>s.name===courseName) || DATA.collegeCourses.find(c=>c.name===courseName);
  if(!source) return;
  source.sections.forEach(sec=>{
    const label = source.id + '-' + sec.name;
    const opt = document.createElement('option');
    opt.value = label.toLowerCase();
    opt.textContent = label;
    secSel.appendChild(opt);
  });
}

function openAddUserModal(type){
  document.getElementById('um-edit-id').value = '';
  document.getElementById('um-user-type').value = type;
  document.getElementById('um-modal-title').textContent = type === 'student' ? 'Add New Student' : 'Add New User';
  document.getElementById('um-lastname').value       = '';
  document.getElementById('um-firstname').value      = '';
  document.getElementById('um-middleinitial').value  = '';
  document.getElementById('um-email').value          = '';
  const isStu = type === 'student';
  document.getElementById('um-faculty-fields').style.display = isStu ? 'none' : '';
  document.getElementById('um-student-fields').style.display = isStu ? '' : 'none';
  if(!isStu){
    document.getElementById('um-dept').value   = 'Academic Head';
    document.getElementById('um-role').value   = 'faculty';
    document.getElementById('um-status').value = 'true';
  } else {
    document.getElementById('um-status-student').value = 'true';
    umPopulateModalCourses();
  }
  document.getElementById('um-user-modal').classList.add('show');
}

function umPopulateModalCourses(){
  const sel = document.getElementById('um-course');
  if(!sel) return;
  sel.innerHTML = '';
  const allSources = [...DATA.shsStrands, ...DATA.collegeCourses];
  allSources.forEach(s=>{
    const opt = document.createElement('option');
    opt.value = s.name;
    opt.textContent = s.name;
    sel.appendChild(opt);
  });
  // Auto-populate sections for the first course
  umPopulateStudentSections();
}

function umPopulateStudentSections(){
  const courseName = document.getElementById('um-course')?.value||'';
  const secSel     = document.getElementById('um-section');
  if(!secSel) return;
  secSel.innerHTML = '';
  if(!courseName) return;
  const source = DATA.shsStrands.find(s=>s.name===courseName) || DATA.collegeCourses.find(c=>c.name===courseName);
  if(!source) return;
  source.sections.forEach(sec=>{
    const label = source.id + '-' + sec.name;
    const opt = document.createElement('option');
    opt.value = label;
    opt.textContent = label;
    secSel.appendChild(opt);
  });
}

function openEditUserModal(id){
  const u = DATA.users.find(x=>x.id===id);
  if(!u) return;
  const isStu = u.role === 'student';
  document.getElementById('um-edit-id').value = id;
  document.getElementById('um-user-type').value = isStu ? 'student' : 'faculty';
  document.getElementById('um-modal-title').textContent = isStu ? 'Edit Student' : 'Edit User';
  const nameParts = (u.name||'').trim().split(' ');
  document.getElementById('um-lastname').value       = u.lastName  || nameParts[nameParts.length-1] || '';
  document.getElementById('um-firstname').value      = u.firstName || nameParts[0] || '';
  document.getElementById('um-middleinitial').value  = u.middleInitial || '';
  document.getElementById('um-email').value          = u.email;
  document.getElementById('um-faculty-fields').style.display = isStu ? 'none' : '';
  document.getElementById('um-student-fields').style.display = isStu ? '' : 'none';
  if(!isStu){
    document.getElementById('um-dept').value = u.dept;
    document.getElementById('um-role').value = u.role;
    const statusEl = document.getElementById('um-status');
    const statusWrapper = statusEl.closest('div');
    if(u.role === 'admin'){
      statusEl.value = 'true'; statusEl.disabled = true;
      statusWrapper.style.opacity = '0.5';
      statusWrapper.title = 'Admin account is always active';
    } else {
      statusEl.value = u.active ? 'true' : 'false';
      statusEl.disabled = false;
      statusWrapper.style.opacity = ''; statusWrapper.title = '';
    }
  } else {
    document.getElementById('um-status-student').value = u.active ? 'true' : 'false';
    const parts = (u.dept||'').split('||');
    const courseId = parts[0]||'';
    const secName  = parts[1]||'';
    umPopulateModalCourses();
    document.getElementById('um-course').value = courseId;
    umPopulateStudentSections();
    document.getElementById('um-section').value = secName;
  }
  document.getElementById('um-user-modal').classList.add('show');
}

function saveUser(){
  const firstName   = document.getElementById('um-firstname').value.trim();
  const lastName    = document.getElementById('um-lastname').value.trim();
  const middleInitRaw = document.getElementById('um-middleinitial').value.trim();
  const middleInit  = middleInitRaw ? (middleInitRaw.endsWith('.') ? middleInitRaw : middleInitRaw + '.') : '';
  const name        = lastName + ', ' + firstName + (middleInit ? ' ' + middleInit : '');
  const email     = document.getElementById('um-email').value.trim();
  const userType  = document.getElementById('um-user-type')?.value || 'faculty';
  const isStu     = userType === 'student';
  const editId    = parseInt(document.getElementById('um-edit-id').value)||0;
  let role, dept, active;
  if(isStu){
    role   = 'student';
    const courseId = (document.getElementById('um-course')?.value||'').trim();
    const secName  = (document.getElementById('um-section')?.value||'').trim();
    // Course and Section always have a value (no blank placeholder)
    dept   = courseId+'||'+secName;  // stored as 'fullCourseName||sectionName'
    active = document.getElementById('um-status-student').value === 'true';
  } else {
    role   = document.getElementById('um-role').value;
    dept   = document.getElementById('um-dept').value;
    active = role === 'admin' ? true : document.getElementById('um-status').value === 'true';
  }
  if(!firstName || !lastName || !email || !dept){ showToast('Please fill in all fields','error'); return; }
  if(!email.endsWith('@naga.sti.edu.ph')){ showToast('Email must use @naga.sti.edu.ph domain','error'); return; }
  const dup = DATA.users.find(u=>u.email===email && u.id!==editId);
  if(dup){ showToast('This email is already registered','error'); return; }
  if(editId){
    const u = DATA.users.find(x=>x.id===editId);
    if(!u){ showToast('User not found','error'); return; }
    u.name = name; u.firstName = firstName; u.lastName = lastName; u.middleInitial = middleInit;
    u.email = email; u.role = role; u.dept = dept;
    u.active = (u.role === 'admin') ? true : active;
    if(STATE.currentUser && STATE.currentUser.id === u.id){
      STATE.currentUser.name = name; STATE.currentUser.email = email;
      STATE.currentUser.dept = dept; updateHeader();
    }
    addAuditLog('Edit', `User account updated: ${name} (${role})`);
  } else {
    const newId = Math.max(...DATA.users.map(u=>u.id), 0) + 1;
    DATA.users.push({ id:newId, name, firstName, lastName, middleInitial:middleInit, role, email, dept, active });
    addAuditLog('Create', `New user created: ${name} (${role})`);
  }
  saveDB();
  closeModal('um-user-modal');
  navigateTo('users');
}

function toggleUserStatus(id){
  const u = DATA.users.find(x=>x.id===id);
  if(!u || u.role==='admin'){ showToast('Admin account cannot be deactivated','error'); return; }
  const newStatus = !u.active;
  confirmAction(
    newStatus ? 'Activate User' : 'Deactivate User',
    `${newStatus?'Activate':'Deactivate'} ${u.name}?`,
    ()=>{
      u.active = newStatus;
      addAuditLog(newStatus?'Activate':'Deactivate', `User ${newStatus?'activated':'deactivated'}: ${u.name}`);
      navigateTo('users');
    }
  );
}

function filterSections(){
  const search = (document.getElementById('sec-search')?.value||'').toLowerCase();
  const typeF  = document.getElementById('sec-type-filter')?.value || 'all';
  const statF  = document.getElementById('sec-status-filter')?.value || 'all';
  const tbody  = document.getElementById('sections-tbody');
  if(!tbody) return;
  const rows = tbody.querySelectorAll('tr');
  rows.forEach(row => {
    const prog   = row.dataset.program  || '';
    const secId  = row.dataset.secid    || '';
    const type   = row.dataset.type     || '';
    const status = row.dataset.status   || '';
    const matchSearch = !search || secId.includes(search) || prog.includes(search);
    const matchType   = typeF === 'all' || type === typeF;
    const matchStat   = statF === 'all' || status === statF;
    row.style.display = (matchSearch && matchType && matchStat) ? '' : 'none';
  });
}


function exportData(){
  const payload = {
    version: 1,
    exportedAt: new Date().toISOString(),
    data: DATA
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], {type:'application/json'});
  const url  = URL.createObjectURL(blob);
  const a    = document.createElement('a');
  const date = new Date().toISOString().slice(0,10);
  a.href     = url;
  a.download = `stizen-backup-${date}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

function importData(event){
  const file = event.target.files[0];
  if(!file) return;
  const reader = new FileReader();
  reader.onload = function(e){
    try {
      const parsed = JSON.parse(e.target.result);
      const imported = parsed.data || parsed;
      // Validate basic structure
      if(!imported.faculty || !imported.shsSchedule || !imported.collegeSchedule){
        showToast('Invalid backup file.','error'); return;
      }
      confirmAction('Import Backup', 'This will overwrite all current data with the backup. Continue?', ()=>{
        Object.assign(DATA, imported);
        saveDB();
        addAuditLog('Import','System data restored from backup file');
        navigateTo('settings-data');
      });
    } catch(err){
    }
  };
  reader.readAsText(file);
  // Reset input so same file can be re-selected
  event.target.value = '';
}

function closeModal(id){
  document.getElementById(id).classList.remove('show');
  if(id === 'schedule-modal'){
    document.getElementById('sm-suggest-card')?.classList.add('hidden');
    document.getElementById('sm-conflict-alert')?.classList.add('hidden');
  }
}

function confirmAction(title, msg, callback, opts={}){
  document.getElementById('confirm-title').textContent = title;
  document.getElementById('confirm-msg').textContent = msg;
  const btn = document.getElementById('confirm-ok-btn');
  const newBtn = btn.cloneNode(true);
  btn.parentNode.replaceChild(newBtn,btn);
  // Style confirm button based on action type
  if(opts.danger){
    newBtn.style.cssText = 'background:#dc2626;color:#fff;border:none;border-radius:8px;padding:9px 20px;font-size:13px;font-weight:600;cursor:pointer;transition:background .15s';
    newBtn.onmouseover = ()=>{ newBtn.style.background='#b91c1c'; };
    newBtn.onmouseout  = ()=>{ newBtn.style.background='#dc2626'; };
    newBtn.textContent = opts.confirmLabel || 'Unpublish';
  } else {
    newBtn.style.cssText = '';
    newBtn.className = 'btn btn-primary';
    newBtn.textContent = opts.confirmLabel || 'Confirm';
  }
  newBtn.onclick = ()=>{ closeModal('confirm-modal'); callback(); };
  document.getElementById('confirm-modal').classList.add('show');
}

/* ============================================================
   TOAST
   ============================================================ */
function hideToast(){
  const inner = document.getElementById('toast-inner');
  const progress = document.getElementById('toast-progress');
  if(!inner) return;
  inner.style.transform = 'translateY(12px) scale(.96)';
  inner.style.opacity = '0';
  if(progress) progress.style.width = '0';
  const t = document.getElementById('toast');
  clearTimeout(t._timer);
  clearTimeout(t._hideTimer);
}

function showToast(msg, type='success'){
  // Toast notifications disabled — clean UI mode
}


/* ============================================================
   AUDIT LOG ENGINE
   ============================================================ */
function addAuditLog(action, detail){
  const u = STATE.currentUser;
  if(!u) return;
  DATA.auditLogs = DATA.auditLogs || [];
  DATA.auditLogs.push({ts:Date.now(), user:u.name, role:STATE.currentRole, action, detail});
  if(DATA.auditLogs.length > 500) DATA.auditLogs = DATA.auditLogs.slice(-500);
  saveDB();
}

/* ============================================================
   NOTIFICATION SYSTEM
   ============================================================ */

/**
 * Push a notification visible to specific roles.
 * @param {string} type  – category key (e.g. 'schedule_drafted')
 * @param {string} title – short heading
 * @param {string} message – body text
 * @param {string[]} roles – which roles can see it (['admin','registrar',…])
 * @param {object} [meta] – optional extra data (section, faculty, etc.)
 */
function pushNotification(type, title, message, roles, meta={}){
  if(!DATA.notifications) DATA.notifications = [];
  const id = Date.now() + Math.floor(Math.random()*1000);
  DATA.notifications.unshift({ id, ts:Date.now(), type, title, message, roles, readBy:[], meta });
  // Keep last 200
  if(DATA.notifications.length > 200) DATA.notifications = DATA.notifications.slice(0, 200);
  saveDB();
  updateNotifBell();
}

/** Count unread notifications for the current user/role */
function getUnreadCount(){
  if(!DATA.notifications || !STATE.currentUser) return 0;
  const role   = STATE.currentRole;
  const userId = STATE.currentUser.id;
  const userName = STATE.currentUser.name;
  return DATA.notifications.filter(n => {
    if(!n.roles.includes(role)) return false;
    // Role-specific filtering
    if(!isNotifVisibleToUser(n)) return false;
    return !n.readBy.includes(userId);
  }).length;
}

/** Fine-grained per-user filter (e.g. faculty only sees their own assignments) */
function isNotifVisibleToUser(n){
  const role = STATE.currentRole;
  const u    = STATE.currentUser;
  if(!u) return false;

  // Faculty: only see notifs about their own name or general faculty notifs
  if(role === 'faculty'){
    if(n.meta && n.meta.faculty && n.meta.faculty !== u.name) return false;
  }

  // Student: only see notifs about their own section
  if(role === 'student'){
    const dept = u.dept || '';
    const section = dept.includes('||') ? dept.split('||')[1] : '';
    if(n.meta && n.meta.section && n.meta.section !== section) return false;
  }

  // Dept head: they act as faculty (teach subjects) AND manage a dept.
  // For faculty-type notifs (meta.faculty set): only show if it matches their name.
  // For dept-management notifs (meta.dept set, no meta.faculty): filter by their dept.
  // For general notifs (no meta.faculty, no meta.dept): always show.
  if(role === 'dept_head'){
    if(n.meta && n.meta.faculty){
      // This is a per-instructor notif — only show if it's addressed to this dept head
      if(n.meta.faculty !== u.name) return false;
    } else if(n.meta && n.meta.dept){
      // Dept-management notif — filter by dept
      const dept = (u.dept||'').toLowerCase();
      const nd = (n.meta.dept||'').toLowerCase();
      if(nd && !dept.includes(nd.split(' ')[0])) return false;
    }
  }

  return true;
}

function markAllRead(){
  if(!DATA.notifications || !STATE.currentUser) return;
  const userId = STATE.currentUser.id;
  const role   = STATE.currentRole;
  DATA.notifications.forEach(n => {
    if(n.roles.includes(role) && isNotifVisibleToUser(n) && !n.readBy.includes(userId)){
      n.readBy.push(userId);
    }
  });
  saveDB();
  updateNotifBell();
  renderNotifDropdown();
}

function markNotifRead(id){
  if(!DATA.notifications || !STATE.currentUser) return;
  const n = DATA.notifications.find(x=>x.id===id);
  if(!n) return;
  if(!n.readBy.includes(STATE.currentUser.id)) n.readBy.push(STATE.currentUser.id);
  saveDB();
  updateNotifBell();
  renderNotifDropdown();
}

function clearAllNotifications(){
  if(!DATA.notifications || !STATE.currentUser) return;
  const role   = STATE.currentRole;
  const userId = STATE.currentUser.id;
  // Remove only notifs this user can see (from their perspective mark removed)
  DATA.notifications = DATA.notifications.filter(n => {
    if(!n.roles.includes(role) || !isNotifVisibleToUser(n)) return true; // keep – not theirs
    // mark as "dismissed" by adding a special prefix
    if(!n.readBy.includes('dismissed:'+userId)) n.readBy.push('dismissed:'+userId);
    return true;
  });
  saveDB();
  updateNotifBell();
  renderNotifDropdown();
}

function isDismissed(n){
  if(!STATE.currentUser) return false;
  return n.readBy.includes('dismissed:'+STATE.currentUser.id);
}

/** Refresh the bell badge count */
function updateNotifBell(){
  const badge = document.getElementById('notif-badge');
  const dot   = document.getElementById('notif-dot');
  if(!badge && !dot) return;
  const count = getUnreadCount();
  if(badge){
    badge.textContent = count > 9 ? '9+' : String(count);
    badge.style.display = count > 0 ? 'flex' : 'none';
  }
  if(dot) dot.style.display = count > 0 ? 'block' : 'none';
}

/** Render the notification dropdown list */
function renderNotifDropdown(){
  const panel = document.getElementById('notif-panel');
  if(!panel) return;
  if(!DATA.notifications) DATA.notifications = [];
  const role   = STATE.currentRole;
  const userId = STATE.currentUser?.id;
  const visible = DATA.notifications.filter(n =>
    n.roles.includes(role) && isNotifVisibleToUser(n) && !isDismissed(n)
  );
  const unreadCount = visible.filter(n => !n.readBy.includes(userId)).length;

  const typeIcon = {
    schedule_drafted:   '📝',
    schedule_changed:   '✏️',
    schedule_conflict:  '⚠️',
    schedule_review:    '🔍',
    schedule_updated:   '📋',
    schedule_published: '✅',
    section_updated:    '📌',
    schedule_approved:  '✔️',
    schedule_rejected:  '❌',
    schedule_required:  '🔔',
    faculty_conflict:   '👤',
    faculty_updated:    '👥',
    exam_assigned:      '📝',
    class_published:    '📣',
    schedule_change:    '🔄',
    announcement:       '📢',
    default:            '🔔',
  };

  function fmtRel(ts){
    const d = Math.floor((Date.now()-ts)/1000);
    if(d < 60) return 'just now';
    if(d < 3600) return Math.floor(d/60)+'m ago';
    if(d < 86400) return Math.floor(d/3600)+'h ago';
    return Math.floor(d/86400)+'d ago';
  }

  const listHtml = visible.length === 0
    ? `<div style="padding:32px 16px;text-align:center;color:var(--gray-400)">
         <div style="font-size:28px;margin-bottom:8px">🔔</div>
         <div style="font-size:13px;font-weight:500">No notifications yet</div>
       </div>`
    : visible.map(n => {
        const isUnread = !n.readBy.includes(userId);
        const icon = typeIcon[n.type] || typeIcon.default;
        return `<div class="notif-item ${isUnread?'notif-unread':''}" onclick="markNotifRead(${n.id})" title="Click to mark as read">
          <div class="notif-item-icon">${icon}</div>
          <div class="notif-item-body">
            <div class="notif-item-title">${n.title}</div>
            <div class="notif-item-msg">${n.message}</div>
            <div class="notif-item-time">${fmtRel(n.ts)}</div>
          </div>
          ${isUnread ? '<div class="notif-unread-dot"></div>' : ''}
        </div>`;
      }).join('');

  panel.innerHTML = `
    <div class="notif-header">
      <div class="notif-header-left">
        <span class="notif-header-title">Notifications</span>
        ${unreadCount > 0 ? `<span class="notif-header-badge">${unreadCount} new</span>` : ''}
      </div>
      <div style="display:flex;gap:6px">
        ${unreadCount > 0 ? `<button class="notif-action-btn" onclick="markAllRead()">Mark all read</button>` : ''}
        ${visible.length > 0 ? `<button class="notif-action-btn" onclick="clearAllNotifications()">Clear all</button>` : ''}
      </div>
    </div>
    <div class="notif-list">${listHtml}</div>
    <div class="notif-view-all-footer">
      <button class="notif-view-all-btn" onclick="closeNotifPanel();navigateTo('notifications')">
        View all notifications
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>
      </button>
    </div>`;
}

function toggleNotifPanel(){
  const panel = document.getElementById('notif-panel');
  if(!panel) return;
  const isOpen = panel.classList.contains('open');
  // Close user dropdown if open
  document.getElementById('header-dropdown-menu')?.classList.remove('open');
  if(isOpen){
    panel.classList.remove('open');
  } else {
    panel.classList.add('open');
    renderNotifDropdown();
  }
}

function closeNotifPanel(){
  document.getElementById('notif-panel')?.classList.remove('open');
}

// Close notif panel when clicking outside
document.addEventListener('click', function(e){
  const wrap = document.getElementById('notif-bell-wrap');
  if(wrap && !wrap.contains(e.target)) closeNotifPanel();
});

/* ---- Notification trigger helpers ---- */

function notifyScheduleDrafted(schedType, section, dhName){
  const label = schedType.toUpperCase();
  pushNotification(
    'schedule_drafted',
    'Schedule Draft Ready',
    `${dhName} finished drafting the ${label} schedule for section ${section}. Ready for review.`,
    ['admin','registrar'],
    { section, dept: dhName }
  );
}

function notifyScheduleChanged(schedType, section, byRole, byName){
  const label = schedType==='shs'?'SHS':'Tertiary';
  pushNotification(
    'schedule_changed',
    'Schedule Modified',
    `${byName} (${DATA.roles[byRole]?.label||byRole}) updated the ${label} schedule for section ${section}.`,
    ['admin','registrar'],
    { section }
  );
}

function notifyScheduleConflict(schedType, section, subject){
  pushNotification(
    'schedule_conflict',
    '⚠️ Schedule Conflict Detected',
    `A conflict was found in ${schedType.toUpperCase()} schedule for ${section} — subject: ${subject}. Please review.`,
    ['admin','registrar','dept_head'],
    { section }
  );
}

function notifySchedulePublished(schedType, section){
  const label = schedType==='shs'?'SHS':'Tertiary';
  // Notify faculty AND dept_head whose names appear as instructors in this section
  const src = schedType==='shs'?DATA.shsSchedule:DATA.collegeSchedule;
  const faculties = [...new Set(src.filter(s=>s.section===section).map(s=>s.faculty))];
  faculties.forEach(facName => {
    pushNotification(
      'schedule_published',
      'Your Schedule is Published',
      `The ${label} class schedule for section ${section} has been officially published.`,
      ['faculty','dept_head'],
      { section, faculty: facName }
    );
  });
  // Notify students in that section
  pushNotification(
    'class_published',
    'Class Scheduling Published',
    `Your ${label} class schedule for section ${section} has been published. Check your schedule now.`,
    ['student'],
    { section }
  );
  // Notify principal
  pushNotification(
    'schedule_published',
    'Schedule Published',
    `${label} schedule for section ${section} is now live and visible to students and faculty.`,
    ['principal'],
    { section }
  );
  // Notify registrar
  pushNotification(
    'schedule_published',
    'Schedule Finalized',
    `${label} schedule for section ${section} is published and ready for record or export.`,
    ['registrar'],
    { section }
  );
}

function notifyScheduleEntry(schedType, section, subject, facultyName, isEdit){
  const label = schedType==='shs'?'SHS':'Tertiary';
  const action = isEdit ? 'updated' : 'assigned';
  // Notify affected faculty AND dept_head (dept heads also teach subjects)
  pushNotification(
    'faculty_updated',
    isEdit ? 'Schedule Updated' : 'Schedule Assigned',
    `Your ${label} teaching schedule has been ${action}: ${subject} — Section ${section}.`,
    ['faculty','dept_head'],
    { section, faculty: facultyName }
  );
  // Notify admin/registrar of change
  if(isEdit){
    const byName = STATE.currentUser?.name || 'System';
    pushNotification(
      'schedule_updated',
      'Schedule Entry Modified',
      `${byName} ${action} a ${label} schedule entry: ${subject} for section ${section}.`,
      ['admin','registrar'],
      { section }
    );
  }
  // If student section has active students, notify them of change
  if(isEdit){
    pushNotification(
      'schedule_change',
      'Schedule Change',
      `Your ${label} class schedule has been updated — ${subject} (Section ${section}). Check for new time or room.`,
      ['student'],
      { section }
    );
  }
}

function notifyExamAssigned(section, subject, facultyName, proctorName){
  pushNotification(
    'exam_assigned',
    'Exam Proctoring Assignment',
    `You have been assigned as proctor for ${subject} exam — Section ${section}.`,
    ['faculty'],
    { section, faculty: proctorName || facultyName }
  );
  pushNotification(
    'exam_assigned',
    'Exam Scheduling Set',
    `Exam scheduled for ${subject} — Section ${section}. Check your exam schedule.`,
    ['student'],
    { section }
  );
}

function notifyDeptHeadFeedback(dhName, schedType, section, approved){
  const label = schedType==='shs'?'SHS':'Tertiary';
  pushNotification(
    approved ? 'schedule_approved' : 'schedule_rejected',
    approved ? 'Schedule Approved' : 'Schedule Revision Required',
    approved
      ? `Your ${label} schedule for section ${section} has been reviewed and approved.`
      : `Admin requires changes to your ${label} schedule for section ${section}. Please revise.`,
    ['dept_head'],
    { section }
  );
}

function notifyFacultyLoadConflict(facultyName, section){
  pushNotification(
    'faculty_conflict',
    'Faculty Load Conflict',
    `Overload or conflict detected for ${facultyName} in section ${section}. Please review the faculty load.`,
    ['admin','dept_head'],
    { faculty: facultyName, section }
  );
}

function filterAuditLogs(){
  const search = (document.getElementById('audit-search')?.value||'').toLowerCase();
  const action = document.getElementById('audit-action-filter')?.value||'all';
  const role   = document.getElementById('audit-role-filter')?.value||'all';
  const logs   = (DATA.auditLogs||[]).slice().reverse();
  const badgeMap = {Login:'badge-blue',Edit:'badge-yellow',Lock:'badge-red',Unlock:'badge-green',Create:'badge-green',Delete:'badge-red',Publish:'badge-green',Unpublish:'badge-yellow',Activate:'badge-green',Deactivate:'badge-red',Export:'badge-blue',Import:'badge-yellow',Acknowledge:'badge-blue',Logout:'badge-gray'};
  function fmtRel(ts){const d=Math.floor((Date.now()-ts)/1000);if(d<60)return d+'s ago';if(d<3600)return Math.floor(d/60)+'m ago';if(d<86400)return Math.floor(d/3600)+'h ago';return Math.floor(d/86400)+'d ago';}
  const filtered = logs.filter(l => (action==='all'||l.action===action) &&
    (role==='all'||l.role===role) &&
    (!search||(l.user+l.action+l.detail+l.role).toLowerCase().includes(search))
  );
  const tbody = document.getElementById('audit-tbody');
  const badge = document.getElementById('audit-count-badge');
  if(badge) badge.textContent = filtered.length+' entries';
  if(!tbody) return;
  if(!filtered.length){
    tbody.innerHTML = '<tr><td colspan="5" style="text-align:center;padding:32px;color:var(--gray-400);font-size:13px">No log entries found.</td></tr>';
    return;
  }
  tbody.innerHTML = filtered.map(l => {
    const b = badgeMap[l.action]||'badge-gray';
    return '<tr>' +
      '<td style="font-size:12px;color:var(--gray-400);white-space:nowrap" title="'+new Date(l.ts).toLocaleString()+'">'+fmtRel(l.ts)+'</td>' +
      '<td style="font-weight:600">'+(l.user||'—')+'</td>' +
      '<td><span class="badge badge-gray" style="font-size:10px">'+(l.role||'—')+'</span></td>' +
      '<td><span class="badge '+b+'">'+l.action+'</span></td>' +
      '<td style="font-size:13px">'+l.detail+'</td>' +
      '</tr>';
  }).join('');
}

function exportAuditLogs(){
  const logs = (DATA.auditLogs||[]).slice().reverse();
  if(!logs.length){ showToast('No logs to export','error'); return; }
  const header = 'Timestamp,User,Role,Action,Details\n';
  const rows = logs.map(l => {
    const ts = new Date(l.ts).toLocaleString().replace(/,/g,' ');
    const detail = (l.detail||'').replace(/"/g,"'");
    return ts+','+l.user+','+l.role+','+l.action+',"'+detail+'"';
  }).join('\n');
  const blob = new Blob([header+rows],{type:'text/csv'});
  const url  = URL.createObjectURL(blob);
  const a    = document.createElement('a');
  a.href     = url;
  a.download = 'audit-logs-'+new Date().toISOString().slice(0,10)+'.csv';
  a.click();
  URL.revokeObjectURL(url);
  addAuditLog('Export','Audit logs exported to CSV');
}

function clearAuditLogs(){
  confirmAction('Clear Audit Logs','Delete all audit log entries? This cannot be undone.',function(){
    DATA.auditLogs = [];
    saveDB();
    navigateTo('audit-logs');
  });
}

/* ============================================================
   SESSION TIMER
   ============================================================ */
function startSessionTimer(){
  // Auto-logout disabled — session stays open indefinitely until manual logout
  document.getElementById('session-bar').classList.add('hidden');
}

function resetSessionTimer(){
  // No-op — auto-logout is disabled
}

/* ============================================================
   SIDEBAR & LOGOUT
   ============================================================ */
function toggleSidebar(){
  document.getElementById('sidebar').classList.toggle('open');
}
function closeSidebar(){
  document.getElementById('sidebar').classList.remove('open');
}

function logout(){
  confirmAction('Logout','Are you sure you want to logout?',()=>{
    addAuditLog('Logout','User logged out');
    clearInterval(STATE.sessionTimer);
    closeNotifPanel();
    clearSession();
    document.getElementById('app').classList.remove('visible');
    // Reset login back to email step
    document.getElementById('lp-step-email').style.display = 'block';
    document.getElementById('lp-step-password').style.display = 'none';
    document.getElementById('login-email-input').value = '';
    document.getElementById('login-pass').value = '';
    document.getElementById('login-page').style.display='flex';
  });
}

/* ============================================================
   SIDEBAR OVERLAY CLOSE ON MOBILE
   ============================================================ */
document.addEventListener('click', function(e){
  const sidebar = document.getElementById('sidebar');
  const hamburger = document.getElementById('hamburger-btn');
  if(window.innerWidth<=900 && sidebar.classList.contains('open')){
    if(!sidebar.contains(e.target) && !hamburger.contains(e.target)){
      closeSidebar();
    }
  }
});

/* Init tabs for schedule page properly */
document.addEventListener('click', function(e){
  if(e.target.classList.contains('tab-btn')){
    const tabsEl = e.target.closest('.tabs');
    if(!tabsEl) return;
    const tabsId = tabsEl.id;
    // Get prefix from tabs id
    const prefix = tabsId.replace('-tabs','');
    // All panes in the same section context
    document.querySelectorAll(`[id^="${prefix}-"]`).forEach(p=>{
      if(p.classList.contains('tab-pane')) p.classList.remove('active');
    });
    tabsEl.querySelectorAll('.tab-btn').forEach(b=>b.classList.remove('active'));
  }
});
/* ============================================================
   DEPARTMENT HEAD EXPORT HELPERS
   ============================================================ */
function dhExportSchedule(){
  const type = STATE.dhSchedType || 'shs';
  const section = STATE.dhSchedSection || '';
  const src = type==='shs' ? DATA.shsSchedule : DATA.collegeSchedule;
  const ayTerm = STATE.shsAYTerm || '2025-2026 2nd Semester';
  const rows = src.filter(s=>(s.ayTerm||'2025-2026 2nd Semester')===ayTerm && (!section||s.section===section));
  dhOpenSchedulePDF(rows, section, ayTerm, type);
}
function dhExportExam(){
  const type = STATE.dhExamType || 'shs';
  const section = STATE.dhExamSection || '';
  const grading = STATE.dhExamGrading || 'Midterm';
  const ayTerm = STATE.examAYTerm || '2025-2026 2nd Semester';
  const src = type==='shs' ? (DATA.examSchedule?.shs||[]) : (DATA.examSchedule?.college||[]);
  const rows = src.filter(e=>e.section===section && e.gradingPeriod===grading && (e.ayTerm||'2025-2026 2nd Semester')===ayTerm);
  dhOpenExamPDF(rows, section, grading, ayTerm, type);
}
function dhRptExportSchedule(format){
  const type = STATE.dhRptType || 'shs';
  const secSel = document.getElementById('dh-rpt-section-sel');
  const section = secSel ? secSel.value : (STATE.dhRptSection || '');
  const src = type==='shs' ? DATA.shsSchedule : DATA.collegeSchedule;
  const ayTerm = STATE.shsAYTerm || '2025-2026 2nd Semester';
  const rows = src.filter(s=>(s.ayTerm||'2025-2026 2nd Semester')===ayTerm && (!section||s.section===section));
  if(format==='excel'){
    const headers = ['Subject','Faculty','Room','Day','Start','End','Section'];
    const csv = [headers.join(','), ...rows.map(s=>[s.subject,s.faculty,s.room,s.day,s.start,s.end,s.section].map(v=>'"'+v+'"').join(','))].join('\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8;'}));
    a.download = (section||'schedule').replace(/ /g,'_')+'.csv';
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
  } else {
    dhOpenSchedulePDF(rows, section, ayTerm, type);
  }
}
function dhExportFacultyLoad(){
  const ayTerm = STATE.shsAYTerm || '2025-2026 2nd Semester';
  const faculty = DATA.faculty.slice().sort((a,b)=>a.name.localeCompare(b.name));
  const win = window.open('','_blank','width=900,height=700');
  const rowsHtml = faculty.map((f,i)=>{
    const units = computeFacultyUnits(f.name, ayTerm);
    const status = computeFacultyStatus(units, f.max||30);
    const entries = [...DATA.shsSchedule,...DATA.collegeSchedule].filter(s=>s.faculty===f.name&&(s.ayTerm||'2025-2026 2nd Semester')===ayTerm);
    const subjects = [...new Set(entries.map(s=>s.subject))].join(', ')||'—';
    return '<tr><td>'+(i+1)+'</td><td><strong>'+f.name+'</strong></td><td>'+(f.dept||'—')+'</td><td>'+units+'/'+(f.max||30)+'</td><td>'+status+'</td><td style="font-size:10px">'+subjects+'</td></tr>';
  }).join('');
  win.document.write('<!DOCTYPE html><html><head><title>Faculty Load Sheet</title><style>*{box-sizing:border-box;margin:0;padding:0}body{font-family:Arial,sans-serif;font-size:12px;padding:24px;color:#111}h1{text-align:center;font-size:15px;font-weight:700;text-transform:uppercase;margin-bottom:20px}.hdr{background:#1e3a8a;color:#fff;text-align:center;padding:10px 16px;border-radius:4px;margin-bottom:14px}table{width:100%;border-collapse:collapse;font-size:11px}th{background:#1e3a8a;color:#fff;padding:7px 8px;text-align:left;font-size:10px;font-weight:700;text-transform:uppercase;border:1px solid #ccc}td{padding:6px 8px;border:1px solid #ddd;vertical-align:top}tr:nth-child(even)td{background:#f9f9f9}@media print{body{padding:12px}@page{margin:1.2cm}}</style></head><body><h1>Faculty Load Sheet</h1><div class="hdr"><strong>'+ayTerm+'</strong></div><table><thead><tr><th>#</th><th>Faculty Name</th><th>Department</th><th>Units</th><th>Status</th><th>Assigned Subjects</th></tr></thead><tbody>'+rowsHtml+'</tbody></table><scr'+'ipt>window.onload=()=>window.print();</scr'+'ipt></body></html>');
  win.document.close();
}
function dhOpenSchedulePDF(rows, section, ayTerm, type){
  const deptLabel = type==='shs' ? 'Senior High School Department' : 'Tertiary Department';
  const win = window.open('','_blank','width=900,height=700');
  const rowsHtml = rows.map((s,i)=>'<tr style="background:'+(i%2===0?'#fff':'#f9f9f9')+'"><td style="background:#FFF59D;font-weight:600">'+s.subject+'</td><td>'+s.faculty+'</td><td style="text-align:center;font-weight:700">'+s.room+'</td><td>'+s.day+'</td><td>'+s.start+' – '+s.end+'</td><td>'+s.section+'</td></tr>').join('');
  win.document.write('<!DOCTYPE html><html><head><title>Class Schedule</title><style>*{box-sizing:border-box;margin:0;padding:0}body{font-family:Arial,sans-serif;font-size:12px;padding:24px;color:#111}h1{text-align:center;font-size:15px;font-weight:700;text-transform:uppercase;margin-bottom:20px}.hdr{background:#1e3a8a;color:#fff;text-align:center;padding:10px 16px;border-radius:4px;margin-bottom:14px}table{width:100%;border-collapse:collapse;font-size:11px}th{background:#007BFF;color:#fff;padding:7px 8px;text-align:center;font-size:10px;font-weight:700;text-transform:uppercase;border:1px solid #ccc}td{padding:6px 8px;border:1px solid #ddd;vertical-align:middle}.footer{text-align:center;margin-top:12px;font-size:11px;font-weight:700}@media print{body{padding:12px}@page{margin:1.2cm}}</style></head><body><h1>Class Schedule</h1><div class="hdr"><strong>'+ayTerm+'</strong><br>'+(section||'All Sections')+'</div><table><thead><tr><th>Subject</th><th>Faculty</th><th>Room</th><th>Day</th><th>Time</th><th>Section</th></tr></thead><tbody>'+rowsHtml+'</tbody></table><div class="footer">'+deptLabel+' | '+ayTerm+'</div><scr'+'ipt>window.onload=()=>window.print();</scr'+'ipt></body></html>');
  win.document.close();
}
function dhOpenExamPDF(rows, section, grading, ayTerm, type){
  const deptLabel = type==='shs' ? 'Senior High School Department' : 'Tertiary Department';
  const win = window.open('','_blank','width=900,height=700');
  const rowsHtml = rows.map((e,i)=>'<tr style="background:'+(i%2===0?'#fff':'#f9f9f9')+'"><td style="background:#FFF59D;font-weight:600">'+(e.subject||'—')+'</td><td>'+(e.examType||'Written')+'</td><td>'+(e.date||'—')+'</td><td>'+(e.time||'—')+'</td><td style="text-align:center;font-weight:700">'+(e.room||'—')+'</td><td>'+(e.instructor||e.proctor||'—')+'</td><td style="background:#FFCCBC;font-weight:700">'+(e.proctor||'—')+'</td></tr>').join('');
  win.document.write('<!DOCTYPE html><html><head><title>Exam Schedule</title><style>*{box-sizing:border-box;margin:0;padding:0}body{font-family:Arial,sans-serif;font-size:12px;padding:24px;color:#111}h1{text-align:center;font-size:15px;font-weight:700;text-transform:uppercase;margin-bottom:20px}.hdr{background:#607D8B;color:#fff;text-align:center;padding:10px 16px;border-radius:4px;margin-bottom:14px}table{width:100%;border-collapse:collapse;font-size:11px;margin-bottom:14px}th{background:#607D8B;color:#fff;padding:7px 8px;text-align:center;font-size:10px;font-weight:700;text-transform:uppercase;border:1px solid #ccc}td{padding:6px 8px;border:1px solid #ddd;vertical-align:middle}@media print{body{padding:12px}@page{margin:1.2cm}}</style></head><body><h1>Exam Schedule</h1><div class="hdr"><strong>'+grading+' — '+ayTerm+'</strong><br>'+section+'</div><table><thead><tr><th>Subject</th><th>Type</th><th>Date</th><th>Time</th><th>Room</th><th>Instructor</th><th>Proctor</th></tr></thead><tbody>'+rowsHtml+'</tbody></table><div style="text-align:center;font-size:11px;font-weight:700">'+deptLabel+' | '+grading+' | '+ayTerm+'</div><scr'+'ipt>window.onload=()=>window.print();</scr'+'ipt></body></html>');
  win.document.close();
}

/* ============================================================
   HEADER DROPDOWN
   ============================================================ */
function toggleHeaderDropdown(){
  const menu = document.getElementById('header-dropdown-menu');
  menu.classList.toggle('open');
}
function closeHeaderDropdown(){
  const menu = document.getElementById('header-dropdown-menu');
  if(menu) menu.classList.remove('open');
}
// Close dropdown when clicking outside
document.addEventListener('click', function(e){
  const wrap = document.getElementById('header-user-dropdown');
  if(wrap && !wrap.contains(e.target)){
    closeHeaderDropdown();
  }
});

/* ============================================================
   PROFILE PHOTO + DATA
   ============================================================ */
function handleProfilePhotoChange(event){
  const file = event.target.files[0];
  if(!file) return;
  const reader = new FileReader();
  reader.onload = function(e){
    const photoData = e.target.result;
    if(!STATE.currentUser.profileData) STATE.currentUser.profileData = {};
    STATE.currentUser.profileData.photo = photoData;
    // Also update in DATA.users
    const u = DATA.users.find(x=>x.id===STATE.currentUser.id);
    if(u){ if(!u.profileData) u.profileData = {}; u.profileData.photo = photoData; }
    saveDB();
    showToast('Photo updated!', 'success');
    // Re-render current page to show new photo
    renderPage(STATE.currentPage);
  };
  reader.readAsDataURL(file);
}

function toggleProfileEdit(editing){
  const viewMode = document.getElementById('prof-view-mode');
  const editMode = document.getElementById('prof-edit-mode');
  const editBtn  = document.getElementById('prof-edit-btn');
  if(viewMode) viewMode.style.display = editing ? 'none' : '';
  if(editMode) editMode.style.display = editing ? '' : 'none';
  if(editBtn)  editBtn.style.display  = editing ? 'none' : '';
}

function saveProfileData(){
  const u = STATE.currentUser;
  if(!u) return;
  if(!u.profileData) u.profileData = {};
  u.profileData.studentId = (document.getElementById('prof-student-id')?.value||'').trim();
  u.profileData.address   = (document.getElementById('prof-address')?.value||'').trim();
  u.profileData.phone     = (document.getElementById('prof-phone')?.value||'').trim();
  u.profileData.birthday  = (document.getElementById('prof-bday')?.value||'').trim();
  u.profileData.school    = (document.getElementById('prof-school')?.value||'STI College Naga').trim();
  // Mirror to DATA.users so it persists via saveDB
  const du = DATA.users.find(x=>x.id===u.id);
  if(du){ if(!du.profileData) du.profileData = {}; Object.assign(du.profileData, u.profileData); }
  saveDB();
  showToast('Profile saved!', 'success');
  // Re-render to show read-only view
  renderPage(STATE.currentRole === 'student' ? 'student-profile' : 'settings-profile');
}

/* ============================================================
   SYSTEM SETTINGS FUNCTIONS
   ============================================================ */
/* ============================================================
   BRANDING FUNCTIONS
   ============================================================ */
function handleBrandingLogoUpload(event){
  const file = event.target.files[0];
  if(!file) return;
  const reader = new FileReader();
  reader.onload = function(e){
    if(!DATA.branding) DATA.branding = {};
    DATA.branding.logoData = e.target.result;
    // Live preview
    const preview = document.getElementById('branding-logo-preview');
    if(preview) preview.innerHTML = '<img src="'+e.target.result+'" style="max-height:60px;max-width:300px;object-fit:contain"/>';
    showToast('Logo ready — click Save Branding to apply','info');
  };
  reader.readAsDataURL(file);
}

function removeBrandingLogo(){
  if(!DATA.branding) DATA.branding = {};
  DATA.branding.logoData = null;
  saveDB();
  applyBranding();
  renderPage('settings-system');
  showToast('Logo removed','info');
}

function handleSchoolLogoUpload(event){
  const file = event.target.files[0];
  if(!file) return;
  const reader = new FileReader();
  reader.onload = function(e){
    if(!DATA.branding) DATA.branding = {};
    DATA.branding.schoolLogoData = e.target.result;
    const preview = document.getElementById('branding-school-logo-preview');
    if(preview) preview.innerHTML = '<img src="'+e.target.result+'" style="max-height:60px;max-width:300px;object-fit:contain"/>';
    showToast('School logo ready — click Save Branding to apply','info');
  };
  reader.readAsDataURL(file);
}

function removeSchoolLogo(){
  if(!DATA.branding) DATA.branding = {};
  DATA.branding.schoolLogoData = null;
  saveDB();
  applyBranding();
  renderPage('settings-system');
  showToast('School logo removed','info');
}

function handleLpBgUpload(e){
  const file = e.target.files?.[0];
  if(!file) return;
  const reader = new FileReader();
  reader.onload = function(ev){
    if(!DATA.branding) DATA.branding = {};
    DATA.branding.lpBgData = ev.target.result;
    // Save lpBgData separately to avoid quota issues with the main DB blob
    try { localStorage.setItem('stizen_lpbg', ev.target.result); } catch(qe){ console.warn('STIzen: could not save lpBgData separately', qe); }
    saveDB();
    applyBranding();
    const preview = document.getElementById('branding-lp-bg-preview');
    if(preview) preview.innerHTML = '<img src="'+ev.target.result+'" style="width:100%;height:100%;object-fit:cover;border-radius:6px"/>';
    showToast('Background image saved!','success');
  };
  reader.readAsDataURL(file);
}

function removeLpBg(){
  if(!DATA.branding) DATA.branding = {};
  DATA.branding.lpBgData = null;
  localStorage.removeItem('stizen_lpbg');
  saveDB();
  applyBranding();
  renderPage('settings-system');
  showToast('Landing page background removed','info');
}

function saveBranding(){
  if(!DATA.branding) DATA.branding = {};
  const nameEl = document.getElementById('branding-appname');
  if(nameEl) DATA.branding.appName = nameEl.value.trim() || 'STIzen';
  saveDB();
  applyBranding();
  showToast('Branding saved!','success');
  addAuditLog('Edit','System branding updated');
}

function applyBranding(){
  const b = DATA.branding || {};
  const appName = b.appName || 'STIzen';

  // Update sidebar header brand (inside the app)
  const iconEl = document.querySelector('.header-brand .icon');
  if(b.logoData && iconEl){
    iconEl.innerHTML = '<img src="'+b.logoData+'" style="height:54px;width:100%;object-fit:contain;object-position:center center;display:block"/>';
    iconEl.style.cssText = 'height:72px;width:100%;background:transparent;border-radius:0;padding:4px 8px;display:flex;align-items:center;flex-shrink:0;box-sizing:border-box';
  } else if(iconEl){
    iconEl.innerHTML = appName.substring(0,2).toUpperCase();
    iconEl.style.cssText = 'width:32px;height:32px;background:var(--blue);border-radius:8px;display:flex;align-items:center;justify-content:center;color:#fff;font-weight:700;font-size:14px;flex-shrink:0';
  }

  // Update login page navbar logo (top-left)
  const navLogoImg = document.getElementById('lp-navbar-logo-img');
  const navFallback = document.getElementById('lp-navbar-fallback');
  if(navLogoImg && navFallback){
    if(b.logoData){
      navLogoImg.src = b.logoData;
      navLogoImg.style.display = 'block';
      navFallback.style.display = 'none';
    } else {
      navLogoImg.style.display = 'none';
      navFallback.style.display = 'inline';
    }
  }

  // Update login card school logo
  const lpLogoImg = document.getElementById('lp-school-logo-img');
  const lpLogoWrap = document.getElementById('lp-school-logo-wrap');
  if(lpLogoImg && lpLogoWrap){
    if(b.schoolLogoData){
      lpLogoImg.src = b.schoolLogoData;
      lpLogoImg.style.display = 'block';
      lpLogoWrap.style.display = 'block';
    } else {
      lpLogoImg.style.display = 'none';
      lpLogoWrap.style.display = 'none';
    }
  }

  // Update landing page background
  const lpHero = document.querySelector('.lp-hero');
  if(lpHero){
    if(b.lpBgData){
      lpHero.style.backgroundImage = 'url('+b.lpBgData+')';
      lpHero.style.backgroundSize = 'cover';
      lpHero.style.backgroundPosition = 'center center';
      lpHero.style.backgroundRepeat = 'no-repeat';
    } else {
      lpHero.style.backgroundImage = '';
      lpHero.style.backgroundSize = '';
      lpHero.style.backgroundPosition = '';
      lpHero.style.backgroundRepeat = '';
    }
  }

  // Update page title
  document.title = appName + ' – Academic Scheduling Management System';
}

function saveSystemSettings(){
  const ay   = document.getElementById('sys-ay-select')?.value;
  const term = document.getElementById('sys-term-select')?.value;
  if(!ay || !term){ showToast('Please select both Academic Year and Term','error'); return; }
  DATA.activeAY   = ay;
  DATA.activeTerm = term;
  // Sync all STATE AYTerm values
  const ayTerm = ay + ' ' + term;
  STATE.shsAY      = ay; STATE.shsTerm      = term; STATE.shsAYTerm      = ayTerm;
  STATE.collegeAY  = ay; STATE.collegeTerm  = term; STATE.collegeAYTerm  = ayTerm;
  STATE.examAYTerm = ayTerm;
  STATE.facultyAY  = ay; STATE.facultyTerm  = term; STATE.facultyAYTerm  = ayTerm;
  saveDB();
  updateHeaderSubtitle();
  if(STATE.currentPage === 'dashboard') renderPage('dashboard');
  showToast('System settings saved!', 'success');
  addAuditLog('Edit', `Active AY/Term set to: ${ay} ${term}`);
}

function updateHeaderSubtitle(){
  // Header subtitle removed.
}

function saveDisplayPrefs(){
  showToast('Display preferences saved!', 'success');
}

/* ============================================================
   SECURITY SETTINGS FUNCTIONS
   ============================================================ */
function toggleSecEmailEdit(show){
  const editDiv = document.getElementById('sec-email-edit');
  const viewInp = document.getElementById('sec-email-view');
  if(editDiv) editDiv.style.display = show ? '' : 'none';
  if(show && document.getElementById('sec-email-new')){
    document.getElementById('sec-email-new').value = viewInp?.value||'';
    document.getElementById('sec-email-new').focus();
  }
}

function saveSecurityEmail(){
  const newEmail = (document.getElementById('sec-email-new')?.value||'').trim();
  if(!newEmail){ showToast('Email cannot be empty','error'); return; }
  if(!newEmail.endsWith('@naga.sti.edu.ph')){ showToast('Email must use @naga.sti.edu.ph domain','error'); return; }
  const dup = DATA.users.find(u=>u.email===newEmail && u.id!==STATE.currentUser?.id);
  if(dup){ showToast('Email already in use by another user','error'); return; }
  const u = STATE.currentUser;
  if(!u){ return; }
  u.email = newEmail;
  const du = DATA.users.find(x=>x.id===u.id);
  if(du) du.email = newEmail;
  saveDB();
  addAuditLog('Edit','Email/username updated');
  showToast('Email updated successfully!','success');
  renderPage('settings-security');
}

function saveSecuritySettings(){
  showToast('Settings saved!','success');
}

function toggleSecPwVisibility(){
  const inp = document.getElementById('sec-pw-view');
  const icon = document.getElementById('sec-pw-eye-icon');
  if(!inp) return;
  const show = inp.type === 'password';
  inp.type = show ? 'text' : 'password';
  inp.style.letterSpacing = show ? 'normal' : '4px';
  if(show){
    icon.innerHTML = '<path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/>';
  } else {
    icon.innerHTML = '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>';
  }
}