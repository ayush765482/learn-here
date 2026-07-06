let display = document.getElementById('display')
let expression = ''

function updateDisplay(){
  display.textContent = expression === '' ? '0' : expression
}

function appendValue(v){
  if(v === '.' && /\.[0-9]*$/.test(expression)) return
  expression += v
  updateDisplay()
}

function applyOperator(op){
  if(expression === ''){ if(op === '-') { expression = '-'; updateDisplay(); } return }
  if(/[+\-*/]$/.test(expression)){
    expression = expression.slice(0,-1) + op
  } else {
    expression += op
  }
  updateDisplay()
}

function clearAll(){ expression = ''; updateDisplay() }

function backspace(){ expression = expression.slice(0,-1); updateDisplay() }

function applyPercent(){
  let m = expression.match(/(\d+\.?\d*)$/)
  if(!m) return
  let num = parseFloat(m[1])
  let replaced = (num/100).toString()
  expression = expression.slice(0, -m[1].length) + replaced
  updateDisplay()
}

function evaluateExpression(){
  if(expression === '') return
  if(/[+\-*/]$/.test(expression)) expression = expression.slice(0,-1)
  if(!/^[0-9+\-*/().\s]+$/.test(expression)) { display.textContent = 'Error'; expression=''; return }
  try{
    let result = Function('return (' + expression + ')')()
    expression = String(result)
    updateDisplay()
  }catch(e){ display.textContent = 'Error'; expression=''}
}

document.querySelectorAll('.btn').forEach(b=>{
  b.addEventListener('click',()=>{
    let v = b.dataset.value
    let action = b.dataset.action
    if(action === 'clear') clearAll()
    else if(action === 'back') backspace()
    else if(action === 'percent') applyPercent()
    else if(action === 'equals') evaluateExpression()
    else if(b.classList.contains('number')) appendValue(v)
    else if(b.classList.contains('operator')) applyOperator(v)
  })
})

window.addEventListener('keydown',e=>{
  if(e.key >= '0' && e.key <= '9') appendValue(e.key)
  else if(e.key === '.') appendValue('.')
  else if(e.key === 'Enter' || e.key === '='){ e.preventDefault(); evaluateExpression() }
  else if(e.key === 'Backspace') backspace()
  else if(e.key === 'Escape') clearAll()
  else if(['+','-','*','/'].includes(e.key)) applyOperator(e.key)
  else if(e.key === '%') applyPercent()
})

updateDisplay()
