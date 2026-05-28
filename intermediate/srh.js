function scrollToAbout(){

document.getElementById('about')
.scrollIntoView({
behavior:'smooth'
});

}

function vote(name){

document.getElementById('result')
.innerHTML = name + " received your vote!";

}