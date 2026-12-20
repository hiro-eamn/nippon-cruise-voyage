/* 「かんたん版」(kantan.html) だけで読み込む上書き層。
   元のアプリと同じデータ・同じ機能を使い、画面の入口だけを作り替える。
   きまり: 下のメニューは3つ。1画面に「緑の大きなボタン」は1つ (=いま押すボタン)。
   ほかの機能は消さず、「わたし」の中にしまう。 */
const ktIcons={
 now:'<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M6 6l1.4 1.4M16.6 16.6 18 18M6 18l1.4-1.4M16.6 7.4 18 6"/>',
 people:'<circle cx="9" cy="9" r="3.2"/><circle cx="17" cy="10" r="2.3"/><path d="M3 19.5a6 6 0 0 1 12 0M15.5 15.2a4.2 4.2 0 0 1 5.5 4.3"/>',
 me:'<circle cx="12" cy="8.5" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
 cal:'<rect x="4" y="5" width="16" height="15" rx="3"/><path d="M4 10h16M9 3v4M15 3v4"/>',
 ticket:'<path d="M4 8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-2a2 2 0 0 0 0-4z"/><path d="M14 7v10" stroke-dasharray="2 2"/>',
 chat:'<path d="M5 5h14a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1h-7l-4 3v-3H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z"/>',
 check:'<path d="m5 12.5 4.5 4.5L19 7.5"/>',
 camera:'<rect x="3" y="7" width="18" height="13" rx="3"/><path d="M8 7l2-3h4l2 3"/><circle cx="12" cy="13.5" r="3.5"/>',
 stamp:'<path d="M8 14h8l-1-5a4 4 0 1 0-6 0Zm-4 4a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v2H4Zm0 4h16"/>',
 ship:'<path d="M3 15h18l-3 5H6zM7 15v-5h10v5M10 10V6h4v4M2 22q3-2 5 0t5 0 5 0 5 0"/>',
 pin:'<path d="M12 21s6.5-5.8 6.5-11.2a6.5 6.5 0 0 0-13 0C5.5 15.2 12 21 12 21z"/><circle cx="12" cy="9.8" r="2.3"/>',
 bus:'<rect x="5" y="3" width="14" height="16" rx="4"/><path d="M5 11h14M8 19v2m8-2v2M9 15h.01M15 15h.01"/>',
 bag:'<rect x="5" y="8" width="14" height="12" rx="3"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
 help:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.4-1 1-1 1.7M12 17h.01"/>',
 eye:'<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.8"/>',
 qr:'<path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 14h2v2h-2zM14 18h2v2h-2zM18 18h2v2h-2z"/>',
 house:'<path d="M4 11.5 12 4l8 7.5V20a1 1 0 0 1-1 1h-4.5v-6h-5v6H5a1 1 0 0 1-1-1z"/>',
 map:'<path d="M9 4 3 6.5v13L9 17l6 2.5 6-2.5V4l-6 2.5z"/><path d="M9 4v13M15 6.5v13"/>',
 arrow:'<path d="m9 5 7 7-7 7"/>',
 back:'<path d="m15 5-7 7 7 7"/>'
};
const ktIcon=n=>`<svg class="kt-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ktIcons[n]||''}</svg>`;
const ktMainTabs=['home','community','mypage'];
let ktFrom='home',ktWho='all',ktMapTask=null,ktShown='',ktEnterT=0;

/* 押すと別の画面へ進む、白い行 */
function ktRow(ic,name,sub,act){return `<button class="kt-row" onclick="${act}">${ic.includes('/')?`<i class="is-photo" style="background-image:url('${ic}')"></i>`:`<i>${ktIcon(ic)}</i>`}<span><b>${name}</b>${sub?`<small>${sub}</small>`:''}</span>${ktIcon('arrow')}</button>`}

/* ---------- いま ---------- */
const ktPrep=['パスポートなど、本人確認の書類を用意する','乗船の書類を用意する','集合する場所と時間を確かめる','お薬と手荷物を用意する'];
const ktHero=(src,kicker,place,extra,cls)=>`<section class="kt-now kt-hero ${cls||''}" aria-label="${cls&&cls.includes('is-small')?'つながる':'いまの状況'}"><div class="kt-now-photo" style="background-image:url('${src}')" role="img" aria-label="旅の写真"></div><div class="kt-hero-body"><p class="kt-kicker">${kicker}</p><h1 class="kt-place">${place}</h1>${extra||''}</div></section>`;
const ktSpots=[['h-market','函館朝市','海の幸'],['h-kanemori','赤レンガ倉庫','おみやげ'],['h-goryokaku','五稜郭公園','星形のお堀']];
const ktNeedLogin=()=>!appAccount&&!accountLoading?'<p class="kt-need">押すと、ログインの案内が出ます。</p>':'';
function ktNowCard(){
 if(onboard())return ktHero('assets/ports/h-kanemori.webp',`${ktIcon('ship')}<span>船旅4日目</span>`,`${ktIcon('pin')}函館`,`<p class="kt-pill">${ktIcon('ship')}<span>船に戻る時間</span><b>17:00</b></p><p class="kt-hero-note">あと 2時間30分</p>`,'is-port');
 if(after())return ktHero('assets/voyage-couple.webp',`${ktIcon('ship')}<span>日本一周 10日間の旅</span>`,'おかえりなさい','<p class="kt-hero-note">10日間の旅、おつかれさまでした。</p>','is-text');
 const days=data.status===6?3:sampleCountdownDays();
 return ktHero('assets/voyage-hero.webp',`${ktIcon('ship')}<span>日本一周 10日間の旅</span>`,`<span>出港まで あと</span>${days}<span>日</span>`,`<p class="kt-pill">${ktIcon('ship')}<span>出港</span><b>${esc(sampleDepartureLabel())}</b><span>横浜から</span></p>`,'is-count')
}
let ktPick=null;
function ktDoCard(){
 const head=`<p class="kt-do-label"><i></i>いま、すること${appAccount&&data.name?`<em>${esc(data.name)}さん</em>`:''}</p>`;
 if(onboard())return `<div class="kt-tiles"><button class="is-mint" onclick="ktMap()">${ktIcon('map')}<span>寄港地の地図${ktIcon('arrow')}</span></button><button class="is-coral" onclick="go('shipMap')">${ktIcon('ship')}<span>船の中の地図${ktIcon('arrow')}</span></button></div>
 <section class="kt-do" aria-label="いま、すること">${head}<h2>函館の街を歩く</h2><p>写真を押すと、地図がひらきます。</p>
 <div class="kt-spots">${ktSpots.map(([id,n,sub])=>`<button onclick="ktMap('spot:${id}')"><span style="background-image:url('assets/ports/${id}.webp')"></span><b>${n}</b><small>${sub}</small></button>`).join('')}</div>
 <div class="kt-pair"><button class="kt-sub" onclick="ktMap('bus')">${ktIcon('bus')}<span>近くの<br>バス停へ</span></button><button class="kt-sub" onclick="ktMap('ship')">${ktIcon('ship')}<span>船へ<br>帰る道</span></button></div><p class="kt-fine">時刻や場所は見本です。</p></section>`;
 if(after())return `<section class="kt-do" aria-label="いま、すること">${head}<h2>旅の写真を、1枚のせる</h2><p>ひとことを添えると、同じ船に乗ったみなさんに届きます。</p><button class="kt-go" onclick="newPost()">${ktIcon('camera')}<span>写真をのせる</span></button>${ktNeedLogin()}</section>`;
 const next=ktPrep.findIndex((_,i)=>!data.checks.includes(i)),done=ktPrep.filter((_,i)=>data.checks.includes(i)).length;
 /* 数字を押すと、ほかの準備も見られる。済みにしたものは、もどせる */
 const cur=ktPick!=null?ktPick:next,isDone=i=>data.checks.includes(i);
 const dots=`<div class="kt-steps" role="group" aria-label="準備は4つのうち${done}つ済み。数字を押すと、その準備が見られます">${ktPrep.map((t,i)=>`<button type="button" class="${isDone(i)?'is-done':''}${i===cur?' is-cur':''}" aria-pressed="${i===cur}" aria-label="${i+1}番 ${t}${isDone(i)?' (済み)':''}" onclick="ktPick=${i};render()">${isDone(i)?ktIcon('check'):i+1}</button>`).join('')}<span>${done<4?`のこり ${4-done}つ`:'ぜんぶ済み'}</span></div><p class="kt-steps-hint">数字を押すと、ほかの準備も見られます。</p>`;
 if(cur<0)return `<section class="kt-do" aria-label="いま、すること">${head}<h2>準備は、ととのいました</h2><p>あとは、出港の日を待つだけです。</p>${dots}<button class="kt-go" onclick="go('plan')">${ktIcon('cal')}<span>旅の予定を見る</span></button></section>`;
 if(isDone(cur))return `<section class="kt-do" aria-label="いま、すること">${head}<h2><em class="kt-done-tag">${ktIcon('check')}済み</em>${ktPrep[cur]}</h2>${dots}<button class="kt-wide kt-undo" onclick="checkItem(${cur},false)">${ktIcon('back')}まだでした (もどす)</button>${next>=0?`<button class="kt-link" onclick="ktPick=null;render()">つぎの準備にすすむ</button>`:`<button class="kt-link" onclick="ktPick=null;render()">とじる</button>`}</section>`;
 return `<section class="kt-do" aria-label="いま、すること">${head}<h2>${ktPrep[cur]}</h2>${dots}<button class="kt-go" onclick="ktPick=null;checkItem(${cur},true)">${ktIcon('check')}<span>できました</span></button>${ktNeedLogin()}<button class="kt-link" onclick="packing()">持ち物と服装を見る</button></section>`
}
function ktOtherRows(){
 const bookings=(data.tourBookings||[]).length,help=ktRow('chat','こまったら相談する','日本語でお手伝いします',"go('support')");
 if(onboard())return ktRow('cal','今日の予定を見る','食事や催しの時間',"planDay=4;go('plan')")+ktRow('qr','乗船コードを見せる','船に戻るときに使います','showBoardingCode()')+help;
 if(after())return ktRow('stamp','スタンプ帳を見る','訪れた港と、旅とも',"go('stamp')")+ktRow('assets/voyage-hero.webp','次の船旅をさがす','コースを見る',"courses()")+help;
 return ktRow('assets/ports/y-yamashita.webp','旅の予定を見る','10日間の流れ',"go('plan')")+ktRow('assets/ports/h-goryokaku.webp','寄港地のツアーをえらぶ',bookings?`お申し込み済み ${bookings}件`:'港での観光',"go('tours')")+help
}
function ktTogether(){
 const all=allPosts(),posts=[...all.filter(p=>postImages(p)[0]),...all.filter(p=>!postImages(p)[0])].slice(0,2);
 return `<section class="kt-block" aria-label="みんなのひとこま"><h2>みんなのひとこま</h2>${posts.length?`<div class="kt-snaps n${posts.length}">${posts.map(p=>{const img=postImages(p)[0];return `<button onclick="postDetail('${p.id}')" aria-label="${esc(p.name)}さんの投稿を見る">${img?`<span class="kt-snap-photo" style="background-image:url('${esc(img)}')"></span>`:`<span class="kt-snap-photo is-face">${avatarMarkup(p.avatar,p.avatarImage)}</span>`}<b>${esc(p.name)}</b><small>${esc(p.title)}</small></button>`}).join('')}</div>`:`<p class="kt-quiet">${feedLoaded?'まだ投稿がありません。':'読み込んでいます…'}</p>`}<button class="kt-wide" onclick="go('community')">${ktIcon('people')}みんなの写真を見る</button></section>`
}
function ktSenryu(){
 if(typeof voyageSenryu==='undefined')return '';
 const i=Math.floor(Date.now()/86400000)%voyageSenryu.length,lines=voyageSenryu[i].split('/');
 return `<section class="kt-senryu" aria-label="きょうの船旅川柳　${lines.join('　')}"><small>きょうの船旅川柳</small><p>${lines.map(l=>`<span>${l}</span>`).join('')}</p>${(typeof senryuArt!=='undefined'&&senryuArt[i])||''}</section>`
}
/* ---------- きょうのご案内 (kt-20): その日の天気と気温から、服装をひとこと ---------- */
const ktWxPlaces={hakodate:['函館',41.77,140.73],yokohama:['横浜',35.45,139.64]};
const ktWxIcons={sun:'<circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.3M12 19.2v2.3M2.5 12h2.3M19.2 12h2.3M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6"/>',part:'<circle cx="8" cy="8" r="3"/><path d="M8 2.2v1.4M2.2 8h1.4M3.9 3.9l1 1M12.1 3.9l-1 1M8.5 19h8.3a3.6 3.6 0 0 0 .5-7.2 5 5 0 0 0-9.5 1.4A3 3 0 0 0 8.5 19z"/>',cloud:'<path d="M7 19h10a4 4 0 0 0 .6-8 5.6 5.6 0 0 0-10.7 1.5A3.3 3.3 0 0 0 7 19z"/>',rain:'<path d="M7 15h10a4 4 0 0 0 .6-8A5.6 5.6 0 0 0 6.9 8.5 3.3 3.3 0 0 0 7 15zM8.5 18l-1 3M12.5 18l-1 3M16.5 18l-1 3"/>',snow:'<path d="M7 14.5h10a4 4 0 0 0 .6-8A5.6 5.6 0 0 0 6.9 8 3.3 3.3 0 0 0 7 14.5zM8 18.5h.01M12 18.5h.01M16 18.5h.01M10 21.5h.01M14 21.5h.01"/>',bell:'<path d="M4 18h16M5.5 18a6.5 6.5 0 0 1 13 0M12 11.5V9M10 9h4M2.5 21h19"/>'};
const ktWxIcon=n=>`<svg class="kt-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ktWxIcons[n]}</svg>`;
let ktWx={};const ktWxBusy={},ktWxFail={};
try{ktWx=JSON.parse(sessionStorage.getItem('ktWx')||'{}')}catch(e){}
function ktWxGet(k){
 const w=ktWx[k];if(w&&Date.now()-w.t<18e5)return w;
 if(!ktWxBusy[k]&&!ktWxFail[k]){ktWxBusy[k]=true;const [,lat,lng]=ktWxPlaces[k];
  fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lng}&current=temperature_2m,weather_code,wind_speed_10m&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max,weather_code,wind_speed_10m_max&timezone=Asia%2FTokyo&forecast_days=16`).then(r=>r.ok?r.json():Promise.reject()).then(j=>{if(!j.current||!j.daily)throw 0;ktWx[k]={t:Date.now(),c:j.current,d:j.daily};try{sessionStorage.setItem('ktWx',JSON.stringify(ktWx))}catch(e){}}).catch(()=>{ktWxFail[k]=true}).finally(()=>{ktWxBusy[k]=false;const n=document.getElementById('kt-conc');if(n&&tab==='home')n.outerHTML=ktConcierge()})}
 return w||null
}
function ktSky(code){return code===0?['晴れ','sun']:code<=2?['晴れ時々くもり','part']:code===3?['くもり','cloud']:code<=48?['霧','cloud']:code<=67?['雨','rain']:code<=77?['雪','snow']:code<=82?['にわか雨','rain']:code<=86?['雪','snow']:['かみなり雨','rain']}
const ktDeg=n=>{n=Math.round(n);return n<0?`氷点下${-n}度`:`${n}度`};
const ktTemp=n=>{n=Math.round(n);return n+'℃'};
/* 服と持ち物の絵 */
const ktWearArt={
 coat:['コート','<path d="M17 6h14l9 6-4 9-4-2v23H16V19l-4 2-4-9z" fill="#5b8fb9"/><path d="M24 7v35" stroke="#fff" stroke-width="1.6"/><circle cx="27.5" cy="20" r="1.3" fill="#fff"/><circle cx="27.5" cy="28" r="1.3" fill="#fff"/><path d="M17 6l7 7 7-7" fill="none" stroke="#3f729b" stroke-width="2"/>'],
 jacket:['上着','<path d="M17 9h14l9 6-4 8-4-2v17H16V21l-4 2-4-8z" fill="#6fb3a0"/><path d="M24 10v28" stroke="#fff" stroke-width="1.6" stroke-dasharray="2 2"/><path d="M17 9l7 6 7-6" fill="none" stroke="#4f9482" stroke-width="2"/>'],
 light:['うすい上着','<path d="M17 9h14l9 6-4 8-4-2v17H16V21l-4 2-4-8z" fill="#f3a995"/><path d="M19 9l5 12 5-12" fill="#fff"/><path d="M24 21v17" stroke="#fff" stroke-width="1.6"/>'],
 shirt:['長そで','<path d="M18 9h12l10 7-3 7-5-3v20H16V20l-5 3-3-7z" fill="#f2c867"/><path d="M19 9l5 6 5-6" fill="#fff"/>'],
 tee:['半そで','<path d="M17 10h5a2 2 0 0 0 4 0h5l10 6-4 7-5-2v19H16V21l-5 2-4-7z" fill="#7cc4e8"/>'],
 scarf:['マフラー','<rect x="10" y="10" width="28" height="10" rx="5" fill="#ee8a73"/><rect x="25" y="16" width="10" height="24" rx="2" fill="#e2705f"/><path d="M27 40v4M30 40v4M33 40v4" stroke="#e2705f" stroke-width="1.8" stroke-linecap="round"/>'],
 gloves:['手袋','<rect x="13" y="8" width="17" height="27" rx="8.5" fill="#9a86d0"/><ellipse cx="32.5" cy="23" rx="4.2" ry="6.5" transform="rotate(-18 32.5 23)" fill="#9a86d0"/><rect x="12" y="32" width="19" height="9" rx="2.5" fill="#7d69b8"/>'],
 umbrella:['傘','<path d="M5 25a19 19 0 0 1 38 0z" fill="#5aa0dc"/><path d="M5 25q6-5 12.7 0 6.3-5 12.6 0 6.3-5 12.7 0" fill="none" stroke="#fff" stroke-width="1.4"/><path d="M24 25v13a4 4 0 0 1-8 0M24 4v3" fill="none" stroke="#4a5654" stroke-width="2.4" stroke-linecap="round"/>'],
 hat:['帽子','<ellipse cx="24" cy="31" rx="20" ry="5.5" fill="#e6c27e"/><path d="M11.5 31c0-17 25-17 25 0z" fill="#f2d9a0"/><path d="M11.8 27.5h24.4v3.5H11.8z" fill="#e2705f"/>'],
 drink:['飲みもの','<rect x="17" y="13" width="14" height="30" rx="5" fill="#9ad6ea"/><rect x="20" y="5" width="8" height="8" rx="2" fill="#3b82d6"/><rect x="17" y="24" width="14" height="8" fill="#fff" opacity=".7"/>'],
 boots:['すべり<br>にくい靴','<path d="M15 6h12v20l12 5a5 5 0 0 1 3 4.6V38H15z" fill="#9a7658"/><rect x="13" y="37" width="30" height="5" rx="2" fill="#4a3a2c"/><path d="M15 12h12" stroke="#fff" stroke-width="1.6" opacity=".6"/>']
};
/* 気温・雨・雪から、きょうの服装をえらぶ (多くても4つ) */
function ktWear(t,lo,code,pop){
 const a=t>=30?['tee','hat','drink']:t>=25?['tee','hat']:t>=20?['shirt']:t>=15?['shirt','light']:t>=10?['jacket']:t>=5?['coat','scarf']:['coat','scarf','gloves'];
 const snow=(code>=71&&code<=77)||code===85||code===86;
 if(snow||(t<5&&lo<=0))a.push('boots');else if(code>=51||pop>=50)a.push('umbrella');
 return a.slice(0,4)
}
/* 案内係のカモメ (寒い日はマフラーをまく) */
function ktBird(cold){return `<svg class="kt-bird" viewBox="0 0 84 84" aria-hidden="true"><path d="M30 72v7M40 73v7" stroke="#f2a23c" stroke-width="3" stroke-linecap="round"/><ellipse cx="38" cy="56" rx="24" ry="19" fill="#fff" stroke="#cbd9d6" stroke-width="1.5"/><path d="M22 52q12 14 30 3-6 17-24 13-8-4-6-16z" fill="#c5d5db"/><circle cx="52" cy="31" r="14" fill="#fff" stroke="#cbd9d6" stroke-width="1.5"/><path d="M40 22c2-11 22-11 24 0z" fill="#2f8f84"/><rect x="38" y="21" width="28" height="4" rx="2" fill="#16224a"/><circle cx="57" cy="30" r="2" fill="#2f3a3a"/><circle cx="60" cy="36" r="3" fill="#f9c5bb"/><path d="M65 31l12 3.5-12 4z" fill="#f2a23c"/>${cold?'<path d="M40 42q11 7 23 0l1 6q-12 7-25 0z" fill="#ee8a73"/><path d="M45 46l-3 14h8l2-12z" fill="#e2705f"/>':''}</svg>`}
/* 空の絵 */
function ktSkyArt(ic){
 const cloud=(x,y,s,f)=>`<g transform="translate(${x} ${y}) scale(${s})" fill="${f}"><ellipse cx="30" cy="26" rx="30" ry="14"/><circle cx="20" cy="18" r="13"/><circle cx="38" cy="13" r="16"/></g>`;
 const sun=(x,y)=>`<circle cx="${x}" cy="${y}" r="38" fill="#ffe08a" opacity=".35"/><circle cx="${x}" cy="${y}" r="24" fill="#ffd25e"/>`;
 const art={sun:sun(262,44),part:sun(262,40)+cloud(205,38,1.15,'#fff'),cloud:cloud(190,22,1.25,'#fff')+cloud(140,56,.8,'#e9f0f2'),
  rain:cloud(190,16,1.25,'#eef2f5')+'<path d="M212 72l-5 14M232 72l-5 14M252 72l-5 14M222 90l-4 11M242 90l-4 11" stroke="#6aa9de" stroke-width="3.5" stroke-linecap="round"/>',
  snow:cloud(190,16,1.25,'#fff')+'<g fill="#fff" stroke="#bcd7ea" stroke-width="1.2"><circle cx="208" cy="78" r="4"/><circle cx="230" cy="88" r="4.5"/><circle cx="252" cy="76" r="4"/><circle cx="218" cy="102" r="3.5"/><circle cx="244" cy="104" r="4"/></g>'};
 return `<svg class="kt-conc-art" viewBox="0 0 360 160" preserveAspectRatio="xMaxYMax slice" aria-hidden="true">${art[ic]}<path d="M0 138q45-16 90 0t90 0 90 0 90 0v22H0z" fill="#bfe6dc"/><path d="M0 148q45-12 90 0t90 0 90 0 90 0v12H0z" fill="#fff" opacity=".75"/></svg>`
}
function ktConcierge(){
 const h=new Date().getHours(),hi=(h>=5&&h<10?'おはようございます':h>=10&&h<17?'こんにちは':'こんばんは')+(appAccount&&data.name?`、${esc(data.name)}さん`:'');
 const wrap=(cls,body)=>`<section class="kt-conc ${cls}" id="kt-conc" aria-label="きょうのご案内">${body}</section>`;
 /* 天気を出さないとき: カモメと、ひとことだけ */
 const word=(t,cold)=>wrap('is-word',`${ktBird(cold)}<p><small>${hi}</small><b>${t}</b></p>`);
 const full=(w,i,place,now)=>{
  const code=w.d.weather_code[i],[sky,ic]=ktSky(code),hiT=w.d.temperature_2m_max[i],lo=w.d.temperature_2m_min[i],t=now==null?hiT:h<14?Math.max(hiT,now):now,items=ktWear(t,lo,code,w.d.precipitation_probability_max[i]||0);
  return wrap('is-'+ic,`<div class="kt-conc-sky">${ktSkyArt(ic)}<div class="kt-conc-temp"><small>${hi}</small><b>${ktTemp(now==null?hiT:now)}</b><span>${place} ・ ${sky}</span><em>${now==null?'':`最高 ${ktTemp(hiT)}　`}最低 ${ktTemp(lo)}</em></div>${ktBird(t<10)}</div>
  <div class="kt-wear" role="group" aria-label="${now==null?'出港の日':'きょう'}の服装"><p>${now==null?'出港の日の服装':'きょうの服装'}</p><ul>${items.map(k=>`<li><span><svg viewBox="0 0 48 48" aria-hidden="true">${ktWearArt[k][1]}</svg></span><b>${ktWearArt[k][0]}</b></li>`).join('')}</ul></div><small class="kt-conc-src">天気：Open-Meteo の予報</small>`)
 };
 if(after())return word('ゆっくり、お休みください。');
 const k=onboard()?'hakodate':'yokohama',name=ktWxPlaces[k][0],w=ktWxGet(k);
 if(onboard())return w?full(w,0,name,w.c.temperature_2m):word(ktWxFail[k]?'上着を1枚、お持ちください。':'天気を調べています…');
 const days=data.status===6?3:sampleCountdownDays();
 if(days>=0&&days<=15&&w&&w.d.weather_code[days]!=null)return full(w,days,'出港の日の'+name,null);
 return word(ktPrep.some((_,i)=>!data.checks.includes(i))?'準備は、ひとつずつで大丈夫です。':'準備は、ととのいました。')
}
function ktHome(){
 return `<div class="kt-page kt-home">${ktSampleBar()}${ktNowCard()}${ktConcierge()}${ktDoCard()}${ktRepeat()}<section class="kt-block" aria-label="ほかにできること"><h2>ほかにできること</h2><div class="kt-list">${ktOtherRows()}</div></section>${ktTogether()}${ktSenryu()}</div>`
}
function ktToday(){const d=new Date();return `${d.getMonth()+1}月${d.getDate()}日 ${'日月火水木金土'[d.getDay()]}曜日`}
home=ktHome;

/* 「画面を試す」: 3つの場面を写真でえらぶ。見本のあいだは「いま」の上に、もどすボタンを出す */
const ktScenes=[[0,'assets/voyage-hero.webp','出発の前','準備をすすめる画面'],[1,'assets/ports/h-kanemori.webp','旅のとちゅう','港に着いた日の画面'],[2,'assets/voyage-couple.webp','帰ってから','思い出をのこす画面']];
function ktSceneNow(){return onboard()?1:after()?2:0}
function ktSetScene(i){data.status=i;previewMode=i!==0;closeModal();if(tab==='home')render();else go('home');window.scrollTo(0,0)}
function ktTest(){modal(`<h2>状態を切り替える</h2><p class="kt-test-lead"><em class="kt-dev-tag">確認用</em>見たい場面を押すと、画面が切り替わります。</p><div class="kt-scenes">${ktScenes.map(([i,src,n,sub])=>`<button class="${ktSceneNow()===i?'is-on':''}" onclick="ktSetScene(${i})"><span style="background-image:url('${src}')"></span><b>${n}</b><small>${ktSceneNow()===i?'いま見ている画面':sub}</small></button>`).join('')}</div>`)}
function ktSampleBar(){return ''}
openTest=ktTest;
/* kt-22: 場面の切り替えは、いちばん上 (ロゴのすぐ下) にいつも出す */
function ktSceneBar(){
 const old=document.getElementById('kt-scenebar');if(old)old.remove();
 const t=document.querySelector('header .testbtn');
 if(t&&!t.dataset.kt){t.dataset.kt='1';t.setAttribute('aria-label','状態を切り替える (確認用)');t.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 11a8 8 0 0 0-14.3-4.3L4 8.5M4 4v4.5h4.5M4 13a8 8 0 0 0 14.3 4.3L20 15.5M20 20v-4.5h-4.5"/></svg><span>状態切替</span>'}
}
/* kt-22: 帰ってからは、次の船旅の割引をお知らせする札 */
function ktRepeat(){
 if(!after())return '';
 return `<button class="kt-repeat" onclick="courses()" aria-label="リピーター割引。次の船旅を見る"><svg viewBox="0 0 96 80" aria-hidden="true"><circle cx="70" cy="20" r="11" fill="#ffd25e"/><path d="M40 14v30M40 16l18 9-18 8z" fill="#ee8a73" stroke="#ee8a73" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/><path d="M26 44h40v10H26z" fill="#fff" stroke="#1d2c55" stroke-width="2.5" stroke-linejoin="round"/><path d="M33 49h.1M43 49h.1M53 49h.1" stroke="#1d2c55" stroke-width="4" stroke-linecap="round"/><path d="M12 54h72l-10 16H22z" fill="#1d2c55"/><path d="M4 74q11-7 22 0t22 0 22 0 22 0" fill="none" stroke="#7fcdbb" stroke-width="3.5" stroke-linecap="round"/></svg><span><em>リピーター割引</em><b>次の船旅が、おトクに</b></span>${ktIcon('arrow')}</button>`
}
/* kt-22: ひらいたときに、きょうの船旅川柳を見せる (押すか、少し待つと消える) */
(function ktOpening(){
 if(typeof voyageSenryu==='undefined')return;
 try{if(sessionStorage.getItem('kt_open'))return;sessionStorage.setItem('kt_open','1')}catch(e){}
 const i=Math.floor(Date.now()/86400000)%voyageSenryu.length,lines=voyageSenryu[i].split('/'),el=document.createElement('div');
 el.id='kt-open';el.setAttribute('role','dialog');el.setAttribute('aria-label','きょうの船旅川柳　'+lines.join('　'));
 const d=new Date(),day=`${d.getMonth()+1}月${d.getDate()}日（${'日月火水木金土'[d.getDay()]}）`;
 el.innerHTML=`<div class="kt-open-bg"></div><div class="kt-open-glass"><small><i></i>きょうの一句<i></i></small><em class="kt-open-date">${day}</em><p>${lines.map(l=>`<span>${l}</span>`).join('')}</p><button type="button">はじめる<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button><i class="kt-open-bar"></i></div>`;
 let done=false;const close=()=>{if(done)return;done=true;el.classList.add('is-out');setTimeout(()=>el.remove(),450)};
 el.addEventListener('click',close);document.body.appendChild(el);setTimeout(close,8000)
})();

/* 「いま」の3つのボタン → 地図をひらき、準備ができたら道案内まで進める */
function ktMap(task){ktMapTask=task||null;go('portMap');if(ktMapTask)ktMapRun(0)}
function ktMapRun(n){
 if(!ktMapTask||tab!=='portMap')return void(ktMapTask=null);
 if(portMapState.map&&portMapState.pins&&!portMapState.busy){
  const t=ktMapTask;ktMapTask=null;
  setTimeout(()=>{if(tab!=='portMap')return;if(t.startsWith('spot:'))selectPortSpot(t.slice(5));else if(t==='bus')findNearestPortBus();else if(t==='ship'){const p=portMapCurrent();if(p)startPortRoute({locate:true,destination:p.port})}},700);
  return
 }
 if(n<80)setTimeout(()=>ktMapRun(n+1),300);else ktMapTask=null
}

/* 地図の画面: 港の名前を見出しにし、下に「バス停へ」「船へ帰る」の2つを並べる */
function ktShipRoute(){const p=portMapCurrent();if(p)startPortRoute({locate:true,destination:p.port})}
const ktShipTime='17:00';
function ktMapTidy(){
 const p=portMapState.guide?portMapCurrent():null,head=document.querySelector('.gm-head'),frame=gmFrame();
 if(head&&p&&!head.dataset.kt){head.dataset.kt='1';head.innerHTML=`<h1>寄港地の地図</h1><p class="kt-map-place">${ktIcon('pin')}<b>${esc(p.name)}</b></p><p class="kt-pill">${ktIcon('ship')}<span>船に戻る時間</span><b>${ktShipTime}</b></p>`}
 /* 種類をえらぶボタンは、地図の上ではなく、地図のすぐ上にならべる */
 const chips=frame?.querySelector('.gm-chips');if(chips)frame.before(chips);
 const bus=document.getElementById('port-nearest-button');
 if(bus&&!document.getElementById('kt-ship-cta'))bus.insertAdjacentHTML('afterend',`<button id="kt-ship-cta" class="gm-cta" onclick="ktShipRoute()">${ktIcon('ship')}<span>船に戻る</span></button>`)
}

/* ---------- 地図の見た目 (kt-18): 淡い色の地図・名前つきの札・案内の表示 ---------- */
const ktBaseMapStyle=gmMapStyle;
gmMapStyle=function(){
 const s=ktBaseMapStyle(),c={bg:'#fbfaf4','lu-res':'#fbf9f2','lu-com':'#fdf6ee','lu-ind':'#f3f3ec','lu-school':'#fbf5dd','lu-hospital':'#fdeee9','lc-farm':'#eef5dc','lc-grass':'#d9f0d3','lc-wood':'#c5e8c6','lc-sand':'#f8efd3','lc-wet':'#d6efe2','lu-green':'#d3eecf',park:'#c9ebc9',water:'#bfe4f1',waterway:'#bfe4f1',aeroway:'#f0efe8','pier-area':'#fbfaf4','pier-line':'#fbfaf4',building:'#f1ede3','r-minor-c':'#e6eae3','r-mid-c':'#e0e6df','r-big-c':'#f1dfb4','r-top-c':'#f3cfae','r-minor':'#ffffff','r-mid':'#ffffff','r-big':'#fff6d9','r-top':'#ffe9cf',path:'#d5ddd2','rail-c':'#c3cbc8',rail:'#ffffff',ferry:'#8fc8dc'};
 const text={'l-water':['#4a93ad','#dff2f8'],'l-green':['#3f8a5c','#eef9ec'],'l-city':['#3f4f4c','#ffffff']};
 s.layers.forEach(l=>{
  const v=c[l.id];
  if(l.type==='symbol'){const t=text[l.id]||['#5d6d6a','#ffffff'];l.paint['text-color']=t[0];l.paint['text-halo-color']=t[1]}
  else if(!v)return;
  else if(l.type==='background')l.paint['background-color']=v;
  else if(l.type==='fill'){l.paint['fill-color']=v;if(l.id==='building')l.paint['fill-outline-color']='#e2dccf'}
  else if(l.type==='line')l.paint['line-color']=v
 });
 return s
};
/* 場所のしるし: 白い札に、色の丸と名前 */
portMarkerIcon=function(point,kind){
 const sym=portCategories[kind].symbol;
 if(kind==='bus'){const on=point.id===portMapState.gmStopId||point.id===portMapState.gmGoalId;return L.divIcon({className:'port-marker',iconSize:[44,44],iconAnchor:[22,22],html:`<span class="kt-stop${on?' is-selected':''}">${sym}</span>`})}
 const benefit=kind!=='port'&&portBenefit(point),on=point.id&&(point.id===portMapState.selectedId||point.id===portMapState.gmGoalId);
 const name=kind==='port'?portMapCurrent().name+'港':point.name;
 return L.divIcon({className:'port-marker',iconSize:[0,0],iconAnchor:[0,0],html:`<span class="kt-pin kind-${kind}${on?' is-selected':''}"><i>${sym}</i><b>${esc(name)}</b>${benefit?`<small>${benefit.demo?'特典例':'特典'}</small>`:''}</span>`})
};
/* 札どうしが重なるときは、あとの札を丸だけにする */
gmDeclutter=function(){
 const f=gmFrame();if(!f)return;
 requestAnimationFrame(()=>{
  const fr=f.getBoundingClientRect(),rank=p=>p.classList.contains('is-selected')?0:p.classList.contains('kind-port')?1:2,placed=[...f.querySelectorAll('.leaflet-tooltip.gm-label-me,.gm-fab-locate')].map(n=>n.getBoundingClientRect()).filter(r=>r.width);
  const pins=[...f.querySelectorAll('.kt-pin')];pins.forEach(p=>p.classList.remove('is-mini','is-left'));
  const dots=new Map(pins.map(p=>[p,p.querySelector('i').getBoundingClientRect()]));
  const bad=(r,me)=>r.left<fr.left+4||r.right>fr.right-4||[...placed,...pins.filter(p=>p!==me).map(p=>dots.get(p))].some(q=>r.left<q.right+2&&r.right>q.left-2&&r.top<q.bottom+2&&r.bottom>q.top-2);
  /* 名前は右へ。ぶつかるなら左へ。それでもだめなら丸だけ */
  pins.sort((a,b)=>rank(a)-rank(b)).forEach(p=>{
   let r=p.getBoundingClientRect();
   if(bad(r,p)){p.classList.add('is-left');r=p.getBoundingClientRect();
    if(bad(r,p)){p.classList.remove('is-left');p.classList.add('is-mini');r=p.getBoundingClientRect()}}
   placed.push(r)})
 })
};
/* 種類のボタンを地図の外に出したので、そのぶん場所を上に寄せて全体を見せる */
fitPortMap=function(all=false){
 const map=portMapState.map;if(!map)return;const p=portMapCurrent();
 map.invalidateSize({pan:false});
 map.fitBounds(L.latLngBounds((all===true?[p.port,...p.stops,...p.spots]:gmNearPoints(p)).map(portMapCoords)),{paddingTopLeft:[44,76],paddingBottomRight:[150,124],maxZoom:16})
};
/* スポットの案内: 写真を左に、説明と目安を右に */
const ktBaseSelectSpot=selectPortSpot;
selectPortSpot=function(id,pan=true){
 ktBaseSelectSpot(id,false);
 const p=portMapCurrent(),spot=p?.spots.find(s=>s.id===id),node=document.getElementById('port-selected'),top=node?.querySelector('.gm-spot');
 if(!spot||!top)return;
 const stop=p.stops.find(s=>s.id===spot.stopId),e=portReturnEstimate(portMapState.guide,spot,stop);
 node.querySelector('.gm-desc-short')?.remove();
 top.outerHTML=`<div class="kt-spot">${portPhoto(spot,'kt-spot-photo')}<div><h2><i class="kind-${spot.category}">${portCategories[spot.category].symbol}</i><span>${esc(spot.name)}</span></h2><p class="kt-spot-desc">${esc(spot.description)}</p>${e?`<p class="kt-spot-row is-mint">${gmIcon('walk')}<span>港まで 約${e.total}分</span></p>`:''}${stop?`<p class="kt-spot-row is-cream">${gmIcon('bus')}<span>近くのバス停<b>「${esc(stop.name)}」</b></span></p>`:''}</div></div>`;
 if(pan)centerPortPoint(spot)
};
/* 道案内のあいだ: 着く時刻・あと何分・船に戻る時間を下にならべる */
const ktBaseNavRender=renderPortNavigation;
renderPortNavigation=function(){
 ktBaseNavRender();
 const nav=portNavigation,plan=portMapState.route,bar=document.querySelector('#port-route-result .gm-navbar');
 if(!nav||!plan||!bar||nav.arrived)return;
 const rest=Math.max(0,plan.route.distance-nav.traveled),min=gmWalkMinutes(rest),t=new Date(Date.now()+min*6e4);
 bar.classList.add('kt-navbar');
 bar.innerHTML=`<div class="kt-nav-stats"><p><span>着く時刻</span><b>${t.getHours()}:${String(t.getMinutes()).padStart(2,'0')}</b></p><p><span>あと</span><b>${min}<small>分</small></b></p><p class="is-ship"><span>${ktIcon('ship')}船に戻る時間</span><b>${ktShipTime}</b></p></div><p class="kt-nav-to">${gmMeters(rest)} ・ ${esc(plan.stop.name)}${plan.isSpot?'':'（仮のバス停）'}まで</p><button class="gm-end" onclick="stopPortNavigation(true)">案内を終わる</button>`;
 if(nav.live&&nav.point)gmNavCenter(nav.point)
};
/* 案内の始めと終わりで地図の高さが変わるので、大きさを測りなおす */
const ktBaseStopNav=stopPortNavigation;
stopPortNavigation=function(restore=false){const was=!!portNavigation;ktBaseStopNav(restore);if(was)setTimeout(()=>{portMapState.map?.invalidateSize({pan:false});if(portMapState.routeLayer)gmFitRoute()},60)};

/* ---------- みんな ---------- */
function ktFriendIds(){return [...new Set([...encounterItems('friends').map(f=>f.id),...followIds])]}
function ktPost(p){
 const img=postImages(p)[0],more=postImages(p).length-1,liked=!!p.liked||data.likes.includes(p.id);
 return `<article class="kt-post">${img?`<button class="kt-post-photo" onclick="postDetail('${p.id}')" aria-label="${esc(p.name)}さんの写真を大きく見る"><img loading="lazy" decoding="async" src="${esc(img)}" alt="${esc(p.place||'旅')}の写真">${more>0?`<em>ほか${more}枚</em>`:''}</button>`:''}<div class="kt-post-body"><div class="kt-post-who"><i>${avatarMarkup(p.avatar,p.avatarImage)}</i><b>${esc(p.name)}</b>${p.place?`<span>${esc(p.place)}</span>`:''}</div><p>${esc(p.title)}</p><div class="kt-post-acts"><button class="${liked?'is-on':''}" aria-pressed="${liked}" onclick="like('${p.id}')"><b>${liked?'♥':'♡'}</b>いいね ${p.likes||0}</button><button onclick="postDetail('${p.id}')">${ktIcon('chat')}コメント ${commentCount(p.id)}</button></div></div></article>`
}
function ktCommunity(){
 const friends=encounterItems('friends'),ids=ktFriendIds();
 if(!ids.length)ktWho='all';
 const posts=allPosts().filter(p=>ktWho==='all'||ids.includes(p.authorId));
 return `<div class="kt-page kt-everyone">${ktHero('assets/voyage-couple.webp',`${ktIcon('people')}<span>同じ船のみなさんと</span>`,'つながる','<p class="kt-hero-note">写真やひとことを、見せ合えます。</p>','is-text is-small')}
 <button class="kt-go" onclick="newPost()">${ktIcon('camera')}<span>写真をのせる</span></button>${ktNeedLogin()}
 <section class="kt-block kt-friends" aria-label="旅とも（船で出会った人）"><h2>旅とも<small>船で出会った人</small></h2>${friends.length?`<div class="kt-faces">${friends.map(f=>`<button onclick="encounterDetail('friends','${esc(f.id)}')"><i>${avatarMarkup(f.avatar,f.avatarImage)}</i><span>${esc(f.name)}</span></button>`).join('')}</div>`:'<p class="kt-quiet">仲よくなった人と、おたがいのQRを見せ合うと、ここに顔がならびます。</p>'}<button class="kt-wide" onclick="showMyFriendQR()">${ktIcon('qr')}旅ともを記録する</button></section>
 <section class="kt-block" aria-label="みんなの写真"><h2>${ktWho==='friends'?'旅ともの写真':'みんなの写真'}</h2>${ids.length?`<div class="kt-seg" role="group" aria-label="だれの写真を見るか">${[['all','みんな'],['friends','旅ともだけ']].map(([k,n])=>`<button class="${ktWho===k?'is-on':''}" aria-pressed="${ktWho===k}" onclick="ktWho='${k}';render()">${n}</button>`).join('')}</div>`:''}
 ${posts.length?posts.map(ktPost).join(''):`<p class="kt-quiet">${!feedLoaded?'読み込んでいます…':ktWho==='friends'?'旅ともの投稿は、まだありません。':'まだ投稿がありません。最初の1枚をのせてみませんか。'}</p>`}
 ${feedNext?'<button class="kt-wide" onclick="refreshFeed(true)">前の投稿を見る</button>':''}<button class="kt-link" onclick="showCommunityRules()">投稿するときのお約束</button></section></div>`
}
community=ktCommunity;

/* ---------- わたし ---------- */
function ktMe(){
 if(accountLoading)return '<div class="kt-page"><h1 class="kt-title">サポート</h1><p class="kt-quiet">ログインの状態を確かめています…</p></div>';
 const signed=!!appAccount;
 const top=signed?`<section class="kt-profile"><button class="kt-profile-face" onclick="profile()" aria-label="名前と顔の絵を変える">${avatarMarkup(data.avatar,data.avatarImage)}</button><div><b>${esc(data.name)}さん</b><small><span>スタンプ ${total()}個</span><span>旅とも ${encounterItems('friends').length}人</span><span>投稿 ${myPostTotal}件</span></small></div><button class="kt-wide" onclick="profile()">名前と顔の絵を変える</button></section>`
 :`<section class="kt-do" aria-label="ログイン"><h2>ログインすると、記録が残ります</h2><p>写真をのせたり、準備のチェックを残したりできます。見るだけなら、ログインはいりません。</p><button class="kt-go" onclick="showLogin()">${ktIcon('me')}<span>ログインする</span></button></section>`;
 return `<div class="kt-page kt-me"><h1 class="kt-title">サポート</h1><section class="kt-block" aria-label="こまったとき"><h2>こまったとき</h2><div class="kt-list">${ktRow('chat','相談する','日本語でお手伝いします',"go('support')")}${ktRow('help','使い方を見る','',"showQuickGuide()")}</div></section>${top}
 <section class="kt-block" aria-label="旅のこと"><h2>旅のこと</h2><div class="kt-list">${ktRow('assets/voyage-hero.webp','ご予約と旅の準備','持ち物や書類のチェック',"go('trip')")}${ktRow('assets/ports/y-yamashita.webp','旅の予定表','自分の予定も足せます',"go('plan')")}${ktRow('assets/ports/h-goryokaku.webp','寄港地のツアー',(data.tourBookings||[]).length?`お申し込み済み ${(data.tourBookings||[]).length}件`:'港での観光をえらぶ',"go('tours')")}</div></section>
 <section class="kt-block" aria-label="思い出"><h2>思い出</h2><div class="kt-list">${ktRow('stamp','スタンプ帳',`${Object.keys(data.visits).length}港 ・ スタンプ${total()}個`,"go('stamp')")}${signed?ktRow('camera','自分の投稿',`${myPostTotal}件`,'showMyPosts()'):''}</div></section>
 <details class="kt-drawer"><summary>アカウントとデータ</summary>${signed?`<div id="account-sync">${accountStatus()}</div><button onclick="exportAccount()">自分のデータをダウンロード</button>`:''}<button onclick="showCommunityRules()">ご利用案内</button>${signed?'<button onclick="accountLink(event)">ログアウト</button>':''}${guestImportPanel()}${feedbackIsAdmin?'<h3>管理者メニュー</h3><button onclick="loadFeedback()">改善要望</button><button onclick="showReports()">投稿の通報</button><button onclick="showAudit()">操作履歴</button><button onclick="showBackups()">バックアップ</button>':''}</details></div>`
}
myPage=ktMe;

/* ---------- 下のメニュー3つ・もどるボタン ---------- */
const ktBaseGo=go;
go=function(next){if(ktMainTabs.includes(next))ktFrom=next;ktBaseGo(next)};
const ktBaseRender=render;
/* kt-31: 動かない背景 (空・お日さま・港の影絵・波)。空の色は時間で、港の影絵は場面で変わる */
const ktPorts={
 y:'<svg viewBox="0 0 400 110" preserveAspectRatio="xMidYMax meet"><g fill="currentColor"><path d="M58 110V30l4-7h20l4 7v80zM98 110V62q12-10 24 0v48zM126 110V70q11-9 22 0v40zM152 110V78q10-8 20 0v32zM186 110V50q36 8 36 60zM334 110V90l10-8 10 8 10-8 10 8 10-8 10 8v20zM274 110l13-48h6l13 48h-6l-10-38-10 38z"/><circle cx="290" cy="62" r="5"/></g><g fill="none" stroke="currentColor"><circle cx="290" cy="62" r="37" stroke-width="4"/><path d="M290 25v74M253 62h74M264 36l52 52M316 36l-52 52" stroke-width="1.6"/></g></svg>',
 h:'<svg viewBox="0 0 400 110" preserveAspectRatio="xMidYMax meet"><g fill="currentColor"><path d="M0 110C40 102 70 54 118 41c20-5 32-1 48 5 42 16 62 56 104 64zM114 42V22h3v20zM125 40V15h3v25zM137 41V25h3v16zM262 110V86h22v24zM268 86V72l5-9 5 9v14zM272 63v-9h2v9zM269 57h8v2h-8zM316 110V46h8v64zM301 46l7-15h24l7 15-6 6h-26zM319 31V17h2v14zM346 110V92l9-7 9 7 9-7 9 7 9-7 9 7v18z"/></g></svg>'
};
function ktBackdrop(){
 let el=document.getElementById('kt-sky');
 if(!el){el=document.createElement('div');el.id='kt-sky';el.setAttribute('aria-hidden','true');el.innerHTML='<div class="kt-sea"><i class="kt-sky-orb"></i><i class="kt-sky-port"></i><i class="kt-w1"></i><i class="kt-w2"></i><i class="kt-w3"></i></div>';document.body.prepend(el);document.documentElement.classList.add('kt-sky-on')}
 const h=new Date().getHours();
 document.documentElement.dataset.ktTime=window.ktTimeTest||(h>=5&&h<10?'morning':h>=10&&h<16?'day':h>=16&&h<19?'evening':'night');
 const p=onboard()?'h':'y';
 if(el.dataset.port!==p){el.dataset.port=p;el.querySelector('.kt-sky-port').innerHTML=ktPorts[p]}
}
setInterval(ktBackdrop,300000);
render=function(){
 ktBaseRender();
 const main=ktMainTabs.includes(tab);
 if(main)ktFrom=tab;
 $('#nav').innerHTML=[['community','people','つながる'],['home','house','ホーム'],['mypage','help','サポート']].map(([id,i,n])=>`<button class="${id==='home'?'is-home ':''}${ktFrom===id?'active':''}" onclick="go('${id}')" ${ktFrom===id?'aria-current="page"':''}><span class="navicon">${ktIcon(i)}</span>${n}</button>`).join('');
 if(!main)$('#main').insertAdjacentHTML('afterbegin',`<button class="kt-back" onclick="go('${ktFrom}')">${ktIcon('back')}<span>「${{home:'ホーム',community:'つながる',mypage:'サポート'}[ktFrom]}」にもどる</span></button>`);
 if(tab==='portMap')ktMapTidy();
 document.body.dataset.ktTab=tab;
 ktBackdrop();
 ktSceneBar();
 /* 画面が変わったときだけ、ふわっと出す (同じ画面の描き直しでは動かさない) */
 const m=$('#main');if(ktShown!==tab){ktShown=tab;m.classList.add('kt-enter');clearTimeout(ktEnterT);ktEnterT=setTimeout(()=>m.classList.remove('kt-enter'),900)}
};
/* はじめて開いたときの4枚の案内は自動では出さない (開いたらすぐ「いま、すること」が見えるように)。
   案内は「サポート」→「使い方を見る」からいつでも見られる。 */
/* 上の帯のロゴ: 丸い印 + 濃い色の文字 (かんたん版だけ) */
{const b=document.querySelector('header .brand');if(b)b.innerHTML=`<svg class="brand-logo" viewBox="0 0 206 60" role="img" aria-label="NIPPON CRUISE ニッポンクルーズ"><image href="assets/logo-ship.png" x="0" y="1" width="74" height="58" preserveAspectRatio="xMidYMid meet"/><text font-family="'Helvetica Neue',Arial,sans-serif" font-size="21" font-weight="700" letter-spacing="3.2" fill="#1d2c55"><tspan x="86" y="27">NIPPON</tspan><tspan x="86" y="52">CRUISE</tspan></text></svg>`}
if(document.querySelector('#modal .voyage-onboarding'))closeModal();
render();
