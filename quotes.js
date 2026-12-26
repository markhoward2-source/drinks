/* Rotating lines from The Great Gatsby (1925) */
let QUOTES=[
  'In his blue gardens men and girls came and went like moths among the whisperings and the champagne and the stars.',
  'I had taken two finger-bowls of champagne, and the scene had changed before my eyes into something significant, elemental, and profound.',
  'I have been drunk just twice in my life, and the second time was that afternoon.',
  'Open the whiskey, Tom, and I’ll make you a mint julep.'
];
let quoteNo=Math.floor(Math.random()*QUOTES.length);
/* a leading ~ marks a line of our own, shown without quote marks */
function quote(){const t=QUOTES[quoteNo++%QUOTES.length];$('quote').textContent=t[0]==='~'?t.slice(1):'“'+t+'”'}
function setQuotes(list){QUOTES=list;quoteNo=Math.floor(Math.random()*list.length);quote()}
quote();setInterval(quote,12000);
