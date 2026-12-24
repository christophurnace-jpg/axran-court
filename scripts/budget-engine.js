/* Banners of Axran: conservative AI court budgeting.
   Keeps existing income formulas and pays existing costs. An unpaid obligation
   becomes arrears and desertion, not minted gold or a secret financial bailout. */
(function(root,factory){const B=factory();if(typeof module==='object'&&module.exports)module.exports=B;else root.AxranBudget=B;})(globalThis,function(){
'use strict';
const clamp=(v,min=0,max=100)=>Math.max(min,Math.min(max,Math.round(Number(v)||0)));
const count=(w,id)=>Object.values(w.ties||{}).filter(e=>e.ally&&(e.a===id||e.b===id)).length;
const rec=(api,w,turn,id,kind,text)=>api?.record?.(w,turn,id,kind,null,text,true);
const name=(api,defs,id)=>api?.name?.(defs[id])||defs[id]?.name||id;
function quote(w,a,defs,api,knownAllies=null){
 const income=Math.max(0,Math.round(api.taxIncome(w,a.id)+Math.min(6,(knownAllies==null?count(w,a.id):knownAllies)*2))),army=Math.max(0,Math.round(api.armyUpkeep(a,defs[a.id]))),court=Math.max(0,Math.round(api.courtUpkeep(a))),cost=army+court;
 return {income,army,court,cost,deficit:Math.max(0,cost-income),gold:Math.max(0,Math.round(a.gold||0)),arrears:Math.max(0,Math.round(a.arrears||0))};
}
function state(w){return w.budget||(w.budget={version:1,totals:{goldBefore:0,goldAfter:0,income:0,upkeepPaid:0,arrearsCreated:0,arrearsPaid:0,desertions:0,demobilizations:0,insolventSeasons:0},last:0})}
function protectedFloor(a,defs){
 // Retain a meaningful defending core; this is not a forced mass disarmament.
 const size=Math.max(.65,Math.min(1.85,a.sizeFactor||1)),militant=(a.profile?.temper||[]).includes('militant')||(a.profile?.standing||[]).includes('defensive');
 return Math.max(18,Math.round((militant?36:26)*size));
}
function demobQuote(w,a,defs,api,quoted=null){
 if(!a?.active)return {ok:false,why:'No active court'};
 if(api.warFor?.(w,a.id))return {ok:false,why:'The army is on a wartime footing'};
 const q=quoted||quote(w,a,defs,api),floor=protectedFloor(a,defs);
 // Stable high-cash expansionists may sustain large armies. This is only an
 // emergency budget decision, not a mandatory military target for every realm.
 const strain=q.arrears>=10&&q.gold<Math.max(45,q.cost*2)||q.gold<Math.max(28,q.cost*1.75)&&q.deficit>=4;
 if(!strain||a.knights<=floor+5)return {...q,ok:false,why:'No peacetime budget need to release levies'};
 const number=Math.max(6,Math.min(18,Math.round(q.deficit*1.5+q.arrears*.1+6)));
 return {...q,ok:true,number:Math.min(a.knights-floor,number),floor};
}
function amendScores(w,a,scores,defs,api){
 if(a.gold>=55&&!(a.arrears>0))return scores;
 const q=quote(w,a,defs,api),war=!!api.warFor?.(w,a.id);
 const caution=q.arrears>=10&&q.gold<Math.max(45,q.cost*2)||q.gold<Math.max(25,q.cost*1.5)&&q.deficit>=4;
 if(caution){
  // Insolvent rulers prioritize their actual ability to pay, not another feast,
  // levy call or debt-funded campaign. Wars already in progress are not cancelled.
  scores.drill=0;scores.war=0;
  scores.trade=(scores.trade||0)+2;scores.council=(scores.council||0)+1;
  for(const k of ['festival','tournament','hunt','symposium','invest','wedding','court-visit','sacred-visit','foreign-tournament','study-visit','intrigue'])if(scores[k])scores[k]*=.35;
  if(!war){
   const d=demobQuote(w,a,defs,api,q);if(d.ok)scores.demobilize=4+Math.min(6,q.deficit/2+q.arrears/15);
  }
 }
 // Peacetime recruitment is postponed if the coming end-of-season budget is
 // already unfunded. This protects impoverished courts even below the demob floor.
 if(!war&&q.gold+q.income<q.cost+8)scores.drill=0;
 return scores;
}
function demobilize(w,a,defs,api,turn){
 const q=demobQuote(w,a,defs,api);if(!q.ok)return q;
 const n=q.number;a.knights=Math.max(0,a.knights-n);api.armyData?.(a,defs[a.id]);
 const s=state(w);s.totals.demobilizations+=n;
 a.lastDemobilized=turn;
 const detail=name(api,defs,a.id)+' dismissed '+n+' troops to restore the peacetime budget; no treasury refund was awarded.';
 return {ok:true,detail,n};
}
function settle(w,a,defs,api,turn,knownAllies=null){
 if(!a?.active)return {ok:false};
 if(a.budgetLastTurn===turn)return {ok:false,duplicate:true};
 a.budgetLastTurn=turn;
 const q=quote(w,a,defs,api,knownAllies),oldDebt=q.arrears,available=q.gold+q.income,paid=Math.min(available,q.cost),short=q.cost-paid;
 a.gold=available-paid;a.arrears=oldDebt+short;
 let repaid=0,deserted=0;
 if(short>0){
  a.unrest=clamp((a.unrest||0)+Math.min(12,short+4));
  a.legitimacy=clamp((a.legitimacy||0)-4);
  for(const p of a.council||[])p.loyalty=clamp((p.loyalty||0)-1);
  deserted=Math.min(a.knights||0,Math.max(1,Math.ceil(short/2)));a.knights=Math.max(0,(a.knights||0)-deserted);
  api.armyData?.(a,defs[a.id]);
  if(oldDebt===0||oldDebt<30&&a.arrears>=30||turn%8===0)rec(api,w,turn,a.id,'unpaid upkeep',name(api,defs,a.id)+' could not pay '+short+' gold in army and court obligations. '+deserted+' forces deserted; arrears are '+a.arrears+' gold.');
 }else{
  repaid=Math.min(a.arrears,Math.max(0,a.gold-15),10);
  a.gold-=repaid;a.arrears-=repaid;
  // Match player solvency recovery; no automatic forgiveness.
  if((a.legitimacy||0)>=60&&a.gold>=10)a.unrest=clamp((a.unrest||0)-3);
  if(oldDebt>0&&a.arrears===0)rec(api,w,turn,a.id,'arrears cleared',name(api,defs,a.id)+' paid its outstanding court arrears from the treasury.');
 }
 const t=state(w).totals;
 t.goldBefore=(t.goldBefore||0)+q.gold;t.goldAfter=(t.goldAfter||0)+a.gold;t.income+=q.income;t.upkeepPaid+=paid;t.arrearsCreated+=short;t.arrearsPaid+=repaid;t.desertions+=deserted;if(short)t.insolventSeasons++;
 a.budgetLast={turn,income:q.income,cost:q.cost,paid,short,repaid,deserted,remaining:a.gold};
 // Conservation identity: existing treasury + existing taxes/alliance proceeds
 // minus actual paid costs/arrears equals the actual remaining treasury.
 return {ok:true,detail:a.budgetLast,balanced:q.gold+q.income-paid-repaid===a.gold};
}
return {quote,demobQuote,amendScores,demobilize,settle,state};
});
