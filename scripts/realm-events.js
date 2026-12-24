
/* Source-grounded scenarios. Choices are hypothetical game events, not newly
   asserted campaign history, and use an explicit serializable effect record. */
(function(root){
const defs=[
 {prefix:'raatza',id:'two-scales',title:'The bridge that demands cheese',text:'A bridge built from the joint craft of Ratfolk and Giant engineers has begun demanding cheese as a toll. The tower delegation insists the bridge must be silent; the tunnel delegation maintains it has a contractual right to speak.',opts:[
  {label:'Commission a joint inspection (6 gold)',gold:-6,council:4,prestige:1,follow:'The inspectors report that the bridge now politely asks for lunch rather than a toll.'},
  {label:'Recognise the bridge as a free enterprise',gold:5,council:-2,unrest:3,follow:'Several market stalls have begun petitioning for the same privileges.'},
  {label:'Require a silent crossing',prestige:2,council:-2,follow:'Visitors claim they can still hear it muttering beneath their feet.'}]},
 {prefix:'paparazzi-spy-nation',id:'silver-register',title:'Two portraits, one scandal',text:'The Silver Register has received two incriminating portraits of the same political scandal. The figures are dressed identically but have different faces. Both patrons insist on their authenticity.',opts:[
  {label:'Publish both and mark the record disputed',prestige:3,council:1,follow:'The two portraits have become an unexpectedly popular paired print.'},
  {label:'Sell the exclusive account to one patron',gold:9,council:-2,unrest:2,follow:'A rival publisher produces a third portrait and demands a public correction.'},
  {label:'Pay an independent archivist (5 gold)',gold:-5,council:4,follow:'The archivist returns with a lengthy report in which almost everything is contested.'}]},
 {prefix:'nation-of-everchanging-portals',id:'yesterdays-door',title:'A door to yesterday',text:'The Gatewarden is presented with a ledger dated tomorrow and a traveller who claims to have arrived yesterday. The merchants would like the passage kept open.',opts:[
  {label:'Seal the passage until the archives agree',council:3,unrest:-3,follow:'The archivists announce that they still cannot agree which edition of the ledger is original.'},
  {label:'Charge merchants for supervised access',gold:10,council:-2,unrest:3,follow:'A merchant returns with several versions of an invoice and requests a refund.'},
  {label:'Fund a magical survey (8 gold)',gold:-8,council:3,prestige:3,follow:'The surveyors deliver a map in which the same doorway has four destinations.'}]},
 {prefix:'tarwell',id:'flour-language',title:'Bread that speaks',text:'Tarwell’s language of flour carries both affection and insult. An elaborate loaf has been presented to the court; its pattern has prompted a dispute about whether it is a compliment or a deliberate slight.',opts:[
  {label:'Invite the baker to explain the loaf (3 gold)',gold:-3,council:3,prestige:1,follow:'The baker returns with a second loaf, explicitly meant as thanks for being heard.'},
  {label:'Accept the gesture without reading anything into it',council:1,follow:'The ambiguous loaf has become the subject of an awkward but harmless court joke.'},
  {label:'Treat it as an insult and demand an apology',prestige:3,council:-3,unrest:4,follow:'Several households have stopped sending bread to the court, wary of offending it.'}]},
 {prefix:'tarwell',id:'wheat-guild',title:'The Wheat Guild’s accounts',text:'The Wheat Guild controls the river works, irrigation and weather on which Tarwell’s wheat depends. Its stewards ask how the crown will deal with a costly season of repairs.',opts:[
  {label:'Pay for repairs and keep the wheat moving (12 gold)',gold:-12,council:5,follow:'The Guild reports that the repaired works protected the next crop.'},
  {label:'Let the Guild carry the cost',gold:6,council:-3,unrest:4,follow:'The Guild has asked for a formal accounting after being made to carry the repairs.'},
  {label:'Negotiate a shared levy (5 gold)',gold:-5,council:2,follow:'The shared levy has become part of the Guild’s next negotiation.'}]},
 {prefix:'greimat',id:'sun-throne',title:'A delegation beneath the sun',text:'The Sun Empire relies on both force and diplomacy. A delegation petitions the throne for a more generous settlement while the military council argues that concessions would invite rivals to test imperial power.',opts:[
  {label:'Offer a generous settlement (8 gold)',gold:-8,council:3,prestige:1,relation:8,follow:'The earlier concession is cited as a reason to negotiate again.'},
  {label:'Require a public concession to the throne',prestige:5,council:1,relation:-6,follow:'The other court remembers that the Sun Throne demanded submission rather than an equal bargain.'},
  {label:'Put the military council’s proposal aside',council:-3,relation:3,follow:'Some officers are still disappointed that the throne set their proposal aside.'}]},
 {prefix:'new-aluzare',id:'steam-wars',title:'A petition from the mills',text:'Competition in elemental industry has brought great wealth and painful disputes between workers, owners and competing industrialists. A petition concerning dangerous working conditions has reached the government.',opts:[
  {label:'Fund an independent investigation (8 gold)',gold:-8,council:4,unrest:-5,follow:'The investigation’s findings have returned to the council; workers who supported it expect action.'},
  {label:'Back the owners and keep production moving',gold:12,council:-4,unrest:7,follow:'Workers remember that their petition went unanswered, and the next dispute is harder to settle.'},
  {label:'Require a negotiated agreement (4 gold)',gold:-4,council:2,unrest:-2,follow:'A delegation of workers and owners asks to formalize the earlier compromise.'}]},
 {prefix:'gandra',id:'spear-debate',title:'Is a lance a spear?',text:'The inheritance of Vallo Kallas is tied to spears. At a gathering, traditionalists and travelling knights have renewed the old, unexpectedly passionate debate over whether a lance counts as a spear.',opts:[
  {label:'Support the traditional spear schools',prestige:3,knights:2,council:1,follow:'A traditional school has used the crown’s decision to attract new students.'},
  {label:'Invite both schools to demonstrate their craft (5 gold)',gold:-5,council:4,knights:1,follow:'The schools have agreed to hold another exchange after the first demonstration.'},
  {label:'Declare that a knight’s lance counts',prestige:1,council:-3,follow:'Traditionalists are still joking darkly about the court’s definition of a spear.'}]},
 {prefix:'dragonrest',id:'venerated-dead',title:'A place among the venerated dead',text:'Dragonrest has received a request for stewardship from a dragon approaching the end of its life. Its keepers must consider the sanctity of the resting place and the resources needed to protect it.',opts:[
  {label:'Accept the request and dedicate resources (12 gold)',gold:-12,council:4,prestige:4,follow:'The guardians report that the requested place has been prepared with dignity.'},
  {label:'Ask the petitioner to provide the customary contribution',gold:10,council:1,follow:'The petitioner’s household has returned to discuss the contribution.'},
  {label:'Delay until the wardens are satisfied',council:-1,follow:'The wardens have asked the court to reconsider the still-pending request.'}]},
 {prefix:'dorothea',id:'holy-yeast',title:'The gift of Ushtbia',text:'Dorothea’s cultivated yeast survives where ordinary magic struggles. Brewers ask whether they should offer a prized batch to foreign visitors or reserve it for their own celebrated craft.',opts:[
  {label:'Send a gift to a foreign court (4 gold)',gold:-4,relation:7,prestige:2,follow:'The recipients of the prized yeast have returned their thanks.'},
  {label:'Sell the surplus to fund local brewing',gold:13,council:1,follow:'Local brewers are asking for a share of the proceeds from the last batch.'},
  {label:'Reserve the batch for the religious orders',council:4,prestige:1,follow:'The orders have prepared a feast to mark the reserved batch.'}]},
 {prefix:'kren',id:'rock-wurm',title:'The many titles of the Almighty Rock-Wurm',text:'Kren’s leadership contest is notorious for its poems celebrating the Almighty Rock-Wurm. A claimant seeks the court’s patronage for the next recitation. Another insists the contest should remain unaided.',opts:[
  {label:'Patronise the challenger’s recital (5 gold)',gold:-5,prestige:3,council:2,follow:'The challenger has memorised another batch of titles and asks to recite them at court.'},
  {label:'Keep the contest independent',council:3,follow:'The contestants praise the crown for letting the recitations stand on their own.'},
  {label:'Offer a prize for original verse (8 gold)',gold:-8,prestige:5,follow:'The newly established prize has attracted another set of aspiring poets.'}]},
 {prefix:'kutura',id:'rite-curse',title:'A claimant and the Rite of Curse Slaying',text:'In Kutura, a person must choose and overcome a curse to attain full adult standing, and those who undertake the greatest quests may earn a place among the nobility. A prospective claimant requests assistance with a demanding trial.',opts:[
  {label:'Provide supplies without easing the curse (8 gold)',gold:-8,council:4,prestige:3,follow:'The claimant has returned to report the outcome of the trial. Their attempt is now remembered by the council.'},
  {label:'Let the claimant prove their worth without royal assistance',prestige:2,council:1,follow:'The claimant remembers that the crown left the trial in their own hands.'},
  {label:'Urge the claimant toward a less severe rite',council:-3,unrest:1,follow:'The claimant’s supporters debate whether the crown doubted their worth.'}]},
 {prefix:'yasak',id:'time-pact',title:'A petition at the protected frontier',text:'The Khaei of Yasak Reach live under the protection of Dragonrest after the dragon wars. Outside curiosity about their unusual powers has led to another request for access.',opts:[
  {label:'Uphold the protection and refuse access',prestige:3,council:4,relation:-3,follow:'The guardians thank the court for upholding its protection.'},
  {label:'Ask Dragonrest to decide the petition',council:2,relation:3,follow:'Dragonrest’s envoys return with their decision.'},
  {label:'Receive the visitors but decline their request for access',gold:3,council:1,follow:'The visitors have made a further offer of trade without asking for access.'}]},
 {prefix:'sehlen',id:'waywalker-duty',title:'The Waywalker’s duty',text:'The Ancient Order of Waywalkers is transnational. Its knights undertake wandering service in Apsu’s name, and vows limit time on Sehlen after they are taken. A veteran petitions the council about a new posting.',opts:[
  {label:'Provide equipment for the road (7 gold)',gold:-7,prestige:3,council:3,follow:'The Waywalker writes from the road, grateful for the equipment provided.'},
  {label:'Ask the Order to assign a mainland training post',council:2,follow:'The Order reports that the veteran is serving as a trainer.'},
  {label:'Let the knight choose a journey independently',prestige:2,follow:'The knight’s next letter describes a journey of their own choosing.'}]},
 {prefix:'echans',id:'yewcroft',title:'The administrators of Echans',text:'The lottery’s temporary nobles preside over public ceremonies, while a durable administrative service does the real work of government. Other kingdoms are eager to recruit the best graduates of Yewcroft Academy.',opts:[
  {label:'Increase support for the academy (8 gold)',gold:-8,council:4,follow:'The academy reports improved retention after the investment.'},
  {label:'Allow a talented administrator to take a foreign post',gold:8,relation:5,council:-1,follow:'The former administrator’s letters from abroad contain news of the receiving court.'},
  {label:'Offer a short contract rather than a permanent departure',gold:-3,council:2,relation:3,follow:'The negotiated posting has become an example for the academy’s next talks.'}]}
,
 {prefix:'deywek-tewteh',id:'unbonded-mount',title:'The Archieftain and the unchosen mount',requiresOriginal:true,text:'The clans are whispering about the Archieftain’s years without a bonded mount. Breeders of ceratopsian war mounts request a decision. Some see a great ceremony; others see the old forms taking years to settle.',opts:[
 {label:'Call the clans to arrange a formal bonding rite (10 gold)',gold:-10,council:6,prestige:4,follow:'The clans have begun a formal consideration of which lineage of mounts is suitable.'},
 {label:'Hold a public dinosaur joust to demonstrate the skills of the breeders (14 gold)',gold:-14,prestige:9,council:2,follow:'Several breeders have petitioned to make the contest a recurring ceremony.'},
 {label:'Leave the Archieftain’s choice a private matter',prestige:-3,unrest:5,council:-4,follow:'The debate has spread among the clans without a definite resolution.'}]},
 {prefix:'darazoi',id:'red-raven',title:'The Red Raven will not wait',text:'A report reaches the Archduchy: the Red Raven coven has been ranging north past the borders, despite earlier commands. The Hagconsul insists that the coven’s conduct is a matter for the covens. Military officers argue about the implications for the border.',opts:[
 {label:'Send a delegation of the Black Oath to negotiate (8 gold)',gold:-8,council:3,prestige:2,follow:'The delegation returns with a request from the coven for terms, and a written report for the Hagconsul.'},
 {label:'Insist that the Archduchy alone controls the frontier',prestige:6,unrest:6,council:-4,follow:'Several coven representatives have requested an audience to discuss the Archduke’s authority.'},
 {label:'Refer the matter to the Hagconsul',council:5,prestige:-2,follow:'The Hagconsul’s representatives agree to hear the dispute at its next gathering.'}]},
 {prefix:'eversummer',id:'pumpkin-house',title:'A pumpkin large enough for votes',text:'Berta’s prize pumpkin is said to be large enough to house a Ratfolk family. The fair’s judges must decide whether the residents make it more impressive, or whether their furniture constitutes an unfair alteration.',opts:[
 {label:'Protect the family’s home and allow it to be judged (4 gold)',gold:-4,council:5,prestige:3,follow:'The judges have drafted a new category for inhabited produce.'},
 {label:'Require separate judging of vegetable and dwelling',council:2,prestige:1,follow:'The gardeners are arguing about whether a climbing vine can claim the same distinction.'},
 {label:'Let the crowd decide',prestige:5,unrest:4,follow:'The vote has produced a surprising demand for more habitable vegetables.'}]},
 {prefix:'cataviedo',id:'unappointed-heir',title:'The king’s unappointed heir',requiresOriginal:true,text:'Rodbertus’s many offspring and his refusal to appoint an heir have made the question more pressing as he ages. Several members of the court offer incompatible advice.',opts:[
 {label:'Invite the families to a formal succession hearing (6 gold)',gold:-6,council:7,prestige:1,follow:'The hearing clarified competing expectations, but an heir still has to be selected in the dynastic panel.'},
 {label:'Reaffirm that the sovereign chooses when the time comes',prestige:4,unrest:5,council:-3,follow:'The rival households have begun seeking support independently.'},
 {label:'Defer the matter',unrest:7,council:-5,follow:'The question has returned, with considerably greater urgency.'}]},
 {prefix:'bulren',id:'bulette-herd',title:'Where is the Bulliff’s herd?',text:'A rival clan is rumoured to have stolen the Bulliff’s prized bulette herd. Some claim the theft alone is proof the current ruler is unfit; others blame a disputed grazing boundary.',opts:[
 {label:'Send neutral clan elders to trace the dispute (6 gold)',gold:-6,council:5,follow:'The elders have identified competing claims, but the clans still dispute the terms.'},
 {label:'Announce a public contest over control of the herd',prestige:5,unrest:6,follow:'Rival clans have begun gathering to defend their claims.'},
 {label:'Treat the report as unverified',prestige:-2,unrest:4,follow:'The rumour persists, reinforced by fresh sightings of unaccounted-for bulettes.'}]},
 {prefix:'maxral',id:'grand-stables',title:'The locked ledger of the Grand Stables',text:'A rumour claims a former master breeder conducted strange experiments and the Grand Stables are hiding records. Stallholders object to the resulting speculation about their stock.',opts:[
 {label:'Commission an independent inspection (8 gold)',gold:-8,council:3,prestige:2,follow:'The inspectors request permission to examine more records before reaching a conclusion.'},
 {label:'Allow the Stables to examine themselves',council:1,unrest:5,follow:'The public remains divided over the Stables’ assurances.'},
 {label:'Suspend the inquiry until evidence emerges',prestige:-2,follow:'The breeders’ representatives ask for clarification about how they may restore confidence.'}]},
 {prefix:'nadavka',id:'curse-fraud',title:'A house cursed at a suspiciously good price',text:'Young adventurers are said to be exposing fraudulent curses and possibly real-estate schemes. An owner claims the disruption is ruining a lucrative business.',opts:[
 {label:'Give the investigators access to property records (4 gold)',gold:-4,council:4,prestige:3,follow:'Several householders have returned with newly discovered discrepancies in old contracts.'},
 {label:'Ask the investigators to submit evidence to the magistrates',council:2,prestige:2,follow:'The magistrates now have a new category of complaint: clandestine curses and fraudulent titles.'},
 {label:'Leave it to local authorities',unrest:2,follow:'A fresh complaint arrives, this time about a perfectly ordinary drafty house.'}]},
 {prefix:'crumona',id:'ancient-documents',title:'The order in its first form',text:'A band of knights has reportedly found early documentation of the order and wants to restore its original practice. Present-day members question which portions of the records should be binding.',opts:[
 {label:'Convene a scholarly and knightly hearing (6 gold)',gold:-6,council:5,prestige:2,follow:'The hearing has produced competing interpretations, each citing its own passage.'},
 {label:'Invite the champions of the old practice into council',council:2,prestige:4,unrest:2,follow:'The group continues its reform petition.'},
 {label:'Retain the established customs',council:2,prestige:-2,follow:'The reformers begin circulating copies of the old records privately.'}]},
 {prefix:'the-free-city-of-folone',id:'rival-press',title:'Two papers, one derby',text:'The Review and the Gazette are again quarrelling about how to cover the Maxrallian Derby. Each promises its readers the better account. A press dispute risks spilling into the city’s civic affairs.',opts:[
 {label:'Offer both papers equal access (4 gold)',gold:-4,council:4,prestige:2,follow:'Both rival papers have praised the arrangement, each claiming it was their own idea.'},
 {label:'Let the rivalry play out publicly',prestige:3,unrest:3,follow:'The two newspapers have printed incompatible descriptions of the very same horse.'},
 {label:'Decline to intervene',council:-1,follow:'Editors demand that their opponents publish corrections.'}]},
 {prefix:'verelin',id:'false-lineage',title:'An inconvenient second grandfather',text:'Reports suggest some false bloodline diviners may be misleading noble families about their ancestry. The very people affected must decide which claims they trust.',opts:[
 {label:'Commission a review of documentary evidence (8 gold)',gold:-8,council:5,prestige:2,follow:'Several families have withdrawn claims while the investigators continue their work.'},
 {label:'Ask the nobles to bring evidence before making claims',council:2,prestige:2,follow:'The court receives a stack of mutually incompatible pedigrees.'},
 {label:'Avoid publicly embarrassing the families',prestige:-2,council:2,unrest:3,follow:'A noble delegation seeks confidential guidance about a family’s lineage.'}]},
 {prefix:'southwall',id:'treasure-cave',title:'The cave that no one is meant to know about',text:'The recently reported treasure cave has become a subject of fierce speculation. It is rumoured that the Lord Commander is keeping its information closely held.',opts:[
 {label:'Authorize a survey and publish its findings (8 gold)',gold:-8,council:5,prestige:2,follow:'The surveyors seek a second inspection before confirming anything of value.'},
 {label:'Keep the investigation within the command',prestige:2,unrest:4,follow:'The public’s speculation has grown despite the restrictions.'},
 {label:'Leave the location untouched',council:2,follow:'People continue to argue over what may have been found.'}]},
 {prefix:'zarde',id:'poison-qualification',title:'The thousand-poison misunderstanding',text:'Some people interpret the rumour concerning the Plutarch’s thousand poisons as the sole qualification for office and have begun public demonstrations. Magistrates ask what to do about the competing claims.',opts:[
 {label:'Clarify that the rumour alone does not establish eligibility (4 gold)',gold:-4,council:4,prestige:2,follow:'The magistrates publish a clarification and report fewer claimants attempting demonstrations.'},
 {label:'Require the claimants to submit non-dangerous evidence',council:2,prestige:2,follow:'The candidates argue over what constitutes a qualifying record.'},
 {label:'Let the claimants petition the court',unrest:4,follow:'The petitioners demand a formal ruling about the traditional requirements.'}]},
 {prefix:'zuuralia',id:'old-three-eye',title:'Old Three Eye and the missing hunters',text:'Reports of an acidic, enormous and cunning crocodile named Old Three Eye have spread among the hunters. A hunting association requests funds for a response.',opts:[
 {label:'Fund a scouting expedition (8 gold)',gold:-8,council:3,prestige:3,follow:'The scouts return with conflicting accounts and ask for better preparations.'},
 {label:'Restrict hunting near reported sightings',council:4,prestige:-2,follow:'The hunters seek compensation for the lost access.'},
 {label:'Offer recognition to anyone who can substantiate the report',prestige:2,unrest:3,follow:'Unverified sightings arrive from several parts of the realm.'}]},
 {prefix:'the-tower-of-arghast',id:'mirror-rumour',title:'A mirror in every chamber',text:'It is said Arghast can see and hear through any mirror within his domain. Some visitors have become unusually reluctant to look at their reflections in public.',opts:[
 {label:'Permit visitors to request private mirrorless accommodation (4 gold)',gold:-4,council:4,follow:'Guests have written letters of thanks, although the rumour remains unverified.'},
 {label:'Invite scholarly examination of the claim',gold:-6,prestige:3,follow:'The scholars have not settled the matter and request more documentation.'},
 {label:'Let the story travel',prestige:3,unrest:2,follow:'Merchants begin selling discreet mirror covers.'}]}
];
// Remaining source rumours also become one-time inquiries rather than invented canon.
const existing=new Set(defs.map(e=>e.prefix));
if(typeof COUNTRIES!=='undefined')for(const c of COUNTRIES){
 const r=String(c.rumour||'').trim();
 if(r.length<25||/^(none|n\/a|unknown|tbd)/i.test(r)||[...existing].some(prefix=>c.id.startsWith(prefix)))continue;
 defs.push({prefix:c.id,id:'documented-rumour-'+c.id,title:'A rumour at the court of '+c.name,text:'A rumour from the realm’s records has resurfaced: '+r+' The court has not independently established whether the account is true.',opts:[{label:'Have an envoy collect testimony (5 gold)',gold:-5,council:3,prestige:1,follow:'The envoy’s report confirms that people are discussing the story, but it does not establish the rumour as fact.'},{label:'Ask local advisers to assess the reports',council:2,follow:'The advisers have submitted differing accounts for the record.'},{label:'Leave the rumour unconfirmed',prestige:-1}]});
}
root.AXRAN_REALM_EVENTS=defs;
})(globalThis);

