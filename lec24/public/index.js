let signupform =  document.querySelector("#signup-form");
let signupName = document.querySelector("#signup-name");
let signupEmail = document.querySelector("#signup-email");
let signupPassword = document.querySelector("#signup-password");


signupForm.addEventListener("submit",async function(e){
    console.log("aaaaaaaaaa")
    e.preventDefault();
    let namevalue=signupName.value;
    let emailvalue=signupEmail.value;
    let passwordvalue=signupPassword.value;
    let response = await fetch("/users",{
        method:"POST",
        body:JSON.stringify({username:nameValue,
            email:emailValue,password:passwordValue
        }),
        headers:{
            "content_type" : "application/json"
        }

    })
    let data=await response.json();
     console.log(data);
    
    
})