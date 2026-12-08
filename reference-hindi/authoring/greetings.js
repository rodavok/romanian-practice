"use strict";
/* Motu's Hindi greetings on the home page (a streak reward, src/rewards.js). Each line opens at unit u and
   may use only forms the ledger has taught by then: tools/validate.js checks every word. Lines never assume
   the learner's gender (no कैसे हैं, no -ते/-ती हैं about आप), and Motu's own lines use invariant words
   (ठीक, ख़ुश) so Motu needs no gender either. if: "yesterday" shows a line only after a day with practice. */
module.exports = [
  {u:1, hi:"नमस्ते!", en:"Hello!"},
  {u:1, hi:"नमस्ते जी!", en:"Hello! (politely)"},
  {u:1, hi:"मैं यहाँ हूँ!", en:"I'm here!"},
  {u:1, hi:"आप ठीक हैं?", en:"Are you well?"},
  {u:2, hi:"आज मैं बहुत ख़ुश हूँ!", en:"I'm very happy today!"},
  {u:2, hi:"आज मौसम कैसा है?", en:"How's the weather today?"},
  {u:5, hi:"आइए, बैठिए!", en:"Come in, sit down!"},
  {u:5, hi:"आज हिन्दी पढ़िए!", en:"Read some Hindi today!"},
  {u:5, hi:"मुझे हिन्दी बहुत पसंद है।", en:"I like Hindi a lot."},
  {u:5, hi:"आज क्या पढ़ना है?", en:"What are we reading today?"},
  {u:6, hi:"हिन्दी बहुत अच्छी भाषा है।", en:"Hindi is a very good language."},
  {u:6, hi:"हिन्दी सीखना मुश्किल नहीं है।", en:"Learning Hindi isn't hard."},
  {u:6, hi:"आज बहुत अच्छा दिन है।", en:"Today is a very good day."},
  {u:6, hi:"आज कुछ नया सीखना है।", en:"There's something new to learn today."},
  {u:10, hi:"हिन्दी बोलिए!", en:"Speak Hindi!"},
  {u:11, hi:"कल आपने बहुत अच्छा काम किया!", en:"You did very good work yesterday!", if:"yesterday"},
  {u:11, hi:"आपने मुझे बहुत ख़ुश किया!", en:"You've made me very happy!"},
  {u:13, hi:"हिन्दी सीखने में मज़ा आता है।", en:"Learning Hindi is fun."},
  {u:13, hi:"हिन्दी सुनना मुझे अच्छा लगता है।", en:"I like listening to Hindi."},
  {u:13, hi:"रोज़ थोड़ा पढ़ना चाहिए।", en:"A little study every day is the way."},
  {u:15, hi:"अब आपको थोड़ी हिन्दी आती है!", en:"Now you know a little Hindi!"},
  {u:15, hi:"थोड़ी हिन्दी हो जाए?", en:"How about a little Hindi?"},
  {u:16, hi:"मैंने आपका इंतज़ार किया।", en:"I've been waiting for you."}
];
