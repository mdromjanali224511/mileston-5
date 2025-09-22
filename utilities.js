// second window
document.getElementById('secondwindwo').addEventListener('click',function(){
  window.location='second.html'
})

// carent date
const carentdate=document.getElementById('carentdate')
const date=new Date()
const datee=date.toDateString('en-GB')
carentdate.innerText=datee;

// object to number
function cnverterInner(id){
  const converter=document.getElementById(id).innerText;
  const converterInner=parseFloat(converter)
  return converterInner;
}
// remve button
document.getElementById('removebutnn').addEventListener('click',function(){
const remove= document.getElementById('deletHistory')
remove.remove('deletHistory')
})

// theme color
document.getElementById('themes').addEventListener('click',function(){
  const colors=['red','black','white']
  const color=colors[Math.floor(Math.random()*colors.length)]
  document.body.style.background=color;
  
})

