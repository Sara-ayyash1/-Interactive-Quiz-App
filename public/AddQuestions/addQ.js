////////////////////////////////////////// for post new question \\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\

function AddQuestion(jsondata){
    fetch('http://localhost:5000/api/Questions', {
        method: 'POST',
        headers:{'Content-Type':'application/json-patch+json'},
        body: JSON.stringify(jsondata),
    })
.then((response) => {
            if(response.ok){
                response.json().then(data=>{
                    document.querySelector('#add_message').innerHTML=`A new Question has been added with ID=${data.id}`
                })   
            }
            else{
                response.json().then(data=>{
                    console.error('API Error:', response.status, data);
                    document.querySelector('#add_message').innerHTML=`Error:${data.title}`;})
            }
        })
        .catch((error) => console.error('call API Error',error));

}

window.onload=()=>{

//-----------------------------------------------------------------------------------
//select course name:
    const selectContainer = document.getElementById('select-container');
    fetch('http://localhost:5000/api/Courses')
    .then(response => response.json())
    .then(data => {
        if (!data || !Array.isArray(data) || data.length === 0) {
            console.error('Invalid data format or empty data');
            return;
        }
        const select = document.getElementById('select');
        data.forEach(item => {
        const option = document.createElement('option');
        option.innerHTML = item.title;
        option.value = item.id;
        option.setAttribute('class','text-gray-800 font-medium text-[14px]')
        select.appendChild(option);
        });
        selectContainer.appendChild(select);    
    })
    .catch(error => {
        console.error('Error fetching data:', error);
    });

//----------------------------------------------------------------------------------
//for add and remove option input:
    let options=document.getElementById('options'),
    add=document.getElementById('add_more_fields'),
    remove=document.getElementById('remove_fields')

    add.addEventListener('click',()=>{
        let newInput=document.createElement('div')
        newInput.setAttribute('class','flex justify-between items-center')
        newInput.innerHTML=`
        <input type="radio" name="correct_answer" value="1" class="w-4 h-4 mr-4">
        <input type="text" required name="options[]" class="options w-full bg-gray-200 border-gray-200 border-[1px] focus:border-b-[1px] border-gray-400 py-3 px-4 focus:outline-none focus:bg-white focus:border-gray-500 my-2 rounded" size="50" placeholder="Anthor option">
        </div>`
        options.appendChild(newInput)
    })

    remove.addEventListener('click',()=>{
        let input_tags=options.getElementsByTagName('div')
        if(input_tags.length>2){
            options.removeChild(input_tags[(input_tags.length)-1])
        }
    }) 

//-------------------------------------------------------------------------------
// for select the wanted mark :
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


//----------------------------------------------------------------
//add question(post):
const form = document.querySelector('form');

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const options = document.querySelectorAll('.options');
  let correctAnswer;

  for (let i = 0; i < options.length; i++) {
    if (options[i].previousElementSibling.checked) {
      correctAnswer = options[i].value.toString() ;
      break;
    }
}

  const jsondata = {
    "id": 0,
    "type": "multi",
    "chapter": document.querySelector('#chapter').value.toString(),
    "title": document.querySelector('#title').value.toString(),
    "text": document.querySelector('#text').value.toString(),
    "img": ' ',
    "right": correctAnswer,
    "marks": parseInt(num.innerHTML),
    "courseid": parseInt(document.querySelector('#select').value),
    "options": Array.from(options).map((option) => option.value)
}

AddQuestion(jsondata)
})


}
