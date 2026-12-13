// Reading: dialogues with tap-to-translate words and read-aloud.

var _rdW="",_rdTmr=null,_rdRun=0,_rdPlaying=false,_rdAllTokens=[],_rdActiveDlg=[],_rdDlgTitle="محادثة ١ — التحيات",_rdBackScreen='s-rd-menu';
function rdOpenDlg(n){
  _rdActiveDlg=(n===2)?_RD2:_RD;
  _rdDlgTitle=(n===2)?"محادثة ٢ — التعارف الرسمي":"محادثة ١ — التحيات";
  _rdBackScreen='s-rd-menu';
  rdOpen();
}
function rdOpenL2(n){
  var item=_RD_L2[n];
  if(!item)return;
  _rdActiveDlg=[item];
  _rdDlgTitle="📖 نص "+item.scene+" — "+item.title;
  _rdBackScreen='s-rd2-menu';
  rdOpen();
}
function rdOpen(){
  rdStopPlay();
  var _rt=document.getElementById("rd-title"), _tp=_rdDlgTitle.split(" — ");
  if(_tp.length>1){ _rt.textContent=_tp.shift(); var _sub=document.createElement("div"); _sub.dir="auto"; _sub.style.fontSize=".8em"; _sub.textContent=_tp.join(" — "); _rt.appendChild(_sub); } else _rt.textContent=_rdDlgTitle;
  var h=""; _rdAllTokens=[]; var lineIdx=0;

  // Preload first 3 lines in background for lower latency
  setTimeout(function(){
    var lines=[]; _rdActiveDlg.forEach(function(sc){ sc.lines.forEach(function(l){ lines.push(l.de); }); });
  }, 800);
  _rdActiveDlg.forEach(function(sc){
    h+='<div class="rd-scene">مشهد '+sc.scene+'</div>';
    sc.lines.forEach(function(ln){
      var tokens=ln.tokens||ln.de.split(" ").map(function(w){return {t:w,ar:"—"};});
      var tHtml=tokens.map(function(tk){
        if(!/[A-Za-zÀ-ɏ぀-ヿ一-鿿]/.test(tk.t)) return '<span class="rd-p">'+tk.t+'</span>'; // … – / 。 are not words
        var gi=_rdAllTokens.length;
        _rdAllTokens.push({text:tk.t,lineEl:lineIdx});
        var cls="rd-w"+(tk.phrase?" rd-phrase":"");
        var st=tk.t.replace(/\\/g,"\\\\").replace(/'/g,"\\'");
        var sa=tk.ar.replace(/\\/g,"\\\\").replace(/'/g,"\\'");
        var sr=(tk.rd||"").replace(/\\/g,"\\\\").replace(/'/g,"\\'");
        return '<button class="'+cls+'" id="rdt'+gi+'" onclick="rdTap(this,\''+st+'\',\''+sa+'\',event,\''+sr+'\')" type="button">'+tk.t+'</button>';
      }).join(" ");
      h+='<div class="rd-line"><div class="rd-spk">'+ln.spk+'</div><div class="rd-de">'+tHtml+'</div>'+(ln.rd?'<div class="rd-rd" dir="ltr">'+ln.rd+'</div>':'')+'<div class="rd-ar">'+ln.ar+'</div></div>';
      lineIdx++;
    });
  });
  document.getElementById("rd-body").innerHTML=h;
  goTo("s-rd");
}
function rdTap(el,word,ar,e,rd){
  if(e&&e.stopPropagation)e.stopPropagation();
  var ws=document.querySelectorAll(".rd-w.lit");
  for(var i=0;i<ws.length;i++)ws[i].classList.remove("lit");
  el.classList.add("lit"); _rdW=word;
  document.getElementById("rd-pop-de").textContent=rd?word+" · "+rd:word; // Japanese: the word and how it is read
  document.getElementById("rd-pop-ar").textContent=(ar&&ar!=="—")?ar:"—";
  document.getElementById("rd-pop").style.display="block";
}
function rdClosePop(){
  document.getElementById("rd-pop").style.display="none";
  var ws=document.querySelectorAll(".rd-w.lit");
  for(var i=0;i<ws.length;i++)ws[i].classList.remove("lit");
}
function rdSpeak(){
  if(!_rdW)return;
  window.speechSynthesis.cancel();
  var slow=_spkSlow;
  function viaDevice(){
    var u=new SpeechSynthesisUtterance(_rdW);
    u.lang=COURSE.speechLang; u.rate=slow?DEVICE_SLOW:0.85; u.pitch=1.05;
    var v=_getBestVoice()||_ttsVoice;
    if(v) u.voice=v;
    window.speechSynthesis.speak(u);
  }
  if(!tzClipPlay(ttsClean(_rdW),null,viaDevice)) viaDevice();
}
function rdHighlightLine(lineIdx){
  var ws=document.querySelectorAll(".rd-w.playing");
  for(var i=0;i<ws.length;i++)ws[i].classList.remove("playing");
  var first=-1;
  for(var t=0;t<_rdAllTokens.length;t++){
    if(_rdAllTokens[t].lineEl===lineIdx){
      var el=document.getElementById("rdt"+t);
      if(el){el.classList.add("playing");if(first<0)first=t;}
    }
  }
  if(first>=0){var fe=document.getElementById("rdt"+first);if(fe)fe.scrollIntoView({block:"center",behavior:"smooth"});}
}
var _rdPaused=false, _rdPauseIdx=0;
function rdGetAllLines(){
  var a=[];
  _rdActiveDlg.forEach(function(sc){sc.lines.forEach(function(l){a.push(l);});});
  return a;
}
function rdPlayFrom(startIdx){
  var pb=document.getElementById("rd-pause-btn");
  if(pb){pb.disabled=false;pb.style.opacity="1";pb.style.display="";} // shown only while playing or paused
  var allLines=rdGetAllLines();
  var i=startIdx, run=++_rdRun;
  function nxt(){
    if(!_rdPlaying||run!==_rdRun){return;}
    if(i>=allLines.length){rdStopPlay();return;}
    _rdPauseIdx=i;
    rdHighlightLine(i);
    window.speechSynthesis.cancel();
    var text=ttsClean(allLines[i].de);
    i++;
    function done(){if(_rdPlaying&&run===_rdRun)_rdTmr=setTimeout(nxt,400);}
    function viaDevice(){
      var u=new SpeechSynthesisUtterance(text);
      u.lang=COURSE.speechLang; u.rate=1.0; u.pitch=1.05;
      var v=_getBestVoice()||_ttsVoice;
      if(v) u.voice=v;
      u.onend=done;
      window.speechSynthesis.speak(u);
    }
    if(!tzClipPlay(text,done,viaDevice)) viaDevice();
  }
  nxt();
}
function rdPlayToggle(){
  if(_rdPlaying){rdStopPlay();return;}
  if(_rdPaused){
    // resume
    _rdPaused=false;
    _rdPlaying=true;
    document.getElementById("rd-play-btn").textContent="⏹ إيقاف";
    var pb=document.getElementById("rd-pause-btn");
    if(pb)pb.textContent="⏸";
    rdPlayFrom(_rdPauseIdx);
    return;
  }
  _rdPaused=false;
  _rdPauseIdx=0;
  rdStopPlay();
  _rdPlaying=true;
  document.getElementById("rd-play-btn").textContent="⏹ إيقاف";
  var pb=document.getElementById("rd-pause-btn");
  if(pb)pb.textContent="⏸";
  rdPlayFrom(0);
}
function rdPauseToggle(){
  if(!_rdPlaying&&!_rdPaused)return;
  var pb=document.getElementById("rd-pause-btn");
  if(_rdPaused){
    // resume
    _rdPaused=false;
    _rdPlaying=true;
    if(pb)pb.textContent="⏸";
    document.getElementById("rd-play-btn").textContent="⏹ إيقاف";
    rdPlayFrom(_rdPauseIdx);
  } else {
    // pause
    _rdPaused=true;
    _rdPlaying=false; _rdRun++;
    window.speechSynthesis.cancel();
    if(_rdTmr){clearTimeout(_rdTmr);_rdTmr=null;}
    if(pb)pb.textContent="▶";
    document.getElementById("rd-play-btn").textContent="▶ استكمال";
  }
}
function rdStopPlay(){
  _rdRun++; _rdPlaying=false; _rdPaused=false; _rdPauseIdx=0;
  window.speechSynthesis.cancel();
  if(_rdTmr){clearTimeout(_rdTmr);_rdTmr=null;}
  var pb=document.getElementById("rd-pause-btn");
  if(pb){pb.textContent="⏸";pb.style.display="none";}
  var ws=document.querySelectorAll(".rd-w.playing");
  for(var i=0;i<ws.length;i++)ws[i].classList.remove("playing");
  _rdPaused=false;
  var btn=document.getElementById("rd-play-btn");
  if(btn)btn.textContent="▶ اسمع المحادثة";
  var pb=document.getElementById("rd-pause-btn");
  if(pb)pb.textContent="⏸";
}
document.addEventListener("click",function(e){
  var p=document.getElementById("rd-pop");
  if(!p||p.style.display==="none")return;
  var t=e.target;
  while(t){
    if(t.id==="rd-pop"||(t.className&&typeof t.className==="string"&&t.className.indexOf("rd-w")>=0))return;
    t=t.parentElement;
  }
  rdClosePop();
});

// Leaving the app (home button, back gesture, screen off) stops reading playback, so it never keeps going in the background
document.addEventListener('visibilitychange',function(){if(document.hidden&&(_rdPlaying||_rdTmr))rdStopPlay();});
