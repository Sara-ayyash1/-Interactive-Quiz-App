
  let url="http://localhost:5000/api/Users"
    let email=document.getElementById('username')
    email.addEventListener('blur',validitn)
    var inputemail=email.value;
    function validitn(event){
      let patt=/\w[A_za_Z]*\w[@]\w*\.\w{1,3}/
      let ruselt=patt.test(inputemail)
   if(!ruselt){
    event.target.nextElementSibling.innerHTML="Email structure does not apply"
event.target.nextElementSibling.className='warning'
   }
   else{
    user.nextElementSibling.innerHTML=' '
   }
    }
    let pow=document.getElementById('password')
    let pass=pow.value

    pow.addEventListener('blur',pawvlidtion)
    function pawvlidtion(event){
    
      let ptt=/\d{1,7}\w{1}/
      let test=ptt.test(pass)
   if(!test){
    event.target.nextElementSibling.innerHTML="It must contain numbers and one letter"
event.target.nextElementSibling.className='warning'
   }
   else{
    pow.nextElementSibling.innerHTML=' '
   }
    }
 
async function getlistuser(e){
 
let rec=await fetch(url);
console.log(rec)
let data=await rec.json();
console.log(data)
data.forEach(d => {
if(d.Password==pass && d.email==inputemail){
console.log("sucful")
}
else{
console.log(inputemail)

  console.log("none")
}
});
e.target.preventdefult
}
let sub=document.querySelector('#sub')
sub.addEventListener('click',getlistuser)





