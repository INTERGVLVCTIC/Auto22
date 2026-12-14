/* Family Garage — source-scoped maintenance data. No implicit market matching. */
const FGDB=(()=>{
const gm='https://vnx.su/avto/gm-tis-2005-2012/ru/documents_2008/nubira-lacetti/sm-j/7j2_0b0.ru.html',gm06='https://vnx.su/avto/gm-tis-2005-2012/ru/documents_2006/nubira-lacetti/sm-j/backup%201%20of%206j2_0b0.ru.html',gmOil='https://chevrolet-uz.com/wp-content/uploads/lacetti-sedan.pdf#page=262',gmBelt='https://www.chevyman.ru/en/Lacetti/J200/power/engine/proverka-sostoyaniya-i-zamena-remnya-privoda-gazoraspredelitelnogo',kia='https://cdn.kia.ru/',nq='https://ownersmanual.kia.com/full_webhelp/NQ5/2024/en_RG/topics/chapter9_4.html',bm='https://www.bmwusa.com/content/dam/bmw/marketUS/common/warranty-books/2016/2016-BMW-3Series-5Series-7Series-Service-Warranty-Information.pdf',bm4='https://manuals.plus/m/1da79a4ad0c526079e611670b134dbd430d31491c9843059456c3099892cfa65';
const names=['Масло и масляный фильтр','ГРМ и ролики','Помпа','Воздушный фильтр','Салонный фильтр','Топливный фильтр','Свечи зажигания','Антифриз','Тормозная жидкость','Ремень навесного оборудования — осмотр','Тормоза — осмотр','Подвеска и рулевое — осмотр','КПП — проверка масла','ГУР — проверка','Кузов и днище — осмотр','Шины — осмотр'];
const more={17:'Высоковольтные провода',18:'Масло КПП — замена',19:'Тормозные колодки — замена',20:'Тормозные диски — замена',21:'Сцепление',22:'Амортизаторы',23:'Ступичные подшипники',24:'Уровни жидкостей и утечки',25:'Пыльники ШРУС',26:'Масло заднего дифференциала',27:'Масло раздаточной коробки',28:'Ремень навесного оборудования — замена',29:'ГРМ — осмотр',30:'Задние тормозные колодки',31:'Цепь масляного насоса'};
const name=id=>names[id]||more[id];const grp=id=>[0,3,4,5].includes(id)?0:[19,20,21,22,23].includes(id)?2:[9,10,11,12,13,14,15,24,25,29].includes(id)?3:1;
function make(id,km,months,kind,source,note='',extra={}){return {id,name:name(id),group:grp(id),km,months,kind,source,note,...extra}}
function skeleton(){return [...names.keys(),...Object.keys(more).map(Number)].filter(i=>![17,26,27].includes(i)).map(id=>make(id,0,0,[2,19,20,21,22,23,28].includes(id)?'condition':'unknown','', [2,19,20,21,22,23,28].includes(id)?'Замена по результатам диагностики; фиксированный ресурс не задан.':'Не найден применимый подтверждённый интервал.'))}
const profiles=[];function add(id,label,match,source,rows,opts={}){profiles.push({id,label,match,source,rows, ...opts})}
const row=(id,km,months,kind='replace',note='',extra={})=>[id,km,months,kind,note,extra];
add('gm16','Lacetti J200 1.4/1.6 бензин · GM TIS 2006–2008',c=>/lacetti/i.test(c.car)&&/^(?:1[.,][46](?:$|\s)|F1[46]D3(?:$|\s))/i.test(c.engine)&&+c.year>=2004&&+c.year<=2009,gm,[row(0,15000,12,'replace','Обычные условия; 7 500 км / 6 мес. в тяжёлых.',{severe:[7500,6],source:gmOil}),row(1,60000,0,'replace','Замена ремня; срок в месяцах отдельно не подтверждён.',{source:gmBelt}),row(29,30000,0,'inspect','Осмотр ремня.',{source:gmBelt}),row(3,0,0,'unknown','Источники расходятся: 30 000 или 45 000 км; сверить сервисную книжку.'),row(4,15000,12,'replace','Салонный фильтр; GM TIS 2006.',{source:gm06}),row(5,45000,0,'replace','Бензиновая версия 1.4/1.6; подтверждён пробег, срок в месяцах не установлен.',{source:'https://www.auto-abc.eu/Chevrolet-Lacetti/v14373-2005/service'}),row(7,0,0,'unknown','GM TIS 2006: 45 000 км / 36 мес.; более поздняя документация для Dex-Cool отличается. Уточните тип жидкости.',{source:gm06}),row(6,30000,24),row(8,30000,24,'replace','При горных дорогах или буксировке GM указывает 15 000 км; сверить условия.',{source:gm06}),row(9,30000,24,'inspect'),row(10,15000,12,'inspect','',{source:gm06}),row(17,96000,0,'replace')]);
const kiaSL='https://cdn.kia.ru/site-data/pdf/maintenance_grid/kia-maintenance_schedule-fe687b2f8ed8742a1feb1d3f8ad09559.pdf',kiaRef='https://avtoshpargalka.ru/kia/sportage/iii/to/',kiaSevere='https://sinref.ru/avtomobili/0000_YY1_01_4600_raznie_2_sin_2026-06/376_Kiiaa_sportage-3-sl_rukovodstvo_kopia/087.htm',bm14='https://www.bmwusa.com/content/dam/bmw/marketUS/common/warranty-books/2014/2014-BMW-3Series-5Series-7Series-Service-Warranty-Information.pdf',zf='https://aftermarket.zf.com/lubricants-datasheets/lifeguardfluid-8/pds_zf_lifeguardfluid_8_en_20170920.pdf',chain='https://static.nhtsa.gov/odi/tsbs/2021/MC-10204619-9999.pdf';
add('sl20fwd','Sportage SL 2013 · 2.0 G4KD · 5 МКПП · FWD (сверить код двигателя)',c=>/sportage/i.test(c.car)&&+c.year===2013&&/G4KD|2[.,]0/i.test(c.engine)&&/МКПП/.test(c.gear)&&c.drive==='Передний',kiaRef,[row(0,15000,12,'preventive','Сетка Kia РФ для 5MT 2WD найдена по вторичному источнику, сам PDF не удалось открыть. Тяжёлые: 7500/6 по копии руководства.',{severe:[7500,6]}),row(3,45000,36,'preventive'),row(4,15000,12,'preventive'),row(5,60000,48,'preventive','Сверить оригинальную таблицу; при проблемах подачи топлива диагностировать.'),row(6,30000,24,'preventive'),row(7,45000,36,'preventive','Уточнить тип антифриза и заводской график.'),row(8,30000,24,'preventive','Тормозная жидкость и привод сцепления.'),row(12,0,0,'condition','Проверять уровень/утечки, точный интервал МКПП не подтверждён.'),row(1,0,0,'condition','Цепной ГРМ; диагностика, не фиксированный срок.'),row(9,0,0,'condition'),row(10,0,0,'condition'),row(11,0,0,'condition')]);
add('bm3','BMW 320i F30 2014 · N20 · RWD',c=>/BMW/i.test(c.car)&&/F30|320i/i.test(c.car+' '+c.gen)&&+c.year===2014&&/N20|2[.,]0/i.test(c.engine),bm14,[row(0,0,0,'cbs','Масло и фильтр — CBS. Профилактический интервал владельца можно задать отдельно.'),row(8,0,0,'cbs','Срок из iDrive.'),row(11,0,0,'cbs','Vehicle Check.'),row(19,0,0,'cbs','Передние колодки — CBS.'),row(30,0,0,'cbs','Задние колодки — CBS.'),row(3,0,0,'unknown','Сервисная книжка США MY2014: каждая 5-я замена масла (с выпуска 07/2013). Для РФ подтвердить по VIN.'),row(4,0,0,'unknown','Зависит от рынка и номера масляного сервиса.'),row(6,0,0,'unknown','США MY2014: каждая 6-я замена масла; российский график подтвердить.'),row(1,0,0,'condition','Цепь и направляющие; диагностика по бюллетеню BMW, без фиксированного ресурса.',{source:chain}),row(31,0,0,'condition','Цепь привода масляного насоса: совместная диагностика.',{source:chain}),row(26,0,0,'condition','Проверка утечек; интервал замены по документу конкретного редуктора.'),row(18,0,0,'unknown','Уточнить коробку по VIN.')]);
function isPreventiveBMW(c){
  const model=c.car||'';
  const generation=c.gen||model;
  const drive=c.drive||'';
  const engine=c.engine||'';
  return /BMW/i.test(model)&&/\b320i\b/i.test(model)&&/\bF30\b/i.test(generation)&&+c.year===2014
    && /^(?:задний(?: привод)?|RWD)$/i.test(drive)&&!/x\s*drive|\bAWD\b|\b4WD\b/i.test(model+' '+generation)
    && (/\bN20(?:B20[A-Z0-9]*)?\b/i.test(engine)
        || (/\b2[.,]0\b/.test(engine)&&!/дизел|diesel|\b(?:B48|B46|N26|N47|B47)\w*/i.test(engine)));
}

function usesBMWProfile(c){
  return isPreventiveBMW(c)&&(c.profile==='bm3'||c.profile==null||(c.profile===''&&!(c.fgVersion>=4)));
}

function hasZF8HP(c){
  if (/МКПП|механик|manual|\b[56]MT\b/i.test(c.gear||'')) return false;
  const model=c.transmission||c.gear||'';
  return /\b(?:GA)?8\s*HP\s*(?:\d{2})?[A-Z]{0,2}\b/i.test(model)
    && !/вероят|предполож|уточнить|не подтверж|unconfirmed|unknown|verify/i.test(model);
}

const preventive=(id,km,months,note='',extra={})=>row(id,km,months,'preventive',note,extra);
const inspection=(id,km,months,note='',extra={})=>row(id,km,months,'inspect',note,{...extra,recommendation:true});
const bmw035=[
  preventive(0,7500,12,'Интервал профилактики Family Garage. BMW рассчитывает масляный сервис по CBS.',{cbsLabel:'Моторное масло',source:bm14}),
  preventive(3,15000,12,'В сервисной книжке BMW для рынка США замена привязана к масляным сервисам.',{source:bm14}),
  preventive(4,15000,12,'График обслуживания BMW зависит от рынка.',{source:bm14}),
  preventive(6,45000,48,'В сервисной книжке BMW для рынка США замена привязана к масляным сервисам.',{source:bm14}),
  preventive(8,0,24,'Для режима CBS введите показание автомобиля.',{cbsLabel:'Тормозная жидкость',source:bm14}),
  preventive(7,60000,48,'Тип жидкости и порядок замены сверьте по комплектации.',{source:''}),
  preventive(26,60000,0,'Тип масла сверьте по маркировке редуктора.',{source:''}),
  inspection(11,15000,12,'Осмотр люфтов, пыльников и утечек. Vehicle Check в BMW CBS охватывает более широкий перечень проверок.',{cbsLabel:'Vehicle Check',source:bm14}),
  inspection(29,15000,12,'Профилактическая диагностика цепи и направляющих. Бюллетень BMW описывает диагностику, а сроки осмотра заданы Family Garage.',{name:'Цепь ГРМ — осмотр',source:chain}),
  inspection(9,15000,12,'Проверка ремня, натяжителя и роликов.',{source:''}),
  inspection(10,7500,12,'Проверка износа колодок и дисков, состояния шлангов и трубок.',{source:bm14}),
  inspection(14,15000,12,'Проверка повреждений, коррозии и утечек снизу. Операции входят в BMW Vehicle Check.',{source:bm14}),
  inspection(15,15000,12,'Проверка шин и неравномерного износа. Давление контролируйте также между ТО.',{source:bm14}),
  inspection(24,15000,12,'Проверка уровня охлаждающей жидкости и утечек. Операции входят в BMW Vehicle Check.',{source:bm14}),
  row(1,0,0,'condition','Диагностика цепи и направляющих по бюллетеню BMW.',{name:'Цепь ГРМ — замена',source:chain}),
  row(31,0,0,'condition','Диагностика вместе с цепью ГРМ.',{source:chain}),
  row(19,0,0,'condition','Замена по износу. Можно ввести прогноз iDrive для передней оси.',{name:'Передние тормозные колодки — замена',cbsLabel:'Передние колодки',source:bm14}),
  row(30,0,0,'condition','Замена по износу. Можно ввести прогноз iDrive для задней оси.',{name:'Задние тормозные колодки — замена',cbsLabel:'Задние колодки',source:bm14}),
  row(2,0,0,'condition','Диагностика электронасоса и термостата при утечке, перегреве или ошибках.',{name:'Помпа — замена',source:''}),
  row(5,0,0,'unknown','Применимый период замены топливного фильтра бензиновой версии не подтверждён.',{source:''}),
  row(12,0,0,'condition','Уровень и герметичность проверяют при диагностике с учётом типа коробки.',{source:''}),
  row(18,0,0,'unknown','Для профилактического интервала подтвердите модель ZF 8HP в паспорте автомобиля. Для МКПП сверьте обслуживаемость и спецификацию по маркировке.',{source:zf}),
  row(32,0,0,'unknown','Фиксированный пробег в книжке BMW США касается машин, подпадающих под условия калифорнийской гарантии на выбросы. Уточните применимость по VIN.',{name:'Кислородные датчики — замена',source:bm14}),
];

const bmwScheduleVersion=1;
function needsBMWMigration(c){
  return usesBMWProfile(c)&&!(c.bmwScheduleVersion>=bmwScheduleVersion);
}
function chooseBMWRule(base,previous,legacy){
  if(!previous) return base;
  const mode=previous.intervalMode;
  if(previous.kind==='custom'||mode==='custom') return {...base,...previous};
  const fixedChoice=mode==='normal'||mode==='severe';
  const hasTarget=Number(previous.cbs?.odo)>0||!!previous.cbs?.date;
  if(base.cbsLabel&&(mode==='cbs'||previous.kind==='cbs'&&(hasTarget||fixedChoice))){
    return {...base,kind:'cbs',km:0,months:0,intervalMode:'cbs',...(previous.cbs?{cbs:previous.cbs}:{})};
  }
  if(legacy&&fixedChoice&&['replace','preventive','inspect'].includes(previous.kind)
      &&(previous.km||previous.months)&&(base.km!==previous.km||base.months!==previous.months)){
    return {...base,...previous,kind:'custom',intervalMode:'custom'};
  }
  if(mode==='condition'||legacy&&fixedChoice&&previous.kind==='condition'&&base.kind==='preventive'){
    return {...base,kind:'condition',km:0,months:0,intervalMode:'condition',note:previous.note||base.note};
  }
  return previous.cbs?{...base,cbs:previous.cbs}:base;
}

function effectiveBMWRules(c){
  const old=c.rules||[];
  const fresh=rules({...c,profile:'bm3'});
  const legacy=needsBMWMigration(c);
  const merged=fresh.map(base=>chooseBMWRule(base,old.find(r=>r.id===base.id),legacy));
  for(const previous of old){
    if(fresh.some(r=>r.id===previous.id)) continue;
    merged.push(previous.kind==='custom'?{...previous,group:previous.group??1}:
      {...previous,kind:'unknown',km:0,months:0,group:previous.group??1});
  }
  return merged;
}
function excluded(c,id){let b=/BMW/i.test(c.car),k=/sportage/i.test(c.car);return (id===27&&c.drive!=='Полный')||(id===26&&c.drive==='Передний')||(id===17&&(b||k))||(id===21&&c.gear==='АКПП')||(id===13&&(b||k))||([30,31].includes(id)&&!b)}
function rules(c){let p=profiles.find(p=>p.id===c.profile&&p.match(c));let a=skeleton();if(p){for(let [id,km,mo,kind,note,extra] of (p.id==='bm3'&&isPreventiveBMW(c)?bmw035:p.rows)){let x=make(id,km,mo,kind,p.source,note||'',extra||{});if(c.severe&&x.severe){[x.km,x.months]=x.severe}let i=a.findIndex(r=>r.id===id);if(i<0)a.push(x);else a[i]=x}if(c.severe)for(let r of a){if(['replace','preventive'].includes(r.kind)&&!r.severe&&r.km)r.note+=' Базовый интервал сохранён; отдельное сокращение для этой позиции не подтверждено.';}}
if(p?.id==='bm3'&&isPreventiveBMW(c)&&hasZF8HP(c)){
  Object.assign(a.find(r=>r.id===18),make(18,80000,0,'preventive',zf,'Интервал профилактики Family Garage для подтверждённой ZF 8HP. Подберите жидкость и фильтр по маркировке; ZF указывает свой интервал.',{name:'АКПП ZF 8HP — масло и фильтр'}));
}
if(p?.id==='bm3'&&!isPreventiveBMW(c)&&c.gear==='АКПП'){let r=a.find(r=>r.id===18);Object.assign(r,{km:150000,months:0,kind:'preventive',source:zf,note:'Рекомендация ZF, не BMW CBS. Только после подтверждения ZF 8HP45; при нагрузках/неизвестной истории обсудить более раннее обслуживание.'})}return a.filter(r=>!excluded(c,r.id))}
return {profiles,rules,name,excluded,isPreventiveBMW,usesBMWProfile,hasZF8HP,needsBMWMigration,effectiveBMWRules,bmwScheduleVersion,sourceList:[['GM TIS 2006',gm06],['GM TIS 2008',gm],['Chevrolet — руководство',gmOil],['Kia SL 5MT 2WD — ссылка на сетку (PDF не проверен)',kiaSL],['Kia SL — вторичный обзор сетки',kiaRef],['Kia SL — тяжёлые условия, копия руководства',kiaSevere],['BMW 2014 США, CBS',bm14],['BMW 320i 2014 — технические данные США','https://www.press.bmwgroup.com/usa/article/attachment/T0136050EN_US/356622'],['BMW N20 — бюллетень цепей',chain],['ZF 8HP — документ производителя',zf]]};})();
globalThis.FGDB=FGDB;
if(typeof module!=='undefined')module.exports=FGDB;
