/* Local life for foreign courts. Source-grounded customs remain distinct;
   these scenes are new occurrences within the reign, not added backstory. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.AxranLocalEvents=api})(typeof globalThis==='object'?globalThis:this,function(){
'use strict';
const clamp=(x,a=0,b=100)=>Math.min(b,Math.max(a,Math.round(x||0)));
const hash=s=>{let h=2166136261;for(const c of String(s)){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0};
const O=(label,e={},after=null)=>({label,...e,...(after?{after}: {})});
const A=(delay,text,e={})=>({delay,text,effects:e});
const T=(id,cat,title,text,opts,cond=null)=>({id,cat,title,text,opts,cond});
const P=(prefix,...cards)=>cards.map(c=>({...c,prefix,specific:true}));
const SPEC=[
 ...P('chamma',
 T('hoard-scent','economy','A familiar scent on the gold','The caretakers have brought a piece of older tribute to be refurbished. One recognizes the former setting; another fears Chammadros might recognize its scent despite his failing sight.',[
 O('Send genuinely new tribute (8 gold)',{gold:-8,hoard:8,wrath:-7,council:3},A(3,'The new gift was distinguished from the old hoard; the caretakers breathed easier.',{wrath:-2})),
 O('Refurbish it under the caretakers’ strict controls (4 gold)',{gold:-4,council:2},A(3,'A dispute over the object’s provenance has made Chammadros suspicious of the tribute records.',{wrath:7,unrest:2})),
 O('Leave the chest sealed and submit nothing yet',{wrath:4,prestige:-1})]),
 T('lair-space','court','Room beside the lair','New exiles have asked the existing servants for shelter near Chammadros’s lair. The servants warn that deference and clear responsibilities matter more than titles here.',[
 O('Provide shelter and establish deferential service (6 gold)',{gold:-6,council:4,unrest:-2},A(4,'The newcomers have settled into their assigned responsibilities.',{council:2})),
 O('Allow them to earn a place by maintaining the stores',{gold:4,council:-1,unrest:2}),
 O('Refuse additional dependants for now',{council:-2,wrath:-2})]),
 T('brood-road','trade','Toll at the dragon road','Descendants of Chammadros keep the trade road clear under the treaty with Sabran. The keepers disagree over the small levy after an unusually costly clearing of the route.',[
 O('Subsidize the keepers so the levy remains small (7 gold)',{gold:-7,council:4,prestige:2},A(3,'Traders report the road has remained open without a new levy.',{gold:4,council:1})),
 O('Allow a temporary levy to replenish the hoard',{gold:7,hoard:4,council:-2},A(4,'The keepers have received complaints over the temporary levy.',{unrest:3})),
 O('Require a written account before deciding',{prestige:1,council:1})]),
 T('white-death-hunt','security','The mountain paths after the hunt','Chammadros’s hunts periodically cull the wild monsters of his claimed territory. A caretaker asks whether the settlements should send scouts to see which routes have become passable.',[
 O('Pay cautious scouts to mark a safer route (5 gold)',{gold:-5,council:3},A(3,'The scouts have marked several passable stretches without venturing near the sleeping dragon.',{gold:4,unrest:-2})),
 O('Gather abandoned hides only near the settlements',{gold:6,unrest:1}),
 O('Wait until the dragon settles again',{wrath:-3,council:1})]),
 T('dragon-envoy','diplomacy','Who may address the White Death?','A visitor seeks to speak for a foreign delegation. The attendants explain that Chammadros deals with dragons or their recognized representatives, not with ordinary petitioners on equal terms.',[
 O('Arrange a proper introduction through the brood (6 gold)',{gold:-6,council:3,prestige:3},A(3,'The introduction was handled through the proper intermediary rather than the lair entrance.',{wrath:-3,prestige:1})),
 O('Let the caretakers conduct a limited negotiation',{gold:3,council:2}),
 O('Decline the audience before the dragon is disturbed',{wrath:-3,prestige:-1})]),
 T('tribute-keeper','court','The caretakers’ inventory','Two keepers disagree over an entry in the tribute accounts. Their strict bookkeeping protects the servants from being suspected of theft from the hoard.',[
 O('Compare the lists in the presence of both witnesses (3 gold)',{gold:-3,council:4,wrath:-4}),
 O('Ask the keepers to reconcile the entry privately',{council:1},A(3,'The keepers have returned a corrected entry to the inventory.',{council:1})),
 O('Dismiss the discrepancy and let the count stand',{wrath:5,unrest:2},A(3,'The unresolved entry has revived suspicion among the keepers.',{wrath:4,council:-2}))]),
 T('lair-rumour','security','A warning carried by the brood','Word reaches the caretakers of an unfamiliar party approaching the claimed lands. Descendants of the old dragon ask for a decision before they disturb Chammadros.',[
 O('Send a warning through the road keepers (4 gold)',{gold:-4,prestige:2,wrath:-2}),
 O('Ask the brood to watch the approach at a distance',{council:2,unrest:-1}),
 O('Leave the warning until the party is closer',{wrath:5,unrest:3})]),
 T('cold-gift','culture','A gift worthy of the White Death','The keepers have gathered several pieces of jewelry and striking hides. They discuss which gift should be set aside for the dragon and which might safely be exchanged.',[
 O('Reserve the fine gift for the hoard (6 gold)',{gold:-6,hoard:6,wrath:-5,prestige:2}),
 O('Let the keepers sell the less remarkable pieces',{gold:6,council:1},A(4,'The exchange was entered in the tribute accounts, though a keeper asks for a stricter inventory.',{council:1})),
 O('Keep the whole collection in storage',{council:1,wrath:-1})])),
 ...P('black-peaks',
 T('commission-terms','trade','A commission without a clear patron','A prospective employer has offered the Black Peaks a retainer but is unwilling to explain who ultimately pays for the work. The representatives of the elected council are divided.',[
 O('Require a named patron and written terms (4 gold)',{gold:-4,council:4,prestige:2},A(3,'The corrected commission is now suitable for consideration by the council.',{gold:5})),
 O('Accept a limited advance while inquiries continue',{gold:8,council:-2},A(3,'The council has received a complaint about the uncertain patron.',{unrest:4,prestige:-2})),
 O('Refuse the commission',{prestige:1,council:2})]),
 T('arcond-accounts','court','New Arcond’s old accounts','An account from New Arcond has brought up the cost of continuing ordinary services in the capital after the loss of Arcond. The elected council must settle competing requests.',[
 O('Fund the work under council oversight (9 gold)',{gold:-9,council:5,unrest:-3},A(4,'The accounts for completed work are presented to New Arcond’s council.',{prestige:3})),
 O('Approve a smaller emergency allotment (4 gold)',{gold:-4,council:2,unrest:-1}),
 O('Defer spending until new retainers arrive',{council:-3,unrest:3})]),
 T('nacel-record','court','A record of the old royal house','A document bearing the name of the former Nacel royal family has reached the council. Some representatives consider it part of the public record; others fear a dispute over what it implies.',[
 O('Preserve the record without altering the election system',{prestige:3,council:3},A(4,'The old record is catalogued without reviving a claim to the office.',{council:1})),
 O('Seal it for further comparison (3 gold)',{gold:-3,council:2}),
 O('Permit rival interpretations to circulate',{prestige:2,unrest:4},A(3,'The unsettled interpretation has become an argument at the next council meeting.',{council:-3}))]),
 T('returning-company','security','The next term of service','A group of Black Peaks professionals has asked about the terms of its next commission. The council must balance revenue and the forces needed to protect its own communities.',[
 O('Reserve the company for home duties (6 gold)',{gold:-6,knights:2,council:3}),
 O('Make the next contract’s conditions more favorable to recruits',{prestige:2,council:2},A(4,'The improved conditions help retain experienced personnel.',{knights:2})),
 O('Give priority to paid commissions',{gold:7,council:-2},A(3,'The decision has left fewer volunteers available for local duties.',{unrest:3}))]),
 T('agitation-petition','intrigue','A complaint over an agitator','A petition alleges that someone offering the Black Peaks’ customary agitation services has crossed the terms of a commission. The evidence is incomplete.',[
 O('Hear the complaint and examine the agreement (4 gold)',{gold:-4,council:4,prestige:2}),
 O('Settle the disputed payment quietly (6 gold)',{gold:-6,unrest:-3},A(3,'The settlement ended the immediate dispute, and the receipt is held by the council.',{council:1})),
 O('Insist that the petitioner provide better evidence first',{council:-1,prestige:2},A(3,'A second petition has been received, this time with witnesses.',{unrest:3}))]),
 T('council-mandate','court','What the general may promise','Several elected representatives want a clearer mandate for what the general may promise to employers between council meetings.',[
 O('Invite a formal clarification of the general’s mandate',{council:4,prestige:2}),
 O('Require an additional representative’s approval',{council:3,gold:-2}),
 O('Leave the existing discretion unchanged',{prestige:2,council:-2},A(4,'The disagreement has returned during a review of commissions.',{unrest:3}))]),
 T('intel-ledger','intrigue','The price of an unfinished report','An assessor has delivered valuable information, but two parts of the report remain unconfirmed. A prospective client wants the whole account immediately.',[
 O('Pay for another independent account (5 gold)',{gold:-5,council:3},A(4,'The assessor confirms one part and marks the other as unverified.',{prestige:3})),
 O('Sell only the verified portion',{gold:6,prestige:1}),
 O('Take the full fee despite the uncertainty',{gold:10,council:-2},A(3,'The client has disputed payment after the uncertain claim failed to persuade them.',{prestige:-3,unrest:2}))]),
 T('elected-review','court','The representatives request the ledger','An elected representative has called for an accounting of recruitment expenses and the council’s recent contracts.',[
 O('Publish the requested account to the council',{council:5,prestige:1}),
 O('Have a neutral representative inspect it (3 gold)',{gold:-3,council:3,unrest:-2}),
 O('Keep the account under the general’s authority',{prestige:2,council:-4})])),
 ...P('stalemate',
 T('triple-judges','culture','Who judges the triple border?','The customary contests at the triple border have prompted a dispute over judges. Visitors are already gathering to see the demonstrations, duels and dances.',[
 O('Ask the other kingdoms to agree on common judges (5 gold)',{gold:-5,council:3,relation:4,prestige:2}),
 O('Appoint representatives to defend the local interpretation',{prestige:4,relation:-3,council:1},A(3,'Another kingdom disputes the interpretation, and the next contest has become more contentious.',{unrest:2,relation:-2})),
 O('Allow the traditional rules to stand',{council:2,relation:1})]),
 T('rival-bands','culture','An argument between the marching bands',ctx=>'A troupe preparing for the triple-border ceremonies claims '+ctx.rivalName+' copied part of its display. No one is offering evidence of territorial aggression.',[
 O('Invite both troupes to perform without an official winner (4 gold)',{gold:-4,council:2,relation:4},A(4,'The shared performances have drawn new visitors to the frontier.',{gold:4})),
 O('Back the local troupe',{prestige:5,council:2,relation:-2}),
 O('Keep the court out of the argument',{prestige:1,unrest:-1})]),
 T('border-guest','trade','Visitors for the ceremonial frontier','The triple-border contest draws patriots and tourists, and sellers are asking whether to organize common stalls without turning the event into a quarrel over the land.',[
 O('Arrange shared trading space (5 gold)',{gold:-5,relation:4,council:3},A(4,'The contest’s visiting patrons bought goods from each kingdom.',{gold:7})),
 O('Charge visiting sellers for stalls',{gold:8,relation:-1,council:-1}),
 O('Let local sellers share space independently',{prestige:2,council:1})]),
 T('heirloom-ilovs','court','A quarrel over the Ilovs inheritance','Documents associated with the old Ilovs family have brought renewed argument over the kingdoms’ shared ancestry. The court need not treat a family claim as a territorial conquest.',[
 O('Invite comparison of the family records (4 gold)',{gold:-4,relation:3,council:4}),
 O('Reaffirm local continuity without pressing another claim',{prestige:4,council:1}),
 O('Make a public assertion of precedence',{prestige:6,relation:-5},A(3,'The assertion has drawn a formal objection from the neighbouring monarchy.',{relation:-3,unrest:2}))]),
 T('border-skirmish','security','A report from the contested boundary','A small confrontation has been reported at the contested frontier. The officers remember that the kingdoms generally avoid decisive attacks on one another.',[
 O('Ask the other court to exchange accounts (3 gold)',{gold:-3,relation:4,unrest:-2}),
 O('Reinforce the boundary without claiming new land (6 gold)',{gold:-6,knights:2,prestige:3,relation:-1}),
 O('Let the officers settle the local dispute',{relation:-3,unrest:2},A(3,'The conflicting accounts remain a source of arguments at the next public contest.',{unrest:2}))]),
 T('outside-warning','diplomacy','An outsider’s request for passage','A delegation from beyond the three kingdoms has requested permission to cross the disputed region. The councils have reason to remember how outside threats have temporarily brought the Stalemate together.',[
 O('Consult the other two kingdoms (4 gold)',{gold:-4,relation:4,council:3}),
 O('Approve passage outside the contested boundary',{gold:4,council:1}),
 O('Refuse passage until the current ceremonies end',{prestige:2,relation:1})]),
 T('duel-witness','culture','A duel is questioned',ctx=>'The witnesses of a ceremonial duel disagree over the procedure. '+ctx.rivalName+' has asked that the contested ruling not be treated as a change of sovereignty.',[
 O('Accept a new reading of the witnessed rules',{relation:4,council:3,prestige:1}),
 O('Offer the local duelist recognition without a new border claim',{prestige:4,council:2}),
 O('Insist the disputed ruling stands',{prestige:5,relation:-4},A(4,'The dispute has returned during the preparations for the next duel.',{relation:-2}))]),
 T('crafts-frontier','trade','Orders for the demonstration','Artisans preparing weapons for ceremonial demonstrations have received competing commissions from the related kingdoms.',[
 O('Guarantee equal treatment of the commissions (5 gold)',{gold:-5,council:3,relation:4},A(4,'The artisans have completed most of the orders without a diplomatic quarrel.',{gold:6})),
 O('Give local demonstrations priority',{prestige:4,council:2,relation:-1}),
 O('Collect an advance from the wealthier patrons',{gold:8,relation:-2})])),
 ...P('deywek-tewteh',
 T('clanspear-moot','court','Banners at Clanspear','The clans have carried their banners to the ring of immense fossilized spines at Clanspear. What seems to an outsider to be a small question requires careful consultation among those present.',[
 O('Give all clans time to speak (4 gold)',{gold:-4,council:5,prestige:2},A(5,'The moot’s wording is better understood. The larger question remains for the clans to decide.',{council:2})),
 O('Ask the representatives to prepare a narrower question',{council:3,prestige:1}),
 O('Press for a decision before the clans have deliberated',{prestige:2,council:-4,unrest:3},A(4,'Several clans have returned to the question of procedure.',{council:-2}))]),
 T('thunderstrider','trade','The Terrenarren’s Thunderstriders','The Terrenarren breeders are considering how much outside demand for their large hadrosaurs can be accommodated without neglecting clan responsibilities and lifelong bonds.',[
 O('Support the breeders’ own allocation of stock (6 gold)',{gold:-6,council:4,prestige:2}),
 O('Request a supervised demonstration for visitors (4 gold)',{gold:-4,prestige:3},A(4,'Visitors enjoyed the supervised demonstration without being promised ownership of bonded beasts.',{gold:4})),
 O('Press for more stock to be dispatched abroad',{gold:7,council:-3},A(4,'The breeders have asked the clans to reassess the outside requests.',{unrest:3}))]),
 T('veilroot-messages','security','A message along the canopy','The Veilroot breeders’ small agile dinosaurs carry messages and scout difficult routes. An urgent request will have to be passed through the established clan channels.',[
 O('Support the messenger network (5 gold)',{gold:-5,council:3},A(4,'The messenger reached the intended clan and returned with a carefully framed reply.',{prestige:2,council:1})),
 O('Let the Veilroot determine the safest route',{council:3}),
 O('Insist that the messenger bypass the usual consultation',{prestige:2,council:-3,unrest:2})]),
 T('sunscale-joust','culture','A Sunscale challenge','The Sunscale’s ceratopsian mounts are popular in Axranian jousting tournaments. Visitors have asked to see a demonstration, but the clan is protective of both its breeding lines and the riders’ bonds.',[
 O('Fund a clan-led demonstration (8 gold)',{gold:-8,council:4,prestige:6},A(4,'The demonstration has drawn further requests while preserving the clan’s control of its mounted traditions.',{gold:5})),
 O('Restrict the event to clan participants',{prestige:3,council:3}),
 O('Give outside spectators first consideration',{gold:6,council:-3},A(4,'The clan has insisted on clearer conditions for future visitors.',{unrest:3}))]),
 T('hanging-plains','security','A route across the Hanging Plains','The plateaus of interwoven roots and soil cannot be crossed safely by every visitor. A delegation of the light-footed and trained gliders offers to supervise a crossing.',[
 O('Fund the experienced guides (6 gold)',{gold:-6,council:4,prestige:2},A(3,'The guides have confirmed a safer crossing for those permitted to travel.',{unrest:-2})),
 O('Restrict crossing to those trained for it',{council:3,prestige:1}),
 O('Leave the crossing decision to the inexperienced visitors',{unrest:4,council:-2},A(3,'The delegation renews its request for a formal warning at the route.',{council:-2}))]),
 T('red-canopy','trade','A request from the Red Canopy','Visitors to the crimson-tinted groves are keen to purchase mega-tobacco. The clan growers ask for patience and clear arrangements before committing to further consignments.',[
 O('Agree that the growers retain control of the arrangements',{council:4,prestige:1},A(5,'The growers have arranged a carefully supervised exchange.',{gold:6})),
 O('Pay for transport within the canopy (6 gold)',{gold:-6,council:3},A(4,'The transport cooperative has delivered the first consignment.',{gold:8})),
 O('Demand an immediate shipment',{gold:5,council:-4})]),
 T('bonded-companion','court','A bond that is not property','A dispute over responsibility for a lifelong dinosaur companion has brought two households before clan representatives. The speakers object to treating the bonded animal simply as merchandise.',[
 O('Recognize the companion and lawful clan obligations',{council:5,prestige:2}),
 O('Let the families resolve the matter with their elders',{council:3},A(4,'The elders report an accommodation without treating the bond as a sale.',{council:2})),
 O('Demand a rapid settlement on material terms',{gold:3,council:-4,unrest:3})]),
 T('language-treaty','diplomacy','The exact words of an agreement','An outside representative has asked why words agreed at an earlier clan consultation have not yet become a treaty. The representatives must explain the difference between consideration and final agreement.',[
 O('Send a patient explanation and continue consultation (4 gold)',{gold:-4,council:4,prestige:2,relation:3},A(5,'The outside representative understands the current stage. The clans have still not skipped their procedures.',{relation:2})),
 O('Prepare an exact account of the present wording',{council:3,prestige:1}),
 O('Promise haste before the clans have consented',{prestige:2,council:-4},A(4,'A promise of speed has become a new disagreement in the moot.',{unrest:4,council:-2}))])),
 ...P('dragonrest',
 T('venerated-permission','culture','Questions for the venerated dead','Visitors wish to consult a dragon preserved in the Hall of the Venerated Dead. The gravekeepers must first confirm that the dragon agreed to such consultation.',[
 O('Require the consent record before the questions begin',{council:4,prestige:3}),
 O('Fund the custodians’ examination (5 gold)',{gold:-5,prestige:3,council:3},A(3,'The custodians have clarified the terms of the recorded permission.',{prestige:2})),
 O('Decline the audience while the record is uncertain',{council:2,unrest:-1})]),
 T('crypt-guardians','security','A petition to the gravekeepers','The crypt dragons, kobold attendants and psychopomps have received a report of suspicious interest in a protected grave. The gravekeepers must respond without opening the burial to outsiders.',[
 O('Supply the guardians (7 gold)',{gold:-7,council:4,prestige:3},A(4,'The guardians renewed the watch over the protected site.',{unrest:-2})),
 O('Ask the attendants to review the visitor record',{council:3,prestige:1}),
 O('Defer the report until there is clearer evidence',{unrest:3,council:-2})])),
 ...P('duzendorf',
 T('twinned-offices','court','The two sides of the office','A matter has been referred to both parts of the twinned rulership. Their representatives offer incompatible readings of the record, and insist that neither side should decide it alone.',[
 O('Invite an equal hearing of both readings',{council:5,unrest:-2}),
 O('Have neutral officials compare the accounts (4 gold)',{gold:-4,council:3},A(3,'The comparative account has restored some confidence in the decision.',{prestige:2})),
 O('Give priority to one side’s interpretation',{prestige:3,council:-4,unrest:4})]),
 T('crystal-record','trade','A disputed crystal consignment','A consignment from the region’s valuable mineral deposits is disputed by two parties. Representatives argue over which claim has been properly recorded.',[
 O('Examine the contracts in an independent hearing (5 gold)',{gold:-5,council:4,unrest:-3},A(4,'The contracts were reconciled and the remaining consignment released.',{gold:5})),
 O('Collect the existing disputed levy',{gold:8,unrest:4,council:-2}),
 O('Set the consignment aside while the claims are heard',{council:1,prestige:1})])),
 ...P('tarwell',
 T('wheat-guard','security','Wheat Guard at a broken road','A group of Wheat Guard has reported damage on one of the routes used to carry Tarwell’s harvest. The Wheat Guild requests a decision about repairs and protection.',[
 O('Provide repairs and protection (8 gold)',{gold:-8,council:5,knights:1},A(3,'The protected harvest has moved along the repaired route.',{gold:6})),
 O('Let the Guild supervise a limited repair (4 gold)',{gold:-4,council:3}),
 O('Leave the harvesters to make their own arrangements',{unrest:4,council:-3})])),
 ...P('new-aluzare',
 T('elemental-output','trade','A stoppage in elemental production','A proprietor’s elemental-powered equipment has stopped unexpectedly. Workers and engineers disagree over whether to resume immediately or inspect the machinery.',[
 O('Fund the inspection (8 gold)',{gold:-8,council:3,unrest:-4},A(3,'The inspection resolves part of the stoppage without further damage.',{gold:7})),
 O('Back immediate production',{gold:10,unrest:6,council:-3},A(3,'Production has resumed, but a fresh workers’ complaint has reached the council.',{unrest:4})),
 O('Require a limited independent test (4 gold)',{gold:-4,council:2,unrest:-1})])),
 ...P('greimat',
 T('sun-offerings','culture','Under the Sun Empire’s banners','Priests of the Sun and representatives of the military have asked for attention to a ceremonial obligation. The drow court’s attachment to the Sun makes the question more politically charged.',[
 O('Share resources between the ceremony and the military (7 gold)',{gold:-7,council:4,prestige:3}),
 O('Favor a military display',{prestige:6,knights:1,council:-2}),
 O('Let the priests conduct the observance without extra expense',{council:2,prestige:1})])),
 ...P('glemes',
 T('colour-dues','trade','A colour without its proper licence','A dealer has challenged the colour tithe on a consignment. Two rights-holders disagree over the contract that permits use of the pigment.',[
 O('Require the rights-holders to exhibit their contracts (3 gold)',{gold:-3,council:4,prestige:2}),
 O('Collect the more profitable interpretation of the tithe',{gold:8,council:-2},A(3,'The aggrieved rights-holder has circulated a contrary reading of the contract.',{unrest:3})),
 O('Allow a limited negotiated exemption',{gold:3,council:2})])),
 ...P('raatza',
 T('two-scales-store','court','A storehouse for two scales','Ratfolk tunnel workers and giant hauling crews have prepared different specifications for a new storehouse. The tunnel and tower councils each insist their concerns be heard.',[
 O('Fund a joint specification (7 gold)',{gold:-7,council:5,prestige:2},A(4,'A storehouse arrangement acceptable to both councils has been presented.',{gold:5})),
 O('Require another session of the two councils',{council:3}),
 O('Approve one specification before the other delegation consents',{prestige:2,council:-4,unrest:4})])),
 ...P('nation-of-everchanging-portals',
 T('gate-register','security','The register of the open door','The gatekeepers have compared reports from two passages and disagree whether the destinations still match last season’s register. Merchants ask which consignment can proceed.',[
 O('Pay for a supervised survey (8 gold)',{gold:-8,council:4,prestige:2},A(3,'The gatekeepers have amended the register rather than claiming the destinations are fixed.',{gold:5})),
 O('Admit only the travelers whose passage is verified',{council:3,unrest:-2}),
 O('Allow trade to proceed despite the disagreement',{gold:9,unrest:5,council:-3})])),
 ...P('paparazzi-spy-nation',
 T('silver-corrections','intrigue','A correction to the Silver Register','A printer has received a letter challenging a detail in an encoded report. The portraitists disagree over whether the competing version should be circulated.',[
 O('Publish a correction with both claims marked disputed (4 gold)',{gold:-4,council:4,prestige:3}),
 O('Offer the exclusive version to a patron',{gold:8,council:-2},A(3,'The second patron has submitted a competing account to the printers.',{unrest:3})),
 O('Seek a further independent account',{council:2,prestige:1})])),
 ...P('echans',
 T('figurehead-request','court','A request beyond the lottery’s terms','One of the figureheads wishes the administrative staff to enact a preference that would outlast the current yearly selection. The administrators are cautious about the delegated authority.',[
 O('Refer the question to the enduring administration',{council:5,prestige:2}),
 O('Permit the request only for the present term',{council:3,prestige:1}),
 O('Promise continuing privilege despite the yearly selection',{prestige:4,unrest:4,council:-4})])),
 ...P('presaka',
 T('aged-consignment','trade','A consignment left too near a marked patch','A producer of Presaka’s aged goods reports that the shifting magical aging effect has affected a consignment more severely than intended. The researchers need a fresh marker.',[
 O('Pay for a cautious inspection and new markings (6 gold)',{gold:-6,council:4},A(3,'A revised warning helps the producers avoid the affected patch.',{gold:5})),
 O('Allow the safe portion of the consignment to be sold',{gold:5,council:1}),
 O('Leave the old marker in place',{unrest:3,council:-2})])),
 ...P('kren',
 T('wurm-guide','trade','A quarried path gone quiet','A local guide reports a new disturbance along a path used near the Rock-Wurms. The travelers are asking which seasonal route remains safe.',[
 O('Fund the local guides’ inspection (5 gold)',{gold:-5,council:4,prestige:2},A(3,'The guides have returned with an amended route.',{gold:4})),
 O('Let the locals close the uncertain path',{council:3,unrest:-2}),
 O('Keep the path available without new guidance',{gold:4,unrest:4,council:-2})]))
];
SPEC.push(
 ...P('gandra',
 T('spear-instruction','security','A new spearhead for the militia','The people of Gandra learn spearcraft alongside their ordinary trades. Instructors ask whether support should go toward new spearheads or the repair of family heirlooms.',[
 O('Pay for repairs and instruction (7 gold)',{gold:-7,council:4,knights:2},A(4,'The local instructors have maintained the training in addition to ordinary work.',{prestige:2})),
 O('Leave the heirlooms in the families’ care',{council:3,prestige:1}),
 O('Concentrate supplies on the most prestigious formations',{prestige:4,knights:1,council:-2})]),
 T('kraukr-compacts','diplomacy','The aid exchanged with Kraukr','Gandra’s longstanding treaty of mutual aid with Kraukr pairs military assistance with healing and support. The speakers seek clarification of an upcoming obligation rather than a new treaty.',[
 O('Set aside supplies for the customary obligation (6 gold)',{gold:-6,council:4,prestige:2},A(4,'The speakers have recorded the fulfilment of the local preparations.',{prestige:2})),
 O('Confirm the obligation and request an accounting',{council:3}),
 O('Delay the preparations until the cost is clearer',{unrest:2,council:-2})]),
 T('spear-company','trade','A request from the traveling spear companies','A company of Gandra’s spearmen has asked for assistance before accepting service elsewhere. Local instructors remind the court that militia obligations remain at home.',[
 O('Reserve local duties before providing a contribution (5 gold)',{gold:-5,council:4,knights:1}),
 O('Assist the company with a limited commission',{prestige:3,gold:3},A(4,'The company has sent a report of its preparations.',{council:2})),
 O('Encourage outside service over local work',{gold:7,council:-2},A(4,'The instructors have requested support after losing some available personnel.',{unrest:3}))])),
 ...P('verin',
 T('guild-claim','court','A disputed guild claim','Two representatives of Verin’s competing thief guilds dispute the proceeds of a contest. The petitioner must demonstrate an irregularity under the city’s own rules, rather than merely alleging unfairness.',[
 O('Hear the evidence of the alleged irregularity (4 gold)',{gold:-4,council:4,prestige:2}),
 O('Allow a negotiated division of the disputed proceeds',{gold:4,council:2}),
 O('Award the stronger guild its full claim',{gold:8,council:-4,unrest:4},A(4,'The other guild has produced a revived objection to the award.',{unrest:3}))]),
 T('contest-rules','intrigue','A victory questioned in Verin','The result of a local contest has been challenged. Under the city’s customary rules, an allegation of cheating depends on demonstrating the method, not simply accusing the winner.',[
 O('Hear witnesses without assuming an offence',{council:4,prestige:3}),
 O('Arrange a neutral settlement (3 gold)',{gold:-3,council:3,unrest:-2}),
 O('Treat the result as settled without further inquiry',{prestige:2,council:-3},A(3,'Another witness has brought a disputed account of the contest.',{unrest:3}))]),
 T('money-guilds','trade','Which guild receives the fee?','A trader dealing with Verin’s constantly shifting guild interests says they have been asked to satisfy two separate claims to the same fee.',[
 O('Require the guilds to agree a single written claim (4 gold)',{gold:-4,council:4,unrest:-2},A(4,'The documented arrangement has allowed the next transaction to proceed.',{gold:4})),
 O('Accept a negotiated share for each claimant',{gold:5,council:2}),
 O('Collect the larger immediate fee',{gold:9,unrest:3,council:-3})])),
 ...P('isuquo',
 T('meatwood-wares','trade','A question of meatwood wares','Artisans dealing in the meatior’s changed materials have brought samples of edible meatwood wares. Buyers disagree about whether the products should be priced as utensils or food.',[
 O('Fund a careful demonstration (4 gold)',{gold:-4,council:3,prestige:3},A(3,'Visitors have placed further orders for the demonstrated wares.',{gold:6})),
 O('Allow the artisans to negotiate their own categories',{council:3}),
 O('Collect the higher levy on the disputed wares',{gold:8,council:-2,unrest:2})]),
 T('produce-exchange','trade','The vegetable consignment','Isuquo’s producers are seeking the fruits, vegetables and wheat imported from outside the meatior’s influence. The traders have proposed differing terms for the next exchange.',[
 O('Support a balanced exchange (5 gold)',{gold:-5,council:4},A(3,'The agreed exchange supplied fresh imports and released preserved goods for sale.',{gold:7})),
 O('Allow the merchants to arrange a smaller exchange',{gold:4,council:1}),
 O('Insist on more valuable imports before agreeing',{prestige:2,council:-2,unrest:2})])),
 ...P('alati',
 T('poetry-school','culture','Poetry beside the converging rivers','An Alati school of poetry and dream traditions has requested assistance for a public recital. The organizers disagree whether ritual or artistic skill should be emphasized.',[
 O('Fund the recital without declaring a prophecy (6 gold)',{gold:-6,council:4,prestige:4},A(4,'The recital is remembered for its artistry without being taken as a certain omen.',{prestige:2})),
 O('Leave the theme to the artists and practitioners',{prestige:3,council:2}),
 O('Require a performance celebrating the present rule',{prestige:5,council:-2})]),
 T('dream-wares','trade','The incense merchants’ proposal','Merchants handling incense and sleep-related goods in Alati have proposed an exchange. The dream practitioners want claims about the goods’ unusual effects stated carefully.',[
 O('Pay for a careful description and demonstration (4 gold)',{gold:-4,council:4},A(3,'The verified description has helped a new exchange proceed.',{gold:6})),
 O('Allow the customary merchants to negotiate independently',{gold:4,council:2}),
 O('Advertise effects that have not been established',{gold:8,council:-3},A(4,'A dissatisfied buyer has disputed the advertised effects.',{unrest:4}))])),
 ...P('cimorith',
 T('shadow-spire','security','Access to the high spires','Visitors to Cimorith have asked to enter a high spire where trained belief in quasi-real shadow matters. Local practitioners insist that their guidance be respected.',[
 O('Fund experienced guidance for the visitors (5 gold)',{gold:-5,council:4,prestige:2},A(3,'The trained guides report that the visit respected the established precautions.',{prestige:2})),
 O('Restrict entry to those prepared for it',{council:3,unrest:-2}),
 O('Leave the visitors to make their own arrangements',{unrest:3,council:-2})])),
 ...P('dorothea',
 T('brew-account','trade','The next brewing batch','Dorothea’s brewers have a batch of yeast prized for its resistance to anti-magic. They ask which portion should be reserved for local brewing and which exchanged with visitors.',[
 O('Reserve part of the batch and fund the brewers (5 gold)',{gold:-5,council:4},A(3,'The reserved batch has helped keep brewing consistent.',{gold:6})),
 O('Allow the surplus to be sold under the brewers’ supervision',{gold:7,council:1}),
 O('Encourage a larger sale than the brewers recommend',{gold:11,council:-3},A(4,'The brewers request more support for the next batch.',{unrest:3}))])),
 ...P('kutura',
 T('hexmaster-choice','culture','The hexmasters’ responsibilities','The hexmasters of Kutura have been asked to review several prospective rites of Curse Slaying. Participants wish their choices respected while the community considers the obligations of adulthood.',[
 O('Support the participants without weakening their chosen rites (6 gold)',{gold:-6,council:4,prestige:3}),
 O('Leave the rite selection to the participants and hexmasters',{council:3,prestige:2}),
 O('Try to steer the choices for political prestige',{prestige:5,council:-3},A(4,'The participants’ supporters have raised objections to outside interference.',{unrest:3}))])),
 ...P('eversummer',
 T('produce-scale','trade','A harvest that fills the hall','The temperate valley’s giant produce has brought a practical problem: storage and transport must be arranged without damaging the oversized harvest.',[
 O('Fund specially arranged storage (7 gold)',{gold:-7,council:4},A(4,'The stored harvest has allowed the producers to fulfill later requests.',{gold:8})),
 O('Exchange the portion easiest to transport',{gold:7,council:1}),
 O('Leave the producers to find suitable storage',{council:-2,unrest:3})]))
);
SPEC.push(
 ...P('fracal',
 T('fracal-stool','culture','The stool nobody will sit on','The Spider fighting school and the Rhino Society have been invited to a tavern exhibition commemorating the Barstool Brawl. The host has set one exceptionally fine stool between their tables. Both clubs insist the other ought to sit first.',[
 O('Commission a matching stool and seat both schools (5 gold)',{gold:-5,council:4,prestige:2},A(4,'The tavern now has two equally coveted stools and promises to keep them both.',{gold:3})),
 O('Arrange a friendly, mutually agreed prestige match for the seat',{prestige:5,council:2}),
 O('Leave the tavern to resolve its own seating arrangements',{gold:2,unrest:2},A(3,'The host asks again whether the schools will observe the same rules.',{council:-2}))]),
 T('fracal-referee','court','The referee who cannot be impressed','A referee has disallowed a popular fighter’s winning blow. The disappointed patron insists that the crowd deserved a better ending; the referee insists that a fair victory cannot be awarded by applause.',[
 O('Uphold the referee’s decision',{prestige:4,council:3}),
 O('Sponsor a fresh, voluntary match before neutral referees (6 gold)',{gold:-6,council:4,prestige:2},A(3,'The rematch’s ruling was accepted by both schools.',{gold:4})),
 O('Grant the patron’s request for a ceremonial trophy',{prestige:2,council:-3,unrest:2})]),
 T('fracal-schools','security','Two schools, three new styles','A pair of rival schools have presented new styles of martial instruction. Their demonstrations have become so competitive that the instructors now disagree about whose pupils should train first in the shared courtyard.',[
 O('Pay to enlarge the shared training grounds (8 gold)',{gold:-8,knights:3,council:3},A(4,'The schools have offered additional places to the host’s recruits.',{prestige:2})),
 O('Sponsor a voluntary exhibition of the competing styles',{prestige:4,council:2}),
 O('Let the wealthier school rent the courtyard',{gold:7,council:-2,unrest:2})]),
 T('fracal-unroch','culture','An ode to the Tenacious Fool','A school proposes a dramatic tribute to Duke Unroch the Dim, celebrating his legendary stubbornness. Another school asks that the performance warn rulers against refusing good counsel rather than praise obstinacy.',[
 O('Offer prizes for both interpretations (4 gold)',{gold:-4,prestige:3,council:3}),
 O('Invite the schools to stage a satire of foolish rule',{prestige:4,council:1}),
 O('Grant the more profitable performance exclusive use of the hall',{gold:7,council:-2},A(3,'The other troupe has responded with a pointed performance of its own.',{unrest:2}))]),
 T('fracal-consent','intrigue','A signature that was not freely given','Following the destruction of the Black Chain, inspectors have received a report that a promoter is pressuring a fighter into agreeing to a bout. The fighter’s right to decline is at issue, and the report is not yet proven.',[
 O('Fund an independent inquiry and suspend the disputed match (6 gold)',{gold:-6,council:5,unrest:-3},A(4,'The inquiry has given the officials a clearer account of the fighter’s consent.',{prestige:3})),
 O('Require the promoter to demonstrate voluntary agreement',{council:3,prestige:1}),
 O('Allow the match unless a formal complaint is made',{gold:5,council:-4,unrest:4},A(3,'More fighters have approached the officials about their treatment.',{unrest:3}))]),
 T('fracal-patron','court','A fighter with two patrons','A promising fighter has accepted help from two noble patrons. Both now claim the credit for the fighter’s recent victories and refuse to share the prestige at the next exhibition.',[
 O('Recognise the fighter and both patrons separately',{council:4,prestige:3}),
 O('Fund a joint school exhibition (5 gold)',{gold:-5,council:5},A(3,'The patrons found a way to share the costs of the exhibition.',{gold:4})),
 O('Favour the larger contribution',{gold:6,council:-3,unrest:2})]),
 T('fracal-eligibility','court','A challenger’s missing tally','A tournament clerk has discovered a discrepancy in the victories claimed by a prospective challenger for the ducal title. The fighter insists the record is incomplete, while the referees ask that eligibility be checked fairly.',[
 O('Pay independent referees to reconcile the records (4 gold)',{gold:-4,council:4,prestige:2},A(3,'The referees have settled which contests count toward eligibility.',{council:2})),
 O('Require the challenger to submit further evidence',{prestige:2,council:2}),
 O('Accept the popular claimant’s tally without checking',{prestige:4,council:-3,unrest:3})]),
 T('fracal-sandwich','trade','The sandwich outside the ring','Vendors selling pig knuckle sandwiches outside a tournament have drawn an enormous crowd. One promoter wants all the stalls reserved for the sponsors; the vendors argue that hungry spectators are entitled to choose.',[
 O('Keep the stalls open to independent vendors',{council:3,prestige:2}),
 O('Provide additional space and clean water (4 gold)',{gold:-4,council:4},A(3,'The orderly market drew paying visitors to the next tournament.',{gold:7})),
 O('Sell the market rights to one patron',{gold:9,council:-2,unrest:2})]),
 T('fracal-kurgess','culture','The quickest runner’s petition','At a celebration of Kurgess, the runners petition to receive the same public recognition as the fighters. Several martial patrons object that their spectators came to see the bouts.',[
 O('Offer prizes across both athletic disciplines (5 gold)',{gold:-5,prestige:4,council:4}),
 O('Give the runners a separate public ceremony',{prestige:3,council:2}),
 O('Reserve the prizes for the advertised bouts',{gold:3,council:-2})]),
 T('fracal-contract','trade','The mercenaries’ return clause','A foreign patron has requested a company of Fracian fighters, but the proposed engagement leaves their return arrangements unsettled. The schools are eager for the pay; their referees want the agreement settled before anyone travels.',[
 O('Require fair terms and a clear return arrangement',{prestige:3,council:4},A(4,'The company’s organizers have confirmed the terms with the patron.',{gold:5})),
 O('Advance provisions for the volunteers (6 gold)',{gold:-6,council:3,knights:1},A(4,'The company has returned with pay to settle its accounts.',{gold:9})),
 O('Accept payment before the details are agreed',{gold:10,council:-3},A(4,'The foreign patron’s obligations are still disputed.',{unrest:3}))]),
 T('fracal-rules','culture','A victory by the letter of the rules','A tournament winner is preparing to collect the prize after an unconventional but apparently legal performance. Several schools demand a change to the rules before the next meeting.',[
 O('Honour the result and convene referees for future rules (3 gold)',{gold:-3,council:4,prestige:3}),
 O('Let the schools agree the next competition’s rules',{council:3,prestige:1}),
 O('Offer compensation to the losing patron (5 gold)',{gold:-5,council:1,unrest:-1},A(3,'Other patrons now ask whether their own disputed results merit compensation.',{unrest:2}))]),
 T('fracal-open-ring','security','A ring for the apprentices','Instructors have proposed an open exhibition for adult fighters who have only recently completed their training. Established schools fear that inexperienced contestants will mistake an exhibition for a prestige challenge.',[
 O('Fund instruction and insist on mutually agreed bouts (6 gold)',{gold:-6,knights:2,council:4},A(4,'The instructors report that the new participants learned the rules and returned for training.',{prestige:2})),
 O('Invite the experienced referees to supervise',{council:3,prestige:2}),
 O('Collect an entrance fee from the sponsors',{gold:7,council:-2,unrest:2})])),
 ...P('kutura',
 T('kutura-small-rite','culture','The curse that seems too modest','A prospective adult has chosen an undramatic rite. Several ambitious neighbours mock the choice, though the hexmasters insist that overcoming even a modest curse fulfils the rite.',[
 O('Recognise the rite without comparison',{council:4,prestige:2}),
 O('Fund a public celebration of completed rites (4 gold)',{gold:-4,council:5},A(3,'Families have thanked the court for recognising their new adults.',{prestige:2})),
 O('Reserve court recognition for unusually difficult rites',{prestige:4,council:-3,unrest:2})]),
 T('kutura-sense','trade','The apprentice who cannot smell','A merchant has hired workers undertaking rites that limit one of their senses. An inspector has asked that duties be arranged around the limitations until the rites are completed.',[
 O('Pay for additional assistance during the rites (5 gold)',{gold:-5,council:4,unrest:-2},A(3,'The workers’ completed obligations have been acknowledged without shortening their rites.',{gold:4})),
 O('Ask the merchant and hexmasters to agree suitable duties',{council:3,prestige:1}),
 O('Refuse to intervene in the merchant’s arrangements',{gold:3,unrest:3,council:-2})]),
 T('kutura-adoption','court','A noble house without a worthy claimant','A household is discussing whether to welcome a proven curse-slayer whose achievements might justify adoption into the nobility. Its relatives argue over whether the house should publicly support the proposal.',[
 O('Recognise the quest without prescribing the household’s decision',{prestige:4,council:3}),
 O('Invite witnesses to recount the achievement (4 gold)',{gold:-4,council:4},A(3,'The witnesses’ account has allayed some doubts about the accomplishment.',{prestige:2})),
 O('Press the household to settle on a convenient candidate',{prestige:4,council:-3,unrest:2})]),
 T('kutura-benel','intrigue','A warning remembered from Benel','A hexmaster’s assistants have noticed changes in a proposed curse. The fate of Benel remains a warning against assuming that every rite will behave as expected; nothing yet proves that this one is dangerous.',[
 O('Fund a cautious examination before the rite proceeds (7 gold)',{gold:-7,council:5,unrest:-3},A(4,'The examination has identified which uncertainties still need attention.',{prestige:3})),
 O('Ask the hexmasters to postpone approval pending review',{council:4,prestige:1}),
 O('Permit the rite to proceed on the existing assurances',{prestige:3,council:-3},A(3,'The assistants have brought their unanswered questions to another hearing.',{unrest:3}))]),
 T('kutura-antimagic','security','A demonstration of resistance','A group of experienced curse-breakers has offered to demonstrate resistance to harmful magic for the host’s instructors. They want it made clear that the ability is not guaranteed merely by undertaking a rite.',[
 O('Support supervised instruction for the host (7 gold)',{gold:-7,knights:3,council:3},A(4,'The instructors have incorporated what they learned into further training.',{prestige:2})),
 O('Arrange a small demonstration for interested observers',{prestige:4,council:2}),
 O('Sell admission to wealthy patrons',{gold:7,council:-2})]),
 T('kutura-foreign-witch','diplomacy','The traveller whom the hexmasters distrust','An outside traveller who practises witchcraft requests permission to study local accounts of curse breaking. The hexmasters object strongly, despite outsiders sometimes remarking on similarities in the traditions.',[
 O('Permit a supervised exchange of written accounts (4 gold)',{gold:-4,council:3,prestige:3},A(3,'The supervisors have concluded the exchange without admitting the visitor to private rites.',{prestige:2})),
 O('Decline the request politely',{council:3,prestige:1}),
 O('Accept a private donation for unrestricted access',{gold:8,council:-4,unrest:3})]),
 T('kutura-quest','court','The price of an ambitious quest','A curse-slaying aspirant has assembled companions for a demanding undertaking. Their families ask the court to consider provisions, without promising that the journey will earn the aspirant a title.',[
 O('Provide provisions without guaranteeing a reward (6 gold)',{gold:-6,council:4,prestige:2},A(4,'The companions have acknowledged the assistance in their preparations.',{prestige:2})),
 O('Leave the preparations to the aspirant’s own supporters',{council:2,prestige:1}),
 O('Offer a public reward before any proof of success',{prestige:5,council:-3,unrest:2})]),
 T('kutura-charter','culture','The meaning of Thrice-Born','A storyteller celebrates Marwrath Thrice-Born’s extraordinary achievements. A listener objects that the tale makes ambitious young aspirants underestimate what they are choosing. The hexmasters seek a careful account.',[
 O('Commission a telling that preserves both achievement and danger (4 gold)',{gold:-4,council:4,prestige:3}),
 O('Let the storytellers give their competing accounts',{council:3,prestige:1}),
 O('Reward the most sensational account',{prestige:4,council:-2},A(3,'The hexmasters have asked the court to correct several exaggerated claims.',{unrest:2}))])),
 ...P('kren',
 T('kren-poem','culture','One hundred titles and a rhyme','Two poets preparing recitations of the Almighty Rock-Wurm have discovered a title that one regards as ancient and the other as a very ingenious invention. The audience is delighted by the quarrel.',[
 O('Ask the local elders to hear both recitations (3 gold)',{gold:-3,council:4,prestige:2}),
 O('Award a separate prize for the most entertaining new verse',{prestige:4,council:2}),
 O('Let a wealthy patron decide which poem is heard first',{gold:6,council:-2,unrest:2})]),
 T('kren-alloy','trade','The oddly coloured metal','A metalworker has brought a curious sample recovered from material digested by a Rock-Wurm. Buyers ask for guarantees about an alloy whose properties the local smiths have not yet established.',[
 O('Fund the smiths’ cautious examination (5 gold)',{gold:-5,council:4},A(4,'The smiths have given a more reliable account of what the material can be used for.',{gold:7})),
 O('Sell only as an untested sample',{gold:5,council:2}),
 O('Promise valuable properties without examination',{gold:9,council:-3},A(3,'The buyer has challenged the claims made about the metal.',{unrest:3}))]),
 T('kren-shinies','culture','The mountain that ate the shinies','A traveller insists that the legend of the greedy dwarven ruler proves every glittering find belongs to the Almighty Rock-Wurm. The quarry workers regard this as an unusual interpretation of their own earnings.',[
 O('Hear the quarry workers and keep the legend as a legend',{prestige:3,council:4}),
 O('Arrange a voluntary offering from those who wish it',{council:3,prestige:2}),
 O('Impose a contribution in the ruler’s name',{gold:8,council:-3,unrest:2})]),
 T('kren-visitor','intrigue','A collector with an odd request','A visitor is asking whether Rock-Wurms can dispose of magical objects. The locals know the rumours and are reluctant to say whether the visitor’s proposed arrangement is wise.',[
 O('Refuse access until the tribes have considered the request',{council:4,prestige:2}),
 O('Arrange a discussion with experienced local guides (4 gold)',{gold:-4,council:4},A(3,'The guides have explained which requests they will not entertain.',{prestige:2})),
 O('Accept an advance without a firm agreement',{gold:8,council:-3},A(3,'The visitor disputes the terms of the promised arrangement.',{unrest:3}))]),
 T('kren-season','security','The caravan waits for the guides','A caravan has arrived earlier than expected, before the local guides have judged which routes are safe this season. The traders offer extra payment for haste.',[
 O('Pay for fresh guidance before departure (5 gold)',{gold:-5,council:4,unrest:-2},A(3,'The guides have indicated a route that avoids the reported disturbance.',{gold:5})),
 O('Keep the caravan waiting for the local assessment',{council:3,prestige:1}),
 O('Accept the premium without arranging new guidance',{gold:9,council:-3,unrest:3})]),
 T('kren-care','court','A sleeping Rock-Wurm’s visitors','Some of the local people propose their customary inspection of a hibernating Rock-Wurm. Merchants who have heard stories of treasure want to accompany them, while the experienced crews insist on their own judgment.',[
 O('Support the customary inspection and exclude uninvited merchants (5 gold)',{gold:-5,council:4,prestige:2}),
 O('Let the experienced crews make their own decision',{council:3,prestige:1}),
 O('Sell places to the highest bidders',{gold:8,council:-4,unrest:3},A(3,'The crews have objected to the court interfering with their decisions.',{council:-2}))]),
 T('kren-ore','trade','A quarried stone with an unusual marking','Quarry workers have set aside a piece of unusually marked rock. Travellers want it as a curiosity, while locals disagree over whether it should be removed from the mountain.',[
 O('Ask local representatives to examine the find (3 gold)',{gold:-3,council:4,prestige:1}),
 O('Leave it where the workers found it',{council:3,prestige:2}),
 O('Offer it for sale to the travellers',{gold:6,council:-2,unrest:2})])),
 ...P('snowmore',
 T('snowmore-springs','economy','A queue beside the hot springs','The winter resort’s visitors have discovered that a particular hot spring is exceptionally pleasant at sunset. Hosts ask whether admission should depend on booking priority or the ability to pay.',[
 O('Maintain access and improve the approach (6 gold)',{gold:-6,council:4},A(4,'Visitors have praised the improved arrangements and stayed longer.',{gold:8})),
 O('Set agreed visiting hours for everyone',{council:3,prestige:2}),
 O('Reserve the hour for the wealthiest guests',{gold:9,council:-2,unrest:2})]),
 T('snowmore-romance','trade','A handsome knight, in three editions','Printers at the resort have produced competing editions of a particularly popular knightly romance. The readers insist on debating which likeness best suits the hero, while booksellers want an answer before ordering another run.',[
 O('Support a public reading and allow competing editions (4 gold)',{gold:-4,council:4,prestige:2},A(3,'The readers’ debate has sold rather more books than anyone expected.',{gold:6})),
 O('Leave the readers to choose for themselves',{council:3,prestige:1}),
 O('Sell one bookseller the exclusive stall rights',{gold:8,council:-2,unrest:2})]),
 T('snowmore-round','security','A knight too faithful to the book','A winter knight has proposed that a patrol follow the precise itinerary described in a favourite chivalric tale. The cold riders point out that the paths used by real visitors do not perfectly resemble the author’s route.',[
 O('Support the cold riders’ practical route and a ceremonial ride (6 gold)',{gold:-6,council:4,knights:2},A(3,'The patrol has returned without leaving the visitor paths unattended.',{prestige:2})),
 O('Ask the knights to reconcile the tale with their duties',{council:3,prestige:2}),
 O('Permit the grand display on the advertised itinerary',{prestige:5,council:-2,unrest:2})]),
 T('snowmore-gothic','culture','The appropriate amount of gloom','Guests at a gothic-themed gathering complain that one hall is too cheerful; other visitors complain that they cannot see the refreshments. The hosts request a decision before the next gathering.',[
 O('Provide both a dramatic hall and a well-lit refreshment room (5 gold)',{gold:-5,council:4,prestige:3},A(3,'Visitors have enjoyed both rooms and the hosts report increased custom.',{gold:5})),
 O('Ask the hosts to publish the character of each room',{council:3,prestige:1}),
 O('Charge extra admission to the most fashionable hall',{gold:8,council:-2})]),
 T('snowmore-rider','security','The cold rider and the misplaced luggage','A visitor has mislaid baggage on a snowy path and has asked the cold riders for help. A second visitor wants an elaborate escort merely for the pleasure of encountering them.',[
 O('Fund a rider patrol along the busy visitor paths (5 gold)',{gold:-5,knights:1,council:4},A(3,'The riders have improved the arrangements for mislaid property.',{prestige:2})),
 O('Prioritise genuine requests for assistance',{council:3,prestige:2}),
 O('Offer decorative escorts at a premium',{gold:7,council:-2,unrest:2})]),
 T('snowmore-trails','economy','A snow-covered signpost','Visitors following a picturesque trail have confused two similarly decorated signposts. The local hosts want the signs replaced without spoiling the woodland’s appearance.',[
 O('Commission legible signs in the local style (4 gold)',{gold:-4,council:4},A(3,'The hosts report fewer bewildered travellers on the trail.',{gold:5})),
 O('Arrange for the guides to explain the route at departure',{council:3,prestige:1}),
 O('Leave the signs untouched for their beauty',{prestige:3,council:-2,unrest:2})]),
 T('snowmore-elders','court','An invitation to the Elder Fey','Resort hosts hope that the Elder Fey will attend a formal gathering. Some suggest using the occasion to solicit approval for favoured officials; others insist on keeping the celebrations distinct from the selection of rulers.',[
 O('Host the gathering without soliciting political commitments (6 gold)',{gold:-6,prestige:4,council:3}),
 O('Send respectful invitations and leave attendance to the Elders',{council:3,prestige:2}),
 O('Publicise the gathering as an endorsement before it occurs',{prestige:5,council:-3},A(4,'Several hosts have been asked to correct what their notices implied.',{unrest:3}))]),
 T('snowmore-ink','trade','The romance that arrived in snow','A shipment of gothic novels has reached the resort with some pages dampened by the weather. The printers wish to replace the affected copies; the booksellers anticipate another busy week.',[
 O('Subsidise replacements and dry storage (5 gold)',{gold:-5,council:4},A(4,'The booksellers report that the replacement copies found eager readers.',{gold:8})),
 O('Sell the sound copies and return the others',{gold:4,council:3}),
 O('Sell the damaged copies as weathered collector’s editions',{gold:8,council:-2},A(3,'Several readers have asked for the missing pages.',{unrest:2}))]))
);

SPEC.push(
 ...P('ewica-the-gourmet-battlefield',
 T('ewica-chef-bidding','court','A house without its chef','A celebrated chef has been courted by two noble households. The first fears losing its newly fashionable dinners; the second offers the chef an extravagant kitchen rather than an extravagant salary.',[
 O('Sponsor a competition open to both households (6 gold)',{gold:-6,council:4,prestige:3},A(4,'New patrons have arrived for the competition, and the cooks have drawn a crowd.',{gold:6})),
 O('Recognise the chef’s own choice publicly',{prestige:3,council:3}),
 O('Accept a contribution from the wealthier patron',{gold:8,council:-3,unrest:2})]),
 T('ewica-mithral','culture','The disputed verdict of the Mithral Chef','Judges at the Mithral Chef competition have reached different verdicts. One regards a traditional dish, perfectly prepared, as the victor; another praises a daring use of unfamiliar ingredients.',[
 O('Invite the judges to explain both verdicts (4 gold)',{gold:-4,council:4,prestige:3}),
 O('Award a separate distinction for the unusual preparation',{prestige:4,council:2}),
 O('Back the verdict preferred by the principal sponsor',{gold:6,council:-3},A(3,'The disappointed culinary patrons have begun arguing over the next competition.',{unrest:3}))]),
 T('ewica-spice','trade','A recipe that nobody may copy','A cook has offered an unusual preparation to the court, but a spice merchant has already promised customers that the recipe will be exclusive. The cook insists the merchant owns only the spices.',[
 O('Negotiate separate payment for the recipe and ingredients (5 gold)',{gold:-5,council:4},A(4,'The cook and merchant have both received orders under the clarified agreement.',{gold:8})),
 O('Let the cook retain the recipe and sell the spices',{council:3,prestige:2}),
 O('Sell the claimed exclusive rights without resolving the dispute',{gold:9,council:-3},A(3,'The cook has asked the court to reconsider the sale.',{unrest:3}))])),
 ...P('forest-of-eyes',
 T('eyes-visitor','diplomacy','A visitor with only two eyes','A handful of visitors have been brought before local inhabitants by a guide who knows the paths. Some refuse to believe the strangers can understand what is being said because they have fewer than four eyes.',[
 O('Arrange a supervised exchange of questions (4 gold)',{gold:-4,council:4,prestige:2},A(3,'Several witnesses concede that the visitors answered questions they could not have rehearsed.',{prestige:2})),
 O('Ask the escort to explain the visitors’ claims privately',{council:3,prestige:1}),
 O('Dismiss the visitors’ claims without a hearing',{council:1,unrest:2})]),
 T('eyes-boundary','security','The path that returned to its beginning','A resident who believed they knew a route out of the Forest has returned to a familiar tree several hours after departing. The guide interprets this as an ordinary error; the resident insists the forest itself changed.',[
 O('Ask experienced guides to compare the route (5 gold)',{gold:-5,council:4,unrest:-2},A(4,'The guides have agreed which signs to trust, without claiming that the boundary has been understood.',{prestige:3})),
 O('Recommend that residents travel only with an experienced guide',{council:3,prestige:1}),
 O('Let the residents test routes without further guidance',{unrest:3,council:-2})]),
 T('eyes-growth','culture','Too many eyes for a portrait','A portrait-maker has been asked to update a likeness after an unexpected spontaneous eye appeared. Several patrons complain that a painted resemblance can become obsolete rather quickly in the Forest.',[
 O('Commission a set of portraits showing their sitters at different times (4 gold)',{gold:-4,council:4,prestige:3}),
 O('Allow sitters to request new likenesses when needed',{council:3,prestige:1}),
 O('Sell the old likenesses as curiosities to those who ask',{gold:5,council:-2})])),
 ...P('fulminia-the-lightning-peak',
 T('fulminia-rods','economy','An uneven account of the lightning','Skycastle’s keepers report that consignments of bottled lightning have not met the promised tally. The custodians of the mountain want repairs to the collection equipment before a fresh promise is made to merchants.',[
 O('Fund inspection and repairs (7 gold)',{gold:-7,council:4},A(4,'The keepers have resumed dependable consignments after the inspection.',{gold:10})),
 O('Offer only the bottles currently available',{gold:5,council:2}),
 O('Accept another advance before the collection is dependable',{gold:9,council:-3},A(3,'The merchants have returned for a decision on the missing consignment.',{unrest:3}))]),
 T('fulminia-weather','court','A storm over the schedule','Cultivators request that the weather be kept favourable below Skycastle, while custodians insist the mountain’s almost perpetual storm must remain undisturbed. The planners have brought their competing needs to the court.',[
 O('Fund additional consultations and weather work (6 gold)',{gold:-6,council:5,unrest:-2},A(4,'Cultivators report that preparations below the mountain can proceed more reliably.',{gold:5})),
 O('Keep the storm’s existing boundaries and adjust work below',{council:3,prestige:2}),
 O('Promise more favourable weather without arranging the work',{prestige:4,council:-3},A(3,'The cultivators have returned with losses and another request.',{unrest:3}))]),
 T('fulminia-nests','security','The treasured nesting ground','Outsiders have asked to approach the Thunderbirds’ nesting ground. The mountain custodians invoke the Thunder accord and demand a clear separation between authorised visits and interference with the nests.',[
 O('Provide more guardians for the approaches (6 gold)',{gold:-6,knights:2,council:4},A(3,'The custodians report that the visitors remained within agreed boundaries.',{prestige:2})),
 O('Allow visits only to agreed observation points',{council:3,prestige:2}),
 O('Collect a premium for more permissive access',{gold:8,council:-4,unrest:3})])),
 ...P('haxadruk-the-wyrm-witches',
 T('haxadruk-season','economy','A season claimed by two villages','Two settlements have requested help from the season witches. One expects relief from a harsh winter; the other is preparing for a scorching summer. Both petitioners insist that their need cannot wait.',[
 O('Fund the witches to assist both settlements (8 gold)',{gold:-8,council:5,unrest:-3},A(4,'The settlements have reported that the work eased their preparations.',{gold:6})),
 O('Let the witches prioritise the greater immediate need',{council:3,prestige:1}),
 O('Accept payment for prioritising the richer petitioners',{gold:7,council:-3,unrest:3})]),
 T('haxadruk-consort','court','The former consort’s invitation','A noble household has invited a former draconic consort to a private gathering. Other houses recall previous intrigues between former consorts and ambitious witches; no one has established an improper purpose for the meeting.',[
 O('Permit the gathering and request a public explanation of its business',{council:4,prestige:2}),
 O('Arrange a neutral reception for the households (5 gold)',{gold:-5,council:5},A(3,'The attendees have issued a common account of the gathering.',{prestige:2})),
 O('Publicly imply that the meeting proves a plot',{prestige:4,council:-3,unrest:3})]),
 T('haxadruk-baktis','trade','Provisions for the northern venture','A delegation organising supplies for the joint arctic venture with Baktis asks whether the costs should be shared according to contributions or expected returns. The witches recall how the treaty eased old tensions.',[
 O('Provide the local portion and ask for a joint accounting (6 gold)',{gold:-6,council:4,prestige:2},A(4,'The delegates have presented an acceptable account of their preparations.',{gold:7})),
 O('Require both sides to agree terms before dispatch',{council:3,prestige:1}),
 O('Keep the supplies and request a larger advance',{gold:6,council:-3,unrest:2})])),
 ...P('hygriva-the-sky-sanctuary',
 T('hygriva-roost','court','The roost before the harvest','The Skylords have heard simultaneous requests for more aerial scouts and protection of the largest hippogriff roost. The tribes argue that the sacred mountain must not become an ordinary depot.',[
 O('Support separate patrols and protect the roost (7 gold)',{gold:-7,knights:2,council:4},A(4,'The tribal scouts report that their patrols have caused less disturbance.',{prestige:2})),
 O('Give the mountain’s custodians authority over access',{council:4,prestige:2}),
 O('Rent additional access to the roost to visitors',{gold:8,council:-3,unrest:3})]),
 T('hygriva-capital','trade','The message from the distant stronghold','Officials at the remote mountain capital have received requests from the foothills that have already been settled locally. The tribes ask that future aerial dispatches carry updated decisions rather than repeated petitions.',[
 O('Pay for a regular scout dispatch (5 gold)',{gold:-5,council:4},A(3,'The latest messages reached the capital before the old petitions had to be heard again.',{prestige:2})),
 O('Recognise the settlements’ local decisions',{council:3,prestige:2}),
 O('Require every petition to be heard at the stronghold',{prestige:2,council:-3,unrest:2})]),
 T('hygriva-flight','trade','The patron who wants a hippogriff','A foreign buyer requests a hippogriff from the famed Sky Fang roost. The local handlers insist that the buyer’s ability to care for the creature matters as much as the price.',[
 O('Arrange a supervised assessment of the proposed keeper (5 gold)',{gold:-5,council:4},A(4,'The handlers have agreed which conditions must be met before any transfer.',{gold:5})),
 O('Refuse the transfer until the handlers are satisfied',{council:4,prestige:2}),
 O('Accept a reservation fee without the handlers’ approval',{gold:8,council:-3},A(3,'The buyer has asked the Skylords to explain the unresolved reservation.',{unrest:3}))])),
 ...P('jaadira-the-heroes-rest',
 T('jaadira-remembrance','culture','The hero who would rather be forgotten','A celebrated retiree has been offered a public commemorative ceremony. The caretakers say the guest would prefer quiet conversation with a few companions to another recital of famous deeds.',[
 O('Arrange the small gathering requested by the guest (4 gold)',{gold:-4,council:4,prestige:2}),
 O('Ask the guest whether a written account would be welcome',{council:3,prestige:1}),
 O('Sell public seats for the grand ceremony',{gold:8,council:-3,unrest:2})]),
 T('jaadira-wills','court','The unclaimed coat of a wandering hero','A guest preparing for their final days has asked the clergy to settle a small legacy. Two former companions disagree about whether the old travelling coat should belong to one of them or stay with its owner.',[
 O('Hear the owner’s wishes and record them clearly',{council:5,prestige:2}),
 O('Arrange a private reconciliation between the companions (4 gold)',{gold:-4,council:4},A(3,'The companions have agreed to respect the owner’s wishes.',{prestige:2})),
 O('Allow the wealthier companion to make the arrangements',{gold:5,council:-3,unrest:2})]),
 T('jaadira-soul-trader','intrigue','An offer the caretakers distrust','A visitor seeks unusually private access to a resident who once played a great role in the world’s affairs. The caretakers fear involvement by soul traders, but the visitor’s intentions are not established.',[
 O('Arrange a discreet inquiry and protect the resident (6 gold)',{gold:-6,council:5,unrest:-3},A(4,'The caretakers have clarified the visitor’s request and kept the resident’s wishes central.',{prestige:3})),
 O('Refuse access unless the resident and caretakers consent',{council:4,prestige:2}),
 O('Accept a donation without clarifying the visit',{gold:8,council:-4,unrest:4})])),
 ...P('jekash-the-unicorn-university',
 T('jekash-prototype','intrigue','The prototype that was broken on purpose','A restoration scholar has reconstructed part of a deliberately destroyed object. Colleagues dispute whether further study is an academic obligation or a violation of the original maker’s wishes.',[
 O('Secure the reconstruction and review its provenance (6 gold)',{gold:-6,council:4,prestige:2},A(4,'The scholars have distinguished what is known about the object from what remains conjecture.',{prestige:3})),
 O('Suspend research until the maker’s intentions can be established',{council:3,prestige:2}),
 O('Accept a patron’s payment for unrestricted study',{gold:9,council:-3,unrest:3})]),
 T('jekash-dispatch','culture','A correction to the Unicorn Dispatch','The latest Unicorn Dispatch has carried an enthusiastic claim about a restoration technique. A second researcher politely challenges whether the published results establish the claimed improvement.',[
 O('Fund a review and publish the correction (4 gold)',{gold:-4,council:5,prestige:2},A(3,'The corrected report has preserved both researchers’ contributions.',{prestige:2})),
 O('Print the challenge beside the original report',{council:3,prestige:2}),
 O('Let the patron of the first report suppress the challenge',{gold:6,council:-3,unrest:2})]),
 T('jekash-healing','court','Two schools at the bedside','An arcane restorer and a divine healer disagree about who should oversee a difficult course of care. The faculty recall that cooperation between the two approaches helped the university earn its place.',[
 O('Support a joint review and let the patient be heard (5 gold)',{gold:-5,council:5,unrest:-2},A(4,'The faculty report that agreed responsibilities have prevented further disputes.',{prestige:2})),
 O('Ask the faculty to choose after examining the case',{council:3,prestige:1}),
 O('Defer to the discipline with the larger patronage',{gold:6,council:-3,unrest:2})])),
 ...P('myrfevung-the-coldiron-bog',
 T('myrfevung-gift','court','The guest who left an exquisite pebble','A host offered food and shelter to a traveller in the bogs. The guest left a polished pebble in gratitude, insisting that it was of great significance. The host is uncertain whether the gift meets the local obligations of hospitality.',[
 O('Ask the local experts on the accords to hear both parties (3 gold)',{gold:-3,council:4,prestige:2},A(3,'The parties have agreed on a gift whose significance both understand.',{prestige:2})),
 O('Allow the host to accept the gift without a further claim',{council:3,prestige:1}),
 O('Demand a payment without first hearing the guest’s account',{gold:6,council:-3,unrest:2})]),
 T('myrfevung-border','security','The fence that faced the wrong bog','A newly placed boundary marker no longer seems to agree with the familiar paths. Locals warn that near the Fall Fey Court a stranger’s reading of the map need not establish the border.',[
 O('Fund local guides to compare the old markers (5 gold)',{gold:-5,council:4,unrest:-2},A(4,'The guides have settled an agreed route without claiming to fix the shifting border.',{prestige:2})),
 O('Leave decisions about passage to the local guides',{council:3,prestige:2}),
 O('Collect dues according to the new marker',{gold:8,council:-3,unrest:3})]),
 T('myrfevung-iron','trade','The unwelcome iron ornament','A smith has made an impressive coldiron ornament for a host receiving fey visitors. The host wants to observe the rules of hospitality, while the smith insists that coldiron has legitimate protective uses.',[
 O('Commission a second ornament suited to the reception (4 gold)',{gold:-4,council:4,prestige:2},A(3,'The smith has received orders from hosts with both kinds of requirements.',{gold:6})),
 O('Ask the hosts to declare the arrangement before visitors arrive',{council:3,prestige:1}),
 O('Advertise the iron ornament as a surprise attraction',{prestige:4,council:-3,unrest:2})])),
 ...P('nadavka-the-city-of-curses',
 T('nadavka-donkey','court','The witness with long ears','A merchant dispute has been referred to the famous room where an outright lie briefly turns its speaker into a donkey. One party wants the transformation treated as proof of every accusation; the Cursebreakers warn that it proves less than that.',[
 O('Hear the precise statement and corroborating evidence',{council:5,prestige:3}),
 O('Refer the dispute to the ordinary merchants’ hearing',{council:3,prestige:1}),
 O('Use the spectacle to attract paying spectators',{gold:8,council:-3,unrest:3})]),
 T('nadavka-infernal','trade','The interpreter’s unfamiliar greeting','A language tutor has obtained permission to study the curse associated with the old mayoral residence. Foreign visitors believe this guarantees fluent interpretation of every obscure Infernal expression; the tutors ask that their promises be kept modest.',[
 O('Fund independent checks of the interpreters’ work (5 gold)',{gold:-5,council:4},A(4,'The tutors have issued a more reliable account of which services they can provide.',{gold:7})),
 O('Require interpreters to describe their competence accurately',{council:3,prestige:2}),
 O('Sell advance appointments as if every request can be met',{gold:9,council:-3},A(3,'Several visitors have returned with disputed translation payments.',{unrest:3}))]),
 T('nadavka-salt','economy','The salt consignment’s disputed origin','A merchant has offered high-grade salt with unclear provenance. The Salted Field’s overseers fear that customers will confuse legitimate consignments with produce whose curse remains dangerous.',[
 O('Fund inspection and distinct markings (6 gold)',{gold:-6,council:5,unrest:-2},A(4,'The marked consignments have restored confidence among buyers.',{gold:9})),
 O('Allow sale only after the overseers establish provenance',{council:3,prestige:2}),
 O('Accept payment before the consignment has been verified',{gold:10,council:-4},A(3,'The purchasers have asked the merchant council to rectify their contracts.',{unrest:3}))])),
 ...P('yudros-the-painted-wonder',
 T('yudros-portrait','court','A portrait that should not resemble its subject too well','A painter has requested a commission for an unusually lifelike likeness of an administrator. The history of the Painter Cabal makes the sitter wary of promises involving a magically imitated person.',[
 O('Commission an ordinary portrait and record the limits of the work (5 gold)',{gold:-5,council:4,prestige:3}),
 O('Let the sitter decline the magical commission',{council:4,prestige:2}),
 O('Back the patron who demands the most impressive result',{gold:7,council:-3,unrest:3})]),
 T('yudros-creature','culture','A painted wonder under careful supervision','An artist proposes a demonstration of the old painting traditions. Other painters warn that the animated works of the former Cabal attracted enemies to Yudros, and ask that the display be carefully limited.',[
 O('Sponsor a supervised display (6 gold)',{gold:-6,council:4,prestige:3},A(4,'The visitors have commissioned conventional works as well as praising the display.',{gold:7})),
 O('Show the paintings without a demonstration of their magic',{council:3,prestige:2}),
 O('Advertise an extravagant performance before arrangements are agreed',{gold:8,council:-3},A(3,'The artists have returned to settle what can responsibly be shown.',{unrest:3}))]),
 T('yudros-dye','trade','Two masters of an impossible blue','Two artists have submitted similar samples of a rare-looking pigment, each insisting that theirs will produce the finer painting. The dye merchants want the court to settle whose claim they may advertise.',[
 O('Fund independent comparison of the painted samples (4 gold)',{gold:-4,council:4},A(3,'The merchants received orders for both pigments under clearer descriptions.',{gold:7})),
 O('Let the painters advertise their own work',{council:3,prestige:1}),
 O('Endorse the larger merchant’s claim without comparison',{gold:7,council:-3,unrest:2})])),
 ...P('zarde-the-long-goodbye',
 T('zarde-greenhouse','economy','Summer in the wrong chamber','Botanists supervising the Vivisactum have reported conflicting requests for the same climate-controlled chamber. One crop requires a different season from the other; the Plutarchs disagree over which contract deserves priority.',[
 O('Fund an adjustment to the available research chambers (7 gold)',{gold:-7,council:4},A(4,'The botanists have salvaged more of the scheduled deliveries than initially expected.',{gold:10})),
 O('Prioritise the crop already occupying the chamber',{council:3,prestige:1}),
 O('Accept the more profitable order without arranging space',{gold:9,council:-3},A(3,'The displaced growers have asked the Plutarchs to reconsider their contract.',{unrest:3}))]),
 T('zarde-cake','culture','A cake for an awkward anniversary','Confectioners have proposed a grand commemorative cake for a holiday associated with Sabran’s victory. The memory of the Zardian Cake Massacre makes some invited guests feel less festive than the organizers expected.',[
 O('Offer a different public celebration with openly supplied refreshments (5 gold)',{gold:-5,council:4,prestige:2}),
 O('Allow guests to decline without public comment',{council:3,prestige:1}),
 O('Turn the historical association into an expensive spectacle',{gold:8,council:-3,unrest:2})]),
 T('zarde-sealed-section','intrigue','The door that the visitors cannot see','A group touring the Vivisactum asks about rumours of a concealed section. Their guide insists that no visitor has been promised access to private research, while the merchants believe the rumours make their tours more valuable.',[
 O('Keep the tour within the documented plant collections',{council:4,prestige:2}),
 O('Fund a public account of the approved research (4 gold)',{gold:-4,council:4},A(3,'The account has helped distinguish genuine botanical accomplishments from gossip.',{prestige:3})),
 O('Sell speculative tours on the strength of the rumour',{gold:8,council:-3},A(3,'Visitors have demanded access that their purchases did not guarantee.',{unrest:3}))])),
 ...P('darazoi-the-wytchwood',
 T('darazoi-floating','court','Wytchtown has moved again','A delegation expecting to meet the travelling village of floating hag huts has arrived at its former stopping place. The covens’ representatives are irritated that their movements were assumed to follow a fixed calendar.',[
 O('Send a guide to arrange the meeting at its current site (4 gold)',{gold:-4,council:4,prestige:2},A(3,'The delegates have reached their hosts without another misunderstanding.',{prestige:2})),
 O('Ask the delegation to await the village’s own invitation',{council:3,prestige:1}),
 O('Charge visitors for a schedule whose accuracy is uncertain',{gold:7,council:-3,unrest:2})]),
 T('darazoi-wood','trade','The railing that will not stay down','A merchant purchasing cured Wytchwood asks the craftsmen to explain why an ordinary plan for a railing is unsuitable for the gravity-reversing timber. The craftsmen are tired of buyers treating it like commonplace lumber.',[
 O('Fund a properly planned demonstration for buyers (5 gold)',{gold:-5,council:4},A(4,'Customers have submitted revised orders suited to the timber’s properties.',{gold:8})),
 O('Sell the timber only with an agreed description of its properties',{gold:5,council:2}),
 O('Accept ordinary construction orders without checking the requirements',{gold:9,council:-3},A(3,'A customer has asked the merchants to settle a disputed consignment.',{unrest:3}))]),
 T('darazoi-hagconsul','court','A petition that will not wait thirteen years','Two local covens have brought a dispute to the authorities between meetings of the Hagconsul. Neither wants the other’s version to be accepted as a decision of the thirteen covens.',[
 O('Arrange a limited hearing without asserting the Hagconsul’s authority (5 gold)',{gold:-5,council:4,prestige:2},A(3,'The parties have recorded which questions remain for the proper council.',{council:2})),
 O('Leave the covens to agree an interim arrangement',{council:3,prestige:1}),
 O('Publicly describe a private decision as the Hagconsul’s ruling',{prestige:4,council:-4,unrest:3})])),
 ...P('kingdom-of-irith',
 T('irith-ink','court','A statement the ink will not accept','A petitioner has written a claim using Irith’s truth-bound ink. The disputed sentence refuses to appear, yet the petitioner insists the intended statement was not dishonest. The scribes ask the court to distinguish certainty from sincerity.',[
 O('Hear the precise claim and compare independent evidence',{council:5,prestige:3}),
 O('Ask the petitioner to write only what can be established',{council:3,prestige:1}),
 O('Make a public accusation on the basis of the missing sentence alone',{prestige:4,council:-3,unrest:3})]),
 T('irith-keyword','trade','A contract with an unreadable clause','A foreign merchant presents a message written in ink whose text appears only under the agreed conditions. Their negotiating partner expected to read the message immediately and now questions whether the terms were understood.',[
 O('Pay the scribes to verify the agreed access terms (4 gold)',{gold:-4,council:5},A(3,'Both firms have received a contract they can consult when required.',{gold:6})),
 O('Require the terms to be accessible to both contracting parties',{council:3,prestige:2}),
 O('Collect the disputed fee without establishing the parties’ understanding',{gold:8,council:-3},A(3,'The merchant has sought a further review of the agreement.',{unrest:3}))]),
 T('irith-truthspell','court','A true sentence and a false impression','In a building said to lie under the Truthspell, a witness has given an account that another party argues is misleading despite containing no explicitly false statement. The Order of Compact has asked how the agreement should be interpreted.',[
 O('Review the language and the relevant records with the Order (5 gold)',{gold:-5,council:4,prestige:3},A(4,'The parties have received an interpretation of the disputed terms.',{prestige:2})),
 O('Let the court consider the parties’ meanings as well as their words',{council:4,prestige:2}),
 O('Accept the most convenient literal reading without inquiry',{prestige:3,council:-3,unrest:2})])),
 ...P('suganda-pest-cavalry',
 T('suganda-locust','economy','The locust clan wants a separate store','Clan Candice has asked for a separate provision store for its mounts. Other clans argue that the difficult country’s supplies should first be shared among all of the riders and their households.',[
 O('Provide separate stores without cutting the common allotment (7 gold)',{gold:-7,council:4,unrest:-2},A(4,'The clans report that better arrangements spared part of their common provisions.',{gold:5})),
 O('Ask the clan representatives to agree allocations',{council:3,prestige:2}),
 O('Grant priority to whichever clan offers the larger payment',{gold:7,council:-3,unrest:3})]),
 T('suganda-termites','security','A route only the termite riders favour','Scouts from Clan Saacon dispute the preferred route of the Centipede riders of Clan Jergma through the mountainous caves. Each group insists its own mounts are better suited to the journey.',[
 O('Fund a joint scouting expedition (5 gold)',{gold:-5,knights:2,council:4},A(3,'The scouts have agreed which routes each group can use most reliably.',{prestige:2})),
 O('Allow each clan to advise on routes suited to its mounts',{council:4,prestige:2}),
 O('Declare one clan’s route suitable for all without review',{prestige:3,council:-3,unrest:3})]),
 T('suganda-rider','culture','The young rider’s unlikely choice','An adult rider seeking a place among the clans has shown a marked preference for the insects associated with a different clan. The handlers ask that suitability be judged before the matter becomes a question of family honour.',[
 O('Support an assessment by handlers from both clans (4 gold)',{gold:-4,council:4,prestige:2}),
 O('Ask the representatives to resolve the rider’s request together',{council:3,prestige:1}),
 O('Treat the preference as a public insult to the rider’s family',{prestige:3,council:-3,unrest:3})])),
 ...P('avalon-spring-fae-court',
 T('avalon-boredom','culture','A contest even Gabriel has seen before','The organizers of a new game discover that their supposedly original contest strongly resembles one held recently. Several spectators cheerfully propose amendments until nobody can agree what the contest is actually for.',[
 O('Offer prizes for both an original game and a faithful rematch (4 gold)',{gold:-4,council:4,prestige:3},A(3,'The rival versions have attracted spectators to both competitions.',{gold:6})),
 O('Let the contestants vote on the rules before playing',{council:3,prestige:2}),
 O('Sell exclusive rights to the sponsor with the loudest advertising',{gold:8,council:-2,unrest:2})]),
 T('avalon-fashion','trade','An unfashionable garment from yesterday','A foreign merchant has arrived carrying fine clothes that were exceptionally fashionable when the order was placed. The spring court’s fashions have already shifted, and the tailor insists yesterday’s cut still deserves admiration.',[
 O('Arrange a display celebrating the previous fashion (4 gold)',{gold:-4,council:3,prestige:2},A(3,'The display briefly revived interest in the garments.',{gold:7})),
 O('Let the merchant sell the clothes under an accurate description',{gold:4,council:2}),
 O('Collect the promised fees while announcing another new fashion',{gold:8,council:-3,unrest:2})]),
 T('avalon-wager','court','Two winners of the same wager','A game of chance has produced a result that two competitors interpret as victory. Each has an audience insisting that its reading is the more entertaining one. The judges are asked whether a pleasing ending can substitute for an agreed result.',[
 O('Recognise the agreed reading and offer a voluntary rematch (5 gold)',{gold:-5,council:4,prestige:3},A(3,'The rematch brought back the two audiences without reopening the disputed stakes.',{gold:5})),
 O('Award a separate theatrical prize without changing the result',{prestige:4,council:2}),
 O('Back the competitor whose supporters paid most for the spectacle',{gold:8,council:-3,unrest:3})]))
);

/* Named court incidents. Sources: Countries of Axran, specific customs and
   institutions; the protagonists and their choices are generated in the reign. */
const N=(id,cat,title,traits,scene,choices,cond=null)=>({...T(id,cat,title,scene,choices,cond),personal:true,traits});
const C=(label,bond,grievance,e={},after=null)=>O(label,{...e,personal:{bond,grievance}},after);
SPEC.push(
 ...P('kulvarian-bastion',
 N('kul-order-debt','court','A name missing from the rolls',[['Just','Honest'],['Proud','Diligent']],c=>c.speaker+' has found a claim for the children of a knight lost during a recent expedition. '+c.second+' insists that the old rolls of the knightly orders do not recognise that household. Both invoke the Bastion’s obligation to those who serve.',[
 C(c=>'Ask '+c.speaker+' to hear the household with '+c.second,6,-4,{gold:-5,prestige:2}),C(c=>'Uphold '+c.second+'’s reading of the rolls',-5,5,{prestige:2,council:-1}),C('Fund the household privately without changing the rolls',1,1,{gold:-3}),C('Leave the petition unanswered',-1,3,{unrest:2})]),
 N('kul-unity-delegation','diplomacy','The shape of a reunited empire',[['Zealous','Bold'],['Cautious','Just']],c=>c.speaker+' wants the next delegation to speak plainly of restoring Sabran’s empire. '+c.second+' has brought a different draft that promises cooperation without asking smaller crowns to surrender anything. Both claim to honour the same ideal.',[
 C(c=>'Send '+c.speaker+' with the first draft',-4,4,{prestige:3,council:1}),C(c=>'Send '+c.second+' with the second draft',-3,4,{prestige:2,unrest:-1}),C('Have the two prepare a common declaration',6,-4,{gold:-4,prestige:2}),C('Send no declaration',0,2,{})]),
 N('kul-old-standard','culture','A standard from the old empire',[['Proud','Zealous'],['Generous','Honest']],c=>c.speaker+' wants an old embroidered standard displayed above the meeting of the orders. '+c.second+' wishes it to tour the smaller houses first, so families without a place at court can see it too.',[
 C('Let the standard travel through the smaller houses',-2,3,{prestige:2,council:1}),C('Give the standard its place at the gathering',-3,3,{prestige:3}),C('Arrange a public procession before the gathering',5,-3,{gold:-5,prestige:3})])),
 ...P('vrana-the-crow-lords',
 N('vrana-vault-dispute','intrigue','A vote to open the vault',[['Ambitious','Bold'],['Cautious','Diligent']],c=>c.speaker+' has entered a proposal in the CRAW’s contest and wants the council to purchase its research before a rival bidder can intervene. '+c.second+' asks that it be archived rather than demonstrated, citing the old vaults and their history. The assembly waits for a ruling.',[
 C('Commission independent scrutiny before the vote',6,-4,{gold:-5,council:2}),C(c=>'Give '+c.speaker+' credit and table the proposal',-5,4,{prestige:3}),C(c=>'Accept '+c.second+'’s request to seal the proposal',-4,5,{council:2}),C('Let the assembly defer its vote',0,2,{})]),
 N('vrana-crow-contract','trade','A murder with two employers',[['Honest','Just'],['Ambitious','Deceitful']],c=>c.speaker+' has noticed that two patrons are attempting to hire rival groups of travelling Crows for the same dispute. '+c.second+' argues that honouring both contracts, with the no-conflict clause intact, is more profitable than refusing either client. They disagree over whether the risk is worth the fee.',[
 C('Cancel both assignments and return the deposits',6,-3,{gold:-4,prestige:3}),C(c=>'Support '+c.second+'’s reading and accept one commission only',-4,4,{gold:6}),C('Publish a warning to the other tower owners',4,-2,{prestige:2})])),
 ...P('iwaar-the-stone-guard',
 N('iwaar-waking-promise','court','A promise made before petrification',[['Just','Honest'],['Cautious','Diligent']],c=>c.speaker+' has discovered a willing patient’s contract in the Stone Guard’s records. A relative insists the condition for revival has been met. '+c.second+' has asked for further evidence before the Guard disturbs the statue.',[
 C('Ask independent witnesses to examine the condition',7,-4,{gold:-5,council:2}),C(c=>'Accept '+c.speaker+'’s appeal and order a formal review now',-4,4,{prestige:2}),C(c=>'Let '+c.second+' require stronger proof first',-3,4,{council:1}),C('Permit the family to visit while the records are reviewed',3,-2,{})]),
 N('iwaar-crystal-offer','trade','The visitor who wants a crystal',[['Zealous','Just'],['Ambitious','Deceitful']],c=>c.speaker+' has refused a foreign collector’s invitation to discuss the crystals left by divine petrification. '+c.second+' thinks the visitor might be redirected towards the Guard’s legitimate preserved-blood trade. The collector has already called again.',[
 C('Refuse access and offer a sanctioned trade audience',5,-3,{prestige:2}),C(c=>'Let '+c.second+' negotiate a legitimate export',-2,3,{gold:5}),C(c=>'Let '+c.speaker+' send the collector away',-3,3,{council:2})])),
 ...P('deiros-the-land-of-living-gods',
 N('deiros-lalet-view','court','A difficult reading of the Lalet Accord',[['Zealous','Stubborn'],['Just','Calm']],c=>c.speaker+' has brought a grievance from a temple whose procession crosses another sect’s sacred ground. '+c.second+' quotes the Lalet Accord and insists that the Council of Little Divinities must prevent the quarrel from becoming violent, even if a resolution takes months.',[
 C('Send the two to seek a settlement through the Accord',7,-5,{gold:-4,prestige:2}),C(c=>'Back '+c.speaker+'’s request for precedence',-6,5,{prestige:2,unrest:2}),C('Move both processions to different streets',2,-2,{council:1})]),
 N('deiros-foundation','intrigue','Something beneath Godfall',[['Ambitious','Bold'],['Cautious','Zealous']],c=>c.speaker+' has heard of an unusual object glimpsed during authorised repairs in Godfall. '+c.second+' has reminded the council why digging around the divine graveyard is so strictly restricted, and fears a rumour could attract relic seekers.',[
 C('Seal the area and have both examine the existing report',5,-3,{gold:-5,council:3}),C(c=>'Give '+c.speaker+' permission to interview the witnesses',-3,3,{prestige:3}),C('Issue a notice reaffirming the prohibition',2,-2,{prestige:1})])),
 ...P('maradan-the-crown-mountains',
 N('maradan-secret-yield','economy','The ducal account',[['Ambitious','Diligent'],['Cautious','Honest']],c=>c.speaker+' has brought the court a profitable order that would increase the year’s metal exports beyond their accustomed limit. '+c.second+' insists the production records must stay consistent with the known mines. Only in private does the sovereign speak of the court’s reason for limiting the river of precious metals.',[
 C('Confide the limit and find a smaller order',6,-4,{gold:4,prestige:1}),C(c=>'Grant '+c.speaker+'’s exceptional allotment',-5,5,{gold:10,unrest:2}),C(c=>'Let '+c.second+' refuse the order on behalf of the guild',-2,3,{council:2})]),
 N('maradan-apprentice','culture','A patron for the apprentice',[['Generous','Just'],['Proud','Ambitious']],c=>c.speaker+' has sponsored an apprentice in one of Maradan’s metallurgy schools. '+c.second+' wants the apprentice attached to an established master instead, arguing that the duchy’s great smithing tradition is not a shortcut to a title.',[
 C('Have both patrons jointly sponsor the apprentice',7,-4,{gold:-5,prestige:3}),C(c=>'Accept '+c.speaker+'’s independent sponsorship',-4,3,{prestige:2}),C(c=>'Approve '+c.second+'’s apprenticeship terms',-3,3,{council:2})])),
 ...P('alacruth-of-shifting-form',
 N('alacruth-mask','court','The mask behind the claim',[['Honest','Just'],['Cautious','Proud']],c=>c.speaker+' identifies a guest by the distinctive mask of a great noble house. '+c.second+' has observed that the guest’s form changes but the mask does not. In Alacruth, falsely claiming a noble house’s authority is a serious offence; a mistake could be humiliating.',[
 C('Ask the house to authenticate its own mask discreetly',6,-4,{gold:-3,prestige:2}),C(c=>'Let '+c.speaker+' extend hospitality while verification is sought',-4,3,{prestige:2}),C(c=>'Follow '+c.second+'’s advice and postpone the audience',-3,3,{council:2})]),
 N('alacruth-prodigy','culture','A promising stranger with no house',[['Generous','Ambitious'],['Proud','Stubborn']],c=>c.speaker+' saw an exceptionally capable young shapeshifter at a public duel and proposes introducing the newcomer to an interested noble house. '+c.second+' urges restraint: an adoption is a serious matter even after the age of the Baying Ghosts.',[
 C('Arrange an introduction, without promising adoption',7,-4,{gold:-4,prestige:3}),C(c=>'Ask '+c.speaker+' to sponsor another public demonstration',-3,3,{prestige:2}),C(c=>'Let '+c.second+' decline the introduction',-4,4,{council:2})])),
 ...P('ula-home-of-sabrans-sage',
 N('ula-two-histories','culture','The story Ula remembers',[['Honest','Diligent'],['Zealous','Proud']],c=>c.speaker+' has compared a widely circulated account of Sabran’s life with a lecture preserved by Ula’s students. '+c.second+' worries that publicly disputing the better-known version would restart one of the old arguments with foreign theologians.',[
 C('Preserve both accounts with the source of each',6,-4,{gold:-3,prestige:3}),C(c=>'Give '+c.speaker+' room to publish the comparison',-4,3,{prestige:3}),C(c=>'Accept '+c.second+'’s request for a private lesson instead',-3,3,{council:2})]),
 N('ula-emperor-petition','diplomacy','A student with an imperial ambition',[['Cautious','Calm'],['Ambitious','Proud']],c=>c.speaker+' has received a visitor who wants Ula’s wisdom in support of a claimant to a distant crown. '+c.second+' believes the person might still benefit from studying without political patronage. Ula has retired from emperor-making.',[
 C('Offer study explicitly without political endorsement',6,-4,{prestige:3}),C(c=>'Ask '+c.second+' to meet the visitor under those conditions',-2,2,{council:2}),C(c=>'Let '+c.speaker+' refuse the petition outright',-3,3,{prestige:1})])),
 ...P('ostrovo-the-guardians-of-the-isle',
 N('ostrovo-frozen-watch','security','The river before the solstice',[['Diligent','Cautious'],['Generous','Just']],c=>c.speaker+' requests another inspection of the blessed river before the winter watch. '+c.second+' argues that the farmers must also have enough hands to finish their preparations. Everyone remembers why the Order of Forgiving Light guards the waters around Obsgrave.',[
 C('Fund a shared rotation for both duties',6,-4,{gold:-6,knights:2,unrest:-2}),C(c=>'Give '+c.speaker+' the additional river watch',-4,3,{knights:2,prestige:2}),C(c=>'Give '+c.second+' more hands for the farms',-4,3,{gold:5,unrest:-1}),C('Keep the existing watch unchanged',0,2,{})]),
 N('ostrovo-ob-memory','culture','The old victory and its cost',[['Proud','Zealous'],['Honest','Just']],c=>c.speaker+' wants a new celebration of the royal family’s victory over Ob. '+c.second+' asks that it also record the vows of the Order of Forgiving Light and the duty that followed the victory. Both recall that the island never ceased to be dangerous.',[
 C('Commission an account honouring both victory and duty',6,-4,{gold:-4,prestige:3}),C(c=>'Celebrate '+c.speaker+'’s account alone',-4,4,{prestige:3}),C(c=>'Give '+c.second+' the ceremony in the fortress temple',-3,3,{council:2})])),
 ...P('yoral-the-phoenix-home',
 N('yoral-rebirth-nest','court','A nest that must not be disturbed',[['Zealous','Cautious'],['Generous','Diligent']],c=>c.speaker+' has asked that visitors keep clear of one of Yoral’s nesting sanctuaries during preparations for a phoenix’s renewal. '+c.second+' hopes to let local families observe from a respected distance, as a reminder of the old bond between the cities and the birds.',[
 C('Arrange a reserved observation area with the keepers',6,-4,{gold:-4,prestige:3}),C(c=>'Follow '+c.speaker+'’s request for complete seclusion',-3,3,{prestige:2}),C(c=>'Trust '+c.second+' to arrange a small supervised visit',-3,3,{council:2})]),
 N('yoral-gift-return','culture','A tale of the first promise',[['Honest','Diligent'],['Zealous','Proud']],c=>c.speaker+' has collected two conflicting versions of the story of the priest and the phoenix egg that founded Yoral’s ancient bond. '+c.second+' prefers the oldest version from their home city and fears it is being forgotten.',[
 C('Preserve both city traditions at the next observance',7,-4,{gold:-3,prestige:3}),C(c=>'Give '+c.speaker+' the task of comparing the accounts',-3,3,{prestige:2}),C(c=>'Ask '+c.second+' to recite their home city’s version',-3,3,{council:2})])),
 ...P('urozul-the-blessed-wild',
 N('urozul-path-limit','economy','A village has outgrown its clearing',[['Diligent','Generous'],['Cautious','Zealous']],c=>c.speaker+' has a request for more homes at the edge of one of Urozul’s few settlements. '+c.second+' fears the clearing will grow beyond the limits that have allowed the settlements and the Green God to coexist.',[
 C('Help households move within the existing settlements',6,-4,{gold:-5,unrest:-2}),C(c=>'Ask '+c.speaker+' to negotiate a smaller expansion',-4,4,{gold:4,unrest:2}),C(c=>'Accept '+c.second+'’s request to refuse any new clearing',-3,3,{prestige:2})]),
 N('urozul-herb-offer','trade','The herb and the patient',[['Generous','Just'],['Cautious','Diligent']],c=>c.speaker+' wishes to reserve a rare healing herb for a stranger who has arrived seeking aid. '+c.second+' has already promised the same harvest to the healers of a nearby settlement. No one knows whether the Green God will grant any more.',[
 C('Ask the healers to judge the most urgent need together',6,-4,{gold:-3,prestige:2}),C(c=>'Grant '+c.speaker+'’s appeal for the stranger',-4,4,{prestige:3}),C(c=>'Honour '+c.second+'’s promise to the healers',-3,3,{council:2})])),
 ...P('ronem-the-ensouled-refuge',
 N('ronem-new-shell','court','When a body is not a person',[['Just','Honest'],['Diligent','Cautious']],c=>c.speaker+' has asked for a repaired construct body to be made available to an ensouled citizen. '+c.second+' wants a precise accounting of the shell and its materials. Neither disputes that the soul, rather than the construction, is the citizen.',[
 C('Separate the citizen’s rights from the materials account',6,-4,{gold:-4,prestige:3}),C(c=>'Give '+c.speaker+' priority for the repair',-3,3,{council:2}),C(c=>'Accept '+c.second+'’s request for an earlier inspection',-3,3,{prestige:1})]),
 N('ronem-living-guests','culture','An invitation to the living',[['Gregarious','Generous'],['Cautious','Diligent']],c=>c.speaker+' proposes a gathering with the living households that have found a home in Ronem. '+c.second+' worries that calling it a reception for visitors makes those households sound like guests rather than neighbours.',[
 C('Invite both groups as neighbours, without distinction',7,-4,{gold:-4,prestige:3}),C(c=>'Let '+c.speaker+' host the celebration as planned',-3,3,{prestige:2}),C(c=>'Ask '+c.second+' to choose the wording',-2,2,{council:2})])),
 ...P('odanta-the-all-god-abbey',
 N('odanta-answer','culture','Which god answered?',[['Zealous','Proud'],['Diligent','Honest']],c=>c.speaker+' claims to recognise which god answered an aspirant during the God-speaking trial. '+c.second+' heard the aspirant’s account and finds the words too ambiguous to identify the deity. The question matters to the aspirant’s standing as an adult.',[
 C('Recognise the completed rite and record both readings',7,-4,{prestige:3,council:2}),C(c=>'Accept '+c.speaker+'’s interpretation publicly',-4,4,{prestige:2}),C(c=>'Ask '+c.second+' to preserve the uncertainty in the record',-3,3,{council:2})]),
 N('odanta-font-memory','intrigue','The part the aspirant forgot',[['Cautious','Just'],['Ambitious','Zealous']],c=>c.speaker+' counsels patience when an exhausted aspirant struggles to repeat the God Font’s answer. '+c.second+' wants a second examination of the memory while the experience is fresh. The priests have not yet decided what the answer meant.',[
 C('Let the aspirant recover before a joint interview',6,-4,{gold:-3,prestige:2}),C(c=>'Let '+c.second+' lead a brief voluntary examination',-3,3,{prestige:2}),C(c=>'Follow '+c.speaker+'’s advice and accept the recollection',-4,4,{council:2})])),
 ...P('rualed-the-enduring',
 N('rualed-neutral-judge','court','A judge both tribes can accept',[['Just','Calm'],['Proud','Stubborn']],c=>c.speaker+' has proposed a neutral member of the Granite Way to judge a contest of endurance. '+c.second+' doubts neutrality because the priest once travelled with one of the competing tribes. Both are bound to the result if the judge is accepted.',[
 C('Ask the High Temple to appoint a different judge',5,-4,{gold:-4,prestige:2}),C(c=>'Support '+c.speaker+'’s nominee',-4,4,{prestige:3}),C(c=>'Let '+c.second+' propose another priest subject to agreement',-3,3,{council:2})]),
 N('rualed-returned-warrior','culture','What a traveller brought home',[['Gregarious','Ambitious'],['Cautious','Diligent']],c=>c.speaker+' has persuaded a returning traveller to demonstrate a technique learnt abroad. '+c.second+' says the tribes should judge its usefulness in an endurance contest before adopting it widely.',[
 C('Sponsor a supervised contest with both as witnesses',7,-4,{gold:-4,prestige:3}),C(c=>'Let '+c.speaker+' introduce it to willing volunteers',-3,3,{prestige:1}),C(c=>'Respect '+c.second+'’s demand for more study',-3,3,{council:2})]))
);

SPEC.push(
 ...P('baktis-the-arctic-explorers',
 N('baktis-northern-stores','economy','Stores for the northern posts',[['Diligent','Cautious'],['Ambitious','Bold']],c=>c.speaker+' has warned that the supply manifests for Baktis’s northern colonies leave little reserve for a late ship. '+c.second+' hopes to add another exploratory voyage before the season turns. The admiralty cannot use the same stores twice.',[
 C('Reserve the stores and permit a smaller expedition',6,-4,{gold:-4,prestige:2}),C(c=>'Accept '+c.second+'’s proposed voyage',-5,4,{prestige:4,unrest:2}),C(c=>'Give '+c.speaker+' control of the manifests',-3,3,{council:2})]),
 N('baktis-xavik-past','diplomacy','Were the old allies told?',[['Honest','Just'],['Cautious','Deceitful']],c=>c.speaker+' argues that Baktis owes its old allies in Xavik a clear account of a new commercial arrangement. '+c.second+' fears that involving a third court in every negotiation would undermine the admiralty’s freedom. They both remember how much Baktis once depended on Xavik.',[
 C('Send a limited account that respects the commercial terms',7,-4,{gold:-3,prestige:2}),C(c=>'Follow '+c.speaker+'’s request for an open explanation',-3,3,{prestige:3}),C(c=>'Accept '+c.second+'’s preference for discretion',-4,4,{council:2})])),
 ...P('jinget-of-bloodmage-knights',
 N('jinget-duel-consent','culture','The rules before the duel',[['Just','Honest'],['Bold','Proud']],c=>c.speaker+' has asked whether both contestants in a prestigious Jinget duel gave the same agreement before entering the contest. '+c.second+' argues that the old conventions were clear enough. The schools are divided over whether an honourable result can stand without a clear agreement.',[
 C('Ask both contestants to restate their agreement before judging',7,-5,{gold:-3,prestige:2}),C(c=>'Uphold '+c.second+'’s reading of the old conventions',-5,4,{prestige:3}),C(c=>'Ask '+c.speaker+' to arrange a new contest',-3,3,{council:2})]),
 N('jinget-two-schools','court','The school of the immense',[['Diligent','Generous'],['Ambitious','Proud']],c=>c.speaker+' wants one of the schools founded in the tradition of Jingal the Immense to admit promising students of modest means. '+c.second+' believes its scarce teaching places should fall to the established families that support it.',[
 C('Fund a new place selected by open competition',6,-4,{gold:-5,prestige:3}),C(c=>'Support '+c.speaker+'’s broader admission proposal',-4,4,{prestige:3}),C(c=>'Let '+c.second+' honour the school’s existing patrons',-3,3,{council:2})])),
 ...P('xavik-hunters-of-the-dark',
 N('xavik-newcomer-greeting','culture','The unusual Xavik greeting',[['Bold','Stubborn'],['Just','Gregarious']],c=>c.speaker+' defended the old custom of a hunting squad lightly striking a newcomer as a precaution against aberrations. '+c.second+' has received a complaint from a visiting courtier who was never told what the greeting meant.',[
 C('Explain the custom before admitting guests to the watch',7,-4,{prestige:2}),C(c=>'Uphold '+c.speaker+'’s account of the custom',-4,4,{council:2}),C(c=>'Ask '+c.second+' to receive foreign visitors separately',-3,3,{prestige:2})]),
 N('xavik-hunters-village','security','A shrine and the next patrol',[['Zealous','Bold'],['Cautious','Generous']],c=>c.speaker+' wants the hunters to inspect old complaints about passages beneath the western mountains. '+c.second+' has petitions from families in the agricultural settlements that depend on the hunters for protection. The orders cannot be in both places at once.',[
 C('Organise alternating patrols with the settlements',6,-4,{gold:-5,knights:2}),C(c=>'Give '+c.speaker+' the patrol requested',-4,4,{prestige:3}),C(c=>'Prioritise '+c.second+'’s petitions',-3,3,{unrest:-2}),C('Leave the patrol arrangements as they are',0,2,{})])),
 ...P('laohcherr-1000-golden-guardians',
 N('laohcherr-firstborn','court','The firstborn’s obligation',[['Zealous','Diligent'],['Generous','Just']],c=>c.speaker+' has reminded a noble family of the obligation to have a Shabti made for its firstborn. '+c.second+' asks that the family be given time to understand the duty and its connection to the Golden Guardians’ terrible burden.',[
 C('Arrange a private explanation with the Guardian order',7,-4,{gold:-4,prestige:2}),C(c=>'Let '+c.speaker+' insist on the established obligation',-4,4,{prestige:2}),C(c=>'Accept '+c.second+'’s request for a short postponement',-3,3,{council:2})]),
 N('laohcherr-guardian-return','security','The return of a Golden Guardian',[['Bold','Zealous'],['Cautious','Diligent']],c=>c.speaker+' has received news that a Guardian company is delayed on its return. '+c.second+' reminds the court how important it is to return the Guardians to safety without allowing their shared burden to endanger the realm. Neither wishes to abandon the company.',[
 C('Fund a careful search and a welcome for the return',7,-4,{gold:-5,prestige:3}),C(c=>'Approve '+c.speaker+'’s request to send an immediate escort',-3,3,{gold:-3,knights:2}),C(c=>'Let '+c.second+' arrange a separate rendezvous',-3,3,{council:2}),C('Await the next report before committing funds',0,2,{unrest:1})])),
 ...P('amipalu-the-welcoming-fen',
 N('amipalu-equal','diplomacy','An equal place at the table',[['Proud','Just'],['Gregarious','Cautious']],c=>c.speaker+' has been invited to an assembly in Merphit, but the invitation places the delegation behind several newer allies. '+c.second+' suspects it is an innocent oversight. Amipalu’s peoples have spent generations insisting on the equal standing of their long partnership.',[
 C('Send a courteous joint request to amend the seating',7,-4,{gold:-3,prestige:2}),C(c=>'Let '+c.speaker+' protest the invitation openly',-4,4,{prestige:3}),C(c=>'Accept '+c.second+'’s interpretation and attend',-3,3,{council:2})]),
 N('amipalu-marsh','economy','A gift from the marshes',[['Generous','Gregarious'],['Diligent','Cautious']],c=>c.speaker+' wishes to send a substantial gift of marsh goods to longstanding partners in Merphit. '+c.second+' has calculated that this season’s harvest should first sustain the Grippli and Lizardfolk settlements at home.',[
 C('Send a smaller gift from the confirmed surplus',6,-4,{gold:-3,prestige:2}),C(c=>'Honour '+c.speaker+'’s full proposal',-4,3,{gold:-5,prestige:4}),C(c=>'Retain the harvest on '+c.second+'’s advice',-3,3,{council:2}),C('Send greetings rather than goods',1,-1,{})])),
 ...P('lobolar-the-exploring-wolves',
 N('lobolar-colony-petition','diplomacy','A letter from the overseas settlements',[['Just','Gregarious'],['Diligent','Cautious']],c=>c.speaker+' has brought a petition asking for more freedom for the overseas settlements. '+c.second+' points to the mutual support that has kept Lobolar, New Lobolar, Kingsrock and Deruv tied to one another through generations.',[
 C('Call for a conference to agree the terms of mutual support',6,-4,{gold:-4,prestige:3}),C(c=>'Let '+c.speaker+' argue the petition before the crown',-4,3,{prestige:2}),C(c=>'Accept '+c.second+'’s defence of the current terms',-3,3,{council:2})]),
 N('lobolar-new-life','trade','A passenger with no patron',[['Generous','Gregarious'],['Proud','Diligent']],c=>c.speaker+' wishes to assist a newcomer seeking passage to the colonies for a new life. '+c.second+' represents patrons who paid towards earlier exploratory fleets and argues that all berths should be allotted on equal terms.',[
 C('Fund a single berth from the court’s own purse',7,-4,{gold:-4,prestige:2}),C(c=>'Let '+c.speaker+' ask the captains for a sponsored passage',-3,3,{prestige:2}),C(c=>'Follow '+c.second+'’s normal allotment',-3,3,{council:2})])),
 ...P('lunvert-tribes-of-fire-and-feather',
 N('lunvert-council-hearing','court','Which chiefs will be heard?',[['Just','Calm'],['Proud','Stubborn']],c=>c.speaker+' has called for a hearing of one of the subjugated Troll tribes after a dispute over its obligations. '+c.second+' insists the balance between the ruling Fire Giant and Strix chiefs must remain intact. The confederation’s council has long struggled with internal disputes.',[
 C('Hear the petition with representatives of both ruling peoples',7,-4,{gold:-4,unrest:-2}),C(c=>'Let '+c.speaker+' present the grievance directly',-4,4,{prestige:2}),C(c=>'Accept '+c.second+'’s insistence on existing procedures',-3,3,{council:2})]),
 N('lunvert-volcano-road','economy','The road from the plains',[['Diligent','Generous'],['Proud','Cautious']],c=>c.speaker+' requests improvements to a road connecting the hills and the higher settlements. '+c.second+' fears its tolls and upkeep will renew old arguments over the obligations of the Troll tribes and the confederation’s chiefs.',[
 C('Agree on a shared contribution before beginning the work',6,-4,{gold:-5,prestige:2}),C(c=>'Approve '+c.speaker+'’s improvement narrowly',-4,3,{gold:-3,unrest:-1}),C(c=>'Defer work on '+c.second+'’s advice',-3,3,{council:2}),C('Maintain the road as it stands',0,2,{})])),
 ...P('veth-territories-the-twilight-fleet',
 N('veth-four-captains','court','A captain’s place at the council',[['Proud','Ambitious'],['Just','Diligent']],c=>c.speaker+' proposes granting a visiting captain greater standing before the fleet commander. '+c.second+' points to the existing four fleet divisions and insists that the Chief’s own Darkest Before Dawn cannot become a prize in an argument between captains.',[
 C('Recognise the captain’s service without altering the hierarchy',7,-4,{prestige:3}),C(c=>'Give '+c.speaker+'’s nominee a ceremonial place',-4,3,{prestige:2}),C(c=>'Uphold '+c.second+'’s reading of the fleet’s command',-3,3,{council:2})]),
 N('veth-shore','economy','A letter from the shore settlements',[['Generous','Just'],['Diligent','Proud']],c=>c.speaker+' has brought a request from one of the small island settlements where those too young or old to serve the fleets live. '+c.second+' reminds the Chief that keeping the Twilight Fleet supplied is essential to the islands’ survival.',[
 C('Set aside a modest share of the supplies for the shore',6,-4,{gold:-4,unrest:-2}),C(c=>'Support '+c.speaker+'’s larger allocation',-4,4,{gold:-6,prestige:2}),C(c=>'Prioritise fleet stores on '+c.second+'’s advice',-3,3,{council:2}),C('Keep the current allotments',0,2,{})]))
);

// Seasonal variety: contextual, finite choices using the existing affair ledger.
const V=(id,cat,title,text,opts,cond,target=null)=>({...T('var-'+id,cat,title,text,opts,cond),variety:true,target});
const VN=(id,cat,title,traits,text,opts,cond)=>({...N('var-'+id,cat,title,traits,text,opts,cond),variety:true});
const VARIETY=[
 V('district-retention','economy',c=>c.district.name+' is withholding its dues',c=>c.districtHolder+' has closed the account book. “My people have paid enough,” comes the message. The district’s loyalty is '+c.district.loyalty+'; pressing for remittance could widen the breach.',[
 O('Pay for an independent accounting and settlement',{gold:-6,districtLoyalty:13,unrest:-2}),
 O('Demand a partial emergency remittance',{gold:7,districtLoyalty:-9,unrest:3},A(2,'The district sent its payment, but the next assessor encountered new complaints.',{districtLoyalty:-4})),
 O('Suspend the demand until the next collection',{prestige:-2,districtLoyalty:4})],c=>!!c.district?.holder&&c.district.loyalty<55),
 V('district-masons','economy',c=>'Builders at '+c.district.name,c=>c.districtHolder+' has brought samples of material which local builders offer in place of a cash grant. The steward argues the reserve will help a later development; the holder would rather keep the resources at home.',[
 O('Pay the builders for usable construction materials',{gold:-5,materials:3,districtLoyalty:4}),
 O('Allow the district to retain its material and complete its own repairs',{districtLoyalty:9,prestige:-1}),
 O('Require cash instead of a material contribution',{gold:5,districtLoyalty:-7})],c=>!!c.district?.holder&&c.district.loyalty>=55&&c.materials<=3),
 V('district-vacancy','court',c=>'A seal without a hand: '+c.district.name,c=>'No living holder has yet been appointed to '+c.district.name+'. Petitioners have travelled from the district, each carrying a different claim to settle. The treasury already receives less from an empty office.',[
 O('Send paid clerks to settle immediate petitions',{gold:-5,unrest:-4,council:2}),
 O('Hear the petitions yourself and promise an appointment',{stress:7,prestige:3,council:2}),
 O('Wait for an eligible office-holder',{unrest:4,council:-2})],c=>!!c.district&&!c.district.holder),
 V('district-rations','security',c=>'Rations from '+c.district.name,c=>c.districtHolder+' would provide the host with supplies, but asks for payment from the treasury rather than compulsory requisition. The officers warn that war will not wait for a full settlement.',[
 O('Purchase emergency rations',{gold:-6,supply:2,districtLoyalty:5}),
 O('Requisition supplies against the district’s objections',{supply:2,districtLoyalty:-12,unrest:3}),
 O('Leave the district alone and reduce the force’s call on it',{knights:-2,districtLoyalty:7,prestige:-1})],c=>c.war&&c.supply<=2&&!!c.district?.holder&&c.knights>=8),
 V('district-appeal','court',c=>'A rival petition against '+c.districtHolder,c=>c.districtHolder+' stands accused of turning away a petition from '+c.district.name+'. The petitioners say the office belongs to the realm; the holder insists that one defeat in court would undermine every future collection.',[
 O('Hear the petitioners in public and require a correction',{districtLoyalty:-6,council:4,unrest:-5}),
 O('Back the holder’s authority and pay for private mediation',{gold:-4,districtLoyalty:8,council:-2}),
 O('Refer both parties to an independent hearing',{gold:-3,prestige:2},A(2,'The independent hearing reached a narrow settlement.',{districtLoyalty:3,unrest:-2}))],c=>!!c.district?.holder&&c.unrest>=18),
 V('district-levy','security',c=>'A levy list from '+c.district.name,c=>c.districtHolder+' asks to keep several experienced retainers at home. The marshal wants them in the host; the holder says the district will remember a crown that leaves it undefended.',[
 O('Fund substitute recruits instead',{gold:-8,knights:3,districtLoyalty:5}),
 O('Call up the retainers immediately',{knights:4,districtLoyalty:-10,unrest:2}),
 O('Exempt the retainers this season',{districtLoyalty:9,prestige:-2})],c=>!!c.district?.holder&&c.district.loyalty>=40&&c.knights<55),
 V('arrears-demand','economy','The creditors are at the door',c=>'The steward has counted '+c.arrears+' gold in unpaid upkeep. Suppliers have come to court together rather than extend further credit. One asks that at least a portion be paid before the season closes.',[
 O('Pay six gold against the arrears',{gold:-6,arrears:-6,council:5,unrest:-3}),
 O('Accept new supplies on deferred terms',{gold:5,arrears:8,council:-3,unrest:2},A(3,'The creditors renewed their demand for payment.',{unrest:4})),
 O('Order an austerity reduction in the host',{knights:-4,arrears:-3,prestige:-3})],c=>c.arrears>=6),
 V('thin-treasury','economy','The empty payroll chest',c=>c.speaker+' has laid the treasury tally next to the payroll list: '+c.gold+' gold remains. The court must find a way to pay its obligations without pretending the shortage does not exist.',[
 O('Raise a short emergency contribution',{gold:7,council:-5,unrest:4}),
 O('Sell part of the ceremonial stores',{gold:5,prestige:-4}),
 O('Defer the payroll and recognise the unpaid obligation',{gold:3,arrears:5,council:-2},A(2,'The deferred payment has become a subject of court complaints.',{unrest:3}))],c=>c.gold<14),
 V('treasury-windfall','economy','Who should enjoy the surplus?',c=>'A prosperous season has left the treasury with '+c.gold+' gold. '+c.speaker+' proposes buying supplies while prices are tolerable. A rival representative wants relief directed toward households instead.',[
 O('Stock the construction reserve',{gold:-9,materials:4,council:1}),
 O('Fund local relief',{gold:-12,unrest:-8,council:5}),
 O('Keep the surplus in the treasury despite the petitions',{council:-4,prestige:-2})],c=>c.gold>=120&&c.materials<=2&&c.unrest>=12),
 V('materials-surplus','trade','A buyer for the stored timber and stone',c=>'The merchant factors offer to buy two units of the crown’s construction reserve. The steward warns that the stock will reduce the cost of later developments if it is kept.',[
 O('Sell two units of construction material',{materials:-2,gold:6,tradeTrust:2}),
 O('Distribute two units to the current district’s workshops',{materials:-2,districtLoyalty:12,council:1}),
 O('Keep the reserve for future works',{tradeTrust:-2,prestige:1})],c=>c.materials>=2&&!!c.district?.holder&&!!c.market),
 V('supplies-shortage','security','The host has no spare stores',c=>'The quartermaster reports that the military supply reserve is empty. An offer from merchants would help meet upkeep for a few seasons; the alternative is to reduce the host or ask households to contribute.',[
 O('Buy four units of military supply',{gold:-9,supply:4,tradeTrust:2}),
 O('Demand a contribution from local households',{supply:2,unrest:5,council:-3}),
 O('Reduce the host rather than spend the remaining treasury',{knights:-4,prestige:-2,unrest:-1})],c=>c.supply===0&&c.knights>=35&&!!c.market),
 V('surplus-rations','trade','The quartermaster’s surplus',c=>'Your quartermaster has found enough reserve supply to tempt merchants. The steward reminds the court that these stores reduce future military upkeep and cannot be both retained and sold.',[
 O('Sell two units of reserve supply',{supply:-2,gold:5,tradeTrust:2}),
 O('Use two units for relief among the hungry',{supply:-2,unrest:-7,council:3}),
 O('Hold the reserves for the host',{prestige:1,council:-1})],c=>c.supply>=2&&c.unrest>=15&&!!c.market),
 V('merchant-confidence','trade','The merchants ask for assurances',c=>'The merchant institution reports trust of only '+c.market.trust+'. Traders have delayed putting their own money at risk. The crown can restore confidence, demand more, or decline to bargain.',[
 O('Underwrite a carefully limited consignment',{gold:-7,tradeTrust:12,tradeInfluence:3}),
 O('Concede favourable terms without a treasury subsidy',{tradeTrust:7,tradeInfluence:7,prestige:-2}),
 O('Turn to a compulsory contribution instead',{gold:7,tradeTrust:-12,unrest:3})],c=>!!c.market&&c.market.trust<56),
 V('merchant-influence','economy','The guildmaster’s seat at the table',c=>'The local merchant institution has amassed influence of '+c.market.influence+'. Its factors offer more funds if their advice is heard first. '+c.speaker+' fears they will become harder to oppose later.',[
 O('Accept their payment and expanded influence',{gold:9,tradeInfluence:9,tradeTrust:4,council:-4}),
 O('Buy back some of their leverage through a settlement',{gold:-7,tradeInfluence:-10,tradeTrust:3,council:2}),
 O('Reject the offer and assert the court’s independence',{tradeInfluence:-5,tradeTrust:-7,prestige:3})],c=>!!c.market&&c.market.influence>=55),
 V('merchant-opportunity','trade','The unfinished merchants’ road',c=>'A factor has heard of unusually keen buyers for '+c.materialGood+'. There is a genuine opportunity, but the buyers will only place the opening order if the treasury pays for preparation or agrees to accept reduced terms.',[
 O('Pay for preparation and sell under the offered terms',{gold:-6,tradeTrust:5,stock:-1},A(3,'The commissioned merchants returned with the payment for their consignment.',{gold:10,tradeTrust:2})),
 O('Take a smaller advance and forgo the later premium',{gold:4,tradeTrust:1,tradeInfluence:3,stock:-1}),
 O('Keep the court out of the deal',{prestige:1,tradeTrust:-2})],c=>!!c.market&&!!c.materialGood&&c.market.trust>=60),
 V('food-unrest','economy','Bread before ceremony',c=>'A petition has arrived from the households. Unrest is '+c.unrest+'; they argue that relief should take precedence over another official ceremony. The treasury cannot satisfy everyone without real cost.',[
 O('Purchase food for the households',{gold:-9,unrest:-9,council:4}),
 O('Use the treasury to subsidise relief on a narrow scale',{gold:-4,unrest:-4,prestige:-1}),
 O('Insist on household self-provision',{unrest:6,council:-4,prestige:1})],c=>c.unrest>=30),
 V('contact-contract','diplomacy',c=>'The counterparty from '+c.contactName,c=>'A known court, '+c.contactName+', has sent an offer for a limited exchange. '+c.speaker+' suspects the other court will remember an unfair bargain long after its value has been spent.',[
 O('Send a modest paid contribution to strengthen the exchange',{gold:-6,foreignGold:4,relation:8,prestige:1}),
 O('Use the meeting to ask for better reciprocal treatment',{relation:3,prestige:2}),
 O('Insist on a contribution to your own prestige',{prestige:5,relation:-6})],c=>!!c.contact&&c.contactRel>=35,'contact'),
 V('cool-contact','diplomacy',c=>'A guarded envoy from '+c.contactName,c=>'Relations with '+c.contactName+' have fallen to '+c.contactRel+'. The visitor offers a small gesture of reconciliation but refuses to pretend the strain has disappeared.',[
 O('Send a gift and a formal assurance',{gold:-6,foreignGold:4,relation:10,council:1}),
 O('Accept the gesture without committing more resources',{relation:4,prestige:1}),
 O('Dismiss the envoy and refuse to appear weak',{relation:-9,prestige:4,unrest:1})],c=>!!c.contact&&c.contactRel<45,'contact'),
 V('ally-support','diplomacy',c=>'A request from your ally '+c.contactName,c=>'Your ally '+c.contactName+' asks for a contribution to its treasury. A letter of thanks would cost nothing, but your own representatives warn that repeated empty gestures can cheapen the alliance.',[
 O('Provide eight gold in actual support',{gold:-8,foreignGold:8,relation:8,prestige:2}),
 O('Send four gold with a limit on the commitment',{gold:-4,foreignGold:4,relation:3}),
 O('Refuse material support and preserve the treasury',{relation:-7,prestige:-2})],c=>!!c.contact&&c.contactAlly,'contact'),
 V('rival-delegation','diplomacy',c=>'A rival asks for neutral witnesses',c=>'The court of '+c.contactName+' proposes an exchange of witnesses for a disputed diplomatic matter. Its rivalry with your realm makes the offer uncomfortable, but the written account might prevent further escalation.',[
 O('Pay neutral witnesses and agree to inspect the account',{gold:-5,relation:7,council:2}),
 O('Send only your own account and retain the witnesses here',{relation:1,prestige:2}),
 O('Issue a formal accusation instead',{relation:-9,prestige:4,unrest:2})],c=>!!c.contact&&c.contactRival,'contact'),
 VN('officer-witness','court','Two accounts of one failure',[['Honest','Just','Diligent'],['Proud','Ambitious','Deceitful']],c=>c.speaker+' has put a written account of a failed undertaking before you. '+c.second+' says the account omits their warnings and has brought witnesses. The two want more than a ceremonial apology.',[
 C('Pay for an independent hearing',5,-7,{gold:-5,council:3},A(2,'The hearing produced a corrected account; the two officials now have a common record.',{prestige:2})),
 C('Publicly support the first account',-5,9,{prestige:3,council:-2}),
 C('Declare that both bear responsibility',-2,4,{unrest:-1,prestige:-1})],c=>true),
 VN('patron-rivalry','court','One commission, two patrons',[['Ambitious','Proud'],['Diligent','Just']],c=>c.speaker+' has offered to sponsor a significant court undertaking in their own name. '+c.second+' argues that accepting a personal patron will let one reputation eclipse the institution’s work.',[
 C('Accept the patron’s contribution',-4,7,{gold:6,prestige:3}),
 C('Share credit and pay for the undertaking jointly',7,-5,{gold:-5,council:4}),
 C('Decline both patronage offers',-1,3,{prestige:-2,unrest:-1})],c=>true),
 VN('private-apology','court','An apology without an audience',[['Kind','Honest','Calm'],['Proud','Wrathful']],c=>c.speaker+' asks to be allowed to apologise to '+c.second+' without the whole court looking on. The latter fears a private settlement will make the grievance disappear from the record without repairing it.',[
 C('Offer a private hearing with a written agreement',8,-9,{gold:-3,council:2}),
 C('Demand a public apology instead',-3,7,{prestige:4,council:-1}),
 C('Allow the two to meet without a ruling',3,-2,{prestige:-1})],c=>true),
 VN('shared-study','culture','The partnership nobody expected',[['Diligent','Calm'],['Ambitious','Curious','Honest']],c=>c.speaker+' and '+c.second+' have found common ground in an undertaking previously considered outside their duties. They ask whether to treat it as a joint project or keep the credit and resources separate.',[
 C('Fund their joint work and credit both',8,-4,{gold:-6,prestige:3},A(3,'The two collaborators have completed the first part of their work.',{council:3})),
 C('Give one administrator sole responsibility',-5,7,{prestige:3,gold:-2}),
 C('Allow voluntary collaboration without court funds',3,-1,{prestige:1})],c=>true),
 V('ruler-strain','court','The ruler’s sleepless nights',c=>'The physician has noticed the sovereign’s strain, now '+c.stress+'. The steward offers to take some duties over, though a retreat will be noticed by a few demanding petitioners.',[
 O('Withdraw and pay for restorative attendance',{gold:-5,stress:-15,health:5,prestige:-2}),
 O('Delegate the most exhausting duties to the court',{stress:-8,council:4,prestige:-1}),
 O('Continue the audiences regardless of the strain',{stress:10,health:-5,prestige:4})],c=>c.stress>=55),
 V('ruler-health','court','The physician refuses another audience',c=>'The physician warns that the ruler’s health has fallen to '+c.health+'. Some representatives nevertheless insist on a public appearance and argue that postponement will be interpreted as weakness.',[
 O('Pay for rest and treatment',{gold:-7,health:12,stress:-7,prestige:-2}),
 O('Let representatives conduct the audience',{health:6,council:4,stress:-3}),
 O('Appear in person despite the warning',{health:-8,stress:8,prestige:5})],c=>c.health<=65&&c.health>20),
 V('prestige-obligation','culture','An invitation with a price',c=>'With a reputation of '+c.prestige+' prestige, the sovereign is invited to sponsor a celebrated occasion. The treasurer points out that refusal costs less in gold than in public expectations.',[
 O('Accept the invitation and meet the public expenses',{gold:-11,prestige:9,stress:5,council:3}),
 O('Send a more modest delegation',{gold:-4,prestige:3,stress:-2}),
 O('Decline and set aside the treasury for governing',{prestige:-5,council:-2,stress:-4})],c=>c.prestige>=100),
 V('secret-petition','intrigue','A secret for a settlement',c=>'A petition has reached your intelligence office. You hold '+c.secrets+' secrets; one could be disclosed selectively to pressure a disputant, but once used its value to the court would be spent.',[
 O('Use one secret to force a quiet settlement',{secrets:-1,suspicion:5,unrest:-5,prestige:3}),
 O('Pay for mediation without using the secret',{gold:-5,unrest:-4,suspicion:-2,council:2}),
 O('Retain your information and refuse to intervene',{unrest:3,prestige:-1})],c=>c.secrets>=1&&c.unrest>=12),
 V('suspicion-spiral','intrigue','The whisperers accuse one another',c=>'Suspicion at court stands at '+c.suspicion+'. Informants now accuse one another of inventing threats. A sober inquiry could restore confidence, though it would reveal little that can be turned into a new secret.',[
 O('Pay for a measured inquiry and close unsupported cases',{gold:-5,suspicion:-14,council:3}),
 O('Reveal one substantiated secret to quiet the speculative stories',{secrets:-1,suspicion:-9,prestige:2}),
 O('Encourage informants to continue their rivalry',{suspicion:10,secrets:1,council:-5})],c=>c.suspicion>=35&&c.secrets>=1),
 V('arcane-skills','culture','The cost of a serious demonstration',c=>'Scholars of '+c.name+' offer a public demonstration of a documented local art. '+c.speaker+' wants the crown to pay for the necessary preparation; others would turn the occasion into a simple spectacle.',[
 O('Fund a careful supervised demonstration',{gold:-8,prestige:5,materials:2},A(3,'The practitioners delivered a small cache of usable materials from the commission.',{council:3})),
 O('Hold a modest unadorned presentation',{gold:-3,prestige:3,council:1}),
 O('Sell exclusive seats and risk disappointing the scholars',{gold:5,prestige:-2,council:-4})],c=>(c.gov==='arcane'||c.has('arcane'))&&c.materials<=4),
 V('observance-budget','culture','The procession or the sickbed?',c=>'Custodians of an observance in '+c.name+' have appealed to the ruler. Others ask that the money go to relief instead. Both regard their petition as a matter of duty, not just a competition for prestige.',[
 O('Sponsor the observance',{gold:-8,prestige:7,council:3,unrest:1}),
 O('Fund relief instead',{gold:-6,unrest:-6,council:1}),
 O('Divide a smaller amount between the two',{gold:-5,prestige:2,unrest:-2,council:2})],c=>c.gov==='clerical'||c.has('devout')),
 V('maritime-rescue','trade','A vessel asks for a safe return',c=>'People who live by the waters of '+c.name+' report a damaged trading vessel. A rescue expedition would use stores and gold, while a salvage claim might bring the crown a quick reward but damage its reputation.',[
 O('Send a funded rescue and return the cargo',{gold:-6,prestige:5,tradeTrust:6}),
 O('Claim reasonable salvage after funding the rescue',{gold:4,tradeTrust:-3,prestige:1}),
 O('Leave the decision to local merchants',{tradeTrust:-7,prestige:-2})],c=>c.has('maritime')&&!!c.market)
];


const GEN=[
 ...VARIETY,
 T('accounts-review','economy','A season’s accounts',c=>c.speaker+' has found an unresolved entry in '+c.name+'’s recent treasury accounts. '+c.representatives+' want a decision before more obligations are undertaken.',[
 O('Commission an additional accounting (4 gold)',{gold:-4,council:4,prestige:1},A(3,'The corrected accounts have prevented a disputed payment from being counted twice.',{gold:4})),
 O('Approve the accounts as presently submitted',{council:1},A(3,'The unresolved payment has returned for review.',{unrest:2})),
 O('Require the representatives to reconcile the entry',{council:2,prestige:1})]),
 T('delegates','court','Two petitions, one decision',c=>c.speaker+' brings a request for support, while '+c.second+' argues that the same resources are needed elsewhere. '+c.representatives+' have asked the ruler to hear both accounts.',[
 O('Hear both and authorize a modest shared allotment (5 gold)',{gold:-5,council:5,unrest:-2}),
 O('Support the first proposal',{prestige:2,council:1},A(3,'The representatives of the second proposal have asked to be heard again.',{council:-2})),
 O('Ask both parties to return with a common proposal',{council:3})]),
 T('supply-delivery','economy','The delayed supplies',c=>'A delivery intended for '+c.name+'’s governing offices has arrived incomplete. The supplier says the missing portion will follow; those waiting for it ask for immediate assistance.',[
 O('Purchase the missing supplies locally (7 gold)',{gold:-7,council:4},A(3,'The original supplier has completed the remaining delivery.',{gold:4})),
 O('Make do with the portion already delivered',{council:1,unrest:1}),
 O('Insist on a refund from the supplier',{gold:4,council:-2},A(4,'A delayed replacement request has brought more complaints.',{unrest:2}))]),
 T('local-steward','court','The service appointment',c=>c.representatives+' are discussing who should take responsibility for a routine administrative duty. '+c.speaker+' recommends someone familiar with the work; another representative favors a new candidate.',[
 O('Ask for evidence of competence before the appointment',{council:4,prestige:2}),
 O('Authorize a short trial appointment',{council:2},A(4,'The trial appointment has been reviewed, and the staff have learned which duties need closer oversight.',{prestige:2})),
 O('Leave the decision to one representative',{prestige:2,council:-3})]),
 T('public-record','intrigue','An inconsistency in the public record',c=>c.speaker+' reports that two copies of a recent decision in '+c.name+' disagree. The officials responsible for the copies wish the discrepancy settled.',[
 O('Publish a corrected account (3 gold)',{gold:-3,council:4,prestige:2}),
 O('Retain both copies until witnesses are heard',{council:2}),
 O('Let the more convenient copy stand',{prestige:2,council:-2},A(3,'The discarded copy has been produced in another hearing.',{unrest:3}))]),
 T('public-contribution','economy','An unexpected contribution',c=>'A group of residents of '+c.name+' has offered a contribution if it can be put toward a public need rather than absorbed into ordinary expenditure.',[
 O('Accept and match a small portion from the treasury (3 gold)',{gold:-3,council:5,prestige:3},A(4,'The contributors have acknowledged the visible use of their gift.',{prestige:2})),
 O('Accept the contribution for the general treasury',{gold:6,council:1},A(3,'The contributors ask what need their gift ultimately served.',{unrest:2})),
 O('Leave the collection under the residents’ oversight',{council:3,prestige:1})]),
 T('maintenance','economy','A roof, a wall and a repair bill',c=>'The maintenance overseers have prepared competing estimates for a building used by '+c.name+'’s administration. Delay would leave the occupants with worsening conditions.',[
 O('Pay for the full repair (8 gold)',{gold:-8,council:4,unrest:-3},A(4,'The completed repair has reduced the need for emergency work.',{gold:4})),
 O('Pay for the most urgent portion (4 gold)',{gold:-4,council:2}),
 O('Postpone it to protect the treasury',{council:-3,unrest:3},A(3,'The maintenance overseers report further deterioration.',{unrest:3}))]),
 T('officer-dispute','court','A disagreement over responsibilities',c=>c.speaker+' believes an undertaking should fall to '+c.second+'; the latter disputes the arrangement. The members of '+c.name+'’s governing office ask for a clearer allocation of duties.',[
 O('Settle the allocation in consultation',{council:4,unrest:-2}),
 O('Assign a temporary division of duties',{prestige:2,council:2},A(3,'The temporary division has clarified which tasks were being duplicated.',{council:1})),
 O('Leave the matter for the parties to work out',{unrest:2,council:-2})]),
 T('reserve-request','economy','The reserve request',c=>'Representatives of '+c.name+' ask whether funds should be set aside for unexpected local needs. The treasurer is concerned about the impact on immediate obligations.',[
 O('Set aside a modest sum (6 gold)',{gold:-6,council:3,unrest:-2},A(4,'The reserve has covered an unexpected payment.',{gold:5,council:1})),
 O('Keep funds available in the treasury',{council:1}),
 O('Promise relief without setting aside funds',{prestige:3,council:-2},A(4,'A new claimant reminds the governing office of its promise.',{unrest:3}))]),
 T('unexpected-price','trade','The higher price of a familiar necessity',c=>'Buyers in '+c.name+' report a rise in the cost of supplies. Some expect the price to fall again quickly; others ask the governing office for help.',[
 O('Provide temporary relief to those most affected (7 gold)',{gold:-7,council:4,unrest:-3}),
 O('Require the suppliers to publicize their recent prices',{council:3,prestige:1}),
 O('Leave prices to settle without intervention',{gold:2,council:-2,unrest:2})]),
 T('public-hearing','court','An unusually crowded hearing',c=>'More people than expected have arrived for '+c.name+'’s next hearing. The officials cannot give everyone an immediate answer without organizing the requests.',[
 O('Set aside time for orderly separate hearings',{council:4,unrest:-3}),
 O('Provide temporary help for the waiting petitioners (4 gold)',{gold:-4,council:4,prestige:1}),
 O('Hear only the requests brought by representatives',{prestige:2,council:-3,unrest:2})]),
 T('disputed-obligation','court','An obligation made two seasons ago',c=>'A petitioner reminds '+c.name+'’s representatives of an undertaking which some consider satisfied and others believe remains outstanding. The written account is incomplete.',[
 O('Fund a review of the undertaking (3 gold)',{gold:-3,council:4},A(3,'The reviewed obligations were clarified and the petitioner accepted the record.',{prestige:2})),
 O('Recognize the part both parties agree upon',{council:2,unrest:-1}),
 O('Reject the petition as settled',{prestige:2,council:-2},A(3,'The petitioner has asked a different representative to hear the matter.',{unrest:2}))]),
 T('service-recognition','culture','Recognition for quiet service',c=>c.speaker+' has proposed recognition for a person who has repeatedly carried out uncelebrated local work in '+c.name+'. Other members prefer to reward more visible accomplishments.',[
 O('Recognize the service publicly (3 gold)',{gold:-3,council:3,prestige:3},A(4,'The recognition has encouraged another group to nominate dependable workers.',{council:2})),
 O('Give modest recognition privately',{council:3}),
 O('Reserve honors for more conspicuous achievements',{prestige:2,council:-2})]),
 T('reserve-pressure','economy','A lean season',c=>'The current balance of '+c.name+'’s treasury has led to requests for temporary restraint. Several obligations will still need to be met regardless of the smaller reserve.',[
 O('Agree a short, clearly stated reduction in expenses',{gold:5,council:2}),
 O('Maintain essential services and review other appropriations',{council:3,unrest:-1}),
 O('Demand additional contributions immediately',{gold:9,council:-4,unrest:4},A(3,'Several contributors objected to the unexpected assessment.',{unrest:3}))],c=>c.gold<38),
 T('confidence','court','The representatives demand reassurance',c=>'Recent grievances in '+c.name+' have made the next meeting unusually tense. '+c.speaker+' argues that an explanation will matter more if it is backed by a visible commitment.',[
 O('Approve a concrete relief payment (9 gold)',{gold:-9,council:6,unrest:-6}),
 O('Hear the grievances and record them for review',{council:4,unrest:-3}),
 O('Refuse to reopen the existing decisions',{prestige:3,council:-4,unrest:4})],c=>c.unrest>=22),
 T('good-standing','culture','A public mark of confidence',c=>'Recent decisions in '+c.name+' have been well received. The representatives seek a modest way to recognize the cooperation without treating it as a promise of future privileges.',[
 O('Host a public acknowledgement (5 gold)',{gold:-5,council:3,prestige:5},A(4,'The occasion was remembered favourably by several of the participating groups.',{council:2})),
 O('Publish a simple statement of thanks',{prestige:3,council:2}),
 O('Reserve recognition for another occasion',{council:1})],c=>c.legitimacy>=63),
 T('exchange-order','trade',c=>'A trade agreement concerning '+c.commodity,c=>'A prospective buyer proposes an exchange involving '+c.commodity+' in '+c.name+'. The interested parties want clarity over the payment and terms.',[
 O('Require a written payment agreement (3 gold)',{gold:-3,council:3},A(3,'The buyer has met the agreed payment terms.',{gold:9})),
 O('Take a smaller advance for the next consignment',{gold:6,council:1}),
 O('Demand a more profitable price without settling the terms',{gold:9,council:-2},A(3,'The buyer has requested that the disputed portion be reconsidered.',{unrest:2}))],c=>!!c.commodity),
 T('export-quality','trade',c=>'A complaint concerning '+c.commodity,c=>'An account of a recent exchange involving '+c.commodity+' has drawn complaints about whether its terms were met. The parties ask how much responsibility they should bear for the dispute.',[
 O('Fund an independent examination (5 gold)',{gold:-5,council:4,prestige:2},A(4,'The examination has clarified which parts of the agreement were fulfilled.',{gold:5})),
 O('Offer a limited settlement (3 gold)',{gold:-3,council:3}),
 O('Retain the payment without examination',{gold:5,prestige:-2,council:-2})],c=>!!c.commodity),
 T('market-arrangement','trade','Room for competing sellers',c=>'Those involved in trade in '+c.name+' disagree over the use of a shared selling space. A temporary arrangement could avoid a larger dispute over fees and access.',[
 O('Fund a neutral arrangement (5 gold)',{gold:-5,council:4,unrest:-2},A(4,'The new arrangement has allowed trade to continue with fewer complaints.',{gold:5})),
 O('Collect a short-term fee for the space',{gold:6,council:-1}),
 O('Ask the sellers to agree terms amongst themselves',{council:2})],c=>c.has('mercantile')||c.has('corporate')||c.has('craft')),
 T('crop-outlook','trade','The harvest estimate',c=>'Producers in '+c.name+' have revised their estimate of the coming crop. The representatives disagree whether the available reserves should be committed before the harvest.',[
 O('Set aside a small reserve for the producers (6 gold)',{gold:-6,council:3},A(4,'The harvest estimate proved cautious, and part of the reserve has been released.',{gold:6})),
 O('Allow the producers to manage the reserve independently',{council:2}),
 O('Demand an early contribution from the harvesters',{gold:8,unrest:4,council:-2})],c=>c.has('agrarian')),
 T('workshop-tools','trade','The equipment requisition',c=>'Workshops in '+c.name+' have asked for help replacing worn equipment. Several competing suppliers offer different assurances about the durability of their materials and tools.',[
 O('Fund the necessary replacements (8 gold)',{gold:-8,council:4},A(4,'The replacement equipment has helped resolve the production delays.',{gold:7})),
 O('Fund the most urgent tools (4 gold)',{gold:-4,council:2}),
 O('Tell the workshops to fund the replacements themselves',{gold:3,council:-3,unrest:2})],c=>c.has('industrial')||c.has('craft')),
 T('port-watch','security','The waterside reports',c=>'Recent reports from the maritime workers of '+c.name+' have prompted a request for clearer arrangements for approaching vessels and outgoing cargo.',[
 O('Provide a temporary watch and assistance (6 gold)',{gold:-6,council:4,prestige:2},A(3,'The improved arrangements helped keep the expected cargo moving.',{gold:5})),
 O('Authorize a supervised local procedure',{council:3}),
 O('Make no additional provision this season',{unrest:2,council:-2})],c=>c.has('maritime')),
 T('study-support','culture','A request for scholarly materials',c=>'Practitioners in '+c.name+' have located records useful to their work. They ask the governing office to sponsor careful examination rather than making an extraordinary claim about their contents.',[
 O('Sponsor the examination (7 gold)',{gold:-7,council:4,prestige:3},A(4,'The practitioners have submitted a limited, carefully qualified finding.',{prestige:3})),
 O('Allow them to pursue the examination independently',{council:3,prestige:1}),
 O('Redirect the requested funds elsewhere',{council:-2,prestige:1})],c=>c.has('arcane')||c.gov==='arcane'),
 T('religious-request','culture','A question of observance',c=>'Representatives of an established local observance in '+c.name+' seek support for their preparations. Other officials ask whether the expense should instead assist the people attending.',[
 O('Provide a modest contribution (6 gold)',{gold:-6,council:4,prestige:3}),
 O('Help with provision for the attendees (4 gold)',{gold:-4,council:4,unrest:-1}),
 O('Leave the arrangements with the customary custodians',{council:2})],c=>c.has('devout')||c.gov==='clerical'),
 T('office-selection','court','The next appointment to office',c=>c.representatives+' have asked to discuss how the next routine office-holder in '+c.name+' should be selected. The matter concerns administrative responsibility, not an automatic hereditary claim.',[
 O('Invite the representatives to consider qualified candidates',{council:4,prestige:2}),
 O('Request written recommendations first (3 gold)',{gold:-3,council:3},A(3,'The recommendations have brought a further candidate to the attention of the governing body.',{council:2})),
 O('Leave the matter with the present office-holder for now',{council:1})],c=>['elected','civic','council','arcane','merchant','military','lottery','regency','tribal','clerical','gerontocracy','unknown'].includes(c.gov)),
 T('clan-sharing','court','A responsibility between households',c=>'Representatives of constituent groups in '+c.name+' disagree over the allocation of a common responsibility. Each seeks recognition of what its members have already contributed.',[
 O('Hear the representatives separately before a joint decision',{council:5,unrest:-2}),
 O('Provide a modest common contribution (4 gold)',{gold:-4,council:4}),
 O('Give one group priority without settling the others’ claims',{prestige:2,council:-4,unrest:3})],c=>c.has('tribal')||c.gov==='tribal'),
 T('family-deeds','court','A question of household obligations',c=>'Members familiar with the ruling household of '+c.name+' wish a family obligation settled before further arrangements are made. They disagree over which present claimant should carry it.',[
 O('Have the household responsibilities recorded fairly',{council:4,prestige:2}),
 O('Fund a limited shared provision (5 gold)',{gold:-5,council:3}),
 O('Leave the obligation to the family’s private deliberations',{council:1})],c=>['hereditary','appointed'].includes(c.gov)),
 T('force-supplies','security','The defenders’ supplies',c=>'The defenders of '+c.name+' have requested that a modest part of the supplies be reserved for their duties. The governing representatives are concerned about the treasury’s other commitments.',[
 O('Authorize the reserved supplies (8 gold)',{gold:-8,knights:2,council:3}),
 O('Provide only the most urgent portion (4 gold)',{gold:-4,council:2}),
 O('Leave the request until a fuller accounting',{council:-2,unrest:2},A(3,'The defenders have submitted a further request after waiting for the decision.',{unrest:2}))],c=>c.knights>=25&&(c.has('militant')||c.has('defensive')||c.has('expansionist')||c.has('mercenary')||c.gov==='military')),
 T('envoy-exchange','diplomacy',c=>'An account from '+c.contactName,c=>c.speaker+' has received a message from '+c.contactName+' requesting clarification of a recent exchange. Both offices have reason to avoid turning a small dispute into a larger quarrel.',[
 O('Send a courteous clarification (4 gold)',{gold:-4,relation:4,council:2}),
 O('Respond through the established representative',{relation:2,prestige:1}),
 O('Let the other office make the first concession',{prestige:2,relation:-3})],c=>!!c.contact)
];
const pick=(a,n)=>a.length?a[n%a.length]:null;
function ledger(w,id){
 w.localLife=w.localLife||{};return w.localLife[id]||(w.localLife[id]={version:1,serial:0,seen:{},recent:[],history:[],pending:[],lastTick:null});
}
function regionName(defs,id){return defs[id]?.name||id||'the neighbouring court'}
function commodity(c){
 const v=String(c?.export||'').split(/[,;\n]/).map(x=>x.trim()).filter(x=>x&&x.length<=54&&!/^(none|unknown|undefined|n\/a|unclear|not recorded|see |\?)/i.test(x)&&!/[?]/.test(x));
 // In these realms, use a documented tangible export rather than awkward singular or people-as-goods wording.
 if(/^new-aluzare/.test(c?.id||''))return 'elemental-infused equipment';
 if(c?.stalemateGroup==='grand-stalemate')return 'artisanal weaponry';
 const x=v[0];return x?({weapon:'weapons',armor:'armour',armour:'armour'})[x.toLowerCase()]||x.slice(0,1).toLowerCase()+x.slice(1):null;
}
function govProfile(a,c,G){
 if(G?.profile)return G.profile(c).cat;
 if(a?.governance?.kind)return a.governance.kind;
 const g=String(c?.government||'').toLowerCase();
 if(/monarch|kingdom|duchy|barony|empire/.test(g))return 'hereditary';
 if(/council|republic|confeder/.test(g))return 'council';
 if(/cler|theocra|abbacy/.test(g))return 'clerical';
 if(/clan|trib/.test(g))return 'tribal';
 return 'unknown';
}
function eventCharacter(s){if(!s?.ruler)return null;const M=globalThis.AxranCharacter||(typeof module==='object'&&module.exports?require('./character-engine.js'):null);return M?.ensure(s.ruler)||s.ruler.character||null;}
function context(s,w,home,defs,api={}){
 const a=w.actors?.[home]||{},c=defs[home]||{},r=ledger(w,home),gov=govProfile(a,c,api.G),n=hash(home+'|'+s.turn+'|'+r.serial);
 const peers=(a.council||[]).filter(p=>p&&p.alive!==false&&p.name);
 const first=pick(peers,n),other=pick(peers.filter(p=>p.id!==first?.id),n>>>6);
 const contact=pick(Object.keys(s.realms||{}).filter(id=>id!==home&&s.realms[id].known&&w.actors?.[id]?.active),n>>>4);
 const rivals=c.stalemateGroup==='grand-stalemate'?Object.keys(defs).filter(id=>id!==home&&defs[id].stalemateGroup==='grand-stalemate'&&w.actors?.[id]?.active):[];
 const rival=pick(rivals,n>>>2);
 const districts=(a.landed?.districts||[]).filter(d=>!d.direct&&d.id),district=districts.slice().sort((x,y)=>(x.loyalty??50)-(y.loyalty??50))[0]||null;
 const holder=[a.ruler,...(a.council||[]),...(a.house?.children||[]),...(a.house?.siblings||[]),...(a.house?.kin||[])].find(p=>p?.id&&p.id===district?.holder&&p.alive!==false);
 const market=w.trade?.markets?.[home],stockKey=Object.keys(market?.products||{}).find(k=>Array.isArray(market.products[k])&&market.products[k].length&&(market.stock?.[k]||0)>0),character=eventCharacter(s);
 const contactRel=s.realms?.[contact]||{};
 const names={hereditary:'the representatives of the ruling house',appointed:'the court’s representatives',elected:'the electors',civic:'the assembly representatives',council:'the council’s members',merchant:'the commercial representatives',clerical:'the religious administrators',military:'the senior officers',arcane:'the scholars and administrators',tribal:'the clan representatives',contest:'the representatives of the local offices',gerontocracy:'the elders',lottery:'the administrators',regency:'the regency officials',supernatural:'the attendants and representatives',unknown:'the local representatives'};
 const has=k=>Object.entries(a.profile||{}).some(([_,v])=>Array.isArray(v)&&v.includes(k));
 return {home,name:c.name||home,gov,commodity:commodity(c),representatives:(names[gov]||'the representatives'),speaker:first?.name||'A representative',second:other?.name||'another official',
  contact,rival,contactName:regionName(defs,contact),rivalName:regionName(defs,rival),contactRel:contactRel.rel??50,contactAlly:!!contactRel.ally,contactRival:!!contactRel.rival,
  district,districtHolder:holder?.name||'the district holder',market:market?.house||null,stockKey,materialGood:stockKey?market.products[stockKey][0].label:null,materials:a.tradeMaterials||0,supply:a.tradeSupply||0,arrears:a.arrears||0,stress:character?.stress||0,health:character?.health??100,secrets:s.secrets||0,suspicion:s.suspicion||0,prestige:s.prestige||0,
  has,gold:s.gold||0,knights:s.knights||0,legitimacy:a.legitimacy??50,unrest:a.unrest||0,war:!!api.warFor?.(w,home),turn:s.turn,serial:r.serial,last:r.history.at(-1)};
}
const txt=(x,c)=>typeof x==='function'?x(c):x;
function isSpecific(card,c){
 return card.prefix==='stalemate'?!!c.rival:c.home.startsWith(card.prefix);
}
function namedCast(card,c,w,api){
 const all=(api.court||[]).filter(p=>p?.axId&&p.name&&!p.deceased);
 let best=null,score=-Infinity;
 const fit=(p,wanted)=>(p.traits||[]).filter(t=>wanted.includes(t)).length;
 for(const a of all)for(const b of all)if(a.axId!==b.axId){
  const key=[a.axId,b.axId].sort().join('|'),rel=w.courtLinks?.[key],since=c.turn-(rel?.lastNamed||-99);
  const n=fit(a,card.traits[0])*5+fit(b,card.traits[1])*5+Math.min(3,(rel?.encounters||0)*.4)+Math.min(2,(rel?.grievance||0)*.1)-Math.max(0,5-since)*1.5+hash(card.id+'|'+a.axId+'|'+b.axId+'|'+c.turn)/4294967296;
  if(n>score){score=n;best={a,b,key,rel}}
 }
 return best;
}
function eligible(s,w,home,defs,api={}){
 const c=context(s,w,home,defs,api);
 return [...SPEC.filter(t=>isSpecific(t,c)),...(api.onlyNamed?[]:GEN)].filter(t=>(!api.onlyNamed||t.personal)&&(!api.varietyOnly||t.variety)&&(!t.personal||!!namedCast(t,c,w,api))&&(!t.cond||t.cond(c)));
}
function make(s,w,home,defs,api={}){
 const r=ledger(w,home),all=eligible(s,w,home,defs,api);let c=context(s,w,home,defs,api);
 if(!all.length){if(api.onlyNamed||api.varietyOnly)return null;throw new Error('No local life events');}
 const recent=new Set(r.recent.slice(-7).map(x=>x.id));
 let candidates=all.filter(t=>!recent.has(t.id));
 if(!candidates.length)candidates=all.filter(t=>r.seen[t.id]?.turn!==s.turn-1);
 if(!candidates.length)candidates=all;
 const rand=typeof api.rand==='function'?api.rand:()=>hash(home+'|'+s.turn+'|'+r.serial+'|pick')/4294967296;
 const unseen=candidates.filter(t=>!r.seen[t.id]);if(unseen.length&&rand()<.80)candidates=unseen;
 const scores=candidates.map(t=>{
  const seen=r.seen[t.id]||{count:0,turn:-99};
  const categoryPenalty=r.recent.at(-1)?.cat===t.cat?.toString()?1.3:0;
  const recency=Math.max(0,10-(s.turn-seen.turn))*.4;
  const diversity=seen.count?Math.min(6,seen.count*2.1):0;
  return [t,Math.max(.12,(t.variety?5.7:t.specific?5.4:2.3)+(t.cond?1.4:0)-categoryPenalty-recency-diversity)];
 });
 let draw=rand()*scores.reduce((a,x)=>a+x[1],0),t=scores.at(-1)[0];
 for(const x of scores){draw-=x[1];if(draw<=0){t=x[0];break}}
 const cast=t.personal?namedCast(t,c,w,api):null;
 if(cast)c={...c,speaker:cast.a.name,second:cast.b.name};
 const serial=++r.serial,prev=r.seen[t.id],target=t.prefix==='stalemate'?c.rival:t.target==='contact'||t.id==='envoy-exchange'||t.id==='language-treaty'?c.contact:null;
 r.seen[t.id]={...(prev||{}),count:(prev?.count||0)+1,turn:s.turn};r.recent.push({id:t.id,cat:t.cat,turn:s.turn});if(r.recent.length>12)r.recent.shift();
 let text=txt(t.text,c);text=text.slice(0,1).toUpperCase()+text.slice(1);
 if(cast?.rel?.grievance>=15||cast?.rel?.bond<=-10)text+=' Their earlier quarrels have made this hearing particularly difficult.';
 else if(cast?.rel?.bond>=12)text+=' It is unusual to see these two disagree in public.';
 // Recurring matters retain their own choice history, not a reset generic tale.
 if(prev?.count){
  const past=prev.lastChoice||r.history.slice().reverse().find(x=>x.id===t.id);
  if(past)text+=' The last time the question arose, the decision was to '+past.choice.replace(/ \(\d+ gold\)$/,'').replace(/^./,x=>x.toLowerCase()).replace(/\.$/,'')+'.';
  if(past&&prev.lastConsequence?.serial===past.serial)text+=' The subsequent report: '+prev.lastConsequence.text;
 }
 const effects=t.opts.map((o,i)=>{
  const effect={...o,label:txt(o.label,c),after:o.after?{...o.after,text:txt(o.after.text,c),effects:{...o.after.effects}}:null};
  if(t.personal&&effect.gold<0&&!effect.label.includes('gold'))effect.label+=' ('+(-effect.gold)+' gold)';
  if(t.id==='delegates'&&i===1){
   effect.label='Support '+c.speaker+'’s proposal';
   if(effect.after)effect.after.text=c.second+' has asked for the other proposal to be heard again.';
  }
  if(t.id==='officer-dispute'){
   if(i===0)effect.label='Hear '+c.speaker+' and '+c.second+' before assigning duties';
   if(i===2)effect.label='Let '+c.speaker+' and '+c.second+' work it out';
  }
  return effect;
 });
 const title=txt(t.title,c);
 const art={economy:'market',court:'council',trade:'market',intrigue:'intrigue',culture:'feast',security:'roads',diplomacy:'diplomacy'}[t.cat]||'council';
 return {title,text,choices:effects.map(e=>({label:e.label,cost:e.gold<0?-e.gold:undefined,preview:preview(e,c,target),apply:()=>{}})),art,axMoment:{type:'local-life',id:t.id,serial,target,home,effects,district:c.district?{id:c.district.id,holder:c.district.holder,name:c.district.name}:null,stockKey:c.stockKey||null,sourceSpecific:!!t.specific,...(cast?{people:[cast.a.axId,cast.b.axId],personalTopic:txt(t.title,c)}:{})}};
}
function preview(e,c,target){
 const labels={gold:'Gold',prestige:'Prestige',knights:'Forces',council:'Court favour',unrest:'Unrest',relation:c.contactName?'Relations':'Relations',districtLoyalty:'District loyalty',materials:'Construction reserve',supply:'Military supplies',arrears:'Arrears',tradeTrust:'Merchant trust',tradeInfluence:'Merchant influence',stress:'Stress',health:'Health',secrets:'Secrets',suspicion:'Suspicion',foreignGold:'Other court’s treasury',stock:'Warehouse lot',hoard:'Hoard',wrath:'Wrath'};
 const describe=raw=>{const o={...raw};if(o.relation&&!target){if(o.council===undefined)o.council=Math.trunc(o.relation/2);delete o.relation;}return Object.entries(labels).filter(([k])=>Number.isFinite(o[k])&&o[k]!==0).map(([k,l])=>l+' '+(o[k]>0?'+':'')+o[k]).concat(o.personal?[('Personal bond '+(o.personal.bond>0?'+':'')+o.personal.bond),('Grievance '+(o.personal.grievance>0?'+':'')+o.personal.grievance)]:[]).join(' · ');};
 const a=describe(e),later=e.after?describe(e.after.effects||{}):'';
 return (a||'No immediate resource change')+(later?' · In '+e.after.delay+' seasons: '+later:'');
}
function effects(s,w,id,e,target,api={},context={}){
 const a=w.actors?.[id];if(!a)return;
 s.gold=Math.max(0,(s.gold||0)+(e.gold||0));s.prestige=Math.max(0,(s.prestige||0)+(e.prestige||0));s.knights=Math.max(0,(s.knights||0)+(e.knights||0));
 if(e.council)(s.orders||[]).forEach(o=>o.favour=clamp(o.favour+e.council));
 if(e.unrest)a.unrest=clamp(a.unrest+e.unrest);
 if(e.arrears)a.arrears=Math.max(0,(a.arrears||0)+e.arrears);
 if(e.materials)a.tradeMaterials=clamp((a.tradeMaterials||0)+e.materials,0,6);
 if(e.supply)a.tradeSupply=clamp((a.tradeSupply||0)+e.supply,0,4);
 if(e.secrets)s.secrets=Math.max(0,(s.secrets||0)+e.secrets);
 if(e.suspicion)s.suspicion=clamp((s.suspicion||0)+e.suspicion);
 if(e.health||e.stress){const q=eventCharacter(s);if(q){q.health=clamp((q.health??100)+(e.health||0));q.stress=clamp((q.stress||0)+(e.stress||0));}}
 const m=w.trade?.markets?.[id];if(m?.house){if(e.tradeTrust)m.house.trust=clamp((m.house.trust??50)+e.tradeTrust);if(e.tradeInfluence)m.house.influence=clamp((m.house.influence??20)+e.tradeInfluence);}
 if(e.stock&&context.stockKey&&m?.stock&&Number.isFinite(m.stock[context.stockKey]))m.stock[context.stockKey]=Math.max(0,m.stock[context.stockKey]+e.stock);
 if(e.foreignGold>0&&target&&w.actors?.[target]?.active)w.actors[target].gold+=e.foreignGold;
 if(e.districtLoyalty&&context.district){const d=a.landed?.districts?.find(q=>q.id===context.district.id&&!q.direct);if(d&&d.holder===context.district.holder)d.loyalty=clamp(d.loyalty+e.districtLoyalty);else api.log?.('The local office changed hands; the earlier personal undertaking no longer applies.');}

 if(e.relation&&target&&s.realms?.[target]&&w.actors?.[target]?.active){s.realms[target].known=true;s.realms[target].rel=clamp(s.realms[target].rel+e.relation)}
 if(e.relation&&!target&&e.council===undefined)(s.orders||[]).forEach(o=>o.favour=clamp(o.favour+Math.trunc(e.relation/2)));
 if(id==='chamma-land-of-the-white-death'&&(e.hoard||e.wrath)){
  const h=api.hoard?api.hoard(a):(a.hoard||(a.hoard={reserve:300,wrath:18,last:-99,history:[]}));
  h.reserve=Math.max(0,h.reserve+(e.hoard||0));h.wrath=clamp(h.wrath+(e.wrath||0));
  h.history=h.history||[];h.history.push({turn:s.turn,detail:'The caretakers’ seasonal decision adjusted the hoard accounts.'});if(h.history.length>8)h.history.shift();
 }
}
function resolve(s,w,home,ev,i,api={}){
 const x=ev?.axMoment,e=x?.effects?.[i],r=ledger(w,home);
 if(x?.type!=='local-life'||x.home!==home||!e||e.gold<0&&s.gold<-e.gold)return {ok:false,why:'The decision is not available.'};
 if(r.history.some(y=>y.serial===x.serial))return {ok:false,why:'The decision has already been recorded.'};
 if(e.stock<0&&(!x.stockKey||(w.trade?.markets?.[home]?.stock?.[x.stockKey]||0)<-e.stock))return {ok:false,why:"The promised warehouse lot is no longer available."};
 effects(s,w,home,e,x.target,api,x);
 if(e.personal&&x.people?.length===2)api.personal?.(x.people,e.personal,ev.title,e.label);
 const recorded={serial:x.serial,id:x.id,turn:s.turn,choice:e.label,title:ev.title,...(x.people?{people:x.people.slice()}: {})};
 r.history.push(recorded);if(r.history.length>48)r.history.shift();
 if(r.seen[x.id])r.seen[x.id].lastChoice={serial:x.serial,turn:s.turn,choice:e.label};
 if(e.after)r.pending.push({serial:x.serial,id:x.id,due:s.turn+e.after.delay,text:e.after.text,effects:e.after.effects,target:x.target,district:x.district,stockKey:x.stockKey,done:false});
 api.log?.(e.label+'.');if(e.after)api.log?.('The representatives will return to the matter in a later season.');
 api.record?.(w,s.turn,home,'local affair',x.target,ev.title+': '+e.label+'.',false);
 return {ok:true,choice:e.label};
}
function tick(s,w,home,turn,api={}){
 const r=ledger(w,home);if(r.lastTick===turn)return [];r.lastTick=turn;
 const done=[];
 for(const p of r.pending)if(!p.done&&p.due<=turn){
  p.done=true;effects(s,w,home,p.effects,p.target,api,p);done.push(p.text);api.log?.(p.text);
  if(r.seen[p.id])r.seen[p.id].lastConsequence={serial:p.serial,turn,text:p.text};
  api.record?.(w,turn,home,'local consequence',p.target,p.text,false);
 }
 r.pending=r.pending.filter(p=>!p.done||turn-p.due<12);if(r.pending.length>32)r.pending=r.pending.slice(-32);
 return done;
}
return {SPEC,GEN,ledger,context,eligible,make,resolve,tick,commodity};
});
