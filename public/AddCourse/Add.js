async function AddProduct(jsondata)
{
  let Murl="http://localhost:5000/api/Courses";

  // fetch(Murl,{
  //   method:"POST",
  //   body:jsondata
  // })
  // .then(resp =>{
  //   if(resp.ok)
  //   {
  //       resp.json().then(data =>{
  //       document.querySelector('#all').innerHTML=`Done ${data}`;
  //     });
  //   }
  //   else
  //   {
      
  //       resp.json().then(data =>{
  //       document.querySelector('#all').innerHTML=`Error: ${data.title}`;
  //     });
  //   }
  // })
  // .catch(er=>{
  //   console.error('Call Api Error' ,er)
  // });

  fetch(Murl,{
    method:"POST",
    headers: {
      'Content-Type': 'application/json'
    },
    body:jsondata
  }).then(resp =>{
    if(resp.ok){
      resp.json().then(data =>{
        document.querySelector('#pcourse').innerHTML=`The course has been added  `;
      });
    }
    else{
      resp.json().then(data =>{
      document.querySelector('#pcourse').innerHTML=`Error: ${data.title}`;
    })
    }
  }).catch(er=>{
      console.error('Call Api Error' ,er)
    });
    


}


window.onload=()=>
{
  document.querySelector('#submit').addEventListener('click',  function(event){
    event.preventDefault()
    let title=document.querySelector('#title')
    let credit=document.querySelector('#credit');
    let userid=document.querySelector('#userid');
    let createdone=document.querySelector('#createdone');

    let jsondata={
      "title": title.value,
      "userid": userid.value,
      "credit": credit.value,
      "createdon": createdone.value
    }
    jsondata=JSON.stringify(jsondata)
     AddProduct(jsondata);
     cleardata();


  })
  



      
    
}   


function cleardata()
{
  title.value='';
  credit.value='';
  userid.value='';
  createdone.value=''
}

