//we need to get all the Questions 
let qurl='http://localhost:5000/api/Questions';
// we get all the question.
async function GetQuestions()
{
    try
    {
        let resp=await fetch(qurl);
        if (resp.ok)
        {
            let data = await resp.json();
            return data;
        }
        else
        {
            throw new Error(er);
        }
    }
    catch (er)
    {
        console.error("error:"+er);
    }
}
let lstQ=GetQuestions();
console.log(lstQ);
//then we need to render the question in the table
function Standard(data)
{
    let table=document.querySelector('#ptable');
    table.innerHTML=``;
   data.forEach(
    e=>{
      {
        let row=document.createElement('tr');
        row.className=`bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600`;
        row.innerHTML=`  <th  class="  font-medium   text-gray-900  dark:text-white">
        <div class="flex justify-around  items-center">
            <a href="#" class="bg-red-800 p-3 rounded-full fill-white text-center "
             data-id=${e.id} onclick='DeleteQuestion(this)'>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" class="w-4 "><path d="M135.2 17.7L128 32H32C14.3 32 0 46.3 0 64S14.3 96 32 96H416c17.7 0 32-14.3 32-32s-14.3-32-32-32H320l-7.2-14.3C307.4 6.8 296.3 0 284.2 0H163.8c-12.1 0-23.2 6.8-28.6 17.7zM416 128H32L53.2 467c1.6 25.3 22.6 45 47.9 45H346.9c25.3 0 46.3-19.7 47.9-45L416 128z"/></svg>
            </a>

            <a href="../Sara/EditQuestion.html?Qid=${e.id}" class="bg-red-800 p-3 rounded-full text-center ">
                <svg xmlns="http://www.w3.org/2000/svg" class="fill-white w-4" viewBox="0 0 512 512"><path d="M362.7 19.3L314.3 67.7 444.3 197.7l48.4-48.4c25-25 25-65.5 0-90.5L453.3 19.3c-25-25-65.5-25-90.5 0zm-71 71L58.6 323.5c-10.4 10.4-18 23.3-22.2 37.4L1 481.2C-1.5 489.7 .8 498.8 7 505s15.3 8.5 23.7 6.1l120.3-35.4c14.1-4.2 27-11.8 37.4-22.2L421.7 220.3 291.7 90.3z"/></svg>                        </a>
        </div>
    </th>
    <th scope="row" class=" px-6 py-4 font-medium whitespace-nowrap  text-gray-900  dark:text-white">
        ${e.text}
    </th>
    <td class="px-6 py-4  text-gray-900 font-medium dark:text-white">
    ${e.type}
    </td>
    <td class="px-6 py-4  text-gray-900 font-medium dark:text-white">
    ${e.title}
    </td>
    <td class="px-6 py-4  text-gray-900 font-medium dark:text-white">
    ${e.chapter}
    </td>
    <td class=" py-4 px-7 text-leftv font-medium  text-gray-900  dark:text-white">
    ${e.id}
    </td>
    `
        table.appendChild(row);}
    }
   )
   document.querySelector('#countResult').innerHTML=`Result : ${data.length} Qusetions`;
   
}
lstQ.then(data=>Standard(data));
//============================delete Question
function DeleteQuestion(tag)
{
    let url=`http://localhost:5000/api/Questions/${tag.dataset.id}`;
    Swal.fire({
        title: 'Are you sure?',
        text: "You won't be able to revert this!",
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#3085d6',
        cancelButtonColor: '#d33',
        confirmButtonText: 'Yes, delete it!'
      }).then((result) => {
        if (result.isConfirmed) {
          fetch(url, {
            method: 'DELETE'
          }).then(resp=>{
    
            if(resp.ok)
            {
              console.info("delete success");
              tag.parentElement.parentElement.parentElement.remove();
    
              Swal.fire(
            'Deleted!',
            'Your file has been deleted.',
            'success'
          )
            }
            else
            {
              resp.json().then(d=>{
                console.info("delete failed",d );
              })
            }
          });              
        }
      })   

}
//========================== search
let btnS=document.querySelector('#btnS');
let searchb=document.querySelector('#simple-search');
btnS.addEventListener('click',(event)=>{
    console.log(searchb.value);
    event.preventDefault();
   lstQ.then(
    data=>
    {
       let flst= data.filter(element=>element.id==searchb.value || element.text.toLowerCase().includes(searchb.value.toLowerCase().trim()));
       console.log(flst);
       Standard(flst);
        });
    }
   )
//=====================icons 
document.querySelector('#ClearS').addEventListener('click',()=>{
  searchb.value='';
  lst.then(data=>Standard(data));
});
document.querySelector('#Rbtn').addEventListener('click',()=>{window.location.reload()});