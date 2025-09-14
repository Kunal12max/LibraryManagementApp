document.addEventListener('DOMContentLoaded',()=>{
    const addBookform =document.querySelector('form')
    addBookform.addEventListener('submit',async(e)=>{
e.preventDefault();
const bookData ={
    bookname:addBookform.bookname.value,
    author:addBookform.author.value,
    page:addBookform.page.value,
    availability:addBookform.availability.value
}
try{
    const response =await fetch('/post',{
        method:'POST',
        headers:{
             'Content-Type': 'application/json'
        },
        body:JSON.stringify(bookData)
    })
    if(response.ok){
        const result =await response.json()
        console.log(result.message)
alert(result.message)
window.location.href ='/';
    }
    else{
        const error =await response.json()
        console.error(error.message)
    }
}catch(error){
    console.log("error occured during adding book ",error)
    alert("error occured during adding book ")
}

    })
})