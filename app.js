const panel = document.querySelector('main')
function show(html, actions) {
  panel.innerHTML = html
  for (const [label, run] of actions) {
    const button = document.createElement('button')
    button.textContent = label
    button.onclick = run
    panel.append(button)
  }
}

const events = [
 ['16 декабря 1991','Закон о государственной независимости'],
 ['2 марта 1992','Вступление в ООН'],
 ['4 июня 1992','Принятие флага и герба'],
 ['Январь 1993','Первая Конституция независимого Казахстана'],
 ['15 ноября 1993','Введение тенге'],
 ['Август 1995','Принятие новой Конституции на референдуме']
]
function round(n=0,errors=0,message='') {
  const choices=events.slice(n)
  const key='dala.timeline.best'
  let best
  try {
    best=localStorage.getItem(key)
    if(!choices.length && (best===null || errors<Number(best))) {
      best=String(errors)
      localStorage.setItem(key,best)
    }
  } catch {}
  const meter='<progress max="6" value="'+n+'"></progress><div>События '+n+' / 6 · Минимум ошибок за игру — '+(best??'…')+'</div>'
  for(let k=choices.length-1;k>0;k--){
    const j=Math.floor(Math.random()*(k+1))
    ;[choices[k],choices[j]]=[choices[j],choices[k]]
  }
  show(meter+events.slice(0,n).map(([date,title])=>'<p><b>'+date+'</b> · '+title+'</p>').join('')+
    '<p>Ошибок — '+errors+' · '+(choices.length?message:'Лента собрана!')+'</p>',
    choices.length?[...choices.map(e=>[e[1],()=>e===events[n]?round(n+1,errors,'Верно!'):round(n,errors+1,'Это было позже. Подсказка — '+e[0])]),['Подсказка по году',()=>round(n,errors,'Ищите событие '+events[n][0].slice(-4)+' года')]]:[['Ещё раз',()=>round()]])
}
round()
