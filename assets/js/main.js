let baseUrl = "https://vica-post-api.vercel.app/api/posts";
const postModal = document.querySelector(".post-modal");
const nameInput=document.getElementById("nameInput")
const descInput=document.getElementById("descInput")
const formAdd=document.querySelector(".form-add")

/*======Toggle Modal========*/
function togglePostModal() {
  postModal.classList.toggle("post-modal-active");
  
}

/*======create post========*/
function addTable(post) {
  const tableContent=document.getElementById("table-content")
  tableContent.innerHTML+=
    `<tr class="post-row" id="row-${post.id}">
      <td>${post.id}</td>
      <td class="title-cell">${post.title}</td>
      <td class="desc-cell">${post.description}</td>
      <td class="table-actions">
        <button class="edite-btn" id="${post.id}">
          <img class="icon-edit" id="${post.id}" src="./assets/imgs/edit.svg" alt="edit-icon" />
        </button>
        <button class="delete-btn" id="${post.id}">
          <img class="icon-delete" id="${post.id}" src="./assets/imgs/trash.svg" alt="delete-icon" />
        </button>
      </td>
    </tr>`
}

/* ==========getAllPots ==========*/
async function getAllPosts() {
  let url= baseUrl

  try {

    let response= await fetch(url)

    if (!response.ok) {
      throw new Error("error server")
      
    }
    let data=await response.json();
     for (const i of data) {
      addTable(i)
     }
  
  } catch (error) {
    console.log(error);
  }
}


/*============addPost=========== */
async function addPost() {
  let url= baseUrl
  try {
    let response= await fetch(url ,{
      method: 'POST' ,
      headers:{
        'Content-Type':'application/json'
      
      },
      body :JSON.stringify({
        "title": nameInput.value,
        "description": descInput.value,

      })
      
    })
    if (response.ok) {
      let data=await response.json();
      console.log(data);
      addTable(data);
      nameInput.value=""
      descInput.value=""
      togglePostModal()
    }
  } catch (error) {
    console.log(error);
  } 
}
/*======getPostById========*/
async function getPostById(id) {
  let url=`${baseUrl}/${id}`

  let response = await fetch(url);
  let data = await response.json();

  nameInput.value = data.title;
  descInput.value = data.description;
}


/* ========Delet Post======= */
function removeRow(id) {
  const row=document.getElementById(`row-${id}`)
  row.remove()
}

//api
async function deletePost(id) {
  let url=`${baseUrl}/${id}`

  try {
    let response=await fetch(url ,{
      method:'Delete',
      headers:{
        'Content-Type':'application/json'
      
      },
    })
    if (response.ok) {
      removeRow(id)
    } else {
      console.log("Post not found :", id);
    }
      
  } catch (error) {
    console.log(error);
  }
}

/*=====Edite Post==== */
async function updatePost(id) {
  let url=`${baseUrl}/${id}`
  
  try {
    let response=await fetch(url , {
      method:'PUT',
      headers:{
        'Content-Type':'application/json'
      },
      body:JSON.stringify({
        "title":nameInput.value,
        "description": descInput.value
        
      })
    })
    if (response.ok) {
      let data= await response.json()
      //
      const row = document.getElementById(`row-${id}`);
      const titleCell = row.querySelector(".title-cell");
      const descCll  = row.querySelector(".desc-cell");
      //
      titleCell.textContent=data.title
      descCll.textContent=data.description
      //
      nameInput.value=""
      descInput.value=""

      formAdd.currId = null; 
      togglePostModal()
    } 
  } catch (error) {
    console.log(error);
  }
  
}
/*======*/
const saveBtn=document.getElementById("save-btn")
formAdd.addEventListener('submit',(even)=>{
  even.preventDefault()
  if (formAdd.currId) {
    updatePost(formAdd.currId)
    formAdd.currId=null
  }else{
    addPost()
  }
  
})

/* ====== click on table (edit / delete) ====== */
let currId
const tableContent=document.getElementById("table-content")
const hText=document.getElementById("text-start")

tableContent.addEventListener('click',async (btn)=>{
  let target=btn.target
  let id =target.id
  if (btn.target.classList.contains("edite-btn") || btn.target.classList.contains("icon-edit")) {
    hText.textContent="Edite post"
    formAdd.currId=id

    await getPostById(id)
    togglePostModal()
  }
  if (btn.target.classList.contains("delete-btn") || btn.target.classList.contains("icon-delete")) {
   deletePost(id)
    
  }
  
})

getAllPosts()
