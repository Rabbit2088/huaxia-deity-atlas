'use strict';
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const escapeHTML = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const bookmark = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M6 4h12v17l-6-4-6 4z"/></svg>';
const godById = new Map(GODS.map(g => [g.id, g]));
// Catalog categories describe religious affiliation and origin separately. A deity can belong to a religion and retain a native/folk origin listing.
const NATURAL_ORIGIN_TAGS = new Set(['上古神话','自然神','地方信仰','历史人物神化','少数民族信仰','生活行业神','冥司神灵']);
const NATURAL_FORMATION_CROSS_LIST_IDS = new Set(['xiwangmu','guanyu','wuyue','mountain','hebo','watergod','fengbo','yushi','donghailong','nanhailong','xihailong','beihailong','localgod','bixia','leigong','dianmu','yanluo','shidian','pan_guan','heiwuchang','baiwuchang','niutou','mamian','mengpo','mazu','zhenwu','nezha','erlang','zhaogongming','tudi','chenghuang','zaojun','longwang','lvdongbin','dongyue']);
const hasCategory = (g, category) => {
 if(category==='道教') return g.system==='道教神系'||g.tags?.includes('道教神系');
 if(category==='佛教') return g.system==='佛教人物'||g.tags?.includes('佛教人物');
 if(category==='民间与本土源流') return (g.system!=='道教神系'&&g.system!=='佛教人物')||g.tags?.some(t=>NATURAL_ORIGIN_TAGS.has(t))||NATURAL_FORMATION_CROSS_LIST_IDS.has(g.id);
 return false;
};
let saved = new Set();
try { const stored = JSON.parse(localStorage.getItem('shenpu-favorites') || '[]'); if (Array.isArray(stored)) saved = new Set(stored.filter(id => godById.has(id))); } catch (_) {}
const state = {system:'全部神明',domain:'',search:'',limit:12,favorites:false,relation:'dao',mapMode:'categories',focus:'yuanshi',god:null,detailTab:'origin',page:'relations'};
const CONNECTIONS = {
 dao:{default:'yuanshi',edges:[['yuanshi','lingbao','同列三清'],['yuanshi','laojun','同列三清'],['lingbao','laojun','同列三清'],['yuhuang','yuanshi','尊奉层次有别','theme'],['yuhuang','lingbao','尊奉层次有别','theme'],['yuhuang','laojun','尊奉层次有别','theme'],['xiwangmu','doumu','重要女神，身份不同','theme'],['doumu','zhenwu','星辰信仰主题相关','theme'],['lvdongbin','laojun','修道文化主题相关','theme']]},
 ancient:{default:'nuwa',edges:[['nuwa','fuxi','始祖神配对 · 版本有别'],['nuwa','pangu','不同创世叙事 · 非亲属','theme'],['xiwangmu','change','不死药传说相关']]},
 buddhist:{default:'shijia',edges:[['shijia','wenshu','常见造像中的胁侍'],['shijia','puxian','常见造像中的胁侍'],['shijia','mile','未来佛叙事相关'],['shijia','dipankara','过去世授记叙事'],['guanyin','wenshu','同列汉地四大菩萨'],['guanyin','puxian','同列汉地四大菩萨'],['guanyin','dizang','同列汉地四大菩萨'],['wenshu','puxian','同列汉地四大菩萨'],['wenshu','dizang','同列汉地四大菩萨'],['puxian','dizang','同列汉地四大菩萨'],['amitabha','guanyin','净土三圣'],['amitabha','dashizhi','净土三圣'],['yaoshi','yaksha_gongpilu','《药师经》同会护法'],['yaoshi','yaksha_fazheluo','《药师经》同会护法'],['yaoshi','yaksha_miqiluo','《药师经》同会护法'],['yaoshi','yaksha_antiluo','《药师经》同会护法'],['yaoshi','yaksha_eniluo','《药师经》同会护法'],['yaoshi','yaksha_shandiluo','《药师经》同会护法'],['yaoshi','yaksha_yindiluo','《药师经》同会护法'],['yaoshi','yaksha_boyiluo','《药师经》同会护法'],['yaoshi','yaksha_mohuluo','《药师经》同会护法'],['yaoshi','yaksha_zhendaluo','《药师经》同会护法'],['yaoshi','yaksha_zhaoduluo','《药师经》同会护法'],['yaoshi','yaksha_pijieluo','《药师经》同会护法'],['shijia','arhat_pindola','《法住记》十六罗汉护持正法'],['shijia','arhat_kanakavatsa','《法住记》十六罗汉护持正法'],['shijia','arhat_kanakabharadvaja','《法住记》十六罗汉护持正法'],['shijia','arhat_subinda','《法住记》十六罗汉护持正法'],['shijia','arhat_nakula','《法住记》十六罗汉护持正法'],['shijia','arhat_bhadra','《法住记》十六罗汉护持正法'],['shijia','arhat_karika','《法住记》十六罗汉护持正法'],['shijia','arhat_vajraputra','《法住记》十六罗汉护持正法'],['shijia','arhat_jivaka','《法住记》十六罗汉护持正法'],['shijia','arhat_pantha','《法住记》十六罗汉护持正法'],['shijia','arhat_rahula','《法住记》十六罗汉护持正法'],['shijia','arhat_nagasena','《法住记》十六罗汉护持正法'],['shijia','arhat_angaja','《法住记》十六罗汉护持正法'],['shijia','arhat_vanavasa','《法住记》十六罗汉护持正法'],['shijia','arhat_ajita','《法住记》十六罗汉护持正法'],['shijia','arhat_cudapanthaka','《法住记》十六罗汉护持正法']]},
 folk:{default:'guanyu',edges:[['tudi','chenghuang','地方守护 · 神职不同','theme'],['tudi','zaojun','乡土与家宅主题','theme'],['guanyu','zhaogongming','均有武财神身份 · 来源不同','theme'],['mazu','longwang','海洋主题 · 来源不同','theme'],['yuelao','nuwa','婚姻主题 · 传统不同','theme'],['guanyu','garan','部分汉地寺院奉关羽为伽蓝护法'],['dongyue','bixia','同属泰山信仰 · 关系随时代演变','theme']]},
};
let toastTimer
function portraitStyle(g) {return `background-position:${(g.tile % 4) * 100 / 3}% ${Math.floor(g.tile / 4) * 100 / 3}%`;}
function portraitHTML(g, className = '') {if(g.portraitImage)return `<div class="portrait portrait-custom ${className}" style="background-image:url('${escapeHTML(g.portraitImage)}');background-position:${escapeHTML(g.portraitPosition||'center')};background-size:${g.portraitFit==='contain'?'contain':'cover'};background-repeat:no-repeat;background-color:#e9e6dc" role="img" aria-label="${escapeHTML(g.name)}的图像"></div>`;if(g.portraitPending)return `<div class="portrait portrait-pending ${className}" role="img" aria-label="${escapeHTML(g.name)}画像待补"><span>${escapeHTML(g.name.slice(0,1))}</span><small>画像待补</small></div>`;return `<div class="portrait atlas-${g.atlas} ${className}" style="${portraitStyle(g)}" role="img" aria-label="${escapeHTML(g.name)}的当代想象插画"></div>`;}
function sourceHTML(keys, className='') {return [...new Set(keys)].filter(k=>SOURCE[k]).map(k=>`<a class="${className}" href="${escapeHTML(SOURCE[k].url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(SOURCE[k].title)} <span class="sr-only">（新窗口打开）</span></a>`).join('');}
function toast(message) {$('#toast').textContent=message;$('#toast').classList.add('visible');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').classList.remove('visible'),2400);}
function updateFavoriteCount() {$('#favorite-count').textContent=saved.size;$('#favorites-nav').classList.toggle('active',state.favorites);}
function toggleFavorite(id) {
  if(saved.has(id)){saved.delete(id);toast('已移出收藏');}else{saved.add(id);toast('已收藏，留待下次细读');}
  try{localStorage.setItem('shenpu-favorites',JSON.stringify([...saved]));}catch(_){toast('收藏已记录在本次浏览中');}
  updateFavoriteCount();
  $$('[data-save]').forEach(b=>{if(b.dataset.save===id){const isSaved=saved.has(id);b.classList.toggle('saved',isSaved);b.setAttribute('aria-pressed',isSaved);b.setAttribute('aria-label',`${isSaved?'取消收藏':'收藏'}${godById.get(id).name}`);}});
  if(state.god===id)updateDetailFavorite();
  if(state.favorites)renderCatalog();
}
function renderSystemTabs(){
 $('#system-tabs').innerHTML=SYSTEMS.map(system=>{const count=system==='全部神明'?GODS.length:GODS.filter(g=>hasCategory(g,system)).length;return `<button data-system="${system}" class="${state.system===system?'active':''}" aria-pressed="${state.system===system}">${system}<span>${count}</span></button>`;}).join('');
}
function filteredGods(){const q=state.search.trim().toLocaleLowerCase();return GODS.filter(g=>(state.system==='全部神明'||hasCategory(g,state.system))&&(!state.domain||g.domains.includes(state.domain))&&(!state.favorites||saved.has(g.id))&&(!q||[g.name,g.alias,g.title,g.lead,g.origin,...g.domains,...g.symbols,...g.tags].join(' ').toLocaleLowerCase().includes(q)));}
function renderCatalog(){
 const matches=filteredGods(), visible=matches.slice(0,state.limit);
 $('#god-grid').innerHTML=visible.map(g=>`<article class="god-card"><button class="card-open" data-open="${g.id}" aria-label="查看${g.name}的来历、神职与故事"><div class="card-art">${portraitHTML(g)}<span class="card-system">${g.system}</span><span class="card-chars" aria-hidden="true">${g.domains[0]}</span></div><div class="card-info"><div class="card-title-line"><h3>${g.name}</h3></div><p class="card-alias">${g.alias}</p><p class="card-lead">${g.lead}</p><div class="card-tags">${g.domains.slice(0,2).map(d=>`<span>${d}</span>`).join('')}</div></div></button><button class="card-favorite ${saved.has(g.id)?'saved':''}" data-save="${g.id}" aria-label="${saved.has(g.id)?'取消收藏':'收藏'}${g.name}" aria-pressed="${saved.has(g.id)}">${bookmark}</button></article>`).join('');
 $('#result-count').textContent=`已呈现 ${visible.length} / ${matches.length} 位`;
 const heroCount=$('#hero-count');if(heroCount)heroCount.textContent=`${GODS.length} 条神谱人物与尊格记录`;
 $('#empty-state').hidden=matches.length>0;
 $('#load-more').hidden=state.limit>=matches.length;
 $('#remaining-count').textContent=`余 ${Math.max(0,matches.length-visible.length)} 位`;
 $('#collection-title').innerHTML=`${state.favorites?'我的人物收藏':'人物索引'}<span class="heading-seal" aria-hidden="true">${state.favorites?'珍藏':'查阅'}</span>`;
 $('#active-filter-note').hidden=!state.favorites;
 $('#active-filter-note').innerHTML=`<span>正在查看本机收藏 · 共 ${saved.size} 位</span><button id="leave-favorites">返回全部图鉴</button>`;
 $('#collection-end').textContent=state.favorites?'收藏保存在当前浏览器中。':state.system==='民间与本土源流'?'本目录按源流收录上古神话、自然崇拜、历史人物神化及地方与民间信仰。后来被道教或佛教吸收的神明仍保留在这里，并在所属教派目录中交叉显示；具体源流以卡片说明为准。':state.system==='全部神明'?'画像为当代艺术演绎，人物信息按文献与传统分别整理。':'人物可跨越多种传统；筛选会包含相关人物，同一人物只显示一次。';
 $$('#system-tabs button').forEach(b=>{b.classList.toggle('active',b.dataset.system===state.system);b.setAttribute('aria-pressed',b.dataset.system===state.system);});
 $$('.domain-filters button').forEach(b=>{b.classList.toggle('active',b.dataset.domain===state.domain);b.setAttribute('aria-pressed',b.dataset.domain===state.domain);});
 updateFavoriteCount();
}
function resetFilters(){Object.assign(state,{system:'全部神明',domain:'',search:'',limit:12,favorites:false});$('#search').value='';renderCatalog();}
function showPage(page){
 if(!['catalog','relations','sources','stories'].includes(page))page='catalog';
 state.page=page;
 $$('.page').forEach(p=>{p.hidden=p.id!==page+'-page';p.classList.toggle('active',!p.hidden);});
 $$('.primary-nav a').forEach(a=>{a.classList.toggle('active',a.dataset.page===page);if(a.dataset.page===page)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});
 document.title=(page==='catalog'?'人物索引 · 华夏神祇图志':page==='relations'?'神祇关系图谱 · 华夏神祇图志':page==='stories'?'传说与版本 · 华夏神祇图志':'史料出处 · 华夏神祇图志');
}
function renderRelations(){
 const data=RELATIONS[state.relation];
 const connections=CONNECTIONS[state.relation]||null;
 const connectedIds=connections?[...new Set(connections.edges.flatMap(e=>e.slice(0,2)))]:[];
 if(!connectedIds.includes(state.focus))state.focus=connections?connections.default:(data.groups.flatMap(g=>g.ids).find(id=>godById.has(id))||GODS[0].id);
 $('#focus-person').innerHTML=connectedIds.map(id=>`<option value="${id}" ${state.focus===id?'selected':''}>${godById.get(id).name}</option>`).join('');
 $('.focus-control').hidden=state.mapMode!=='connections'||!connections;
 $$('[data-map-mode]').forEach(b=>{b.classList.toggle('active',b.dataset.mapMode===state.mapMode);b.setAttribute('aria-pressed',b.dataset.mapMode===state.mapMode);});
 $('#relation-tabs').innerHTML=Object.entries(RELATIONS).map(([key,v])=>`<button data-relation="${key}" class="${key===state.relation?'active':''}" aria-pressed="${key===state.relation}">${v.name}</button>`).join('');
 $('[data-map-mode="categories"]').textContent=state.relation==='folk'?'源流分组':'体系结构';
 $('[data-map-mode="connections"]').textContent=state.relation==='folk'?'跨体系关系':'人物关系';
 $('#map-canvas').innerHTML=`<div class="map-root"><h2>${data.name}</h2><p>${data.subtitle}</p></div><div class="map-groups">${data.groups.map(group=>`<section class="map-group ${state.relation==='dao'?'daoist-tier':''}"><div class="map-group-heading"><h3>${group.name}</h3><p>${group.detail}</p></div><div class="map-nodes">${group.ids.map(id=>{const g=godById.get(id);return `<button class="map-person" data-open="${id}" aria-label="打开${g.name}的图鉴卡片">${portraitHTML(g)}<span><strong>${g.name}</strong><small>${g.domains[0]}</small></span></button>`;}).join('')}</div>${group.names?.length?`<ul class="map-members">${group.names.map(name=>`<li>${escapeHTML(name)}</li>`).join('')}</ul>`:''}</section>`).join('')}</div>`;
 $('#map-guide-title').textContent=data.subtitle;$('#map-description').textContent=data.description;$('#map-sources').innerHTML=sourceHTML(data.source);
 if(state.mapMode==='connections'){if(connections)renderConnections(connections);else $('#map-canvas').innerHTML=`<div class="graph-topline no-relations"><h2>${data.name} · 人物关系待补</h2><p>目前可确认的是体系归属或源流分组，尚无足够依据展示具体人物关系。相关关系经来源核实后再加入图谱。</p><button class="button outline" data-map-mode="categories">查看体系结构</button></div>`;}
}
function makeCategoryConnections(data){const groups=data.groups.map(g=>({...g,ids:g.ids.filter(id=>godById.has(id))})).filter(g=>g.ids.length);const first=groups[0]?.ids[0]||GODS[0].id;return {default:first,edges:groups.flatMap(group=>group.ids.filter(id=>id!==first).map(id=>[first,id,`同属「${group.name}」分类`,'theme']))};}
function renderConnections(data){
 const center=godById.get(state.focus),edges=data.edges.filter(e=>e[0]===state.focus||e[1]===state.focus);
 const count=edges.length,rows=Math.ceil(count/2),height=Math.max(350,rows*155+70),mid=height/2;
 const position=i=>({x:i%2?575:75,y:count===1?mid:rows===1?mid:85+Math.floor(i/2)*(height-170)/(rows-1)});
 function node(g,x,y,isCenter=false){const w=isCenter?112:90,h=isCenter?165:137,pw=isCenter?100:78,ph=isCenter?125:98,col=g.tile%4,row=Math.floor(g.tile/4);const align=g.portraitPosition?.startsWith('left')?'xMinYMid':g.portraitPosition?.startsWith('right')?'xMaxYMid':'xMidYMid';const sizing=g.portraitFit==='contain'?'meet':'slice';const art=g.portraitPending?`<rect class="graph-placeholder" x="6" y="6" width="${pw}" height="${ph}" rx="2"/><text class="graph-placeholder-char" x="${w/2}" y="${6+ph/2}" text-anchor="middle">${escapeHTML(g.name.slice(0,1))}</text>`:g.portraitImage?`<image x="6" y="6" href="${escapeHTML(g.portraitImage)}" width="${pw}" height="${ph}" preserveAspectRatio="${align} ${sizing}"/>`:`<svg x="6" y="6" width="${pw}" height="${ph}" viewBox="${col*100} ${row*125} 100 125" preserveAspectRatio="xMidYMid slice"><image href="assets/portraits-${g.atlas}.webp" width="400" height="500"/></svg>`;return `<g class="graph-node ${isCenter?'graph-center':''}" role="button" tabindex="0" data-open="${g.id}" aria-label="查看${escapeHTML(g.name)}的档案" transform="translate(${x-w/2} ${y-h/2})"><title>${escapeHTML(g.name)}，点击打开人物档案</title><rect width="${w}" height="${h}" rx="3"/>${art}<text x="${w/2}" y="${h-13}" text-anchor="middle">${escapeHTML(g.name)}</text></g>`;}
 const lines=edges.map((e,i)=>{const p=position(i),left=p.x<325,fromX=left?269:381,toX=left?p.x+45:p.x-45,labelX=(fromX+toX)/2,labelY=(mid+p.y)/2;return `<g><path class="graph-edge ${e[3]?'theme-edge':''}" d="M${fromX},${mid} C${(fromX+toX)/2},${mid} ${(fromX+toX)/2},${p.y} ${toX},${p.y}"/><rect x="${labelX-78}" y="${labelY-13}" width="156" height="26" fill="#ecefe4"/><text class="edge-label" x="${labelX}" y="${labelY+4}" text-anchor="middle">${e[2]}</text></g>`;}).join('');
 const nodes=edges.map((e,i)=>{const other=godById.get(e[0]===state.focus?e[1]:e[0]),p=position(i);return node(other,p.x,p.y);}).join('');
 $('#map-canvas').innerHTML=`<div class="graph-topline"><h2>${center.name}<span>的关系</span></h2><p>${RELATIONS[state.relation].name} · 逐条注明关系含义</p></div><div class="graph-scroll"><svg class="focus-graph" viewBox="0 0 650 ${height}" role="group" aria-label="以${center.name}为中心的人物关系图">${lines}${node(center,325,mid,true)}${nodes}</svg></div><p class="graph-scroll-hint">可横向滑动查看图谱；下方同时列出文字关系。</p><div class="graph-text-index">${edges.map(e=>{const id=e[0]===state.focus?e[1]:e[0];return `<button data-graph-focus="${id}" aria-label="以${godById.get(id).name}为中心重新探索"><strong>${godById.get(id).name}</strong><span>${e[2]}</span><small>以此人为中心</small></button>`;}).join('')}</div>`;
}
function renderSources(){
 const cards=[
  {type:'上古神话 · 汉代典籍',name:'《淮南子》',text:'补天与奔月等故事的重要文献线索。正文、注释与后世转述应分别辨读。',source:'huainan'},
  {type:'自然想象 · 神话地理',name:'《山海经》',text:'昆仑、西王母、山川与异兽的古老世界。其形象与后世仙传可能大不相同。',source:'shanhai'},
  {type:'明代小说 · 取经故事',name:'《西游记》',text:'孙悟空、天庭与取经群像。在同一部文本里理解称号、人物经历和彼此关系。',source:'xiyou'},
  {type:'明代小说 · 封神叙事',name:'《封神演义》',text:'以助周伐商与封神构建文学神系。它影响深远，也有自己的叙事边界。',source:'fengshen'},
  {type:'宗教传统 · 道教知识',name:'中国道教协会',text:'从三清、玉皇到星辰尊神，以宗教传统本身的介绍认识不同神格。',source:'sanqing'},
  {type:'道教信仰 · 三官职司',name:'中国道教协会：三官',text:'介绍天官、地官、水官的信仰源流与职司变化，用于说明三官不宜被简化成一条官僚隶属线。',source:'sanGuan'},
  {type:'道教协会资料 · 神仙分类',name:'武当山道教协会',text:'将三清、四御、天界职司、地祇、地府神灵、祖师与仙真分开理解；网站据此只为三清与常见四御标明明确层级，其余按神职和谱系分类。',source:'wudangHierarchy'},
  {type:'造像研究 · 博物馆',name:'故宫博物院',text:'结合实物造像、法器和图像特征，认识佛教人物与关帝信仰。',source:'buddhism'},
  {type:'活态文化 · 地方信俗',name:'中国非物质文化遗产网',text:'妈祖信俗及其社区传承，让神话人物与真实的地域文化相互参照。',source:'mazu'},
  {type:'民俗汇考 · 清代文献',name:'《通俗编》',text:'从古人的词语与材料汇考，追溯城隍、灶君等日常信仰的不同说法。',source:'folk'},
  {type:'文化演变 · 专题研究',name:'成都博物馆',text:'以赵公明为例，看一个神灵形象如何在时间中变化，逐渐成为财神。',source:'zhao'},
  {type:'神谱结构 · 学术研究',name:'道教神谱层级研究',text:'作为历史神谱的补充研究入口；神位排列须与道教协会资料及具体经籍、科仪交叉核对。',source:'hierarchy'},
  {type:'地方信仰 · 区域研究',name:'温州地方神祇研究',text:'了解本地神祇、外来神祇和地域传播如何共同形成地方信仰。',source:'regional'},
  {type:'地方信仰 · 福建',name:'临水夫人陈靖姑',text:'从福建、闽台资料了解临水夫人信仰的地域传播与称谓。',source:'chenJinggu'},
  {type:'地方信仰 · 粤东客家',name:'三山国王信仰',text:'粤东潮汕、客家地区的重要地方神祇与信仰传播资料。',source:'sanshan'},
  {type:'佛教经典 · 药师法门',name:'《药师琉璃光如来本愿功德经》',text:'药师如来本愿与十二药叉大将名录；页面按经文群体身份建档，不将后起生肖配属说成经文原文。',source:'sutraMedicine'},
  {type:'佛教经典 · 净土信仰',name:'《佛说阿弥陀经》',text:'阿弥陀佛与六方诸佛的经典依据，净土三圣造像和相关信仰按汉地传统另作说明。',source:'sutraAmitabha'},
  {type:'汉传佛教 · 礼忏名录',name:'三十五佛礼忏',text:'收录汉地礼忏仪轨中的具名佛序列；名录有版本异文，也不等于佛教诸佛的总数。',source:'buddhas35'},
  {type:'佛教经典 · 法华信仰',name:'《妙法莲华经》',text:'观世音普门品、药王、妙音、常不轻等尊格的经典入口；经中应化与后世图谱分类分别辨认。',source:'sutraLotus'},
  {type:'佛教经典 · 十六罗汉',name:'《法住记》',text:'玄奘译本列十六大阿罗汉及其眷属、住处；十八罗汉和五百罗汉名录属于后世不同版本。',source:'sutraDharmasthiti'},
  {type:'汉地寺院 · 五百罗汉名录',name:'苏州西园戒幢律寺',text:'公开五百罗汉目录，页面标明参照西园寺2004年版、2009年再印。网站按这一个汉地寺院版本采录尊号，不把寺院名录说成经藏唯一名单。',source:'xiyuan500'},
  {type:'佛教寺院 · 供天名录',name:'二十四诸天（湛山精舍版本）',text:'展示一套可追溯的寺院供天名单。不同寺院名单、次序和汉地吸收的本土神祇存在差异。',source:'devasTwentyFour'},
  {type:'佛教历史 · 汉地伽蓝信仰',name:'关公与伽蓝殿',text:'关羽作为历史人物经民间神化后，被部分汉地寺院奉为伽蓝护法；伽蓝神本身是护法类别。',source:'guandiGaran'}
 ];
 $('#source-grid').innerHTML=cards.map(c=>`<a class="source-card" href="${escapeHTML(SOURCE[c.source].url)}" target="_blank" rel="noopener noreferrer"><span class="source-type">${c.type}</span><h3>${c.name}</h3><p>${c.text}</p><span>阅读文献与介绍 <span class="sr-only">（新窗口打开）</span></span></a>`).join('');
}
const dialog=$('#god-dialog');
function openGod(id){
 const g=godById.get(id);if(!g)return;
 state.god=id;state.detailTab='origin';
 const detailPortrait=$('#detail-portrait');detailPortrait.className=`portrait ${g.portraitImage?'portrait-custom':g.portraitPending?'portrait-pending':`atlas-${g.atlas}`}`;detailPortrait.style.cssText=g.portraitImage?`background-image:url('${escapeHTML(g.portraitImage)}');background-position:${escapeHTML(g.portraitPosition||'center')};background-size:${g.portraitFit==='contain'?'contain':'cover'};background-repeat:no-repeat;background-color:#e9e6dc`:g.portraitPending?'':portraitStyle(g);detailPortrait.setAttribute('aria-label',g.portraitPending?`${g.name}画像待补`:`${g.name}的图像`);detailPortrait.innerHTML=g.portraitPending?`<span>${escapeHTML(g.name.slice(0,1))}</span><small>画像待补</small>`:'';
 const captionText=$('#detail-art-caption-text'),creditLink=$('#detail-art-credit');captionText.textContent=g.portraitCredit?'公开馆藏 / 造像照片 · 见图源许可':'当代想象插画 · 非历史文物';creditLink.hidden=!g.portraitCredit;if(g.portraitCredit){creditLink.href=g.portraitCredit.url;creditLink.textContent=g.portraitCredit.label;}
 $('#detail-name').textContent=g.name;$('#detail-alias').textContent=g.alias;$('#detail-system').textContent=g.system;$('#detail-period').textContent=g.period;$('#detail-lead').textContent=g.lead;
 $('#detail-facts').innerHTML=`<dl><dt>身份 / 称号</dt><dd>${escapeHTML(g.title)}</dd></dl><dl><dt>来源与形成</dt><dd>${escapeHTML(describeOrigin(g))}</dd></dl><dl><dt>神职与作用</dt><dd>${escapeHTML(g.duty||g.role||'现有资料未说明个人职掌。')}</dd></dl><dl><dt>${escapeHTML(g.story[0])}</dt><dd>${escapeHTML(g.story[1])}</dd></dl>`;
 renderDetailTab();updateDetailFavorite();
 if(!dialog.open){dialog.showModal();document.body.style.overflow='hidden';}
 dialog.scrollTop=0;
}
function describeOrigin(g){
 const xiYuanIndex=XIYUAN_ROHAN_NAMES.indexOf(g.name);
 if(xiYuanIndex>=0)return `${g.name}列在苏州西园戒幢律寺公开的五百罗汉目录中。本档案按该目录所录顺序列为第${xiYuanIndex+1}位。西园寺页面说明目录依据2004年初版、2009年再印本录入。这能说明此名在该寺院版本中的位置，不能证明它是跨寺院通行的唯一名单。现有目录未提供此尊者的独立生平，本档案不据名号补写个人经历。`;
 if(g.origin==='此佛名见汉传大乘礼忏所持三十五佛名录；具体译名依所用礼忏文本。'){const roster=GODS.filter(person=>person.origin===g.origin),position=roster.findIndex(person=>person.id===g.id)+1;return `${g.name}列入汉传佛教三十五佛礼忏名录，是礼敬与忏悔仪轨中的具名对象。本档案按所采录名录列为第${position}位。汉译礼忏文称其名号及忏悔法出自优波离所问经传统，现存仪轨在译名和次序上有异。本条可确认名录身份；所据名录没有提供该佛的独立传记，因此不补写个人事迹。`;}
 if(g.origin==='名号与序次依据中国道教协会所载《三十六天将》名录；该页面列出一套三十六将名单。')return `${g.name}列在中国道教协会所载的一套三十六天将名录中。此名录用于记录道教护法神将群的成员与序次；不同神将名录存在版本差异。当前资料没有为${g.name}单列可核实的历史生平，本条只说明其名录身份，不把名号解释成个人传记。`;
 if(g.origin.startsWith('名号与地支、生肖对应据《太上洞玄灵宝天尊说罗天大醮上品妙经》十二元辰段。'))return `${g.name}是十二元辰名录中的一位，名号与地支、生肖的对应按《太上洞玄灵宝天尊说罗天大醮上品妙经》所录。这个条目的来历是道教斋醮神谱中的星辰与岁时配属传统；该经记录配属关系，没有提供可考的个人生平。`;
 if(g.origin.startsWith('名号与殿次据中国道教协会“十殿阎王”资料及底稿选定的十王序列。'))return `${g.name}属于十殿阎王信仰中的审判神名号。十王系统以殿次组织冥府审判，名号、殿序和故事在不同传统中有差异；本条采用所列资料中的一套次序。该名录说明的是神格与职司传统，不能据此认定为历史人物。`;
 if(g.origin.startsWith('中国道教协会《六丁六甲》条目汇录了不同经本的神名'))return `${g.name}列在六丁六甲神将名录中，是道教斋醮与禳灾传统中的护法神将名号。道教协会所录资料汇集了不同经本的异名；本条采用其中一版，不能把异名合并成单一固定传记。`;
 if(g.origin.startsWith('中国道教协会“四值功曹”条目将其解释为'))return `${g.name}属于四值功曹名录，按年、月、日、时分掌值事。此类称谓表达科仪和神谱中的职司位置；现有条目所据资料没有提供个人历史生平。`;
 if(g.origin.startsWith('名号依据《上清灵宝大法》卷四十所列五方帝号'))return `${g.name}列在《上清灵宝大法》所载五方帝号中，对应${g.origin.slice(g.origin.lastIndexOf('本条对应')+4).replace(/[。；].*$/,'')}。五方名号按方位与宇宙秩序编列，属于道教神谱身份；所据名录没有提供个人生平。`;
 if(g.origin.startsWith('名号依据中国道教协会《五岳大帝》'))return `${g.name}是五岳山神体系中的一位，名号对应具体山岳。该神格来自山岳祭祀与道教神谱的结合；本条所据名录确认其名号和方位，不构成可考的个人生平。`;
 if(g.origin.startsWith('名号依据道教文化中心“四渎源王”'))return `${g.name}属于四渎水神名录，对应中国古代祀典中的一条大河。该名号体现河流祭祀进入道教神谱后的尊神称谓；本条依据所列版本记录河流对应关系。`;
 if(g.origin.startsWith('本条名号依据底稿所引中国道教协会《诸真宝诰》及全真道资料中的全真七子'))return `${g.name}列入全真道全真七子（北七真）名录。此称号记录其在全真道传承中的位置；个人经历应按各自传记与全真文献分别叙述，不能由名录本身推定。`;
 if(g.origin.startsWith('本条见于底稿所列三茅真君/茅山传承名录'))return `${g.name}列在茅山三茅真君传承名录中。此名录说明其与茅山宗教传统的关系；名录本身不足以核定个人生平，相关传说和历史记载须分开阅读。`;
 return g.origin||'来历资料待补。';
}
function renderDetailTab(){
 const g=godById.get(state.god);if(!g)return;
 $$('.detail-tabs button').forEach(b=>{const active=b.dataset.detailTab===state.detailTab;b.setAttribute('aria-selected',active);b.tabIndex=active?0:-1;});
 $('#detail-panel').setAttribute('aria-labelledby',`tab-${state.detailTab}`);
 const note=`<div class="version-note"><strong>版本小识</strong><p>${g.note}</p></div>`;
 const content={
  origin:`<h3>神格来源与形成</h3><p>${escapeHTML(describeOrigin(g))}</p><h3>历史与信仰脉络</h3><p>${escapeHTML(g.history||g.period||'历史线索待补')}</p><h3>${escapeHTML(g.story[0])}</h3><p>${escapeHTML(g.story[1])}</p>${note}<h3>依据资料</h3><div class="source-links">${sourceHTML(g.sources,'detail-source')}</div>`,
  role:`<h3>管什么 · 神职与职掌</h3><p>${escapeHTML(g.duty||g.role||'所据来源尚未说明个人职掌。')}</p><h3>神职说明</h3><p>${escapeHTML(g.role)}</p><h3>相关主题</h3><div class="card-tags">${g.domains.map(d=>`<span>${escapeHTML(d)}</span>`).join('')}</div><h3>所见传统标签</h3><p>${escapeHTML(g.tags.join(' · '))}</p>${note}`,
  relations:`<h3>由这位人物，继续探索</h3>${g.related.length?`<div class="related-list">${g.related.map(([id,label])=>{const other=godById.get(id);return other?`<button data-open="${id}" class="related-person">${portraitHTML(other)}<span><strong>${other.name}</strong><small>${label}</small></span></button>`:'';}).join('')}</div>`:`<p class="related-empty">现有档案尚未录入有来源支持的人物关系。这表示资料暂缺，不代表两者之间没有关联。</p>`}<div class="version-note"><strong>关系有语境</strong><p>同列、亲属、师徒与主题联系含义不同。请按每条说明中的文本与传统理解。</p></div>`,
  sources:`<h3>文献与延伸阅读</h3><p>本档案为入门梳理，以下提供相关原文或机构介绍。不同来源的叙述请分别阅读。</p>${sourceHTML(g.sources,'detail-source')}${note}`
 };
 $('#detail-panel').innerHTML=content[state.detailTab];
}
function updateDetailFavorite(){const g=godById.get(state.god);if(!g)return;const yes=saved.has(g.id);$('#detail-favorite').innerHTML=bookmark+(yes?'已收藏 · 取消':'收藏这位神仙');$('#detail-favorite').setAttribute('aria-pressed',yes);}
dialog.addEventListener('close',()=>{document.body.style.overflow='';state.god=null;if(location.hash.startsWith('#god/')){history.replaceState(null,'','#'+state.page);}});
dialog.addEventListener('click',e=>{if(e.target===dialog){const box=dialog.getBoundingClientRect();if(e.clientX<box.left||e.clientX>box.right||e.clientY<box.top||e.clientY>box.bottom)dialog.close();}});
$('#close-dialog').addEventListener('click',()=>dialog.close());
$('#detail-favorite').addEventListener('click',()=>toggleFavorite(state.god));
$('#random-god').addEventListener('click',()=>{const others=GODS.filter(g=>g.id!==state.god);openGod(others[Math.floor(Math.random()*others.length)].id);});
document.addEventListener('click',e=>{
 const open=e.target.closest('[data-open]');if(open){openGod(open.dataset.open);return;}
 const save=e.target.closest('[data-save]');if(save){toggleFavorite(save.dataset.save);return;}
 const system=e.target.closest('[data-system]');if(system){state.system=system.dataset.system;state.limit=12;renderCatalog();return;}
 const domain=e.target.closest('[data-domain]');if(domain){state.domain=domain.dataset.domain;state.limit=12;renderCatalog();return;}
 const relation=e.target.closest('[data-relation]');if(relation){state.relation=relation.dataset.relation;renderRelations();return;}
 const mapMode=e.target.closest('[data-map-mode]');if(mapMode){state.mapMode=mapMode.dataset.mapMode;renderRelations();return;}
 const focus=e.target.closest('[data-graph-focus]');if(focus){state.focus=focus.dataset.graphFocus;renderRelations();return;}
 const detail=e.target.closest('[data-detail-tab]');if(detail){state.detailTab=detail.dataset.detailTab;renderDetailTab();return;}
 if(e.target.closest('#leave-favorites'))resetFilters();
 const nav=e.target.closest('.primary-nav a');if(nav&&nav.dataset.page==='catalog'&&state.favorites){resetFilters();}
});
$('.detail-tabs').addEventListener('keydown',e=>{if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;e.preventDefault();const tabs=$$('.detail-tabs button');const current=tabs.findIndex(t=>t.getAttribute('aria-selected')==='true');const next=e.key==='Home'?0:e.key==='End'?tabs.length-1:(current+(e.key==='ArrowRight'?1:-1)+tabs.length)%tabs.length;state.detailTab=tabs[next].dataset.detailTab;renderDetailTab();tabs[next].focus();});
$('#search').addEventListener('input',e=>{state.search=e.target.value;state.limit=12;renderCatalog();});
$('#load-more').addEventListener('click',()=>{state.limit+=12;renderCatalog();});
$('#reset-filters').addEventListener('click',resetFilters);
$('#favorites-nav').addEventListener('click',()=>{resetFilters();state.favorites=true;renderCatalog();showPage('catalog');if(location.hash!=='#collection')location.hash='collection';else $('#collection').scrollIntoView({behavior:'smooth'});});
function route(){
 const hash=location.hash.slice(1);
 if(hash.startsWith('god/')){showPage('catalog');openGod(decodeURIComponent(hash.slice(4)));return;}
 if(hash==='collection'){showPage('catalog');requestAnimationFrame(()=>$('#collection').scrollIntoView({behavior:'smooth'}));return;}
 if(dialog.open)dialog.close();
 showPage(['relations','sources','stories','catalog'].includes(hash)?hash:'relations');
 if(hash)window.scrollTo({top:0,behavior:'instant'});
}
window.addEventListener('hashchange',route);
$('#focus-person').addEventListener('change',e=>{state.focus=e.target.value;renderRelations();});
$('#map-canvas').addEventListener('keydown',e=>{const node=e.target.closest('.graph-node');if(node&&(e.key==='Enter'||e.key===' ')){e.preventDefault();openGod(node.dataset.open);}});
renderSystemTabs();renderCatalog();renderRelations();renderSources();route();
