const users=[
    {
        "name":"john dae",
        "gender":"male",
        "image":"john.png"
    },
    {
        "name":"Jane",
        "gender":"Female",
        "image":"jane.png"
    }
]
var curId=0;

function toggleUser(){
    if(curId==0) curId=1;
    else curId=0;

    const userImage=document.getElementById("user-image");
    userImage.src=users[curId].image;

    const userName=document.getElementById("user-name");
    userName.innerText=users[curId].name;

    const userGen=document.getElementById("user-gender");
    userGen.innerText=users[curId].gender;
}

var preId=0;
function randomUser()
{
    fetch("https://randomuser.me/api")
    .then(function(res)
    {
        return res.json();
    })
    .then(function(data){
        const userImage=document.getElementById("user-image");
        userImage.src=data.results[0].picture.medium

        const username=document.getElementById("user-name");
        username.innerText=data.results[0].name.first

        const userGen=document.getElementById("user-gender");
        userGen.innerText=data.results[0].gender
    })
}