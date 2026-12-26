/* Literary looks: swaps the crest, names, quotes and bottom-bar icons. Gatsby is what the page ships with. */
const THEMES={"dracula": {"tabs": ["The Crypt", "Untasted"], "scale": "The Blood Scale", "levels": [["Staked", "Never again"], ["Pale Shadow", "Looks the part, doesn’t do it for me"], ["Passing Guest", "I enjoy it now and then"], ["Night Caller", "A trusty favourite of mine"], ["Life’s Blood", "The one I keep reaching for"]], "quotes": ["I have dined already, and I do not sup.", "Listen to them, the children of the night. What music they make!", "Welcome to my house! Enter freely and of your own will!"], "bg": "#0e0708", "crest": "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" fill=\"none\" stroke=\"currentColor\" style=\"color:var(--gold)\" stroke-width=\"1.2\"><path d=\"M2 14C6 6 9 9 10 12l2-5 2 5c1-3 4-6 8 2-3-2-4 0-5 2-2-2-3-1-5 3-2-4-3-5-5-3-1-2-2-4-5-2z\" fill=\"currentColor\" stroke=\"none\"/></svg>", "nav": {"browse": "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" fill=\"none\" stroke=\"currentColor\" style=\"color:var(--gold)\" stroke-width=\"1.3\"><path d=\"M12 2C7 5 5 7 5 11v11h14V11c0-4-2-6-7-9z\"/><path d=\"M12 8v9M9 11h6\"/></svg>", "compare": "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" fill=\"none\" stroke=\"currentColor\" style=\"color:var(--gold)\" stroke-width=\"1.3\"><path d=\"M12 2l2 3-2 2-2-2zM12 7v14M7 22h10M4 8c3 2 5-1 8 0 3-1 5 2 8 0\"/><path d=\"M4 8l-2 6c1 3 3 3 4 0zM20 8l-2 6c1 3 3 3 4 0z\"/></svg>", "add": "<svg viewBox=\"-2 -2 76 76\" aria-hidden=\"true\"><path d=\"M36 2C48 22 62 34 62 47a26 24 0 0 1-52 0C10 34 24 22 36 2z\" fill=\"var(--gold)\" stroke=\"#b8976a\" stroke-width=\"1.5\"/><path d=\"M36 36V56M26 46H46\" stroke=\"var(--on)\" stroke-width=\"3\" fill=\"none\"/></svg>", "pour": "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" fill=\"none\" stroke=\"currentColor\" style=\"color:var(--gold)\" stroke-width=\"1.3\"><path d=\"M5 3h14c0 7-3 10-7 10S5 10 5 3z\"/><path d=\"M12 13v3M10 17.500l2-1.500 2 1.500-2 1.500zM12 19v2M7 22c2-1 8-1 10 0\"/><path d=\"M6 7c3 2 4-1 6 0s3 2 6 0\"/></svg>", "cog": "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" fill=\"none\" stroke=\"currentColor\" style=\"color:var(--gold)\" stroke-width=\"1.3\"><circle cx=\"12\" cy=\"12\" r=\"10\"/><circle cx=\"12\" cy=\"12\" r=\"2\"/><path d=\"M12 2c3 3 3 5 0 8-3-3-3-5 0-8zM12 22c-3-3-3-5 0-8 3 3 3 5 0 8zM2 12c3-3 5-3 8 0-3 3-5 3-8 0zM22 12c-3 3-5 3-8 0 3-3 5-3 8 0z\"/></svg>"}}};
const NAVIDS=['browse','compare','add','pour','cog'];
const GATSBY={levels:SCALE.slice(1).map(a=>a.slice()),quotes:QUOTES.slice(),nav:Object.fromEntries(NAVIDS.map(i=>[i,$(i).querySelector('svg').outerHTML]))};
function applyTheme(n){
  const t=THEMES[n];
  SCALE.slice(1).forEach((a,i)=>{[a[0],a[1]]=t?t.levels[i]:GATSBY.levels[i];a[2]=GATSBY.levels[i][2]});
  $('crest').innerHTML=t?t.crest:'';
  $('scalename').textContent=t?t.scale:'The Gatsby Scale';
  wantLabel=t?t.tabs[1]:'Want to try';
  document.querySelector('#shelf [data-shelf=had]').textContent=t?t.tabs[0]:'My drinks';
  for(const i of NAVIDS)$(i).querySelector('svg').outerHTML=t?t.nav[i]:GATSBY.nav[i];
  setQuotes(t?t.quotes:GATSBY.quotes);
  document.querySelector('meta[name=theme-color]').content=t?t.bg:n==='ivory'?'#f6f0e1':'#0d0f12';
  render();
}
applyTheme(document.documentElement.dataset.look);
