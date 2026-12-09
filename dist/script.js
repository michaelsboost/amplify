(function(){
/* ============================== DATA ============================== */
const THEMES = [
  { id:'midnight', name:'Midnight', bg:'#0B0B12', bg2:'#1D1B33', accent:'#8B6BFF', text:'#FFFFFF', muted:'#9E9EB8' },
  { id:'sunrise',  name:'Sunrise',  bg:'#FFF3E4', bg2:'#FFD9B8', accent:'#FF5F2E', text:'#1A0F08', muted:'#8A6A52' },
  { id:'forest',   name:'Forest',   bg:'#06231C', bg2:'#0E4032', accent:'#3DDC97', text:'#EAFFF6', muted:'#8FC4AE' },
  { id:'ocean',    name:'Ocean',    bg:'#031A31', bg2:'#0B3A61', accent:'#38BDF8', text:'#EAF7FF', muted:'#8CB6D6' },
  { id:'paper',    name:'Paper',    bg:'#F8F6F0', bg2:'#E9E4D8', accent:'#111111', text:'#141414', muted:'#6F6A5B' },
  { id:'bloom',    name:'Bloom',    bg:'#28082C', bg2:'#4E1256', accent:'#FF4D8D', text:'#FFF0F6', muted:'#C99BB6' },
  { id:'mono',     name:'Mono',     bg:'#0E0E0E', bg2:'#202020', accent:'#FFFFFF', text:'#FFFFFF', muted:'#9A9A9A' }
];
const FONTS = [
  { id:'grotesk',   name:'Grotesk',   display:'"Space Grotesk", sans-serif', body:'"Inter", sans-serif' },
  { id:'editorial', name:'Editorial', display:'"Playfair Display", serif',   body:'"Inter", sans-serif' },
  { id:'clean',     name:'Clean',     display:'"Inter", sans-serif',         body:'"Inter", sans-serif' }
];
const LAYOUTS = [
  { id:'hero',    name:'Hero' },
  { id:'split',   name:'Split' },
  { id:'stat',    name:'Stat' },
  { id:'minimal', name:'Minimal' }
];
const RATIOS = [
  { id:'1:1',  w:1080, h:1080, name:'Square' },
  { id:'4:5',  w:1080, h:1350, name:'Portrait' },
  { id:'9:16', w:1080, h:1920, name:'Story' },
  { id:'16:9', w:1200, h:675,  name:'Wide' }
];
const FACTS = [
  { id:1,  cat:'Animals',     stat:'80B',     text:'Around 80 billion land animals are raised and killed for food every year — more than ten times the human population.', source:'Faunalytics · 2023' },
  { id:2,  cat:'Animals',     stat:'1–2T',    text:'An estimated 1–2 trillion fish are caught or farmed every year, making them the most exploited animals on Earth.', source:'Fishcount · 2022' },
  { id:3,  cat:'Animals',     stat:'99%',     text:'More than 99% of farmed animals in the US are raised in factory farms, not on small family pastures.', source:'Sentience Institute · 2023' },
  { id:4,  cat:'Animals',     stat:'6 wks',   text:'Most chickens raised for meat are slaughtered at just six weeks old — still chicks.', source:'Compassion in World Farming · 2023' },
  { id:5,  cat:'Animals',     stat:'24h',     text:'Most dairy calves are separated from their mothers within 24 hours of birth.', source:'Compassion in World Farming · 2022' },
  { id:6,  cat:'Animals',     stat:'100+',    text:'Chickens can recognise more than 100 individual faces and remember them for months.', source:'Animal Cognition research · 2019' },
  { id:7,  cat:'Environment', stat:'77%',     text:'Livestock uses 77% of global agricultural land but supplies less than 20% of the world’s calories.', source:'Our World in Data · 2024' },
  { id:8,  cat:'Environment', stat:'73%',     text:'A vegan diet cuts food-related greenhouse gas emissions by around 73% compared with a meat-heavy diet.', source:'Poore & Nemecek, Science · 2018' },
  { id:9,  cat:'Environment', stat:'14.5%',   text:'Animal agriculture accounts for roughly 14.5% of all human-caused greenhouse gas emissions.', source:'FAO · 2023' },
  { id:10, cat:'Environment', stat:'80%',     text:'Around 80% of Amazon deforestation is driven by cattle ranching and animal feed.', source:'Yale E360 / WWF · 2023' },
  { id:11, cat:'Environment', stat:'15,000L', text:'Producing one kilogram of beef takes about 15,000 litres of water — versus roughly 300 litres for vegetables.', source:'Water Footprint Network · 2023' },
  { id:12, cat:'Health',      stat:'50%',     text:'People eating plant-based diets have around a 50% lower risk of heart disease than regular meat-eaters.', source:'EPIC-Oxford / AHS-2 · 2022' },
  { id:13, cat:'Health',      stat:'70%',     text:'About 70% of global antibiotics are used in farmed animals, fuelling antibiotic resistance.', source:'AMR Review · 2023' },
  { id:14, cat:'Health',      stat:'1 in 3',  text:'One in three adults has high blood pressure — a leading risk factor that plant-based diets can help lower.', source:'WHO · 2023' },
  { id:15, cat:'Food',        stat:'1 in 9',  text:'One in nine people go hungry while a third of all food is wasted and most farmland is used to feed animals.', source:'FAO · 2024' },
  { id:16, cat:'Ethics',      stat:'3 yrs',   text:'Pigs have the cognitive ability of a three-year-old child — yet are treated as production units.', source:'Animal Cognition research · 2021' }
];
const TEMPLATES = [
  { id:'t1', name:'Bold',      layout:'hero',    theme:'midnight', font:'grotesk',   ratio:'1:1',
    headline:'80 billion land animals are killed for food every year.', stat:'80B', statLabel:'animals per year',
    body:'That’s more than ten times the human population.', source:'Faunalytics · 2023', brand:'@amplify',
    image:'' },
  { id:'t2', name:'Stat',      layout:'stat',    theme:'bloom',    font:'grotesk',   ratio:'4:5',
    headline:'A vegan diet cuts food emissions by 73%.', stat:'73%', statLabel:'fewer food emissions',
    body:'The single biggest way to reduce your impact on the planet.', source:'Science · 2018', brand:'@amplify', image:'' },
  { id:'t3', name:'Editorial', layout:'split',   theme:'paper',    font:'editorial', ratio:'4:5',
    headline:'99% of farmed animals live on factory farms.', stat:'99%', statLabel:'raised in factory farms',
    body:'The family farm is the exception, not the rule.', source:'Sentience Institute · 2023', brand:'@amplify',
    image:'' },
  { id:'t4', name:'Minimal',   layout:'minimal', theme:'sunrise',  font:'clean',     ratio:'1:1',
    headline:'No animal needs to die for your dinner.', stat:'1', statLabel:'simple choice',
    body:'Every plant-based meal spares an animal a life of suffering.', source:'Amplify · 2024', brand:'@amplify', image:'' },
  { id:'t5', name:'Deep Dive', layout:'split',   theme:'ocean',    font:'grotesk',   ratio:'16:9',
    headline:'70% of the world’s antibiotics are fed to farmed animals.', stat:'70%', statLabel:'of global antibiotics',
    body:'Factory farming is accelerating antibiotic resistance.', source:'AMR Review · 2023', brand:'@amplify',
    image:'' },
  { id:'t6', name:'Call Out',  layout:'hero',    theme:'forest',   font:'grotesk',   ratio:'9:16',
    headline:'1–2 trillion fish are caught or farmed every year.', stat:'1–2T', statLabel:'fish per year',
    body:'The most exploited animals are the ones we never see.', source:'Fishcount · 2022', brand:'@amplify',
    image:'' }
];
const IMG_PICKS = ['factory farm','slaughterhouse','caged hens','pig farm','calf separation','animal transport','chicken farm','cow farm','animal cruelty','protest','vegan food','animal rescue'];

function savedBrand(){
  try { const value = localStorage.getItem('amplify.brand'); if (value !== null) return value; } catch(e){}
  return '@amplify';
}
function defaultDesign(){
  return {
    layout:'hero', theme:'midnight', font:'grotesk', ratio:'1:1',
    headline:'They are individuals, not ingredients.',
    stat:'', statLabel:'',
    body:'Choose compassion. Go vegan.',
    source:'', brand:savedBrand(),
    image:'', imageX:50, imageY:50, imageZoom:1
  };
}
function cleanDesign(v){const d=defaultDesign();for(const k of [...Object.keys(d),'credit','sourceUrl']){if(typeof v?.[k]==='string')d[k]=v[k].slice(0,k==='image'?4000000:4000);}for(const [k,min,max,def] of [['imageX',0,100,50],['imageY',0,100,50],['imageZoom',1,4,1]]){d[k]=clampImage(v?.[k],min,max,def);}if(d.image&&!safeUrl(d.image)&&!/^data:image\/(jpeg|png|webp);base64,/i.test(d.image))d.image='';return d;}
function makeId(){
  return 'p' + Date.now().toString(36) + Math.random().toString(36).slice(2,6);
}

/* ============================== HELPERS ============================== */
function safeUrl(v){try{const u=new URL(v);return u.protocol==='https:'&&!u.username&&!u.password;}catch{return false;}}
function plain(v){const doc=new DOMParser().parseFromString(String(v),'text/html');return doc.body.textContent.trim();}
function dims(r){ const d = RATIOS.find(x=>x.id===r); return d ? [d.w,d.h] : [1080,1080]; }
function wrapLines(ctx, text, maxW){
  const words = String(text||'').split(/\s+/).filter(Boolean);
  const lines = []; let cur = '';
  for (const w of words){
    const test = cur ? cur + ' ' + w : w;
    if (ctx.measureText(test).width <= maxW || !cur) cur = test;
    else { lines.push(cur); cur = w; }
  }
  if (cur) lines.push(cur);
  return lines;
}
function drawTracked(ctx, text, x, y, tracking, center){
  const total = ctx.measureText(text).width + tracking * Math.max(0, text.length - 1);
  let cx = center ? x - total/2 : x;
  const old = ctx.textAlign; ctx.textAlign = 'left';
  for (const ch of text){ ctx.fillText(ch, cx, y); cx += ctx.measureText(ch).width + tracking; }
  ctx.textAlign = old;
}
function clampImage(v,min,max,def){return v==null||v===''||!Number.isFinite(Number(v))?def:Math.max(min,Math.min(max,Number(v)));}
function imageGeometry(img,w,h,d){
  const r=Math.max(w/img.width,h/img.height)*clampImage(d.imageZoom,1,4,1);
  return {dw:img.width*r,dh:img.height*r};
}
function drawCover(ctx,img,x,y,w,h,d){
  const {dw,dh}=imageGeometry(img,w,h,d);
  ctx.save();ctx.beginPath();ctx.rect(x,y,w,h);ctx.clip();
  ctx.drawImage(img,x+(w-dw)*clampImage(d.imageX,0,100,50)/100,y+(h-dh)*clampImage(d.imageY,0,100,50)/100,dw,dh);
  ctx.restore();
}
// Reuse decoded images during interactive rendering.
let cachedImageSrc='',cachedImagePromise=null;
function loadImage(src){
  if(src===cachedImageSrc&&cachedImagePromise)return cachedImagePromise;
  cachedImageSrc=src;
  cachedImagePromise=new Promise((res,rej)=>{
    const i=new Image();i.crossOrigin='anonymous';i.onload=()=>res(i);
    i.onerror=()=>{if(cachedImageSrc===src){cachedImageSrc='';cachedImagePromise=null;}rej(new Error('img'));};i.src=src;
  });return cachedImagePromise;
}
function download(filename, content, type){
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = filename;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(()=>URL.revokeObjectURL(url), 4000);
}

/* ============================== APP ============================== */
let renderSequence=0;
function amplify(){
  return {
    THEMES, FONTS, LAYOUTS, RATIOS, FACTS, TEMPLATES, IMG_PICKS,

    mode: 'discover',
    panelOpen: true, panelWidth: 340, panelHeight: 48, panelDrag: null,
    desktopPanel(){ return window.matchMedia('(min-width: 768px)').matches; },
    loadPanel(){ try { const p=JSON.parse(localStorage.getItem('amplify.workspace.v1')||'{}'); this.panelWidth=Math.max(240,Math.min(520,Number(p.width)||340)); this.panelHeight=Math.max(20,Math.min(78,Number(p.height)||48)); this.panelOpen=p.open!==false; } catch(e){} },
    savePanel(){ try { localStorage.setItem('amplify.workspace.v1',JSON.stringify({width:this.panelWidth,height:this.panelHeight,open:this.panelOpen})); } catch(e){} },
    togglePanel(){ this.panelOpen=!this.panelOpen; this.savePanel(); this.$nextTick(()=>this.measureStage()); },
    selectPanel(id,toggle=true){ if(toggle && this.mode===id && this.panelOpen){ this.togglePanel(); return; } this.mode=id; this.panelOpen=true; this.savePanel(); this.$nextTick(()=>this.measureStage()); },
    resetPanelSize(){ this.panelWidth=340; this.panelHeight=48; this.savePanel(); },
    startPanelResize(e){ if(e.button!==0) return; const desktop=this.desktopPanel(); this.panelDrag={id:e.pointerId,desktop,x:e.clientX,y:e.clientY,width:this.panelWidth,height:this.panelHeight,available:Math.max(1,document.querySelector('.amp-workspace').clientHeight)}; e.currentTarget.setPointerCapture(e.pointerId); e.preventDefault(); },
    movePanelResize(e){ const d=this.panelDrag; if(!d||d.id!==e.pointerId)return; if(d.desktop) this.panelWidth=Math.max(240,Math.min(520,d.width+e.clientX-d.x)); else this.panelHeight=Math.max(20,Math.min(78,d.height+(d.y-e.clientY)*100/d.available)); },
    endPanelResize(e){ if(!this.panelDrag||this.panelDrag.id!==e.pointerId)return; this.panelDrag=null; this.savePanel(); },
    panelKey(e){ const desktop=this.desktopPanel(); const delta=desktop?({ArrowLeft:-16,ArrowRight:16}[e.key]):({ArrowUp:4,ArrowDown:-4}[e.key]); if(delta===undefined)return; e.preventDefault(); if(desktop)this.panelWidth=Math.max(240,Math.min(520,this.panelWidth+delta)); else this.panelHeight=Math.max(20,Math.min(78,this.panelHeight+delta)); this.savePanel(); },
    imageDrag:null,
    imagePinch:null,
    canMoveImage(){return !!this.design.image && ['hero','split'].includes(this.design.layout);},
    resetImagePosition(){Object.assign(this.design,{imageX:50,imageY:50,imageZoom:1});},
    startImageDrag(e){
      if(e.button!==0||!this.canMoveImage())return;
      if(this.imageDrag){
        const a=this.imageDrag;
        if(e.pointerType!=='touch'||a.id===e.pointerId||this.imagePinch)return;
        const x=a.x+a.dx,y=a.y+a.dy;
        this.imagePinch={id:e.pointerId,x:e.clientX,y:e.clientY,distance:Math.max(1,Math.hypot(e.clientX-x,e.clientY-y)),zoom:clampImage(this.design.imageZoom,1,4,1)};
        e.currentTarget.setPointerCapture(e.pointerId);e.preventDefault();return;
      }
      const el=e.currentTarget, rect=el.getBoundingClientRect(), d=this.design;
      if(d.layout==='split'&&e.clientY>rect.top+rect.height*.55)return;
      const drag={id:e.pointerId,project:this.activeProjectId,src:d.image,x:e.clientX,y:e.clientY,px:clampImage(d.imageX,0,100,50),py:clampImage(d.imageY,0,100,50),dx:0,dy:0,ready:false};
      this.imageDrag=drag;el.setPointerCapture(e.pointerId);e.preventDefault();
      loadImage(d.image).then(img=>{
        const current=this.imageDrag;if(!current||current.id!==drag.id||current!==this.imageDrag||current.src!==d.image||current.project!==this.activeProjectId)return;
        const w=rect.width,h=rect.height*(d.layout==='split'?.55:1),g=imageGeometry(img,w,h,d);
        current.overflowX=g.dw-w;current.overflowY=g.dh-h;current.ready=true;this.applyImageDrag();
      }).catch(()=>{});
    },
    applyImageDrag(){const a=this.imageDrag;if(this.imagePinch||!a||!a.ready||a.project!==this.activeProjectId||a.src!==this.design.image)return;
      if(a.overflowX>.01)this.design.imageX=clampImage(a.px-a.dx/a.overflowX*100,0,100,50);
      if(a.overflowY>.01)this.design.imageY=clampImage(a.py-a.dy/a.overflowY*100,0,100,50);
    },
    moveImageDrag(e){
      const a=this.imageDrag,p=this.imagePinch;if(!a)return;
      if(e.pointerId===a.id){a.dx=e.clientX-a.x;a.dy=e.clientY-a.y;}
      else if(p&&e.pointerId===p.id){p.x=e.clientX;p.y=e.clientY;}
      else return;
      if(p){this.design.imageZoom=clampImage(p.zoom*Math.hypot(p.x-a.x-a.dx,p.y-a.y-a.dy)/p.distance,1,4,1);}
      else this.applyImageDrag();
    },
    endImageDrag(e){
      if(this.imageDrag?.id!==e.pointerId&&this.imagePinch?.id!==e.pointerId)return;
      const ids=[this.imageDrag?.id,this.imagePinch?.id];this.imageDrag=null;this.imagePinch=null;
      for(const id of ids){if(id!=null&&e.currentTarget.hasPointerCapture(id))e.currentTarget.releasePointerCapture(id);}
      this.queueSave();
    },
    studioTab: 'content',
    stageW: 400,
    stageH: 400,

    projects: [],
    activeProjectId: '',
    projectMenuOpen: false,
    renamingId: null,
    renameDraft: '',

    q:'', cat:'All', webFacts:[], searching:false, searched:false,

    imgOpen:false, imgQ:'factory farm', images:[], imgLoading:false,


    toastMsg:'', toastShow:false, _t:null,
    _saveT:null, _storageWarned:false,

    get activeProject(){
      return this.projects.find(p => p.id === this.activeProjectId) || this.projects[0];
    },
    get design(){
      const p = this.activeProject;
      return p ? p.design : defaultDesign();
    },
    set design(v){
      const p = this.activeProject;
      if (p){ p.design = v; p.updatedAt = Date.now(); }
    },

    init(){
      this.loadProjects();
      this.loadPanel();
      this.$nextTick(()=>{
        this.measureStage();
        const el = document.getElementById('stage');
        if (el && window.ResizeObserver){
          new ResizeObserver(()=>this.measureStage()).observe(el);
        }
      });
      window.addEventListener('resize', ()=>this.measureStage());
      this.fetchImages('factory farm');
    },

    /* -------- projects -------- */
    loadProjects(){
      let loaded = false;
      try{
        const raw = localStorage.getItem('amplify.projects.v2');
        if (raw){
          const data = JSON.parse(raw);
          if (Array.isArray(data) && data.length){
            this.projects = data.map(p => ({
              id: p.id || makeId(),
              name: p.name || 'Untitled',
              updatedAt: p.updatedAt || Date.now(),
              design: cleanDesign(p.design)
            }));
            loaded = true;
          }
        }
      } catch(e){}
      if (!loaded){
        this.projects = [{
          id: makeId(), name: 'Untitled project', updatedAt: Date.now(), design: defaultDesign()
        }];
      }
      let activeId = '';
      try { activeId = localStorage.getItem('amplify.activeProjectId') || ''; } catch(e){}
      if (activeId && this.projects.find(p => p.id === activeId)) this.activeProjectId = activeId;
      else this.activeProjectId = this.projects[0].id;
      try {
        if (localStorage.getItem('amplify.brand') === null)
          localStorage.setItem('amplify.brand', this.design.brand ?? '@amplify');
      } catch(e){}
    },
    setBrand(value){
      this.design.brand = String(value ?? '');
      this.activeProject.updatedAt = Date.now();
      try { localStorage.setItem('amplify.brand', this.design.brand); } catch(e){}
      this.persistAll();
    },
    persistAll(){
      try{
        const data = this.projects.map(p => ({
          id: p.id, name: p.name, updatedAt: p.updatedAt, design: p.design
        }));
        const str = JSON.stringify(data);
        if (str.length > 4.5 * 1024 * 1024){
          if (!this._storageWarned){ this._storageWarned = true; this.toast('Storage nearly full — export a project to free space'); }
          return false;
        }
        localStorage.setItem('amplify.projects.v2', str);
        localStorage.setItem('amplify.activeProjectId', this.activeProjectId);
        this._storageWarned = false;
        return true;
      } catch(e){
        if (!this._storageWarned){ this._storageWarned = true; this.toast('Storage full — export a project to free space'); }
        return false;
      }
    },
    queueSave(){
      this.activeProjectId;
      const d = this.design;
      if (d) Object.keys(d).forEach(k => d[k]);
      this.projects.forEach(p => { p.name; p.updatedAt; p.id; });
      clearTimeout(this._saveT);
      this._saveT = setTimeout(()=>this.persistAll(), 700);
    },

    switchProject(id){
      if (!this.projects.find(p => p.id === id)) return;
      this.activeProjectId = id;
      this.projectMenuOpen = false;
      try { localStorage.setItem('amplify.activeProjectId', id); } catch(e){}
      this.$nextTick(()=>this.measureStage());
    },
    newProject(){
      const p = { id: makeId(), name: 'Untitled ' + (this.projects.length + 1), updatedAt: Date.now(), design: defaultDesign() };
      this.projects.unshift(p);
      this.activeProjectId = p.id;
      this.projectMenuOpen = false;
      this.mode = 'studio';
      this.toast('New project created');
      this.persistAll();
    },
    duplicateProject(id){
      const src = this.projects.find(p => p.id === id);
      if (!src) return;
      const p = { id: makeId(), name: src.name + ' (copy)', updatedAt: Date.now(), design: JSON.parse(JSON.stringify(src.design)) };
      this.projects.unshift(p);
      this.toast('Project duplicated');
      this.persistAll();
    },
    deleteProject(id){
      if (this.projects.length === 1){ this.toast('Keep at least one project'); return; }
      const proj = this.projects.find(p => p.id === id);
      if (!proj) return;
      if (!confirm('Delete "' + proj.name + '"?')) return;
      this.projects = this.projects.filter(p => p.id !== id);
      if (this.activeProjectId === id) this.activeProjectId = this.projects[0].id;
      this.toast('Project deleted');
      this.persistAll();
    },
    startRename(p){
      this.renamingId = p.id;
      this.renameDraft = p.name;
      this.$nextTick(()=>{
        const el = document.getElementById('rename-'+p.id);
        if (el){ el.focus(); el.select(); }
      });
    },
    commitRename(){
      if (!this.renamingId) return;
      const p = this.projects.find(x => x.id === this.renamingId);
      if (p){ p.name = this.renameDraft.trim() || 'Untitled'; p.updatedAt = Date.now(); }
      this.renamingId = null;
      this.renameDraft = '';
      this.persistAll();
    },

    exportProjectJson(id){
      const p = this.projects.find(x => x.id === id);
      if (!p) return;
      const data = {
        app: 'amplify', kind: 'project', version: 2,
        exportedAt: new Date().toISOString(),
        project: { name: p.name, design: p.design }
      };
      const safe = (p.name || 'project').replace(/[^a-z0-9-_]+/gi, '-').toLowerCase() || 'project';
      download('amplify-' + safe + '.json', JSON.stringify(data, null, 2), 'application/json');
      this.toast('Project exported as .json');
    },
    exportAllProjects(){
      const data = {
        app: 'amplify', kind: 'projects', version: 2,
        exportedAt: new Date().toISOString(),
        projects: this.projects.map(p => ({ name: p.name, design: p.design }))
      };
      download('amplify-all-projects.json', JSON.stringify(data, null, 2), 'application/json');
      this.toast('All projects exported');
    },
    importProjectJson(event){
      const file = event.target.files && event.target.files[0];
      event.target.value = '';
      if (!file) return;
      if(file.size>8*1024*1024){this.toast('Project exceeds 8 MB');return;}
      const reader = new FileReader();
      reader.onload = (e)=>{
        try{
          const data = JSON.parse(e.target.result);
          const imported = [];
          const push = (name, design)=>{
            imported.push({
              id: makeId(),
              name: name || 'Imported',
              updatedAt: Date.now(),
              design: cleanDesign(design)
            });
          };
          if (data && data.app === 'amplify' && data.project){
            push(data.project.name || 'Imported', data.project.design);
          } else if (data && Array.isArray(data.projects)){
            data.projects.forEach(p => push(p.name, p.design));
          } else if (data && data.design){
            push(data.name || 'Imported', data.design);
          } else {
            this.toast('Not a valid Amplify project file');
            return;
          }
          if (!imported.length){ this.toast('Nothing to import'); return; }
          this.projects = imported.concat(this.projects);
          this.activeProjectId = imported[0].id;
          this.mode = 'studio';
          this.toast(imported.length === 1 ? 'Project imported' : imported.length + ' projects imported');
          this.persistAll();
        } catch(err){
          this.toast('Could not read that file');
        }
      };
      reader.onerror = ()=>this.toast('Could not read that file');
      reader.readAsText(file);
    },

    /* -------- stage -------- */
    measureStage(){
      const el = document.getElementById('stage');
      if (!el) return;
      const w = Math.max(140, el.clientWidth - 28);
      const h = Math.max(140, el.clientHeight - 28);
      if (Math.abs(w - this.stageW) > 1 || Math.abs(h - this.stageH) > 1){
        this.stageW = w; this.stageH = h;
      }
    },
    async shareApp(){
      const url = 'https://michaelsboost.com/amplify/';
      const data = { title: 'Amplify', text: 'Create. Educate. Advocate.', url };
      if (typeof navigator.share === 'function') {
        try { await navigator.share(data); return; }
        catch (error) { if (error && error.name === 'AbortError') return; }
      }
      try {
        if (!navigator.clipboard || !navigator.clipboard.writeText) throw new Error('Clipboard unavailable');
        await navigator.clipboard.writeText(url);
        this.toast('Amplify link copied');
      } catch (error) {
        window.prompt('Copy the Amplify link:', url);
      }
    },

    toast(msg){
      this.toastMsg = msg; this.toastShow = true;
      clearTimeout(this._t);
      this._t = setTimeout(()=>{ this.toastShow = false; }, 2400);
    },

    theme(){ return THEMES.find(t=>t.id===this.design.theme) || THEMES[0]; },
    fontDisplay(){ return (FONTS.find(f=>f.id===this.design.font)||FONTS[0]).display; },
    fontBody(){ return (FONTS.find(f=>f.id===this.design.font)||FONTS[0]).body; },
    fg(){
      const t = this.theme();
      if (this.design.layout === 'hero')
        return { head:'#ffffff', body:'rgba(255,255,255,.80)', muted:'rgba(255,255,255,.55)', accent:t.accent };
      return { head:t.text, body:t.muted, muted:t.muted, accent:t.accent };
    },
    headSize(){
      const base = { hero:7.4, split:6.4, stat:4.6, minimal:8 }[this.design.layout] || 7;
      const len = (this.design.headline||'').length;
      const k = len>180?0.5 : len>140?0.6 : len>100?0.72 : len>70?0.85 : 1;
      return (base*k).toFixed(2);
    },
    statSize(){
      const base = { hero:9, split:8, stat:24, minimal:10 }[this.design.layout] || 9;
      const len = (this.design.stat||'').length;
      const k = len>10?0.42 : len>7?0.55 : len>5?0.7 : 1;
      return (base*k).toFixed(2);
    },
    showImage(){ return !!this.design.image && (this.design.layout==='hero' || this.design.layout==='split'); },
    imageLayerStyle(){ return this.design.layout==='hero' ? 'bottom:0' : 'height:55%'; },
    textWrapStyle(){
      const L = this.design.layout;
      if (L==='hero' || L==='split') return 'justify-content:flex-end;align-items:flex-start;padding:7%;text-align:left;';
      if (L==='stat') return 'justify-content:center;align-items:center;padding:9%;text-align:center;';
      return 'justify-content:center;align-items:flex-start;padding:9%;text-align:left;';
    },
    artStyle(){
      const [w,h] = dims(this.design.ratio);
      const ar = w/h;
      let W = this.stageW, H = W/ar;
      if (H > this.stageH){ H = this.stageH; W = H*ar; }
      return `width:${Math.round(W)}px;height:${Math.round(H)}px;container-type:size;`;
    },
    isUploaded(){ return typeof this.design.image === 'string' && this.design.image.indexOf('data:') === 0; },

    /* -------- discover -------- */
    filteredFacts(){
      const q = this.q.trim().toLowerCase();
      return FACTS.filter(f => (this.cat==='All' || f.cat===this.cat) &&
        (!q || (f.text + f.stat + f.source + f.cat).toLowerCase().includes(q)));
    },
    async searchWeb(){
      const q = this.q.trim();
      if (!q) return;
      this.searching = true; this.webFacts = []; this.searched = true;
      try{
        const url = 'https://en.wikipedia.org/w/api.php?action=query&format=json&origin=*'
          + '&generator=search&gsrsearch=' + encodeURIComponent(q + ' vegan animal agriculture') + '&gsrlimit=5'
          + '&prop=extracts|pageimages&exintro=1&explaintext=1&exsentences=3'
          + '&piprop=thumbnail&pithumbsize=500';
        const ctrl = new AbortController();
        const to = setTimeout(()=>ctrl.abort(), 7000);
        const r = await fetch(url, { signal: ctrl.signal });
        clearTimeout(to);
        const j = await r.json();
        const pages = j && j.query && j.query.pages ? Object.values(j.query.pages) : [];
        this.webFacts = pages.map((p)=>{
          return {
            id:'w'+p.pageid, cat:'Research', stat:'',
            text: (p.extract || '').trim() || p.title,
            source: 'Wikipedia · ' + p.title,
            thumb: p.thumbnail ? p.thumbnail.source : '',
            url: 'https://en.wikipedia.org/wiki/' + encodeURIComponent(p.title)
          };
        });
        if (!this.webFacts.length) this.toast('No research results found');
      } catch(e){
        this.toast('Research index unreachable');
      }
      this.searching = false;
    },
    addFact(f){
      this.design.headline = f.text;
      this.design.stat = f.stat || '';
      this.design.statLabel = f.cat ? f.cat.toUpperCase() : '';
      this.design.source = f.source + (f.url ? '' : ' · review source');
      this.design.image = ''; this.resetImagePosition(); this.design.credit = ''; this.design.body = ''; this.design.sourceUrl = f.url || ''; this.design.review = true;
      this.activeProject.updatedAt = Date.now();
      this.toast('Added to your canvas');
    },
    surprise(){
      const f = FACTS[Math.floor(Math.random()*FACTS.length)];
      this.addFact(f);
    },

    /* -------- image search (multiple APIs) -------- */
    openImages(q){
      this.imgOpen = true;
      if (q) this.imgQ = q;
      this.fetchImages(this.imgQ || 'factory farm');
    },
    async fetchImages(q){
      this.imgLoading = true; this.images = [];
      const query = (q || 'factory farm').trim();

      const openverse = (async ()=>{
        try{
          const ctrl = new AbortController();
          const to = setTimeout(()=>ctrl.abort(), 6000);
          const r = await fetch('https://api.openverse.org/v1/images/?q=' + encodeURIComponent(query) + '&page_size=12', { signal: ctrl.signal });
          clearTimeout(to);
          const j = await r.json();
          return (j.results || []).map(i=>({
            url: i.url, thumb: i.thumbnail || i.url,
            title: i.title || query,
            creator: i.creator || 'Unknown',
            license: (i.license || '').toUpperCase(), licenseUrl:i.license_url, page:i.foreign_landing_url,
            source: 'Openverse'
          }));
        } catch(e){ return []; }
      })();

      const wikimedia = (async ()=>{
        try{
          const ctrl = new AbortController();
          const to = setTimeout(()=>ctrl.abort(), 6000);
          const url = 'https://commons.wikimedia.org/w/api.php?action=query&format=json&origin=*'
            + '&generator=search&gsrsearch=' + encodeURIComponent(query)
            + '&gsrnamespace=6&gsrlimit=12'
            + '&prop=imageinfo&iiprop=url|extmetadata&iiurlwidth=400';
          const r = await fetch(url, { signal: ctrl.signal });
          clearTimeout(to);
          const j = await r.json();
          const pages = j && j.query && j.query.pages ? Object.values(j.query.pages) : [];
          return pages
            .filter(p => p.imageinfo && p.imageinfo[0])
            .map(p => {
              const info = p.imageinfo[0];
              return {
                url: info.url,
                thumb: info.thumburl || info.url,
                title: (p.title || query).replace(/^File:/,''),
                creator: plain(info.extmetadata?.Artist?.value || ''),
                license: info.extmetadata?.LicenseShortName?.value || '', licenseUrl:info.extmetadata?.LicenseUrl?.value, page:info.descriptionurl,
                source: 'Wikimedia'
              };
            });
        } catch(e){ return []; }
      })();

      let results = [];
      try {
        const batches = await Promise.all([openverse, wikimedia]);
        results = batches[0].concat(batches[1]);
      } catch(e){
        results = [];
      }

      // dedupe by url
      const seen = new Set();
      results = results.filter(r => {
        if (!safeUrl(r.url) || !safeUrl(r.licenseUrl) || !safeUrl(r.page) || !r.creator || r.creator==='Unknown' || !/^(CC0|PDM|PUBLIC DOMAIN|CC BY(?:-SA)?(?: [0-9.]+)?|BY|BY-SA)$/i.test(r.license) || seen.has(r.url)) return false;
        seen.add(r.url); return true;
      });

      if (!results.length) this.toast('No licensed images found. Try another search or upload a photo.');
      this.images = results;
      this.imgLoading = false;
    },
    applyImage(img){
      this.design.image = img.url; this.resetImagePosition();
      this.design.credit = [img.title,img.creator,img.license,img.page,img.licenseUrl].join(' · ');
      this.activeProject.updatedAt = Date.now();
      this.imgOpen = false;
      this.toast('Image applied');
    },
    handleUpload(event){
      const file = event.target.files && event.target.files[0];
      event.target.value = '';
      if (!file) return;
      if (!file.type || !file.type.startsWith('image/')){ this.toast('Please choose an image file'); return; }
      this.toast('Processing image…');
      const reader = new FileReader();
      reader.onload = (e) => {
        const img = new Image();
        img.onload = () => {
          const maxDim = 1400;
          let w = img.width, h = img.height;
          if (w > maxDim || h > maxDim){
            const r = Math.min(maxDim/w, maxDim/h);
            w = Math.round(w*r); h = Math.round(h*r);
          }
          try{
            const c = document.createElement('canvas');
            c.width = w; c.height = h;
            const ctx = c.getContext('2d');
            ctx.drawImage(img, 0, 0, w, h);
            const dataUrl = c.toDataURL('image/jpeg', 0.82);
            this.design.image = dataUrl; this.resetImagePosition(); this.design.credit = 'User-provided image — confirm permission';
            this.activeProject.updatedAt = Date.now();
            if (this.imgOpen) this.imgOpen = false;
            this.toast('Image uploaded');
            this.persistAll();
          } catch(err){
            this.toast('Could not process that image');
          }
        };
        img.onerror = () => this.toast('Could not read that image');
        img.src = e.target.result;
      };
      reader.onerror = () => this.toast('Could not read that file');
      reader.readAsDataURL(file);
    },
    clearImage(){ this.design.image = ''; this.resetImagePosition(); this.design.credit = ''; this.activeProject.updatedAt = Date.now(); },


    /* -------- studio -------- */
    applyTemplate(t){
      this.design = {
        layout:t.layout, theme:t.theme, font:t.font, ratio:t.ratio,
        headline:t.headline, stat:t.stat, statLabel:t.statLabel,
        body:t.body, source:t.source + ' · review source', brand:this.design.brand, image:t.image, imageX:50, imageY:50, imageZoom:1
      };
      this.activeProject.updatedAt = Date.now();
      this.toast(t.name + ' template applied');
    },
    shuffle(){
      const t = THEMES[Math.floor(Math.random()*THEMES.length)];
      const l = LAYOUTS[Math.floor(Math.random()*LAYOUTS.length)];
      const f = FONTS[Math.floor(Math.random()*FONTS.length)];
      this.design.theme = t.id;
      this.design.layout = l.id;
      this.design.font = f.id;
      this.activeProject.updatedAt = Date.now();
      this.toast('Remixed: ' + t.name + ' · ' + l.name);
    },
    themeOf(id){ return THEMES.find(t=>t.id===id) || THEMES[0]; },

    /* -------- export PNG -------- */
    async exportPNG(){
      const d = this.design;
      if (!confirm('Confirm the claim, primary source and image permissions before publishing. Continue?')) return;
      const [W,H] = dims(d.ratio);
      this.toast('Rendering your graphic…');
      try{
        if (document.fonts && document.fonts.ready) await document.fonts.ready;
        const c = document.createElement('canvas');
        c.width = W; c.height = H;
        await this.renderArt(c);
        c.toBlob(blob=>{
          if (!blob){ this.toast('Export failed — image blocked CORS'); return; }
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = 'amplify-vegan-' + d.ratio.replace(':','x') + '-' + Date.now() + '.png';
          document.body.appendChild(a); a.click(); a.remove();
          setTimeout(()=>URL.revokeObjectURL(url), 4000);
          if(d.credit) download('amplify-image-credit.txt',d.credit,'text/plain');
          this.toast('Exported ' + W + '×' + H + ' PNG');
        }, 'image/png');
      } catch(err){
        this.toast('Export blocked by the image source');
      }
    },

    async renderArt(c){
      const d=this.design, t=this.theme(), W=c.width,H=c.height;
        const ctx = c.getContext('2d');

        const bg = ctx.createLinearGradient(0,0,W,H);
        bg.addColorStop(0, t.bg); bg.addColorStop(1, t.bg2);
        ctx.fillStyle = bg; ctx.fillRect(0,0,W,H);

        if (d.image && (d.layout==='hero' || d.layout==='split')){
          let img = null;
          try { img = await loadImage(d.image); } catch(e){ img = null; }
          if (!img) throw new Error('Image unavailable');
          if (img){
            const ih = d.layout==='hero' ? H : H*0.55;
            drawCover(ctx, img, 0, 0, W, ih, d);
            if (d.layout==='hero'){
              const og = ctx.createLinearGradient(0,0,0,H);
              og.addColorStop(0,'rgba(0,0,0,.35)');
              og.addColorStop(0.30,'rgba(0,0,0,.10)');
              og.addColorStop(0.62,'rgba(0,0,0,.72)');
              og.addColorStop(1,'rgba(0,0,0,.94)');
              ctx.fillStyle = og; ctx.fillRect(0,0,W,H);
            } else {
              const og = ctx.createLinearGradient(0, ih*0.55, 0, ih);
              og.addColorStop(0,'rgba(0,0,0,0)');
              og.addColorStop(1,'rgba(0,0,0,.45)');
              ctx.fillStyle = og; ctx.fillRect(0,0,W,ih);
            }
          }
        }

        this.drawText(ctx, W, H, t);

        if (d.brand){
          ctx.font = `600 ${W*0.023}px ${this.fontBody()}`;
          ctx.fillStyle = this.fg().muted;
          ctx.textAlign = 'right'; ctx.textBaseline = 'top';
          ctx.fillText(d.brand, W*0.93, H*0.06);
        }

    },
    async refreshArt(){
      const d=this.design; Object.keys(d).forEach(k=>d[k]);
      const seq=++renderSequence;
      const c=document.createElement('canvas'); [c.width,c.height]=dims(d.ratio);
      try{if(document.fonts) await document.fonts.ready; await this.renderArt(c); if(seq!==renderSequence)return; const out=document.getElementById('artCanvas'); if(out){out.width=c.width;out.height=c.height;out.getContext('2d').drawImage(c,0,0);} this.renderError='';}catch(e){if(seq===renderSequence){this.renderError='Image unavailable for export. Choose another image or upload it.';}}
    },
    renderError:'', _renderSeq:0,
    drawText(ctx, W, H, t){
      const d = this.design;
      const L = d.layout;
      const isStat = L==='stat';
      const isMinimal = L==='minimal';
      const pad = W * ((isStat || isMinimal) ? 0.09 : 0.07);
      const maxW = W - pad*2;
      const fg = this.fg();
      const fD = this.fontDisplay();
      const fB = this.fontBody();
      const center = isStat;

      const headPx = this.headSize()/100*W;
      const statPx = this.statSize()/100*W;
      const labelPx = 0.026*W;
      const bodyPx = 0.031*W;
      const srcPx = 0.022*W;

      const blocks = [];

      if (d.stat){
        ctx.font = `800 ${statPx}px ${fD}`;
        const lines = wrapLines(ctx, d.stat, maxW);
        blocks.push({ lines, size:statPx, lh:0.95, color:fg.accent, font:`800 ${statPx}px ${fD}`, mt:0 });
      }
      if (d.statLabel){
        const f = `600 ${labelPx}px ${fB}`;
        ctx.font = f;
        blocks.push({ lines:wrapLines(ctx,d.statLabel.toUpperCase(),maxW*.8), size:labelPx, lh:1.4, color:fg.body, font:f, mt:W*0.016, tracking:labelPx*0.22 });
      }
      if (d.headline){
        let hs = headPx;
        let font = `800 ${hs}px ${fD}`;
        ctx.font = font;
        let lines = wrapLines(ctx, d.headline, maxW);
        let guard = 0;
        while (lines.length > 4 && hs > W*0.03 && guard++ < 24){
          hs *= 0.92; font = `800 ${hs}px ${fD}`; ctx.font = font;
          lines = wrapLines(ctx, d.headline, maxW);
        }
        
        blocks.push({ lines, size:hs, lh:1.1, color:fg.head, font, mt:W*0.03 });
      }
      if (d.body){
        const f = `400 ${bodyPx}px ${fB}`;
        ctx.font = f;
        let lines = wrapLines(ctx, d.body, maxW);
        
        blocks.push({ lines, size:bodyPx, lh:1.45, color:fg.body, font:f, mt:W*0.024 });
      }
      if (d.source){
        const f = `600 ${srcPx}px ${fB}`;
        ctx.font = f;
        blocks.push({ lines:wrapLines(ctx,d.source.toUpperCase(),maxW*.82), size:srcPx, lh:1.4, color:fg.muted, font:f, mt:W*0.034, tracking:srcPx*0.18 });
      }

      const barH = W*0.009, barGap = W*0.032, barW = W*0.14;
      let total = barH + barGap;
      blocks.forEach(b=>{ total += b.mt + b.lines.length * b.size * b.lh; });

      const limit=H-pad*2; if(total>limit){const scale=limit/total; blocks.forEach(b=>{b.size*=scale;b.mt*=scale;b.font=b.font.replace(/([\d.]+)px/,(_,n)=>(Number(n)*scale)+'px');if(b.tracking)b.tracking*=scale;}); total=barH+barGap+blocks.reduce((n,b)=>n+b.mt+b.lines.length*b.size*b.lh,0);}
      let y = (L==='hero' || L==='split') ? H - pad - total : (H - total)/2;
      y = Math.max(y, pad*0.35);

      ctx.fillStyle = fg.accent;
      ctx.beginPath();
      const bx = center ? (W - barW)/2 : pad;
      if (ctx.roundRect) ctx.roundRect(bx, y, barW, barH, barH/2);
      else ctx.rect(bx, y, barW, barH);
      ctx.fill();
      y += barH + barGap;

      ctx.textBaseline = 'top';
      blocks.forEach(b=>{
        y += b.mt;
        ctx.font = b.font;
        ctx.fillStyle = b.color;
        const x = center ? W/2 : pad;
        b.lines.forEach(line=>{
          if (b.tracking) drawTracked(ctx, line, x, y, b.tracking, center);
          else { ctx.textAlign = center ? 'center' : 'left'; ctx.fillText(line, x, y); }
          y += b.size * b.lh;
        });
      });
    }
  }
}

// Expose the Alpine component factory to the HTML entry point.
window.amplify = amplify;

})();
