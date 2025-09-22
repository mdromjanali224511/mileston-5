document.getElementById('firstbtn').addEventListener('click',function(){
  // id canect
const pach=cnverterInner('pach')
const teyis=cnverterInner('teyis')
const firstbtn=document.getElementById('firstbtn')
// sumition
let sum=1;
let sum2=1
// date
const date= new Date()
const datee=date.toDateString('en-US')
// first condition
if(pach===5){
 sum=pach-sum;
  document.getElementById('pach').innerText=sum
  sum2=teyis+sum2
  document.getElementById('teyis').innerText=sum2;
  // second condition
  if(pach===5){
firstbtn.disabled=true;

const deletHistory=document.getElementById('deletHistory')
const fixbtnEssue=document.getElementById('fixbtnEssue').innerText;
const div=document.createElement('div')
div.innerHTML=`
dear costumer Your AddMoney is done from <div>${fixbtnEssue} ${datee}

`
div.classList.add('color')
deletHistory.appendChild(div)
alert('I do not saw clearly so i am not Writting text')
  }
}
else{
  alert()
}
})
// first button end
// second button start
document.getElementById('secondbtn').addEventListener('click',function(){
  const pach=cnverterInner('pach')
  const teyis=cnverterInner('teyis')
  let sum=1
  let sum2=1

  const date=new Date()
  const datee=date.toLocaleDateString('en-GB')
if(pach===4){
  // sumition
  sum=pach-sum
  document.getElementById('pach').innerText=sum;
  sum2=teyis+sum2
  document.getElementById('teyis').innerText=sum2;
if(pach===4){
 const mainconter= document.getElementById('deletHistory')
 const div=document.createElement('div')
const fixlble=document.getElementById('secondfixble').innerText;

div.classList.add('color')

 div.innerHTML=`
  Today you mission is successfully 
  <div>${fixlble}</div>
 ${datee}
 `
 alert('Now Iam complete the second button in my new project okay')
 mainconter.appendChild(div)
 secondbtn.disabled=true
}

}
})
// thirdbtn
document.getElementById('thirdbtn').addEventListener('click',function(){
  const pach=cnverterInner('pach')
  const teyis=cnverterInner('teyis')
  let sum=1
  let sum2=1

  const date=new Date()
  const datee=date.toLocaleDateString('en-GB')
if(pach===3){
  // sumition
  sum=pach-sum
  document.getElementById('pach').innerText=sum;
  sum2=teyis+sum2
  document.getElementById('teyis').innerText=sum2;
if(pach===3){
 const mainconter= document.getElementById('deletHistory')
 const div=document.createElement('div')
const fixlble=document.getElementById('secondfixble').innerText;

div.classList.add('color')

 div.innerHTML=`
  and some pacese ago you get some gift for us 
  <div>${fixlble}</div>
 ${datee}
 `
 alert('Now Iam complete the second button in my new project okay')
 mainconter.appendChild(div)
 thirdbtn.disabled=true
}

}
})
// forth btn
document.getElementById('forth').addEventListener('click',function(){
  const pach=cnverterInner('pach')
  const teyis=cnverterInner('teyis')
  let sum=1
  let sum2=1

  const date=new Date()
  const datee=date.toLocaleDateString('en-GB')
if(pach===2){
  // sumition
  sum=pach-sum
  document.getElementById('pach').innerText=sum;
  sum2=teyis+sum2
  document.getElementById('teyis').innerText=sum2;
if(pach===2){
 const mainconter= document.getElementById('deletHistory')
 const div=document.createElement('div')
const fixlble=document.getElementById('secondfixble').innerText;

div.classList.add('color')

 div.innerHTML=`
 wow! just awesome your level!! 
  <div>${fixlble}</div>
 ${datee}
 `
 alert('Now Iam complete the second button in my new project okay')
 mainconter.appendChild(div)
 forth.disabled=true
}

}
})

// fifthbtn
document.getElementById('fifthbtn').addEventListener('click',function(){
  const pach=cnverterInner('pach')
  const teyis=cnverterInner('teyis')
  let sum=1
  let sum2=1

  const date=new Date()
  const datee=date.toLocaleDateString('en-GB')
if(pach===1){
  // sumition
  sum=pach-sum
  document.getElementById('pach').innerText=sum;
  sum2=teyis+sum2
  document.getElementById('teyis').innerText=sum2;
if(pach===1){
 const mainconter= document.getElementById('deletHistory')
 const div=document.createElement('div')
const fixlble=document.getElementById('secondfixble').innerText;

div.classList.add('color')

 div.innerHTML=`
 Okay now you stay in final level but or just onle level!!! 
  <div>${fixlble}</div>
 ${datee}
 `
 alert('Now Iam complete the second button in my new project okay')
 mainconter.appendChild(div)
 fifthbtn.disabled=true
}
}
})
// sixth btn
document.getElementById('sixthbtn').addEventListener('click',function(){
  const pach=cnverterInner('pach')
  const teyis=cnverterInner('teyis')
  let sum=1
  let sum2=1

  const date=new Date()
  const datee=date.toLocaleDateString('en-GB')
if(pach===0){
  // sumition
  sum=pach-sum
  document.getElementById('pach').innerText=sum;
  sum2=teyis+sum2
  document.getElementById('teyis').innerText=sum2;
if(pach===0){
 const mainconter= document.getElementById('deletHistory')
 const div=document.createElement('div')
const fixlble=document.getElementById('secondfixble').innerText;

div.classList.add('color')
alert('Now Iam complete the second button in my new project okay')
 div.innerHTML=`
 okay you get some money in our referance 
  <div>${fixlble}</div>
 ${datee}
 `
 alert('now you get some money for our website')
 mainconter.appendChild(div)
sixthbtn.disabled=true
}
}
})
