//the Varuables that we will use it in the page
let CountSec=document.querySelector(".InformationQ .count");
let AddProccess=document.querySelector('.AddProccess');
let QuestionQ=document.querySelector('.QuestionQ');
let OptionQ=document.querySelector('.OptionQ');
let btn=document.querySelector('.btn');
let resultsContainer=document.querySelector('.results')
let countdownSpan=document.querySelector('.countdown');
let InformationQ=document.querySelector(".InformationQ")
let NameCourse=document.querySelector('.NameCourse');
let Proc=document.querySelector('.Proc');
let progress=document.querySelector('.progress');
let MainSection=document.querySelector('.MainSection');
let nav=document.querySelector('.nav');
//=============================================================================================
//the basic varuables in the page
let cureentIndex=0
let rigthanswer=0;
let countdownInterval;
let questionsCount;
let CourseId=0;
let NumberOfQ=0;
let CountSpan=0;
let CourseName="";
let len=1

//=============================================================================================
//to get the number of qustion and the id of the course
if(localStorage.theamData)
{
  let theamData=JSON.parse(localStorage.getItem('theamData'))
 CourseId=theamData.CourseID;
 NumberOfQ=parseInt(theamData.NumberOfQ);
}
//=============================================================================================
//get the data as promise to gain the [name of the course]
let Curl="http://localhost:5000/api/Courses";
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
//print the name of the course
GetCourses().then(data=>{
    data.forEach(element => {
      if(element.id==CourseId)
      {
        CourseName=element.title;
      }
       });
 
})
//=============================================================================================
//fetch the Questions and their answer from the Url By fetch
let Qurl=`http://localhost:5000/api/Questions_Random/${CourseId}/${NumberOfQ}`;
async function GetQuestion()
{
    try
    {
    let response=await fetch(Qurl);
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
//=============================================================================================
//Convert the promise to array and make a procceing in it
GetQuestion().then(data=>{
console.log(data)  //their is Array of Specific Questions and their answer
questionsCount=NumberOfQ;   //to specify the number of the Question that the user defined it
console.log(questionsCount);
 //to show the number of Question in the page and the proccessing of the test
CountSec.innerHTML= `Question<span class="text-red-600">${++CountSpan}</span> from <span class="text-red-600">${questionsCount}</span>`; 
NameCourse.innerHTML=`the Name of the Subject: <span class="text-red-600">${CourseName}</span>`
//Add Question Data  [just one q on show then show [الباقي]]
NextQ(data[cureentIndex],questionsCount)
//to minimize the time
countdown(20,questionsCount)

//on click on the button we will do  the following things:
btn.onclick=()=>{
//Get Right Answer
let theRightAnswer=data[cureentIndex].right;
console.log(theRightAnswer);
checkAnswer(theRightAnswer);
cureentIndex++;
CountSec.innerHTML= `Question<span class="text-red-600">${++CountSpan}</span> from <span class="text-red-600">${questionsCount}</span>`; 
QuestionQ.innerHTML="";
OptionQ.innerHTML="";
//Add Question Data  [just one q on show then show albakee][we need th make architic dependent on the num of q]
NextQ(data[cureentIndex],questionsCount)
handlepro(questionsCount)
showResults(questionsCount)
clearInterval(countdownInterval)
countdown(20,questionsCount)
}
});
//=============================================================================================
//the 1 Fun  to show the number of Q that the user choose it and the proccessing of the test
let ProcCount=NumberOfQ;
function handlepro(count)
{
    ProcCount--;
// counter.innerHTML==0?counter.classList.add('zero'):counter.classList.remove('zero');
progress.style.width=`${(++len*100)/ count}%`;
// progress.style.width=`${((maxLenght-1)*100)/ 10}%`;
progress.style.width==`100%`?progress.classList.add('zeroProg'):progress.classList.remove('zeroProg');
    
}
//=============================================================================================
//the 2 Fun to print the Q one by ane
function NextQ(obj,count)
{
 if(cureentIndex<count)
 {
    //Create the Question
    let questionTitle=document.createElement("h2");
    questionTitle.className='m-0 font-lg';
    questionTitle.innerHTML=`${obj.title}<br>${obj.text}`
    QuestionQ.appendChild(questionTitle);
    // Create the Answers
    for (let i=0;i<obj.options.length;i++)
    {
        ///Create main answe div
        let maindiv=document.createElement("div");
        maindiv.classList='answer bg-white p-3';
        //Create Radio Input
        let radioInput=document.createElement("input");
      //Add tyoe + Name + Data-attribute
      radioInput.name='question';
      radioInput.type='radio';
      radioInput.id=`option_${[i]}`;
      radioInput.dataset.answer=`${obj.options[i].option}`
      //Create label
      let thelabel=document.createElement("label");
      //add for attribute
      thelabel.htmlFor=`option_${[i]}`;
      thelabel.className=`cursor-pointer text-xl ml-1 relative top-[-1px]`
      thelabel.style.color="#474747";

    //   //Create Label Text
      let theLabelText=document.createTextNode(obj.options[i].option)
      //add the text to the label
      thelabel.appendChild(theLabelText)
      //Add input +Label to main div
      maindiv.appendChild(radioInput)
      maindiv.appendChild(thelabel)

      //append all divs to answer area
      OptionQ.appendChild(maindiv)
    }
 }
}
//=============================================================================================
//the 3 Func to  save the correct answer
function checkAnswer(Ranswer)
{
    console.log(Ranswer);
    let answers=document.getElementsByName('question');
    let theChoosenAnswer;
    // answers.length=4
    for(let i=0;i<answers.length;i++)
    {
        console.log(answers.length);  //every  Question have different number of ansers
        if(answers[i].checked)
        {
            theChoosenAnswer=answers[i].dataset.answer
        }
    }
    // console.log(`the Right Answer is ${Ranswer}`);
    // console.log(`Choosen Answer is : ${theChoosenAnswer}`)
    if(Ranswer===theChoosenAnswer)
    {
        rigthanswer++;
        console.log("good answer")
    }
   
}
//=============================================================================================

//=============================================================================================
function showResults(count)
{
   let theResults;
    if(cureentIndex===count)
    {
        // console.log("question is end")
        QuestionQ.remove();
        OptionQ.remove();
        btn.remove();
        AddProccess.remove();
        InformationQ.remove();
        // if(rigthanswer>(count/2) && rigthanswer<count)
        // {
        //     theResults=`<span class="good">Good Dude!</span>,${rigthanswer} From ${count} is Good!`
        // }
        // else if(rigthanswer===count){
        //     theResults=`<span class="Excellent">Excellent Dude!</span>,all answer is true!!`
        // }
        // else{
        //     theResults=`<span class="Bad">Study Dude!</span>,${rigthanswer} From ${count} is Bad,Study more `
        // }
        // nav.innerHTML=NAV;
        MainSection.classList.add('w-[470px]')
        theResults=`
        
        <section style="margin-top: 0%;" class="flex justify-center items-center">
        <main class="flex justify-center items-center w-[200px]" style=" height: 220px; ">
            <div style="margin: 0 auto; text-align: center;" class="text-black text-3xl ">
                <h1 class="pb-2">Your Score!</h1>
                <p class="text-black text-3xl">${rigthanswer} From ${count}</p>
            </div>
        </main>
    </section>
       
        `
        resultsContainer.innerHTML=theResults;
    }
}
//=============================================================================================
function countdown(duration,count)
{
    //بس هيعملها في حاله انه في أسئله
    if(cureentIndex<count)
    {
        let minutes,seconds;
        countdownInterval=setInterval(function()
        {
            minutes=parseInt(duration/60);  //to get whole num
            seconds=parseInt(duration%60);
            minutes=minutes<10?`0${minutes}`:minutes
            seconds=seconds<10 ?`0${seconds}`:seconds
            countdownSpan.innerHTML=`${minutes}:${seconds}`
            if(--duration<0)
            {
                clearInterval(countdownInterval); //stop it
                btn.click();
                console.log("finished");
            }
        },1000)
    }
}
//=============================================================================================