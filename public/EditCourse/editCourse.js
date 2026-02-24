let url = new URL(window.location);
let id;
if(url.searchParams.has('Cid'))
{
  id=url.searchParams.get('Cid');
  url = `http://localhost:5000/api/Courses/${url.searchParams.get('Cid')}`;
}

let form = document.querySelector('#FormC').elements;

async function getCourse()
{
   fetch(url)
  .then((response) => {
    response.json().then((data) => 
    {     
     form.title.value=data.title;
     form.credit.value=data.credit;
     form.userid.value=data.userid;
     form.createdone.value=data.createdon;
   });
  })
  .catch((error) => {
    console.error(error);
    return null;
  });
}

getCourse();

//-------------------------------------------------------------------
//Edit the course
async function  UpdateCourse(Data)
{
    try
    {   
     let response = await fetch(url,{
      method:"PUT",
      headers:{"Content-Type": 'application/json'},
      body:JSON.stringify(Data),
      redirect:'follow'
    })

     if(response.ok)
     {
        document.querySelector('#alert').innerHTML=`The Course has been Edited.`;
     }

     else {document.querySelector('#alert').innerHTML=`Server error while processing request`; }

    }catch(er)
    {
      console.error('Call Api Error' ,er)
     return null;
    }
}



document.querySelector('#FormC').addEventListener('submit' , function(event)
{
    let jsondata={
        "id": parseInt(id),
        "title": form.title.value,
        "userid": form.userid.value,
        "credit": form.credit.value,
        "createdon":form.createdone.value
      }

    UpdateCourse(jsondata);
    event.preventDefault();
})