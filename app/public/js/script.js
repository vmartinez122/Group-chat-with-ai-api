console.log('hola');
//Funciones usadas en
const MS_PER_DAY = 1000 * 60 * 60 * 24;
function daysBetween(a, b) {
return Math.round((b - a) / MS_PER_DAY);
}

function formatDate(d)
{
date = new Date(d)
var dd = date.getDate();
var mm = date.getMonth()+1;
var yyyy = date.getFullYear(); 
if(dd<10){dd='0'+dd} 
if(mm<10){mm='0'+mm};
return d = dd+'/'+mm+'/'+yyyy
}

function dayLabel(d) {
const diff = daysBetween(startOfDay(d), startOfDay(new Date()));
if (diff === 0) return 'Today';
if (diff === 1) return 'Yesterday';
return formatDate(d);
}

const startOfDay = d => new Date(d.getFullYear(), d.getMonth(), d.getDate());

const currDate = new Date();