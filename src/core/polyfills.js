// Fallbacks for browsers without speech synthesis (some in-app browsers), so the app never stops on a missing API.

// If the browser has no speech synthesis (some in-app browsers), the whole app used to stop. This is a silent stand-in
if(!window.speechSynthesis) {
  window.speechSynthesis = { speak:function(){}, cancel:function(){}, pause:function(){}, resume:function(){}, getVoices:function(){ return []; }, speaking:false, onvoiceschanged:null };
}
if(!window.SpeechSynthesisUtterance) { window.SpeechSynthesisUtterance = function(t){ this.text = t; }; }
