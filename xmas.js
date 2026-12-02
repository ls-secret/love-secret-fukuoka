/* 季節の演出（自動で切り替わります）
   ・クリスマス：2026/12/1〜12/25 … 雪＋小さな🎄🎁
   ・お正月　　：2026/12/26〜2027/1/7 … 小さな🎍・鏡餅・だるま
   ・1/8以降は自動で元に戻ります
   確認用：URLの末尾に ?xmas=1 （クリスマス）／ ?newyear=1 （お正月）を付けると、期間外でも表示されます */
(function(){
  try{
    var now=Date.now();
    var xmas = now>=Date.parse('2026-12-01T00:00:00+09:00') && now<=Date.parse('2026-12-25T23:59:59+09:00');
    var ny   = now>=Date.parse('2026-12-26T00:00:00+09:00') && now<=Date.parse('2027-01-07T23:59:59+09:00');
    if(/[?&]xmas=1/.test(location.search)){ xmas=true; ny=false; }
    if(/[?&]newyear=1/.test(location.search)){ ny=true; xmas=false; }
    if(!xmas && !ny) return;

    /* 0) 小さなモチーフがゆっくり舞う（見た目だけ・タップの邪魔をしません） */
    var SVG_DARUMA='<svg viewBox="0 0 40 44" width="100%" height="100%"><ellipse cx="20" cy="26" rx="16" ry="17" fill="#D93A3A"/><ellipse cx="20" cy="22" rx="10.5" ry="8.5" fill="#FFF3E6"/><circle cx="16" cy="21" r="1.6" fill="#333"/><circle cx="24" cy="21" r="1.6" fill="#333"/><path d="M16 27q4 3 8 0" stroke="#333" stroke-width="1.2" fill="none"/><path d="M14 36q6 4 12 0" stroke="#E8C26B" stroke-width="2" fill="none"/></svg>';
    var SVG_MOCHI='<svg viewBox="0 0 40 44" width="100%" height="100%"><ellipse cx="20" cy="36" rx="16" ry="6" fill="#FFF8F0" stroke="#E8D5C4"/><ellipse cx="20" cy="27" rx="12" ry="6" fill="#fff" stroke="#E8D5C4"/><ellipse cx="20" cy="20" rx="8" ry="5" fill="#fff" stroke="#E8D5C4"/><circle cx="20" cy="12" r="5.5" fill="#F29B38"/><path d="M20 7q2-4 5-3" stroke="#4E9A4B" stroke-width="2" fill="none"/></svg>';
    var items = xmas ? ['🎄','🎁','🎄','🎁','⭐','🔔'] : ['🎍','SVG_MOCHI','SVG_DARUMA','🎍','SVG_MOCHI','SVG_DARUMA'];
    var mcss='.xm-item{position:fixed;top:-48px;pointer-events:none;z-index:9999;line-height:1;opacity:.9;'+
      'font-family:"Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif;'+
      'animation:xmFall linear infinite;will-change:transform}'+
      '@keyframes xmFall{0%{transform:translate3d(0,0,0) rotate(-12deg)}25%{transform:translate3d(calc(var(--dx)*.5),28vh,0) rotate(10deg)}'+
      '50%{transform:translate3d(calc(var(--dx)*-.3),58vh,0) rotate(-8deg)}75%{transform:translate3d(calc(var(--dx)*.6),88vh,0) rotate(12deg)}100%{transform:translate3d(var(--dx),118vh,0) rotate(-6deg)}}'+
      '@media (prefers-reduced-motion:reduce){.xm-item{display:none}}';
    var ms=document.createElement('style'); ms.textContent=mcss; document.head.appendChild(ms);
    var N = (window.innerWidth<600)?9:14;
    for(var i=0;i<N;i++){
      var it=items[i%items.length], d=document.createElement('div');
      var size=15+Math.floor(Math.random()*9);      /* 15〜23px：小さめ */
      d.className='xm-item'; d.setAttribute('aria-hidden','true');
      if(it==='SVG_MOCHI'||it==='SVG_DARUMA'){ d.innerHTML=(it==='SVG_MOCHI'?SVG_MOCHI:SVG_DARUMA); d.style.width=(size+9)+'px'; d.style.height=(size+9)+'px'; }
      else{ d.textContent=it; d.style.fontSize=size+'px'; }
      /* 中央（文字の読める部分）は避けて、画面の左右の端だけに配置 */
      d.style.left=((i%2===0)?(Math.random()*11+1):(Math.random()*11+86))+'%';
      d.style.setProperty('--dx',(Math.random()*20-10)+'px');
      d.style.animationDuration=(26+Math.random()*20)+'s';
      d.style.animationDelay=(-Math.random()*40)+'s';
      document.body.appendChild(d);
    }
    if(!xmas) return;                              /* お正月は雪・クリスマス写真は出さない */

    /* 1) ふんわり雪（見た目だけ・タップの邪魔をしません） */
    var css='.xmas-snow{position:fixed;inset:0;pointer-events:none;z-index:9998;opacity:.85;'+
      'background-image:radial-gradient(circle,#F7C6D4 0 3px,transparent 4px),radial-gradient(circle,#F3B3C6 0 2px,transparent 3px),radial-gradient(circle,#fff 0 4px,transparent 5px);'+
      'background-size:180px 220px,120px 160px,260px 300px;background-position:0 0,40px 60px,90px 120px;animation:xmasSnow 22s linear infinite}'+
      '@keyframes xmasSnow{to{background-position:30px 220px,10px 160px,60px 300px}}'+
      '@media (prefers-reduced-motion:reduce){.xmas-snow{animation:none}}';
    var st=document.createElement('style'); st.textContent=css; document.head.appendChild(st);
    var sn=document.createElement('div'); sn.className='xmas-snow'; sn.setAttribute('aria-hidden','true');
    document.body.appendChild(sn);

    /* 2) セラピスト写真をクリスマス版に */
    var map={'cast-natsuki-n1.jpg':'xmas-natsuki.jpg','cast-yuri-9.JPG':'xmas-yuri.jpg','cast-hajime-3.JPG':'xmas-hajime.jpg','cast-ibuki-1.jpg':'xmas-ibuki.jpg','cast-leo-1.JPG':'xmas-leo.jpg'};
    function swap(img){
      if(!img||img.tagName!=='IMG'||img.dataset.xmas) return;
      var s=img.getAttribute('src')||'';
      for(var k in map){
        if(s.slice(-k.length)===k){
          img.dataset.xmas='1';
          (function(img,xs){
            var t=new Image();                    /* 写真ファイルがある時だけ切り替える */
            t.onload=function(){
              if(img.classList.contains('m3-cast-photo')||img.classList.contains('m3-cast-photo-lg')){
                img.src=xs;                       /* 一覧のカード：差し替え */
              }else{
                var c=img.cloneNode(true);        /* 詳細の写真列：先頭に追加（元の写真も残る） */
                c.dataset.xmas='1'; c.src=xs;
                img.parentNode.insertBefore(c,img);
              }
            };
            t.src=xs;
          })(img,map[k]);
          return;
        }
      }
    }
    function run(root){ (root.querySelectorAll?root.querySelectorAll('img'):[]).forEach(swap); }
    run(document);
    new MutationObserver(function(ms){
      ms.forEach(function(m){ m.addedNodes.forEach(function(n){ if(n.nodeType===1){ if(n.tagName==='IMG') swap(n); else run(n); } }); });
    }).observe(document.body,{childList:true,subtree:true});
  }catch(e){}
})();
