/* Plain-English context for the drinks the games mention, a short briefing before each game, and The Library. */
const GLOSS={};
const addGloss=(group,text)=>text.trim().split('\n').forEach(r=>{const[n,d,also]=r.split('|');GLOSS[n]={group,d,also:also?also.split(';'):[]}});
addGloss('Spirits',`
Whisky|Spirit distilled from fermented grain and aged in wooden casks. Flavour comes from the grain, the still and above all the cask.|Whiskey
Single malt|Whisky from malted barley only, made at one distillery. Ranges from honeyed and light to heavily smoky.|Single malt Scotch
Bourbon|American whiskey of at least 51% corn, aged in new charred oak: sweet, with vanilla and caramel.
Rye whiskey|Whiskey led by rye grain, drier and spicier than bourbon.|Rye
Irish whiskey|Often triple distilled, so usually smooth and light.|Jameson
Gin|A neutral spirit flavoured with botanicals, with juniper leading. Piney, citrusy and dry.
London dry gin|The classic dry, juniper-forward style with no sweetening added after distilling.|London dry
Navy strength gin|Gin at about 57% ABV: the same botanicals, much more intensity.|Navy strength
Vodka|A clear spirit distilled to be fairly neutral, so it carries other flavours.|Citrus vodka
Rum|Spirit made from sugar cane juice or molasses. Ranges from clean and white to dark and treacly.
White rum|Light, clear rum, the base of a Daiquiri or Mojito.
Dark rum|Richer rum with molasses or barrel colour: toffee and spice.
Spiced rum|Rum flavoured with spices such as vanilla and cinnamon.
Aged rum|Rum matured in casks, smoother and deeper than white rum.
Overproof rum|Very strong rum, often above 60%. Used sparingly.|Overproof
Cachaça|Brazil's spirit from fresh cane juice, grassy and lively.
Rhum agricole|French Caribbean rum made from fresh cane juice, earthy and vegetal.
Tequila|Spirit of blue Weber agave from set regions of Mexico: peppery and earthy.|Blanco
Reposado|Tequila rested two months to a year in oak, rounder and lightly vanilla.
Añejo|Tequila aged at least one year in oak, rich and whisky-like.
Mezcal|Agave spirit from many agave species, often pit-roasted and smoky.
Sotol|A northern Mexican spirit from the desert spoon plant: grassy and herbal.
Cognac|Brandy from the Cognac region of France, twice distilled and oak aged.
Armagnac|France's older brandy from Gascony, usually distilled once: robust.
Brandy|Spirit distilled from wine or other fruit.
Calvados|Apple brandy from Normandy.
Pisco|Unaged or barely aged grape brandy from Peru and Chile.
Grappa|Italian spirit distilled from grape skins left over from winemaking.
Absinthe|A very strong anise and wormwood spirit, diluted with water until cloudy.
Aquavit|A Scandinavian spirit flavoured with caraway or dill.
Shochu|Japanese spirit, usually about 25%, distilled from barley, sweet potato or rice.
Soju|Korea's clear, gently sweet spirit, often around 16 to 20%.
Baijiu|China's powerful grain spirit, often from sorghum, with a very distinctive aroma.
Slivovitz|Balkan and Central European plum brandy.
Ouzo|Greek anise spirit that turns cloudy with water.`);
addGloss('Liqueurs and aperitifs',`
Campari|A bright red, intensely bitter Italian aperitif.
Aperol|A lighter, sweeter orange bitter from Italy.
Sweet vermouth|Fortified, herb-flavoured wine, red-brown and bittersweet.
Dry vermouth|Pale, dry fortified wine with herbs, essential to a Martini.
Blanc vermouth|A pale but sweetish vermouth with vanilla and herbs.|Bianco vermouth
Lillet|A French aperitif of wine, orange liqueur and quinine.
Triple sec|A clear, dry orange liqueur.
Cointreau|A well-known French triple sec, about 40%.
Orange curaçao|Orange-peel liqueur from a Caribbean tradition, rounder than triple sec.|Curaçao
Maraschino liqueur|A dry, nutty liqueur from sour Marasca cherries, not cherry syrup.|Maraschino
Green Chartreuse|A potent French herbal liqueur made by Carthusian monks, about 55%.
Coffee liqueur|Sweet liqueur flavoured with coffee, such as Kahlúa.
Baileys|A blend of Irish whiskey and cream, 17%.|Irish cream
Amaro Nonino|A gentle Italian bittersweet liqueur with orange and herbs.
Limoncello|Sweet Italian lemon liqueur, served icy.
Jägermeister|A dark German herbal liqueur.
Fireball|A sweet cinnamon whisky liqueur.
Angostura bitters|A concentrated spiced bitters used by the dash.
Ratafia|A sweet fruit or almond liqueur popular in the 1700s and 1800s.
Umeshu|Japanese plum liqueur, sweet and tart.`);
addGloss('Wine',`
Champagne|Sparkling wine from Champagne in France, fermented a second time in the bottle.
Prosecco|Italian sparkling wine, fruity and fresh, usually tank fermented.
Cava|Spanish sparkling wine made the same way as Champagne.
Chablis|Lean, flinty Chardonnay from northern Burgundy.
Muscadet|A crisp, salty-fresh white from the mouth of the Loire.
Chardonnay|A versatile white grape: from steely to buttery.
Sauvignon Blanc|A zesty white: passionfruit, lime and cut grass.
Off-dry Riesling|An aromatic white with a little sweetness and bright acid.|Riesling
Moscato|A light, sweet, grapey and gently fizzy wine.
Shiraz|Full-bodied red with dark fruit and pepper. Called Syrah in France.|Syrah
Cabernet Sauvignon|A firm red: blackcurrant, cedar and tannin.|Cabernet
Merlot|A softer, plummy red.
Pinot Noir|A light, silky red with cherry and earthiness.
Nebbiolo|Italy's pale but powerfully tannic red grape, behind Barolo.
Tempranillo|Spain's main red grape: cherry, leather and, from oak, vanilla.
Sangiovese|Italy's savoury sour-cherry red, the grape of Chianti.
Chianti|A Tuscan red based on Sangiovese.
Rioja|A Spanish red, often oak aged, led by Tempranillo.
Malbec|A deep violet, plummy red, Argentina's specialty.
Grenache|A warm, juicy red with strawberry and spice.
Zinfandel|A ripe, jammy Californian red.
Claret|The traditional British name for red Bordeaux.
Sake|A Japanese rice brew, about 15%, served warm or chilled.|Nihonshu
Port|Sweet Portuguese wine fortified with grape spirit, about 20%.|Tawny port;Tawny Port;Ruby port
Sherry|Fortified white wine from Jerez, from bone dry to very sweet.|Fino;Manzanilla
Madeira|A fortified island wine that is heated as it ages, so it keeps for years.
Sauternes|A golden, sweet Bordeaux made from grapes shrivelled by "noble rot".
Pedro Ximénez|A very sweet, raisiny sherry.|PX
Tokaji|A celebrated Hungarian sweet wine.
Sangria|Spanish red wine punch with fruit.`);
addGloss('Beer and cider',`
Lager|Beer fermented cool and matured cold: clean and crisp.|Full-strength lager
Light beer|Lower strength beer, usually around 2 to 3%.
Pilsner|A pale, noticeably hoppy lager, first brewed in Plzeň.
IPA|India pale ale: hoppy, bitter and aromatic.
Stout|A dark beer with roasted coffee and chocolate notes.|Guinness
Porter|Stout's older, usually lighter sibling.
Wheat beer|Cloudy, soft beer, often with banana and clove.
Dry cider|Fermented apple juice with little sweetness.|Apple cider;Cider
Perry|Like cider, but from pears.
Ginger beer|A spicy ginger soft drink or brew.
Pulque|A milky, lightly alcoholic fermented agave sap.`);
addGloss('Cocktails',`
Negroni|Equal gin, Campari and sweet vermouth: bitter, strong and red.
Old Fashioned|Whiskey, sugar and bitters over ice with orange peel.
Manhattan|Rye or bourbon with sweet vermouth and bitters.
Martini|Gin or vodka with dry vermouth, stirred ice cold.|Dry Martini
Vesper|Gin, vodka and Lillet: the Martini James Bond orders in Casino Royale.
Margarita|Tequila, orange liqueur and lime, often with a salted rim.
Daiquiri|White rum, lime and sugar, shaken.
Hemingway Daiquiri|A drier Daiquiri with grapefruit and maraschino.
Mojito|White rum, mint, lime, sugar and soda.
Whisky Sour|Whiskey, lemon and sugar, sometimes with egg white.
Espresso Martini|Vodka, coffee liqueur and espresso, shaken to a foam.
Moscow Mule|Vodka, ginger beer and lime in a copper mug.
Dark ’n’ Stormy|Dark rum and ginger beer with lime.
Aperol Spritz|Aperol, prosecco and soda: light and bittersweet.
Cosmopolitan|Citrus vodka, orange liqueur, lime and cranberry.
Sidecar|Cognac, orange liqueur and lemon.
Boulevardier|A Negroni made with whiskey.
Paloma|Tequila and grapefruit soda with lime and salt.
Piña Colada|Rum, coconut cream and pineapple.
French 75|Gin, lemon and sugar topped with champagne.
Caipirinha|Cachaça muddled with lime and sugar.
Last Word|Equal gin, green Chartreuse, maraschino and lime.
Paper Plane|Bourbon, Aperol, amaro and lemon in equal parts.
Mai Tai|Rum, curaçao, orgeat and lime.
Cuba Libre|Rum, cola and lime.
El Presidente|White rum, blanc vermouth, orange curaçao and grenadine.
Bee's Knees|Gin, lemon and honey.
Southside|Gin, lime, sugar and mint.
Gin and Tonic|Gin topped with quinine tonic over ice.
Pisco Sour|Pisco, lime, sugar and egg white with bitters.
Highball|A spirit, usually whisky, lengthened with soda over ice.
Chuhai|Shochu, soda and fruit, a Japanese favourite.
Grog|Rum watered down, the old naval ration.
Punch|A shared bowl of spirit, citrus, sugar, water and spice.
Negus|Hot port with sugar, lemon and nutmeg.
Syllabub|A frothy old dessert-drink of cream and wine.`);
addGloss('Mixers and extras',`
Orgeat|A sweet almond syrup.
Grenadine|A red syrup, traditionally pomegranate.
Honey syrup|Honey thinned with water so it mixes cold.
Sugar syrup|Sugar dissolved in water.
Tonic|Fizzy water with bitter quinine.
Koji|The mould that turns rice starch into sugar for sake.`);
/* a few well-known labels used in the games */
addGloss('Labels',`
Mount Gay|A Barbados rum with records going back to 1703.
Lark|A pioneering Tasmanian whisky distillery.
Bundaberg|Queensland's well-known rum.
Stella Artois|A Belgian pale lager from Leuven.
Heineken|A Dutch pale lager.
Glenfiddich|A Speyside single malt Scotch.`);

const glossKeys=(()=>{const all=[];for(const n in GLOSS)for(const a of[n,...GLOSS[n].also])all.push([a,n]);
  return all.sort((a,b)=>b[0].length-a[0].length).map(([a,n])=>[new RegExp('(^|[^\\p{L}])'+a.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'(?![\\p{L}])','iu'),n])})();
/* drink names found in some text, longest first so "Hemingway Daiquiri" is not also read as "Daiquiri" */
function drinksIn(text){
  const out=[];let rest=text;
  for(const[re,n]of glossKeys){const g=new RegExp(re.source,'giu');if(re.test(rest)){rest=rest.replace(g,'$1 · ');if(!out.includes(n))out.push(n)}}
  return out;
}
const loreItem=(n,open)=>{const d=el('details','lore');d.open=!!open;d.append(el('summary','',n),el('p','',GLOSS[n].d));return d};
function loreCard(title,names){
  const c=el('div','lorecard');c.append(el('p','lorehead',title),...names.map((n,i)=>loreItem(n,i===0)));return c;
}
/* after an answer: explain the drinks on screen, the right answer first */
function knowDrinks(){
  if(!play||play.stage.querySelector('.lorecard'))return;
  const text=s=>[...play.stage.querySelectorAll(s)].map(n=>n.textContent).join(' · ');
  const seen=[];for(const s of['.yes','.gbig','.kicker','.fact,.readout','button,li,strong'])for(const n of drinksIn(text(s)))if(!seen.includes(n))seen.push(n);
  if(seen.length)play.stage.append(loreCard('Know your drinks · tap a name',seen.slice(0,6)));
}

/* [what the game is about, drinks to meet] */
const INTRO={
nose:['Every drink has a nose (aroma), a palate (taste) and a finish (what lingers). Match each set of notes to the drink. Think of fruit, spice, wood and smoke.',['Whisky','Gin','Rum','Sherry']],
still:['Most drinks begin with a sugar or starch. Yeast ferments it into alcohol, and distilling concentrates that into spirit. Put one drink’s stages in order.',['Rum','Single malt','Champagne','Mezcal']],
source:['Almost every drink starts as grain, grapes, sugar cane, agave or orchard fruit. Sort each one before the fuse burns down.',['Cognac','Calvados','Cachaça','Mezcal']],
mix:['Cocktails balance strong, sweet, sour and bitter. Pick the ingredients for each classic.',['Campari','Sweet vermouth','Triple sec','Angostura bitters']],
proof:['Strength is measured as alcohol by volume (ABV). Beer sits near 5%, wine near 13%, fortified wine near 20%, spirits near 40%.',['Aperol','Port','Jägermeister','Overproof rum']],
world:['Many drinks are tied to a place, and some names are legally protected to it.',['Cognac','Pisco','Sake','Cachaça']],
't-noir':['During American Prohibition (1920 to 1933) drinkers hid rough spirit under honey, citrus and liqueurs. Hold the button to pour each measure.',["Bee's Knees",'Last Word','Sidecar','Southside']],
't-ivory':['Champagne has its own language: giant bottles with biblical names, and a sweetness scale set by the final dosage of sugar.',['Champagne','Prosecco','Cava']],
't-dracula':['Red wine takes its colour and grip from grape skins. Each grape has a signature: read the clue, then search the casks.',['Shiraz','Cabernet Sauvignon','Pinot Noir','Nebbiolo']],
't-moby':['Alcohol by volume tells you how much of a drink is pure alcohol. Throw your harpoon where the strength lies.',['Baileys','Aperol','Sherry','Green Chartreuse']],
't-austen':['Good pairings balance weight and flavour: acid cuts richness, sweetness calms heat and salt, tannin softens against protein.',['Chablis','Off-dry Riesling','Sauternes','Sake']],
't-hemingway':['Cuba gave the world rum drinks built on lime and sugar. Catch only what belongs in each.',['White rum','Daiquiri','Mojito','El Presidente']],
't-bond':['Three methods: shake drinks with juice, cream or egg; stir all-spirit drinks; build long drinks in their own glass.',['Vesper','Negroni','French 75','Moscow Mule']],
't-murakami':['The Japanese highball is a small ritual: cold glass, full ice, one part whisky, three or four parts soda, hardly any stirring.',['Highball','Whisky','Chuhai']],
't-meridian':['Agave spirits come from the desert plants of Mexico. Tequila is one kind, from blue Weber agave; mezcal can use many.',['Tequila','Mezcal','Reposado','Sotol']],
't-orwell':['Drinking is full of confident nonsense. Stamp each claim true or false and read the reason.',['Absinthe','Sherry','Port','Vodka']],
't-lot49':['A secret language sits behind every bar and cellar. Unscramble each word from its meaning.',['Whisky','Sherry','Champagne','Old Fashioned']],
't-noise':['An Australian standard drink holds 10 grams of alcohol. Litres × ABV × 0.789 gives the count, and most glasses hold more than one.',['Lager','Champagne','Gin','Dry cider']],
't-melway':['Victoria has more than twenty wine regions, several within about an hour of the city. Pick the direction you would point the bonnet.',['Pinot Noir','Chardonnay','Shiraz','Sauvignon Blanc']],
't-lola':['A few drinks everybody should know, seen the wrong way round. A short note on each one follows your answer.',['Mojito','Negroni','Absinthe','Grog']]};

/* The Library: every drink the games know about, searchable */
function library(){
  stopGame();$('gtitle').textContent='The Library';
  const q=el('input','libsearch');q.type='search';q.placeholder='Search a drink or a flavour';q.setAttribute('aria-label','Search the Library');
  const list=el('div','liblist');
  const fill=()=>{
    const s=q.value.trim().toLowerCase(),groups={};
    for(const n in GLOSS){const g=GLOSS[n];if(!s||(n+' '+g.d+' '+g.also.join(' ')).toLowerCase().includes(s))(groups[g.group]||=[]).push(n)}
    list.replaceChildren(...Object.entries(groups).flatMap(([g,ns])=>[el('p','lorehead',g),...ns.sort((a,b)=>a.localeCompare(b)).map(n=>loreItem(n))]));
    if(!list.children.length)list.append(el('p','fact','Nothing by that name yet.'));
  };
  q.oninput=fill;fill();
  gbody().replaceChildren(q,list);parlour.scrollTop=0;libraryOpen=true;
}
let libraryOpen=false;
