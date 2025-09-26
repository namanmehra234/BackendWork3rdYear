console.log(axios)
function getcommand(URL){
    axios.get(URL).then((data)=>{
        console.log(data)

    })
    .catch(err=>console.log(err))

}
getcomment("https://jsonplaceholder.typicode.com/comments") 