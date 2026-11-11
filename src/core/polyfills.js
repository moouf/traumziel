// Fallbacks for browsers without speech synthesis (some in-app browsers), so the app never stops on a missing API.

// لو المتصفح (زي بعض متصفحات التطبيقات) مافيهوش نطق، التطبيق كان بيقف كله — بديل صامت
if(!window.speechSynthesis) {
  window.speechSynthesis = { speak:function(){}, cancel:function(){}, pause:function(){}, resume:function(){}, getVoices:function(){ return []; }, speaking:false, onvoiceschanged:null };
}
if(!window.SpeechSynthesisUtterance) { window.SpeechSynthesisUtterance = function(t){ this.text = t; }; }
