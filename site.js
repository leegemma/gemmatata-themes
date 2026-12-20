const $ = q => document.querySelector(q);
const live = location.hostname === 'leegemma.github.io';
const end = Date.parse('2027-01-01T00:00:00+09:00');
const sale = $('#buy').href;
const file = 'https://github.com/leegemma/gemmatata-themes/releases/download/grass-v1/grass.ktheme';
const event = (name, themeId = 'grass-v1') => {
  if (live && window.gtag) gtag('event',name,{theme_id:themeId,transport_type:'beacon'});
};
function update(){
  const current = Date.now() < end;
  if ($('#action').dataset.active===String(current)) return;
  $('#action').dataset.active=String(current);
  if(current){
    $('#action').innerHTML='<a class="cta" id="download" href="'+file+'">테마 다운로드 <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/></svg></a>';
    $('#download').onclick=e=>{
      if(Date.now()>=end){e.preventDefault();update();return}
      event('theme_download_click');
    };
  }else{
    $('#badge').textContent='무료 공유 종료';
    $('#until').textContent='리틀리에서 연두잔디 테마를 선택해 주세요.';
    $('#action').innerHTML='<a class="cta" href="'+sale+'">리틀리에서 구매하기 ↗</a>';
    $('#action a').onclick=()=>event('grass_shop_click');
  }
}
function updateChristmas(id, tag, filename, post){
  const current=Date.now()<end;
  const action=$('#'+id+'-action');
  if(action.dataset.active===String(current)) return;
  action.dataset.active=String(current);
  if(current){
    const url='https://github.com/leegemma/gemmatata-themes/releases/download/'+tag+'/'+filename;
    action.innerHTML='<a class="cta" href="'+url+'">테마 다운로드 <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/></svg></a>';
    action.querySelector('a').onclick=e=>{
      if(Date.now()>=end){e.preventDefault();updateChristmas(id,tag,filename,post);return}
      event('theme_download_click',tag);
    };
  }else{
    $('#'+id+'-badge').textContent='무료 공유 종료';
    $('#'+id+'-until').textContent='무료 공유 기간이 끝났어요.';
    action.innerHTML='<a class="cta" href="https://blog.naver.com/pinbeemo/'+post+'">테마 소개 보기 ↗</a>';
  }
}
function updateThemes(){
  update();
  updateChristmas('chiikawa-christmas','chiikawa-christmas-v1','chiikawa-christmas.ktheme','224522856491');
  updateChristmas('rakko','rakko-christmas-v1','rakko.ktheme','224523231150');
}
updateThemes();setInterval(updateThemes,30000);addEventListener('pageshow',updateThemes);
$('#buy').onclick=()=>{if(live && window.gtag) gtag('event','theme_shop_click',{transport_type:'beacon'})};
const dialog=$('dialog');
document.querySelectorAll('.photo').forEach(btn=>btn.onclick=()=>{
  const img=btn.querySelector('img');
  $('dialog img').src=img.src;$('dialog img').alt=img.alt;dialog.showModal();
});
dialog.onclick=e=>{if(e.target.tagName!=='IMG')dialog.close()};
$('#share').onclick=async()=>{
  const url=location.origin+location.pathname;
  try{
    if(navigator.share){await navigator.share({title:document.title,url});return}
    await navigator.clipboard.writeText(url);$('output').textContent='페이지 주소를 복사했어요';
    setTimeout(()=>$('output').textContent='',2300);
  }catch(e){if(e.name!=='AbortError') prompt('페이지 주소를 복사해 주세요',url)}
};
function script(src){
 const s=document.createElement('script');s.async=true;s.src=src;s.crossOrigin='anonymous';document.head.append(s);
}
if(live){
 window.dataLayer=window.dataLayer||[];
 window.gtag=function(){dataLayer.push(arguments)};
 gtag('js',new Date());gtag('config','G-1B25PKP3B8');
 script('https://www.googletagmanager.com/gtag/js?id=G-1B25PKP3B8');
 const box=$('#ad');box.hidden=false;
 script('https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-2943765247691714');
 (window.adsbygoogle=window.adsbygoogle||[]).push({});
 new MutationObserver(()=>{if($('ins').dataset.adStatus==='unfilled')box.hidden=true}).observe($('ins'),{attributes:true});
}
