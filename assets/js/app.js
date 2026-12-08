(function(){'use strict';
function $(id){return document.getElementById(id)}
function val(id){var e=$(id);return e?String(e.value).trim():''}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c])}
function pad2(n){n=String(n);return n.length<2?'0'+n:n}
function fireChange(el){try{el.dispatchEvent(new Event('change',{bubbles:true}))}catch(e){}}
function debounce(fn,ms){var t;return function(){var a=arguments,c=this;clearTimeout(t);t=setTimeout(function(){fn.apply(c,a)},ms)}}
function toHex(bytes){return Array.from(bytes).map(b=>b.toString(16).padStart(2,'0')).join('')}
function genId(prefix){var a=new Uint32Array(1);crypto.getRandomValues(a);return prefix+Date.now()+'_'+a[0].toString(36)}
function countBy(list,fn){var m={};list.forEach(x=>{var k=fn(x);if(k!=null)m[k]=(m[k]||0)+1});return m}

function div(a,b){return~~(a/b)}function mod(a,b){return a-~~(a/b)*b}
var BREAKS=[-61,9,38,199,426,686,756,818,1111,1181,1210,1635,2060,2097,2192,2262,2324,2394,2456,3178];
function jalCal(jy){var bl=BREAKS.length,gy=jy+621,leapJ=-14,jp=BREAKS[0],jm,jump=0,leap,leapG,march,n,i;for(i=1;i<bl;i++){jm=BREAKS[i];jump=jm-jp;if(jy<jm)break;leapJ+=div(jump,33)*8+div(mod(jump,33),4);jp=jm}n=jy-jp;leapJ+=div(n,33)*8+div(mod(n,33)+3,4);if(mod(jump,33)===4&&jump-n===4)leapJ+=1;leapG=div(gy,4)-div((div(gy,100)+1)*3,4)-150;march=20+leapJ-leapG;if(jump-n<6)n=n-jump+div(jump+4,33)*33;leap=mod(mod(n+1,33)-1,4);if(leap===-1)leap=4;return{leap,gy,march}}
function g2d(gy,gm,gd){var d=div((gy+div(gm-8,6)+100100)*1461,4)+div(153*mod(gm+9,12)+2,5)+gd-34840408;return d-div(div(gy+100100+div(gm-8,6),100)*3,4)+752}
function d2g(jdn){var j=4*jdn+139361631;j+=div(div(4*jdn+183187720,146097)*3,4)*4-3908;var i=div(mod(j,1461),4)*5+308;var gd=div(mod(i,153),5)+1,gm=mod(div(i,153),12)+1,gy=div(j,1461)-100100+div(8-gm,6);return[gy,gm,gd]}
function jalaliToGregorian(jy,jm,jd){var r=jalCal(jy);return d2g(g2d(r.gy,3,r.march)+(jm-1)*31-div(jm,7)*(jm-7)+jd-1)}
function gregorianToJalali(gy,gm,gd){var jdn=g2d(gy,gm,gd),jy=d2g(jdn)[0]-621,r=jalCal(jy),k=jdn-g2d(jy+621,3,r.march);if(k>=0){if(k<=185)return[jy,1+div(k,31),mod(k,31)+1];k-=186}else{jy-=1;k+=179;if(r.leap===1)k+=1}return[jy,7+div(k,30),mod(k,30)+1]}
function isJalaliLeap(jy){return jalCal(jy).leap===0}
function jalaliMonthLength(jy,jm){if(jm<=6)return 31;if(jm<=11)return 30;return isJalaliLeap(jy)?30:29}
function getJalaliDayOfWeek(jy,jm,jd){var g=jalaliToGregorian(jy,jm,jd);return(new Date(g[0],g[1]-1,g[2]).getDay()+1)%7}
function isHolidayDow(d){return d===5||d===6}
function toEnglishDigits(str){if(str==null)return'';return String(str).replace(/[۰-۹]/g,c=>c.charCodeAt(0)-1776).replace(/[٠-٩]/g,c=>c.charCodeAt(0)-1632)}
function isValidJalaliDate(str){if(!str)return false;var p=toEnglishDigits(str).replace(/\s/g,'').split('/');if(p.length!==3||!/^\d{4}$/.test(p[0])||!/^\d{1,2}$/.test(p[1])||!/^\d{1,2}$/.test(p[2]))return false;var jy=parseInt(p[0],10),jm=parseInt(p[1],10),jd=parseInt(p[2],10);if(isNaN(jy)||isNaN(jm)||isNaN(jd))return false;if(jy<1300||jy>1500||jm<1||jm>12)return false;return jd>=1&&jd<=jalaliMonthLength(jy,jm)}
function parseJalali(str){var p=toEnglishDigits(str).replace(/\s/g,'').split('/');return{jy:parseInt(p[0],10),jm:parseInt(p[1],10),jd:parseInt(p[2],10)}}
function fmtJalali(jy,jm,jd){return jy+'/'+pad2(jm)+'/'+pad2(jd)}
function normJ(str){var p=parseJalali(str);return fmtJalali(p.jy,p.jm,p.jd)}
function getTodayJalali(){var t=new Date();return fmtJalali.apply(null,gregorianToJalali(t.getFullYear(),t.getMonth()+1,t.getDate()))}
function jalaliToTimestamp(str){if(!str)return 0;var p=parseJalali(str),g=jalaliToGregorian(p.jy,p.jm,p.jd);return new Date(g[0],g[1]-1,g[2]).getTime()}
function addDaysStr(dateStr,n){var p=parseJalali(dateStr);var g=jalaliToGregorian(p.jy,p.jm,p.jd);var d=new Date(g[0],g[1]-1,g[2]+n);var j=gregorianToJalali(d.getFullYear(),d.getMonth()+1,d.getDate());return fmtJalali(j[0],j[1],j[2])}
var DAY_NAMES=['شنبه','یکشنبه','دوشنبه','سه‌شنبه','چهارشنبه','پنجشنبه','جمعه'];
var MONTH_NAMES=['فروردین','اردیبهشت','خرداد','تیر','مرداد','شهریور','مهر','آبان','آذر','دی','بهمن','اسفند'];

let dbClient=null, session=null, managerReportEnabled=false, forced=false;
const APP_VERSION='1.1.2', PERSON_COLS='id,firstname,lastname,personnelid,username,role';
const KEYS={persons:'persons',holidays:'holidays'}, cache={persons:[],holidays:[]};
const readAllPages=window.ICOData.readAllPages;
function getSession(){return session}
function getData(k){return cache[k]||[]}
const REPORT_EXCLUDED_PERSON_ID='7b273921-7f41-4a4d-81b6-a667007052f8';
function reportPersonIncluded(id){return id!==REPORT_EXCLUDED_PERSON_ID}
function sortPersonsById(p){return p.slice().sort((a,b)=>a.personnelId-b.personnelId)}
async function pullTable(k){try{cache[k]=(await readAllPages(()=>dbClient.from(k).select(k==='persons'?PERSON_COLS:'id,date,title'),['id'])).map(p=>k==='persons'?{...p,firstName:p.firstname,lastName:p.lastname,personnelId:p.personnelid}:p);return true}catch{cache[k]=[];return false}}
function getHolidayMap(){return Object.fromEntries(cache.holidays.map(h=>[h.date,h.title]))}
function isOffDay(d,h){const p=parseJalali(d);return isHolidayDow(getJalaliDayOfWeek(p.jy,p.jm,p.jd))||!!h[d]}
function isAttendanceReportAdmin(){return ['admin','superadmin'].includes(session?.role)}
function canViewStaffAttendance(){return isAttendanceReportAdmin()||session?.role==='manager'&&managerReportEnabled}
async function checkManagerReportAccess(){managerReportEnabled=false;if(session?.role==='manager'){const r=await dbClient.rpc('attendance_manager_report_enabled');managerReportEnabled=!r.error&&r.data===true}}
function setTimePickerValue(id,v){$(id).value=v||''}
function closePopups(){document.querySelectorAll('.datepicker-popup').forEach(p=>p.remove())}
let attendanceCache=[],attendanceReportRows=[],attendanceReportMeta=null,attendanceActiveTab='form';
const ATT_TYPES={
  leave_daily:'مرخصی روزانه',leave_hourly:'مرخصی ساعتی',mission_in:'مأموریت داخل استان',
  mission_out:'مأموریت خارج استان',training:'دوره آموزشی',other:'سایر موارد'
};
function initDatepickers(){document.querySelectorAll('.date-picker').forEach(el=>el.addEventListener('click',openDatepicker))}
function openDatepicker(e){
  e.stopPropagation();var input=this;closePopups();
  var popup=document.createElement('div');popup.className='datepicker-popup';input.parentNode.appendChild(popup);
  var v=isValidJalaliDate(input.value)?parseJalali(input.value):parseJalali(getTodayJalali());
  popup.addEventListener('click',function(ev){
    ev.stopPropagation();
    var day=ev.target.closest('.dp-day'),nav=ev.target.closest('.dp-nav-btn');
    if(day&&!day.classList.contains('empty')){input.value=day.dataset.date;closePopups();fireChange(input)}
    else if(nav){var m=parseInt(popup.querySelector('#dp_month').value,10)+parseInt(nav.dataset.dir,10);var y=parseInt(popup.querySelector('#dp_year').value,10)||v.jy;if(m>12){m=1;y++}if(m<1){m=12;y--}renderDatepickerPopup(popup,y,m,input)}
  });
  renderDatepickerPopup(popup,v.jy,v.jm,input);
}
function renderDatepickerPopup(popup,year,month,input){
  year=Math.min(1500,Math.max(1300,year));
  var days=jalaliMonthLength(year,month),first=getJalaliDayOfWeek(year,month,1);
  var h='<div class="dp-nav"><button type="button" class="dp-nav-btn" data-dir="-1">«</button><select id="dp_month">';
  for(var m=1;m<=12;m++)h+='<option value="'+m+'"'+(m===month?' selected':'')+'>'+MONTH_NAMES[m-1]+'</option>';
  h+='</select><input type="number" id="dp_year" value="'+year+'"><button type="button" class="dp-nav-btn" data-dir="1">»</button></div><div class="dp-grid">';
  ['ش','ی','د','س','چ','پ','ج'].forEach(n=>{h+='<div class="dp-day-name">'+n+'</div>'});
  for(var i=0;i<first;i++)h+='<div class="dp-day empty"></div>';
  var sel=isValidJalaliDate(input.value)?normJ(input.value):'';
  for(var d=1;d<=days;d++){var ds=fmtJalali(year,month,d);h+='<div class="dp-day'+(isHolidayDow((first+d-1)%7)?' holiday':'')+(ds===sel?' selected':'')+'" data-date="'+ds+'">'+d+'</div>'}
  popup.innerHTML=h+'</div>';
  popup.querySelector('#dp_month').onchange=function(){renderDatepickerPopup(popup,parseInt(popup.querySelector('#dp_year').value,10)||year,parseInt(this.value,10),input)};
  popup.querySelector('#dp_year').onchange=function(){renderDatepickerPopup(popup,parseInt(this.value,10)||year,parseInt(popup.querySelector('#dp_month').value,10),input)};
}

function setAttendanceTab(tab){
  if(tab==='users'&&session?.role!=='superadmin')return;
  if(tab==='report'&&!isAttendanceReportAdmin()){attendanceMessage('دسترسی گزارش مدیریتی ندارید.','error');return}
  if(tab==='staff'&&!canViewStaffAttendance()){attendanceMessage('دسترسی گزارش کارکنان تأیید نشده است.','error');return}
  attendanceActiveTab=tab;
  ['form','history','report','staff','users'].forEach(k=>{var panel=$('att_panel_'+k),button=document.querySelector('[data-att-tab="'+k+'"]');if(panel)panel.classList.toggle('hidden',k!==tab);if(button)button.classList.toggle('active',k===tab)});
  if(tab==='users')loadUsers();
  if(tab==='history')refreshMyAttendance();
  if(tab==='staff')refreshStaffAttendance();
  if(tab==='report'&&isAttendanceReportAdmin())populateAttendanceReportPeople();
}

function showAttendanceTypeFields(){
  var hourly=val('att_type')==='leave_hourly';
  // ساعت شروع بعد از تاریخ شروع و ساعت پایان بعد از تاریخ پایان نمایش داده می‌شود؛ ساعت‌ها برای همه رویدادها قابل ثبت‌اند.
  $('att_time_row').style.display='';
  $('att_end_date_group').style.display=hourly?'none':'';
  $('att_start_time').required=hourly;$('att_end_time').required=hourly;
  var hint=$('att_time_hint');if(hint)hint.textContent=hourly?'برای مرخصی ساعتی، ساعت شروع و پایان همان روز الزامی است.':'برای رویداد چندروزه، ساعت شروع مربوط به تاریخ شروع و ساعت پایان مربوط به تاریخ پایان است؛ ثبت ساعت اختیاری است.';
  if(hourly)$('att_end_date').value=val('att_start_date');
}
function resetAttendanceForm(){
  ['att_event_id','att_description'].forEach(id=>{if($(id))$(id).value=''});
  setTimePickerValue('att_start_time','');setTimePickerValue('att_end_time','');
  $('att_type').value='leave_daily';$('att_start_date').value=getTodayJalali();$('att_end_date').value=getTodayJalali();
  $('btn_att_save').textContent='ثبت رویداد';$('att_form_message').style.display='none';showAttendanceTypeFields();
}
function attendanceMessage(message,type){var box=$('att_module_message');if(!box)return;box.textContent=message;box.className='alert '+(type==='error'?'alert-error':'alert-success');box.style.display='block'}

// رویدادهای مجاز را از Supabase می‌خواند؛ RLS تعیین می‌کند کاربر چه ردیف‌هایی ببیند.
const ATT_COLUMNS='id,person_id,event_type,start_date,end_date,start_time,end_time,description';
async function fetchAttendanceRows(personId,from,to){
  if(!dbClient||!navigator.onLine)throw new Error('اتصال به اینترنت برقرار نیست.');
  return readAllPages(()=>{
    var q=dbClient.from('attendance_events').select(ATT_COLUMNS);
    if(personId)q=q.eq('person_id',personId);
    if(from)q=q.gte('end_date',from);
    if(to)q=q.lte('start_date',to);
    return q;
  },['start_date','id']);
}
async function loadAttendanceEvents(from,to){
  var session=getSession();if(!session)return false;
  try{attendanceCache=await fetchAttendanceRows(session.personId,from,to);return true}
  catch(e){attendanceCache=[];attendanceMessage('دریافت سوابق ناموفق بود.','error');console.error('[Attendance]',e);return false}
}

// تاریخ‌های جلالی و قواعد نوع رویداد را پیش از ارسال به دیتابیس اعتبارسنجی می‌کند.
function validateAttendanceForm(){
  var type=val('att_type'),start=val('att_start_date'),end=type==='leave_hourly'?start:val('att_end_date');
  if(!Object.prototype.hasOwnProperty.call(ATT_TYPES,type)){attendanceMessage('نوع رویداد معتبر نیست.','error');return null}
  if(!isValidJalaliDate(start)||!isValidJalaliDate(end)){attendanceMessage('تاریخ شروع یا پایان معتبر نیست.','error');return null}
  if(jalaliToTimestamp(end)<jalaliToTimestamp(start)){attendanceMessage('تاریخ پایان نمی‌تواند قبل از تاریخ شروع باشد.','error');return null}
  var st=val('att_start_time')||null,et=val('att_end_time')||null;
  var validTime=/^([01]\d|2[0-3]):[0-5]\d$/;
  if(type==='leave_hourly'&&(!st||!et)){attendanceMessage('برای مرخصی ساعتی، ساعت شروع و پایان الزامی است.','error');return null}
  if((st&&!et)||(!st&&et)){attendanceMessage('در صورت ثبت ساعت، ساعت شروع و پایان را هر دو وارد کنید.','error');return null}
  if(st&&(!validTime.test(st)||!validTime.test(et))){attendanceMessage('قالب ساعت معتبر نیست؛ ساعت را به شکل ۲۴ ساعته وارد کنید.','error');return null}
  if(st&&normJ(start)===normJ(end)&&et<=st){attendanceMessage('در رویداد یک‌روزه، ساعت پایان باید بعد از ساعت شروع باشد.','error');return null}
  var normalized={event_type:type,start_date:normJ(start),end_date:normJ(end),start_time:st,end_time:et,description:val('att_description').slice(0,2000)};
  var editing=val('att_event_id'),self=getSession().personId;
  var conflict=attendanceCache.find(function(old){
    if(old.person_id!==self||old.id===editing)return false;
    var overlap=jalaliToTimestamp(normalized.start_date)<=jalaliToTimestamp(old.end_date)&&jalaliToTimestamp(normalized.end_date)>=jalaliToTimestamp(old.start_date);
    if(!overlap)return false;
    // در یک روز، دو رویداد زمان‌دارِ غیرهم‌پوشان می‌توانند جداگانه ثبت شوند.
    var bothSingleDay=normalized.start_date===normalized.end_date&&old.start_date===old.end_date;
    if(bothSingleDay&&normalized.start_time&&normalized.end_time&&old.start_time&&old.end_time){
      return !(timeToMinutes(normalized.end_time)<=timeToMinutes(old.start_time)||timeToMinutes(normalized.start_time)>=timeToMinutes(old.end_time));
    }
    return true;
  });
  if(conflict){attendanceMessage('برای این بازه رویداد دیگری ثبت شده است. ابتدا سوابق را بررسی کنید.','error');return null}
  return normalized;
}

// رویداد را فقط با شناسه پرسنلی نشست جاری ثبت یا ویرایش می‌کند؛ انتخاب شخص دیگر در فرم وجود ندارد.
async function saveAttendanceEvent(){
  var session=getSession();if(!session||attendanceSaving)return;
  if(!dbClient||!navigator.onLine){attendanceMessage('اتصال به سرور برقرار نیست.','error');return}
  attendanceSaving=true;$('btn_att_save').disabled=true;
  try{
    var start=val('att_start_date'),end=val('att_type')==='leave_hourly'?start:val('att_end_date');
    if(!isValidJalaliDate(start)||!isValidJalaliDate(end)||normJ(start)>normJ(end)){attendanceMessage('بازه تاریخ معتبر نیست.','error');return}
    if(!(await loadAttendanceEvents(normJ(start),normJ(end))))return;
    var payload=validateAttendanceForm();if(!payload)return;
    var id=val('att_event_id'),result;
    if(id)result=await dbClient.from('attendance_events').update(payload).eq('id',id).eq('person_id',session.personId).select('id');
    else result=await dbClient.from('attendance_events').insert(Object.assign({id:genId('att_'),person_id:session.personId},payload)).select('id');
    if(result.error||!result.data||result.data.length!==1)throw new Error(result.error?.message||'رکورد تأیید نشد.');
    resetAttendanceForm();invalidateAttendanceFilter('my');invalidateAttendanceFilter('staff');dashboardSeq++;attendanceReportMeta=null;attendanceReportRows=[];
    attendanceMessage(id?'رویداد ویرایش شد.':'رویداد با موفقیت ثبت شد.','success');
  }catch(e){attendanceMessage('ثبت رویداد ناموفق بود: '+e.message,'error')}
  finally{attendanceSaving=false;$('btn_att_save').disabled=false}
}

// فرم را با اطلاعات رویداد متعلق به خود کاربر برای ویرایش پر می‌کند.
function editAttendanceEvent(id){
  var row=historyRows.find(x=>x.id===id);if(!row||!getSession()||row.person_id!==getSession().personId){attendanceMessage('فقط رویدادهای خودتان قابل ویرایش است.','error');return}
  $('att_event_id').value=row.id;$('att_type').value=row.event_type;$('att_start_date').value=row.start_date;$('att_end_date').value=row.end_date;
  setTimePickerValue('att_start_time',normalizeTime(row.start_time));setTimePickerValue('att_end_time',normalizeTime(row.end_time));$('att_description').value=row.description||'';
  $('btn_att_save').textContent='ذخیره تغییرات';showAttendanceTypeFields();setAttendanceTab('form');window.scrollTo({top:0,behavior:'smooth'});
}

// حذف رویداد متعلق به کاربر جاری را درخواست می‌کند؛ RLS محدودیت نهایی را اعمال می‌کند.
async function deleteAttendanceEvent(id){
  var row=historyRows.find(x=>x.id===id);if(!row||!getSession()||row.person_id!==getSession().personId)return;
  if(!confirm('رویداد انتخاب‌شده حذف شود؟'))return;
  var {error,data}=await dbClient.from('attendance_events').delete().eq('id',id).eq('person_id',getSession().personId).select('id');
  if(error||!data||data.length!==1){attendanceMessage('حذف رویداد ناموفق بود: '+(error?.message||'رکورد تأیید نشد.'),'error');return}
  invalidateAttendanceFilter('staff');dashboardSeq++;attendanceReportMeta=null;attendanceReportRows=[];await refreshMyAttendance();attendanceMessage('رویداد حذف شد.','success');
}

let historyRows=[],historyRange=null,staffRows=[],staffRange=null,historySeq=0,staffSeq=0,attendanceSaving=false;
function attendanceRange(prefix,required){
  var from=val(prefix+'_from'),to=val(prefix+'_to');
  if((required&&(!from||!to))||(from&&!isValidJalaliDate(from))||(to&&!isValidJalaliDate(to))||(from&&to&&normJ(from)>normJ(to))){attendanceMessage('بازه تاریخ معتبر نیست.','error');return null}
  return {from:from?normJ(from):'',to:to?normJ(to):''};
}
function attendanceOrder(a,b){return jalaliToTimestamp(a.start_date)-jalaliToTimestamp(b.start_date)||jalaliToTimestamp(a.end_date)-jalaliToTimestamp(b.end_date)||String(a.start_time||'').localeCompare(String(b.start_time||''))||String(a.id).localeCompare(String(b.id))}
function attendanceTable(rows,staff,actions){
  var head=(staff?'<th>شماره پرسنلی</th><th>نام و نام خانوادگی</th>':'')+'<th>نوع رویداد</th><th>از تاریخ</th><th>تا تاریخ</th><th>ساعت شروع / پایان</th><th>شرح</th>'+(actions?'<th>عملیات</th>':'');
  return '<table class="attendance-event-table"><thead><tr>'+head+'</tr></thead><tbody>'+rows.map(x=>{
    var t=x.start_time?normalizeTime(x.start_time)+' تا '+normalizeTime(x.end_time):'—';
    return '<tr>'+(staff?'<td>'+esc(x.personnelId)+'</td><td>'+esc(x.personName)+'</td>':'')+'<td>'+esc(ATT_TYPES[x.event_type]||x.event_type)+'</td><td>'+esc(x.start_date)+'</td><td>'+esc(x.end_date)+'</td><td>'+esc(t)+'</td><td>'+esc(x.description||'—')+'</td>'+(actions?'<td class="no-print"><div class="att-event-actions"><button class="btn btn-warning btn-sm" data-att-edit="'+esc(x.id)+'">ویرایش</button><button class="btn btn-danger btn-sm" data-att-delete="'+esc(x.id)+'">حذف</button></div></td>':'')+'</tr>';
  }).join('')+'</tbody></table>'+(rows.length?'':'<p class="hint">رویدادی در بازه انتخابی یافت نشد.</p>');
}
function renderAttendanceHistory(){var c=$('att_my_events');if(c)c.innerHTML=attendanceTable(historyRows,false,true)}
async function refreshMyAttendance(){
  var seq=++historySeq,range=attendanceRange('att_my',false),session=getSession();historyRange=null;historyRows=[];$('btn_att_my_print').disabled=true;
  if(!range||!session){renderAttendanceHistory();return}
  $('att_my_events').textContent='در حال دریافت سوابق…';
  try{var rows=await fetchAttendanceRows(session.personId,range.from,range.to);if(seq!==historySeq||!getSession()||getSession().personId!==session.personId)return;
    historyRows=rows.sort(attendanceOrder);attendanceCache=historyRows.slice();historyRange=range;renderAttendanceHistory();$('btn_att_my_print').disabled=false;
  }catch(e){if(seq===historySeq){$('att_my_events').textContent='دریافت سوابق ناموفق بود.';attendanceMessage('دریافت سوابق ناموفق بود.','error')}}
}
async function refreshStaffAttendance(){
  var seq=++staffSeq,range=attendanceRange('att_staff',true);staffRange=null;staffRows=[];$('btn_att_staff_print').disabled=true;
  if(!canViewStaffAttendance()||!range){$('att_staff_events').textContent='بازه یا مجوز گزارش معتبر نیست.';return}
  $('att_staff_events').textContent='در حال دریافت گزارش…';
  try{await checkManagerReportAccess();if(!canViewStaffAttendance())throw new Error('دسترسی تأیید نشد');
    if(!(await pullTable(KEYS.persons)))throw new Error('فهرست کارکنان دریافت نشد');
    var rows=await fetchAttendanceRows('',range.from,range.to);if(seq!==staffSeq||!canViewStaffAttendance())return;
    var people=new Map(getData(KEYS.persons).map(p=>[p.id,p]));staffRows=rows.filter(e=>reportPersonIncluded(e.person_id)).map(e=>{var p=people.get(e.person_id);return Object.assign({},e,{personnelId:p?p.personnelId:e.person_id,personName:p?p.firstName+' '+p.lastName:'نامشخص'})}).sort((a,b)=>String(a.personnelId).localeCompare(String(b.personnelId),'en',{numeric:true})||attendanceOrder(a,b));
    staffRange=range;$('att_staff_events').innerHTML=attendanceTable(staffRows,true,false);$('btn_att_staff_print').disabled=false;
  }catch(e){if(seq===staffSeq){$('att_staff_events').textContent='گزارش دریافت نشد.';attendanceMessage('دریافت گزارش کارکنان ناموفق بود.','error')}}
}
function invalidateAttendanceFilter(kind){if(kind==='my'){historySeq++;historyRange=null;historyRows=[];$('btn_att_my_print').disabled=true;$('att_my_events').textContent='برای اعمال فیلتر، به‌روزرسانی را بزنید.'}else{staffSeq++;staffRange=null;staffRows=[];$('btn_att_staff_print').disabled=true;$('att_staff_events').textContent='برای اعمال فیلتر، دریافت گزارش را بزنید.'}}
function printAttendanceList(staff){
  if(staff&&!canViewStaffAttendance())return;
  var range=staff?staffRange:historyRange,rows=staff?staffRows:historyRows,session=getSession();if(!range||!session){attendanceMessage('ابتدا گزارش را دریافت کنید.','error');return}
  var target=$('print_area');target.innerHTML='<div class="attendance-print-sheet" dir="rtl"><h2>'+esc(staff?'گزارش عدم حضور کارکنان':'سوابق عدم حضور — '+session.name)+'</h2><p>بازه: '+esc(range.from||'ابتدا')+' تا '+esc(range.to||'انتها')+' | تعداد: '+rows.length+'</p>'+attendanceTable(rows,staff,false)+'</div>';
  document.body.classList.add('attendance-report-print');window.onafterprint=function(){document.body.classList.remove('attendance-report-print');target.innerHTML='';window.onafterprint=null};window.print();
}

// فهرست کارکنان را برای فیلتر گزارش مدیر از داده‌های همگام‌شده سامانه پر می‌کند.
function populateAttendanceReportPeople(){
  if(!isAttendanceReportAdmin())return;
  var el=$('att_report_person');if(!el)return;var old=el.value;
  el.innerHTML='<option value="">همه کارکنان</option>'+sortPersonsById(getData(KEYS.persons).filter(p=>reportPersonIncluded(p.id))).map(p=>'<option value="'+esc(p.id)+'">'+esc(p.firstName+' '+p.lastName)+'</option>').join('');
  if(old&&Array.from(el.options).some(o=>o.value===old))el.value=old;
}
// هر رویداد چندروزه را به ردیف‌های روزانه تبدیل می‌کند؛ تعطیلات رسمی و پنجشنبه/جمعه غیرکاری‌اند.
function expandAttendanceEventDays(row,from,to){
  if(!row||!isValidJalaliDate(row.start_date)||!isValidJalaliDate(row.end_date)||!isValidJalaliDate(from)||!isValidJalaliDate(to))return [];
  var rowStart=normJ(row.start_date),rowEnd=normJ(row.end_date),rangeStart=normJ(from),rangeEnd=normJ(to);
  var start=jalaliToTimestamp(rowStart),end=jalaliToTimestamp(rowEnd),lo=jalaliToTimestamp(rangeStart),hi=jalaliToTimestamp(rangeEnd);
  if(end<lo||start>hi)return [];
  var a=start<lo?rangeStart:rowStart,b=end>hi?rangeEnd:rowEnd,holMap=getHolidayMap(),out=[];
  for(var d=a;jalaliToTimestamp(d)<=jalaliToTimestamp(b);d=addDaysStr(d,1)){
    var p=parseJalali(d),dow=getJalaliDayOfWeek(p.jy,p.jm,p.jd),holiday=holMap[d]||'',off=isOffDay(d,holMap),dayName=DAY_NAMES[dow]||'';
    var dayLabel=holiday?'غیرکاری - تعطیل رسمی: '+holiday:(off?'غیرکاری - '+dayName:'کاری - '+dayName);
    var isStart=d===rowStart,isEnd=d===rowEnd,timeLabel='تمام روز';
    if(row.event_type==='leave_hourly')timeLabel=normalizeTime(row.start_time)+' تا '+normalizeTime(row.end_time);
    else if(isStart&&isEnd&&row.start_time&&row.end_time)timeLabel=normalizeTime(row.start_time)+' تا '+normalizeTime(row.end_time);
    else if(isStart&&row.start_time)timeLabel='شروع '+normalizeTime(row.start_time);
    else if(isEnd&&row.end_time)timeLabel='پایان '+normalizeTime(row.end_time);
    out.push({date:d,isOffDay:off,dayLabel:dayLabel,dayName:dayName,timeLabel:timeLabel,startTime:isStart?normalizeTime(row.start_time):'',endTime:isEnd?normalizeTime(row.end_time):''});
  }
  return out;
}
function eventCalendarDays(row,from,to){
  // مرخصی ساعتی در ساعت محاسبه می‌شود؛ سایر رویدادها به تفکیک روز تقویمی شمرده می‌شوند.
  return row.event_type==='leave_hourly'?0:expandAttendanceEventDays(row,from,to).length;
}
// زمان‌های PostgreSQL ممکن است به‌شکل HH:mm:ss برگردند؛ محاسبه را بر مبنای HH:mm انجام می‌دهیم.
function timeToMinutes(value){var p=String(value||'').slice(0,5).split(':').map(Number);return p.length===2&&p.every(Number.isFinite)?p[0]*60+p[1]:0}
function normalizeTime(value){return value?String(value).slice(0,5):''}
function hoursBetween(start,end){return Math.max(0,(timeToMinutes(end)-timeToMinutes(start))/60)}

// داشبورد عدم حضور را با تفکیک روزهای کاری/غیرکاری و ریز هر تاریخ تولید می‌کند.
let dashboardSeq=0;
async function generateAttendanceReport(){
  if(!isAttendanceReportAdmin()){attendanceMessage('مشاهده گزارش عدم حضور سایر کارکنان فقط برای ادمین و سوپر ادمین مجاز است.','error');return}
  var seq=++dashboardSeq,from=val('att_report_from'),to=val('att_report_to'),person=val('att_report_person');
  attendanceReportRows=[];attendanceReportMeta=null;
  if(!isValidJalaliDate(from)||!isValidJalaliDate(to)||jalaliToTimestamp(to)<jalaliToTimestamp(from)){attendanceMessage('بازه گزارش معتبر نیست.','error');return}
  attendanceReportRows=[];attendanceReportMeta=null;$('att_report_results').textContent='در حال دریافت گزارش…';$('att_report_summary').innerHTML='';
  from=normJ(from);to=normJ(to);
  if(jalaliToTimestamp(to)-jalaliToTimestamp(from)>3660*86400000){$('att_report_results').textContent='بازه داشبورد را حداکثر ده سال انتخاب کنید.';return}
  var fetched;try{if(!(await pullTable(KEYS.persons))||!(await pullTable(KEYS.holidays)))throw new Error('دریافت اطلاعات پایه ناموفق بود');fetched=await fetchAttendanceRows(person,from,to)}catch(e){if(seq!==dashboardSeq)return;$('att_report_results').textContent='دریافت گزارش ناموفق بود.';attendanceMessage(e.message,'error');return}
  if(seq!==dashboardSeq||!isAttendanceReportAdmin())return;
  var persons=sortPersonsById(getData(KEYS.persons).filter(p=>reportPersonIncluded(p.id)&&(!person||p.id===person))),personIds=new Set(persons.map(p=>p.id));
  fetched=fetched.filter(e=>reportPersonIncluded(e.person_id));
  var invalid=fetched.some(e=>!personIds.has(e.person_id)||!isValidJalaliDate(e.start_date)||!isValidJalaliDate(e.end_date)||normJ(e.start_date)>normJ(e.end_date)||!Object.hasOwn(ATT_TYPES,e.event_type)||(e.event_type==='leave_hourly'&&(normJ(e.start_date)!==normJ(e.end_date)||!/^([01]\d|2[0-3]):[0-5]\d$/.test(normalizeTime(e.start_time))||!/^([01]\d|2[0-3]):[0-5]\d$/.test(normalizeTime(e.end_time))||timeToMinutes(e.end_time)<=timeToMinutes(e.start_time))));
  if(invalid){$('att_report_results').textContent='داده نامعتبر یا پرسنل نامشخص در گزارش وجود دارد؛ صحت داده‌ها را در سرور بررسی کنید.';return}
  var rows=fetched;
  var grouped=new Map();rows.forEach(e=>{if(!grouped.has(e.person_id))grouped.set(e.person_id,[]);grouped.get(e.person_id).push(e)});
  var totalsByPerson=persons.map(p=>{
    var pr=grouped.get(p.id)||[],o={person:p,leave_daily:0,leave_hourly:0,mission_in:0,mission_out:0,training:0,other:0,workingEventDays:0,nonWorkingEventDays:0};
    pr.forEach(e=>{
      var dayRows=expandAttendanceEventDays(e,from,to);
      if(e.event_type==='leave_hourly'){if(dayRows.length)o.leave_hourly+=hoursBetween(e.start_time,e.end_time);}
      else{
        o[e.event_type]=(o[e.event_type]||0)+dayRows.length;
        dayRows.forEach(d=>{if(d.isOffDay)o.nonWorkingEventDays++;else o.workingEventDays++});
      }
    });
    o.events=pr.sort((a,b)=>jalaliToTimestamp(a.start_date)-jalaliToTimestamp(b.start_date)||jalaliToTimestamp(a.end_date)-jalaliToTimestamp(b.end_date));
    o.totalEventDays=o.leave_daily+o.mission_in+o.mission_out+o.training+o.other;
    return o;
  });
  attendanceReportRows=totalsByPerson;
  var sumDays=key=>totalsByPerson.reduce((sum,o)=>sum+(o[key]||0),0);
  var missionDays=sumDays('mission_in')+sumDays('mission_out');
  var totalEventDays=sumDays('leave_daily')+missionDays+sumDays('training')+sumDays('other');
  var summaryItems=[
    ['تعداد افراد',persons.length+' نفر'],['مجموع روزهای رویداد',totalEventDays+' روز تقویمی'],
    ['روزهای کاری رویدادها',sumDays('workingEventDays')+' روز'],['روزهای غیرکاری رویدادها',sumDays('nonWorkingEventDays')+' روز'],
    ['مرخصی روزانه',sumDays('leave_daily')+' روز تقویمی'],['مرخصی ساعتی',sumDays('leave_hourly').toFixed(2)+' ساعت'],
    ['مأموریت داخل استان',sumDays('mission_in')+' روز تقویمی'],['مأموریت خارج استان',sumDays('mission_out')+' روز تقویمی'],
    ['دوره آموزشی',sumDays('training')+' روز تقویمی'],['سایر موارد',sumDays('other')+' روز تقویمی'],['رویدادهای ثبت‌شده',rows.length+' مورد']
  ];
  $('att_report_summary').innerHTML='<div class="att-dashboard-heading"><strong>نمای کلی وضعیت رویدادها</strong><span>'+esc(from)+' تا '+esc(to)+'</span></div>'+summaryItems.map((x,i)=>'<div class="att-summary-item '+(i===1?'att-summary-total':'')+'"><strong>'+esc(x[1])+'</strong><span>'+esc(x[0])+'</span></div>').join('');
  var peopleHtml=totalsByPerson.map(o=>{
    var name=o.person.firstName+' '+o.person.lastName;
    var personnelNumber=o.person.personnelId||o.person.id;
    var eventRows=o.events.map(e=>{
      var days=expandAttendanceEventDays(e,from,to);
      return days.map(d=>'<tr><td>'+esc(personnelNumber)+'</td><td>'+esc(ATT_TYPES[e.event_type]||e.event_type)+'</td><td>'+esc(d.date)+'</td><td>'+esc(d.dayLabel)+'</td><td>'+esc(d.timeLabel)+'</td><td>'+esc(e.event_type==='leave_hourly'?hoursBetween(e.start_time,e.end_time).toFixed(2)+' ساعت':'۱ روز')+'</td><td>'+esc(e.description||'—')+'</td></tr>').join('');
    }).join('');
    return '<details class="att-person-detail"><summary><span class="att-person-name">'+esc(name)+' — '+esc(personnelNumber)+'</span><span class="att-person-metric">مرخصی '+o.leave_daily+' روز</span><span class="att-person-metric">مرخصی ساعتی '+o.leave_hourly.toFixed(2)+' ساعت</span><span class="att-person-metric">مأموریت '+(o.mission_in+o.mission_out)+' روز</span><span class="att-person-event-count">'+o.events.length+' رویداد</span></summary><div class="att-person-detail-body"><div class="att-person-kpis"><span>مرخصی روزانه: <b>'+o.leave_daily+' روز</b></span><span>مرخصی ساعتی: <b>'+o.leave_hourly.toFixed(2)+' ساعت</b></span><span>ماموریت داخل استان: <b>'+o.mission_in+' روز</b></span><span>ماموریت خارج استان: <b>'+o.mission_out+' روز</b></span><span>آموزش: <b>'+o.training+' روز</b></span><span>سایر: <b>'+o.other+' روز</b></span><span>روزهای کاری رویدادها: <b>'+o.workingEventDays+' روز</b></span><span>روزهای غیرکاری رویدادها: <b>'+o.nonWorkingEventDays+' روز</b></span></div>'+(eventRows?'<div class="table-wrap"><table><thead><tr><th>شماره پرسنلی</th><th>نوع رویداد</th><th>تاریخ</th><th>نوع روز</th><th>ساعت</th><th>مدت</th><th>شرح</th></tr></thead><tbody>'+eventRows+'</tbody></table></div>':'<p class="hint">برای این فرد در بازه انتخابی رویدادی ثبت نشده است.</p>')+'</div></details>';
  }).join('');
  $('att_report_results').innerHTML='<div class="att-dashboard-heading"><strong>خلاصه افراد و جزئیات روزانه</strong><span>'+totalsByPerson.length+' نفر</span></div>'+    '<div class="table-wrap"><table class="att-people-summary"><thead><tr><th>شماره پرسنلی</th><th>نام</th><th>نام خانوادگی</th><th>مرخصی روزانه</th><th>مرخصی ساعتی</th><th>مأموریت داخل استان</th><th>مأموریت خارج استان</th><th>آموزش</th><th>سایر</th><th>روز کاری رویدادها</th><th>روز غیرکاری رویدادها</th><th>مجموع روز رویداد</th><th>تعداد رویداد</th></tr></thead><tbody>'+    (totalsByPerson.map(o=>'<tr><td>'+esc(o.person.personnelId||o.person.id)+'</td><td>'+esc(o.person.firstName||'')+'</td><td>'+esc(o.person.lastName||'')+'</td><td>'+o.leave_daily+'</td><td>'+o.leave_hourly.toFixed(2)+'</td><td>'+o.mission_in+'</td><td>'+o.mission_out+'</td><td>'+o.training+'</td><td>'+o.other+'</td><td>'+o.workingEventDays+'</td><td>'+o.nonWorkingEventDays+'</td><td>'+o.totalEventDays+'</td><td>'+o.events.length+'</td></tr>').join('')||'<tr><td colspan="13">فردی برای نمایش یافت نشد.</td></tr>')+    '</tbody></table></div><div class="att-person-details-list">'+(peopleHtml||'<p class="hint">اطلاعاتی برای این بازه وجود ندارد.</p>')+'</div>';
  attendanceReportMeta={from:from,to:to,peopleCount:persons.length,totals:{totalEventDays:totalEventDays,workingEventDays:sumDays('workingEventDays'),nonWorkingEventDays:sumDays('nonWorkingEventDays'),leaveDaily:sumDays('leave_daily'),leaveHourly:sumDays('leave_hourly'),missionIn:sumDays('mission_in'),missionOut:sumDays('mission_out'),training:sumDays('training'),other:sumDays('other'),eventCount:rows.length}};
}
// داشبورد عدم حضور را در ناحیه اختصاصی چاپ قرار می‌دهد تا PDF فقط گزارش انتخاب‌شده را شامل شود.
function printAttendanceReport(){
  if(!isAttendanceReportAdmin()){attendanceMessage('چاپ گزارش عدم حضور دیگران فقط برای ادمین و سوپر ادمین مجاز است.','error');return}
  if(!attendanceReportMeta){attendanceMessage('ابتدا گزارش را تهیه کنید.','error');return}
  var target=$('print_area');if(!target){attendanceMessage('بخش چاپ در صفحه یافت نشد.','error');return}
  var meta=attendanceReportMeta||{};
  target.innerHTML='<div dir="rtl" style="font-family:Tahoma,sans-serif;color:#111"><header style="text-align:center;border-bottom:2px solid #333;padding-bottom:10px;margin-bottom:16px"><h2>گزارش داشبورد عدم حضور کارکنان</h2><div>بازه گزارش: '+esc(meta.from||'')+' تا '+esc(meta.to||'')+'</div></header>'+($('att_report_summary')?$('att_report_summary').innerHTML:'')+($('att_report_results')?$('att_report_results').innerHTML:'')+'</div>';
  target.querySelectorAll('details').forEach(el=>el.open=true);
  document.body.classList.add('attendance-report-print');
  window.onafterprint=function(){document.body.classList.remove('attendance-report-print');target.innerHTML='';window.onafterprint=null};
  window.print();
}
function csvCell(value){var t=String(value==null?'':value);if(typeof value==='string'&&/^[\s]*[=+@-]/.test(t))t="'"+t;return '"'+t.replace(/"/g,'""')+'"'}
// خروجی CSV شامل خلاصه کلی، تفکیک روزهای کاری/غیرکاری هر فرد و یک ردیف برای هر تاریخ رویداد است.
function exportAttendanceCsv(){
  if(!isAttendanceReportAdmin()){attendanceMessage('دریافت گزارش عدم حضور دیگران فقط برای ادمین و سوپر ادمین مجاز است.','error');return}
  if(!attendanceReportMeta){attendanceMessage('ابتدا گزارش را تهیه کنید.','error');return}
  var meta=attendanceReportMeta||{},totals=meta.totals||{};
  // شماره پرسنلی معیار اصلی مرتب‌سازی است؛ تاریخ شروع معیار دوم برای رویدادهای هر فرد است.
  var orderedPeople=attendanceReportRows.slice().sort((a,b)=>{
    var av=String(a.person.personnelId||a.person.id||''),bv=String(b.person.personnelId||b.person.id||'');
    var an=Number(av),bn=Number(bv);
    if(Number.isFinite(an)&&Number.isFinite(bn)&&an!==bn)return an-bn;
    return av.localeCompare(bv,'en',{numeric:true});
  });
  var lines=[['گزارش عدم حضور','بازه',(meta.from||'')+' تا '+(meta.to||'')].map(csvCell).join(',')];
  lines.push(['خلاصه کلی','تعداد افراد','مجموع روزهای رویداد','روزهای کاری رویدادها','روزهای غیرکاری رویدادها','مرخصی روزانه (روز تقویمی)','مرخصی ساعتی (ساعت)','ماموریت داخل استان (روز تقویمی)','ماموریت خارج استان (روز تقویمی)','آموزش (روز تقویمی)','سایر (روز تقویمی)','تعداد رویداد'].map(csvCell).join(','));
  lines.push(['کل',meta.peopleCount||0,totals.totalEventDays||0,totals.workingEventDays||0,totals.nonWorkingEventDays||0,totals.leaveDaily||0,Number(totals.leaveHourly||0).toFixed(2),totals.missionIn||0,totals.missionOut||0,totals.training||0,totals.other||0,totals.eventCount||0].map(csvCell).join(','));
  lines.push('');
  // خلاصه افراد شامل شماره پرسنلی، نام و نام خانوادگی و تفکیک کامل انواع رویداد است.
  lines.push(['شماره پرسنلی','نام','نام خانوادگی','مرخصی روزانه (روز تقویمی)','مرخصی ساعتی (ساعت)','مأموریت داخل استان','مأموریت خارج استان','دوره آموزشی','سایر','روز کاری رویدادها','روز غیرکاری رویدادها','مجموع روز رویداد','تعداد رویداد'].map(csvCell).join(','));
  orderedPeople.forEach(o=>lines.push([o.person.personnelId||o.person.id,o.person.firstName||'',o.person.lastName||'',o.leave_daily,o.leave_hourly.toFixed(2),o.mission_in,o.mission_out,o.training,o.other,o.workingEventDays,o.nonWorkingEventDays,o.totalEventDays,(o.events||[]).length].map(csvCell).join(',')));
  lines.push('');
  // جزئیات روزانه نیز با شماره پرسنلی و سپس تاریخ شروع رویداد مرتب می‌شود.
  lines.push(['شماره پرسنلی','نوع رویداد','تاریخ','نوع روز','ساعت/بازه','مدت','شرح'].map(csvCell).join(','));
  orderedPeople.forEach(o=>{
    var orderedEvents=(o.events||[]).slice().sort((a,b)=>jalaliToTimestamp(a.start_date)-jalaliToTimestamp(b.start_date)||jalaliToTimestamp(a.end_date)-jalaliToTimestamp(b.end_date));
    orderedEvents.forEach(e=>{
      var from=(attendanceReportMeta||{}).from||val('att_report_from'),to=(attendanceReportMeta||{}).to||val('att_report_to');
      expandAttendanceEventDays(e,from,to).forEach(d=>{
        var duration=e.event_type==='leave_hourly'?hoursBetween(e.start_time,e.end_time).toFixed(2)+' ساعت':'۱ روز تقویمی';
        lines.push([o.person.personnelId||o.person.id,ATT_TYPES[e.event_type]||e.event_type,d.date,d.dayLabel,d.timeLabel,duration,e.description||''].map(csvCell).join(','));
      });
    });
  });
  var blob=new Blob(['\ufeff'+lines.join('\r\n')],{type:'text/csv;charset=utf-8'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='attendance-dashboard-'+getTodayJalali().replaceAll('/','-')+'.csv';document.body.appendChild(a);a.click();a.remove();URL.revokeObjectURL(url);
}



function message(id,text,error=true){const e=$(id);e.textContent=text;e.className='alert '+(error?'alert-error':'alert-success');e.style.display='block'}
function showLogin(text=''){session=null;$('attendance_module').classList.add('hidden');$('password_modal').classList.add('hidden');$('login_modal').style.display='flex';if(text)message('login_alert_box',text)}
async function logout(){session=null;historySeq++;staffSeq++;dashboardSeq++;$('attendance_module').classList.add('hidden');try{await dbClient.auth.signOut({scope:'local'})}catch{}location.reload()}
async function start(){const {data,error}=await dbClient.auth.getUser();if(error||!data.user){showLogin();return}const r=await dbClient.from('persons').select('id,firstname,lastname,username,role,must_change_password,attendance_enabled,active').eq('user_id',data.user.id).single();if(r.error||!r.data){await dbClient.auth.signOut({scope:'local'});showLogin('پروفایل معتبر یافت نشد.');return}const p=r.data;session={personId:p.id,username:p.username,role:p.role,name:p.firstname+' '+p.lastname};if(!p.active||(!p.attendance_enabled&&p.role!=='superadmin')){await dbClient.auth.signOut({scope:'local'});showLogin('دسترسی ثبت عدم حضور برای این حساب فعال نیست.');return}if(p.must_change_password){$('login_modal').style.display='none';openPassword(true);return}if(!(await pullTable(KEYS.persons))||!(await pullTable(KEYS.holidays))){showLogin('دریافت اطلاعات پایه ناموفق بود؛ دوباره وارد شوید.');return}await checkManagerReportAccess();$('login_modal').style.display='none';$('password_modal').classList.add('hidden');$('attendance_module').classList.remove('hidden');$('attendance_user_name').textContent=session.name;$('att_users_tab').classList.toggle('hidden',session.role!=='superadmin');$('att_report_tab').classList.toggle('hidden',!isAttendanceReportAdmin());$('att_staff_tab').classList.toggle('hidden',!canViewStaffAttendance());$('att_manager_notice').classList.toggle('hidden',!(session.role==='manager'&&!managerReportEnabled));resetAttendanceForm();let t=getTodayJalali();['att_staff_from','att_report_from'].forEach(id=>$(id).value=t.slice(0,8)+'01');['att_staff_to','att_report_to'].forEach(id=>$(id).value=t);setAttendanceTab('form')}
function openPassword(f){forced=f;$('password_title').textContent=f?'تغییر رمز اولیه (اجباری)':'تغییر رمز عبور';$('password_cancel').textContent=f?'خروج':'انصراف';$('new_pass').value='';$('confirm_pass').value='';$('password_error').style.display='none';$('password_modal').classList.remove('hidden')}
async function init(){document.querySelectorAll('.app-version-display').forEach(e=>e.textContent='Ver-'+APP_VERSION);document.documentElement.dataset.theme=localStorage.getItem('cgo_theme')||'light';document.addEventListener('click',closePopups);initDatepickers();bindEvents();let c=window.CGO_CONFIG;if(!c||!/^https:\/\/[a-z0-9]+\.supabase\.co$/.test(c.url)||!c.key||c.key.includes('REPLACE')){message('login_alert_box','ابتدا config.js پروژه جدید را تنظیم کنید.');$('btn_login').disabled=true;return}if(!window.supabase){message('login_alert_box','کتابخانه اتصال بارگذاری نشد.');$('btn_login').disabled=true;return}dbClient=window.supabase.createClient(c.url,c.key,{auth:{persistSession:false,autoRefreshToken:true,detectSessionInUrl:false,storageKey:'cgo-auth-v1'}});$('login_form').onsubmit=async e=>{e.preventDefault();$('btn_login').disabled=true;try{let r=await dbClient.auth.signInWithPassword({email:val('login_username').toLowerCase()+'@app.com',password:$('login_password').value});$('login_password').value='';if(r.error){message('login_alert_box','ورود ناموفق بود. نام کاربری، رمز و اتصال را بررسی کنید.');return}await start()}catch{message('login_alert_box','ارتباط با سرور ناموفق بود.')}finally{$('btn_login').disabled=false}};$('btn_attendance_logout').onclick=logout;$('btn_attendance_password').onclick=()=>openPassword(false);$('password_cancel').onclick=()=>forced?logout():$('password_modal').classList.add('hidden');$('password_form').onsubmit=async e=>{e.preventDefault();let p=$('new_pass').value;if(p.length<8||p.toLowerCase()===session?.username.toLowerCase()||p!==$('confirm_pass').value){message('password_error','رمز مستقل حداقل ۸ نویسه و تکرار یکسان لازم است.');return}$('password_submit').disabled=true;try{let r=await dbClient.functions.invoke('change-password',{body:{password:p}});if(r.error||!r.data?.ok)throw Error();$('new_pass').value='';$('confirm_pass').value='';await logout()}catch{message('password_error','تغییر رمز ناموفق بود. با مدیر سامانه تماس بگیرید.')}finally{$('password_submit').disabled=false}};$('btn_attendance_theme').onclick=()=>{let t=document.documentElement.dataset.theme==='dark'?'light':'dark';document.documentElement.dataset.theme=t;localStorage.setItem('cgo_theme',t)};dbClient.auth.onAuthStateChange((event)=>{if(event==='SIGNED_OUT'&&session)setTimeout(()=>location.reload(),0)});let last=Date.now();['click','keydown','touchstart'].forEach(e=>document.addEventListener(e,()=>last=Date.now(),{passive:true}));setInterval(()=>{if(session&&Date.now()-last>3600000)logout()},60000)}
let adminRows=[];
async function adminCall(body){const r=await dbClient.functions.invoke('manage-users',{body});if(r.error){let msg;try{msg=(await r.error.context.json()).error}catch{}throw Error(msg||'ارتباط با مدیریت کاربران ناموفق بود.')}if(!r.data?.ok)throw Error(r.data?.error||'عملیات ناموفق');return r.data;}
function renderUsers(){const q=val('ua_search').toLowerCase();const rows=adminRows.filter(p=>[p.firstname,p.lastname,p.username,p.personnelid].join(' ').toLowerCase().includes(q));$('ua_list').innerHTML='<table><thead><tr><th>نام</th><th>نام کاربری</th><th>شماره</th><th>نقش</th><th>وضعیت</th><th>عملیات</th></tr></thead><tbody>'+rows.map(p=>`<tr><td>${esc(p.firstname+' '+p.lastname)}</td><td>${esc(p.username)}</td><td>${esc(p.personnelid)}</td><td>${esc(p.role)}</td><td>${p.active?'فعال':'غیرفعال'}</td><td><button type="button" class="btn btn-secondary" data-user-id="${esc(p.id)}">ویرایش</button></td></tr>`).join('')+'</tbody></table>';}
async function loadUsers(){try{adminRows=(await adminCall({action:'list'})).rows;renderUsers()}catch(e){message('ua_message',e.message)}}
function clearUser(){ $('user_admin_form').reset();$('ua_id').value='';$('ua_username').readOnly=false;$('ua_password').disabled=false;$('ua_password').required=true;$('ua_reset_password_form').classList.add('hidden');$('ua_new_password').value='';}
function bindUserAdmin(){ $('toggle_login_password').onclick=()=>{const p=$('login_password');p.type=p.type==='password'?'text':'password';$('toggle_login_password').textContent=p.type==='password'?'نمایش رمز':'مخفی کردن رمز'};clearUser();$('ua_refresh').onclick=loadUsers;$('ua_search').oninput=renderUsers;$('ua_reset_form').onclick=clearUser;$('ua_list').onclick=e=>{const id=e.target.closest('[data-user-id]')?.dataset.userId;const p=adminRows.find(x=>x.id===id);if(!p)return;clearUser();for(const k of ['id','firstname','lastname','personnelid','username','role'])$('ua_'+k).value=p[k];$('ua_active').checked=p.active;$('ua_attendance').checked=p.attendance_enabled;$('ua_username').readOnly=true;$('ua_password').required=false;$('ua_password').disabled=true;$('ua_reset_password_form').classList.toggle('hidden',p.role==='superadmin');};$('user_admin_form').onsubmit=async e=>{e.preventDefault();const btn=e.submitter;btn.disabled=true;try{await adminCall({action:val('ua_id')?'edit':'create',id:val('ua_id'),firstname:val('ua_firstname'),lastname:val('ua_lastname'),personnelid:Number(val('ua_personnelid')),username:val('ua_username'),role:val('ua_role'),active:$('ua_active').checked,attendance_enabled:$('ua_attendance').checked,password:$('ua_password').value});clearUser();message('ua_message','کاربر ذخیره شد.',false);await loadUsers();await pullTable(KEYS.persons)}catch(e){message('ua_message',e.message)}finally{$('ua_password').value='';btn.disabled=false}};$('ua_reset_password_form').onsubmit=async e=>{e.preventDefault();if(!confirm('رمز کاربر انتخاب‌شده بازنشانی شود؟'))return;const btn=e.submitter;btn.disabled=true;try{await adminCall({action:'reset',id:val('ua_id'),password:$('ua_new_password').value});message('ua_message','رمز موقت تنظیم شد.',false);await loadUsers()}catch(e){message('ua_message',e.message)}finally{$('ua_new_password').value='';btn.disabled=false}};}

function bindEvents(){bindUserAdmin();const on=(id,event,fn)=>$(id)?.addEventListener(event,fn);
  on('att_type','change',showAttendanceTypeFields);
  on('att_start_date','change',()=>{if(val('att_type')==='leave_hourly')$('att_end_date').value=val('att_start_date')});
  on('btn_att_save','click',saveAttendanceEvent);
  on('btn_att_reset','click',resetAttendanceForm);
  on('btn_att_refresh','click',refreshMyAttendance);
  on('btn_att_my_clear','click',()=>{$('att_my_from').value='';$('att_my_to').value='';refreshMyAttendance()});
  on('btn_att_my_print','click',()=>printAttendanceList(false));
  on('btn_att_staff_refresh','click',refreshStaffAttendance);
  on('btn_att_staff_print','click',()=>printAttendanceList(true));
  ['att_my_from','att_my_to'].forEach(id=>on(id,'change',()=>invalidateAttendanceFilter('my')));
  ['att_staff_from','att_staff_to'].forEach(id=>on(id,'change',()=>invalidateAttendanceFilter('staff')));
  ['att_report_from','att_report_to','att_report_person'].forEach(id=>on(id,'change',()=>{dashboardSeq++;attendanceReportMeta=null;attendanceReportRows=[];$('att_report_results').textContent='برای اعمال فیلتر، داشبورد را به‌روزرسانی کنید.';$('att_report_summary').innerHTML=''}));
  on('att_my_events','click',e=>{var ed=e.target.closest('[data-att-edit]'),del=e.target.closest('[data-att-delete]');if(ed)editAttendanceEvent(ed.dataset.attEdit);if(del)deleteAttendanceEvent(del.dataset.attDelete)});
  document.querySelectorAll('[data-att-tab]').forEach(b=>b.addEventListener('click',()=>setAttendanceTab(b.dataset.attTab)));
  on('btn_att_report','click',generateAttendanceReport);
  on('btn_att_report_csv','click',exportAttendanceCsv);
  on('btn_att_report_print','click',printAttendanceReport);

}
document.addEventListener('DOMContentLoaded',init);
if('serviceWorker' in navigator && location.protocol==='https:') navigator.serviceWorker.register('./sw.js',{scope:'./'}).catch(()=>{});

})();
