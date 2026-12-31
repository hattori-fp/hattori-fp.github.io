// アクセス解析（Googleアナリティクス）と、その説明文
(function(){
  var ID='G-6CTV8ESNQM',off=false;
  // ?me=1 で開いた端末は数えない（?me=0 で元に戻す）
  try{
    var m=/[?&]me=([01])/.exec(location.search);
    if(m){m[1]==='1'?localStorage.setItem('nocount','1'):localStorage.removeItem('nocount')}
    off=localStorage.getItem('nocount')==='1';
    if(m)alertBar(off?'この端末の閲覧は、数えない設定にしました':'この端末の閲覧を、数える設定に戻しました');
  }catch(e){}
  if(!off&&location.hostname==='hattori-fp.github.io'){
    window.dataLayer=window.dataLayer||[];
    window.gtag=function(){dataLayer.push(arguments)};
    gtag('js',new Date());
    gtag('config',ID,{allow_google_signals:false,allow_ad_personalization_signals:false});
    var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+ID;
    document.head.appendChild(s);
  }
  var p=document.createElement('p');
  p.style.cssText='margin:12px 0 0;font-size:14px;line-height:1.8';
  p.innerHTML='このサイトでは、読まれている記事を知るためにGoogleアナリティクスを使っています。Cookieを使い、見たページなどの情報をGoogleに送りますが、お名前や連絡先は集めていません。<a href="https://policies.google.com/technologies/partner-sites?hl=ja" target="_blank" rel="noopener" style="color:inherit;text-decoration:underline">Googleによる情報の使い方</a>';
  // <html data-note="short"> のページは、短い説明文にする
  if(document.documentElement.getAttribute('data-note')==='short'){p.style.wordBreak='keep-all';p.innerHTML='閲覧数を知るため、<wbr>Googleアナリティクス<wbr>（Cookie）を<wbr>使っています。<wbr><a href="https://policies.google.com/technologies/partner-sites?hl=ja" target="_blank" rel="noopener" style="color:inherit;text-decoration:underline;white-space:nowrap">くわしく見る</a>'}
  var fs=document.querySelectorAll('footer'),f=fs[fs.length-1],end=document.querySelector('p.src.end');
  if(f){
    var last=f.lastElementChild;
    if(last&&last.tagName==='DIV'){if(getComputedStyle(last).display==='flex')p.style.margin='-16px 0 0';last.appendChild(p)}else f.appendChild(p);
  }else if(end){p.className='src';end.insertAdjacentElement('afterend',p)}
  else (document.querySelector('.wrap,main')||document.body).appendChild(p);
  function alertBar(t){
    var d=document.createElement('div');d.textContent=t;
    d.style.cssText='position:fixed;left:16px;right:16px;bottom:72px;z-index:99;background:#0B1B33;color:#fff;border:2px solid #fff;border-radius:12px;padding:12px 14px;font-size:16px;line-height:1.6;text-align:center';
    document.body.appendChild(d);setTimeout(function(){d.remove()},6000);
  }
})();
