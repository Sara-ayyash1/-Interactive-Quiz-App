let Curl='http://localhost:5000/api/Courses'

async function GetCourses(){
    let response=await fetch(Curl)

    if(response.ok){
        let CData=await response.json()
        return CData;
    }
}


async function renderCourses(){
    
    let Courses=await GetCourses()
    let table=document.querySelector('#tablebody')
    let length=Courses.length
    console.log(Courses.toarray)
    console.log(table)
    table.innerHTML=''
    let input=document.querySelector('input[type="text"]')
    if(input.value){
        Courses=Courses.filter(c=>c.title.toLowerCase()===input.value.toLowerCase())
        if(Courses.length===0){
            Swal.fire({
                title: 'No Courses found',
                width: 600,
                padding: '3em',
                color: '#716add',
                background: '#fff url(/images/trees.png)',
                backdrop: `
                  rgba(0,0,123,0.4)
                  url("/images/nyan-cat.gif")
                  left top
                  no-repeat
                `
            }).then((result) => {
                if (result.isConfirmed) {
                    refresh()
                    
                }
            })
        }
    }
    Courses.forEach(c => {
        let tr=table.insertRow(-1)

        let trcell=tr.insertCell(-1)
        let div=document.createElement('div')
        div.className='flex justify-around w-[80%] items-center'
        div.innerHTML=`
            <button  onclick="deleteCourse(this)" data-id="${c.id}" class="bg-red-800 py-[12.2px] px-[12.8px] rounded-full fill-white text-center ">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" class="w-[13px] "><path d="M135.2 17.7L128 32H32C14.3 32 0 46.3 0 64S14.3 96 32 96H416c17.7 0 32-14.3 32-32s-14.3-32-32-32H320l-7.2-14.3C307.4 6.8 296.3 0 284.2 0H163.8c-12.1 0-23.2 6.8-28.6 17.7zM416 128H32L53.2 467c1.6 25.3 22.6 45 47.9 45H346.9c25.3 0 46.3-19.7 47.9-45L416 128z"/></svg>
            </button>

            <a href="../Haifa/index.html?Cid=${c.id}"  class="bg-red-800 p-3 rounded-full text-center ">
                <svg xmlns="http://www.w3.org/2000/svg" class="fill-white w-[15px]" viewBox="0 0 512 512"><path d="M362.7 19.3L314.3 67.7 444.3 197.7l48.4-48.4c25-25 25-65.5 0-90.5L453.3 19.3c-25-25-65.5-25-90.5 0zm-71 71L58.6 323.5c-10.4 10.4-18 23.3-22.2 37.4L1 481.2C-1.5 489.7 .8 498.8 7 505s15.3 8.5 23.7 6.1l120.3-35.4c14.1-4.2 27-11.8 37.4-22.2L421.7 220.3 291.7 90.3z"/></svg>
            </a>
        
        `

        trcell.appendChild(div)


        
        let trcell1=tr.insertCell(-1)
        trcell1.innerHTML=c.id
        trcell1.className='py-5 px-7'

        let trcell2=tr.insertCell(-1)
        trcell2.innerHTML=c.title
        trcell2.className='px-6'


        let trcell3=tr.insertCell(-1)
        trcell3.innerHTML=c.userid
        trcell3.className='px-7'

        
        let trcell4=tr.insertCell(-1)
        trcell4.innerHTML=c.createdon
        trcell4.className='px-7'

        
        let trcell5=tr.insertCell(-1)
        trcell5.innerHTML=c.credit
        trcell5.className='px-7'
        
        table.appendChild(tr)

        
    
        
    });

    let pdiv=document.querySelector('#pdiv')
    pdiv.firstElementChild.innerHTML=`Dispalying ${Courses.length} from ${length} Total Courses in DataBase`
    
}

async function deleteCourse(tag){

    if(tag.dataset.id){
        
        let deleteCourse=`http://localhost:5000/api/Courses/${tag.dataset.id}`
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

              fetch(deleteCourse, {
                method: 'DELETE'
              }).then(resp=>{

                if(resp.ok)
                {
                  console.info("delete success");
                  tag.parentElement.parentElement.parentElement.remove()

                    Swal.fire(
                    'Deleted!',
                    'Your file has been deleted.',
                    'success'
                    
                    ).then((result) => {
                    if (result.isConfirmed) {
                        refresh()

                    }})
                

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
    else{
        console.log('id not found')
    }
    
     
          




}



window.onload=()=>{
    renderCourses()

    document.querySelector('button[type="submit"]').addEventListener('click',async function(event){
        event.preventDefault();
        renderCourses()
    },false)
}




function deleteC(){
    document.querySelector('input[type="text"]').value=''
}

function refresh(){
    window.location.reload()
}

