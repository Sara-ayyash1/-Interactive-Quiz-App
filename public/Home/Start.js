let Curl="http://localhost:5000/api/Courses";
let Courses=document.querySelector('#Courses');
let number=document.querySelector('#number');
let main=document.querySelector('.main');
let form =document.querySelector('#frmtheam');
let Rules=document.querySelector('.Rules');
let btn=document.querySelector('.quit');
async function GetCourses()
{
    try
    {
    let response=await fetch(Curl);
    if(response.ok)
    {
        let lst=await response.json();
        return lst;
    }
    }catch(er)
    {
        console.log(er);
        return null
    }
}
GetCourses().then(data=>{
    data.forEach(element => {
        let option=document.createElement('option')
        option.value=element.id;
        option.innerHTML=element.title;
    
        Courses.appendChild(option);
       });
 
})
let div=` <div class="info_box bg-white w-[620px] h-[470px]  p-6 mt-8 ">
<div class="info-title text-2xl  font-bold text-red-600 py-5 border-b-2 border-solid border-y-cyan-600"><span>Some Rules of this Quiz</span></div>
<div class="info-list">
    <div class="info py-3 text-lg font-medium">1. You will have only <span class="font-semibold text-red-600">20 seconds</span> per each question.</div>
    <div class="info py-3 text-lg font-medium">2. You can't exit from the Quiz while you're playing.</div>
    <div class="info py-3 text-lg font-medium border-b-2 border-solid border-y-cyan-600">3.  If the<span class="font-semibold text-red-600"> 20 minutes</span> have expired and you have not answered the question, the answer will be considered<span class="font-semibold text-red-600"> incorrect<br></span> and you will be automatically moved to the next question</div>
    <div class="info py-3 text-lg font-medium text-center text-cyan-700"> Make sure you study well before starting the Quiz <br><div>Good Luck!👍😄</div></div>
    
</div>
<div class="buttons flex justify-center items-center">
    <button type="button" onclick=toQuiz() class="quit text-white  bg-cyan-500 hover:bg-cyan-400 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium  rounded-lg text-lg  px-11 py-3 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">Start</button>
</div>
</div>`
//================================================================================
form.addEventListener('submit',(event)=>{
    event.preventDefault();
    // document.body.textContent
     localStorage.clear();
     let theamData=
     {
      CourseID:document.forms[0].elements.Courses.value,
      NumberOfQ:document.forms[0].elements.number.value>0?document.forms[0].elements.number.value:0,
      
     }
     //From Java script Object to Json String
     localStorage.setItem('theamData',JSON.stringify(theamData));
     main.innerHTML="";
     form.innerHTML="";
     Rules.innerHTML=div

    })
//================================================================================
//================================================================================
function toQuiz()
{
    window.location="./index.html";}