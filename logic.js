(function(root){
  const db=root.FGDB||(typeof module!=='undefined'?require('./regulations.js'):undefined);
  const day=86400000;
  const known=value=>value!==null&&value!==undefined&&value!==''&&Number.isFinite(+value);
  const dateOK=value=>typeof value==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(value)&&Number.isFinite(Date.parse(value));

  function elapsed(date,now){
    const from=Date.parse(date+'T00:00:00Z');
    return Number.isFinite(from)?Math.max(0,Math.floor((now-from)/day)):0;
  }

  function forecast(car,now=Date.now()){
    const settings=car.auto||{};
    const actual=Number(car.odo)||0;
    const base=Number(car.forecastBase?.odo??actual);
    if(!settings.enabled) return actual;
    const average=(Number(settings.low||0)+Number(settings.high||0))/2;
    const days=elapsed(car.forecastBase?.date??car.odoDate,now);
    return Math.max(actual,base)+(settings.paused?0:Math.floor(days*average*Number(settings.freq||0)/7));
  }

  function monthDate(date,months){
    if(!dateOK(date)) return null;
    const result=new Date(date+'T00:00:00Z');
    const originalDay=result.getUTCDate();
    result.setUTCDate(1);
    result.setUTCMonth(result.getUTCMonth()+months);
    const lastDay=new Date(Date.UTC(result.getUTCFullYear(),result.getUTCMonth()+1,0)).getUTCDate();
    result.setUTCDate(Math.min(originalDay,lastDay));
    return result.toISOString().slice(0,10);
  }

  function deadline(car,rule,now=Date.now()){
    const bmw=db?.usesBMWProfile?.(car);
    const cbs=rule.kind==='cbs';
    const dateOnly=bmw&&!cbs&&!+rule.km&&+rule.months>0;
    const entries=(car.logs||[]).filter(log=>(log.rule===rule.id||(log.ruleIds||[]).includes(rule.id))
      &&(!log.date||dateOK(log.date)&&Date.parse(log.date)<=now));
    entries.sort((a,b)=>{
      if(!dateOnly&&known(a.odo)&&known(b.odo)&&+a.odo!==+b.odo) return +b.odo- +a.odo;
      return String(b.date||'').localeCompare(String(a.date||''));
    });
    const l=entries[0];
    const manual=rule.cbs||{};
    const target=cbs?Number(manual.odo)||null:l&&known(l.odo)&&rule.km?+l.odo+ +rule.km:null;
    const date=cbs?(dateOK(manual.date)?manual.date:null):l&&rule.months?monthDate(l.date,+rule.months):null;
    const km=target===null?Infinity:target-Number(car.odo);
    const est=target===null?Infinity:target-forecast(car,now);
    const days=date?Math.ceil((Date.parse(date)-Math.floor(now/day)*day)/day):Infinity;
    const config=car.notify||{};
    const warnKm=Number(config.km??1000),warnDays=Number(config.days??30);
    const actualRank=km<=0||days<=0?0:km<=warnKm||days<=warnDays?1:2;
    const estimateRank=est<=0?0:est<=warnKm?1:2;
    const rank=Number.isFinite(km)||Number.isFinite(days)?Math.min(actualRank,estimateRank):3;
    const approx=!(bmw&&cbs)&&l?.accuracy==='approx';
    return {rank,km,est,days,date,target,predicted:estimateRank<actualRank,l,approx};
  }

  function alerts(car,now=Date.now()){
    if(car.archivedAt||car.archived===true) return [];
    const settings=car.notify||{};
    if(settings.enabled===false||Date.parse(settings.snooze||'')>now) return [];
    const messages=[];
    const period=Number(car.auto?.period??90);
    if(period>0&&car.odoDate&&elapsed(car.odoDate,now)>=period) messages.push('Обновить фактический пробег');
    const rules=db?.needsBMWMigration?.(car)?db.effectiveBMWRules(car):(car.rules||[]);
    for(const rule of rules){
      if(!['replace','inspect','custom','cbs','preventive'].includes(rule.kind)) continue;
      const due=deadline(car,rule,now);
      if(due.rank<2) messages.push(rule.name+': '+(due.predicted||due.approx?'по оценке · ':'')+(due.rank===0?'срок наступил':'скоро'));
    }
    for(const issue of car.issues||[]){
      if(issue.status!=='Устранено'&&issue.date&&Date.parse(issue.date)-now<=Number(settings.days??30)*day){
        messages.push('Ремонт: '+issue.name);
      }
    }
    return messages;
  }

  root.FGLogic={forecast,deadline,alerts,monthDate,elapsed};
  if(typeof module!=='undefined') module.exports=root.FGLogic;
})(globalThis);
