let url = new URL(window.location);
let id;
if(url.searchParams.has('Qid'))
{
  id=url.searchParams.get('Qid');
  url = `http://localhost:5000/api/Questions/${url.searchParams.get('Qid')}`;
}

let frm =document.forms[0].elements;
let mark =document.querySelector('#num');
//------------------------------------------------------------------
//Show Data of the Question by id
async function RenderQuestion()
{
   fetch(url).then((response) => {response.json().then((data) => 
    {     
     frm.chapter.value=data.chapter;
     frm.title.value=data.title;
     frm.text.value=data.text;
     frm.rightAnswer.value=data.right;
     mark.innerHTML=data.marks;
     frm.courseID.value=data.courseid;


  //render the option according to the number of options for each question
 let cont= document.querySelector('#options');
 cont.innerHTML=``;
  let div = `<div  class="w-full">`;
  for(let i =0 ; i<data.options.length ; i++)
  {
    div+=`<input type="text" required name="options[]" id="options" class="options w-full bg-gray-200 border-gray-200 border-[1px] focus:border-b-[1px] border-gray-400 py-3 px-4 focus:outline-none focus:bg-white focus:border-gray-500 my-2 rounded" size="50">`
  }
  div+=`</div>`;

  cont.innerHTML=div;
  for(let i =0 ; i<data.options.length ; i++)
  {
    frm.options[i].value=data.options[i].option;
  }
  
});
  })
  .catch((error) => {
    // handle the error
    console.error(error);
    return null;
  });
}

RenderQuestion();

//-------------------------------------------------------------------
//Update the Question
async function  UpdateQUES(JData)
{
    try
    {   
     let response = await fetch(url,{
      method:"PUT",
      headers:{"Content-Type": 'application/json'},
      body:JSON.stringify(JData),
      redirect:'follow'
    })

     if(response.ok)
     {
        document.querySelector('#txtMessage').innerHTML=`The Question has been Edited.`;
     }

     else {document.querySelector('#txtMessage').innerHTML=`<p class="warning">Server error while processing request , Check the entered data.</p>`; }

    }catch(er)
    {
      console.error('Call Api Error' ,er)
     return null;
    }
}



document.querySelector('#frmQ').addEventListener('submit' , (event)=>
{
  event.preventDefault();
  
  let options= frm.options;
  let jsonData={
    "id": parseInt(id),
    "type": "multi",
    "chapter": frm.chapter.value,
    "title": frm.title.value,
    "text": frm.text.value,
    "img": "",
    "right": frm.rightAnswer.value,
    "marks": mark.innerHTML,
    "courseid": frm.courseID.value,
    "options": Array.from(options).map((option) => option.value) 
  }
  
  UpdateQUES(jsonData);

})


//-------------------------------------------------------------------
// for Edit mark
  let plus=document.querySelector("#plus"),
      num=document.querySelector("#num"),
      minus=document.querySelector("#minus");
      
      let a=1;
      plus.addEventListener("click",()=>{
          a++;
          if(a<10){a='0'+a}
          num.innerHTML=a
      })
      minus.addEventListener("click",()=>{
          if(a>1){
          a--;
          if(a<10){a='0'+a}
          num.innerHTML=a
          }
      })

 //-------------------------------------------------------------------- 
 //for add and remove option input:
  let options=document.getElementById('options'),
      add=document.getElementById('add_more_fields'),
      remove=document.getElementById('remove_fields')
  
      add.addEventListener('click',(event)=>{
        event.preventDefault();
          let newInput=document.createElement('input')
          newInput.type='text'
          newInput.setAttribute('type', 'text');
          newInput.setAttribute('required', '');
          newInput.setAttribute('id', 'options');
          newInput.setAttribute('name', 'options[]');
          newInput.setAttribute('class', 'options w-full bg-gray-200 border-gray-200 border-[1px] focus:border-b-[1px] border-gray-400 py-3 px-4 focus:outline-none focus:bg-white focus:border-gray-500 my-2 rounded');
          newInput.setAttribute('size', '50');
          newInput.setAttribute('placeholder', 'Anthor option');
          options.appendChild(newInput)
      })
  
      remove.addEventListener('click',(event)=>{
        event.preventDefault();
          let input_tags=options.getElementsByTagName('input')
          if(input_tags.length>2){
              options.removeChild(input_tags[(input_tags.length)-1])
          }
      })