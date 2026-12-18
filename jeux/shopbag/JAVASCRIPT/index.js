var audio = document.getElementById("audio");
function jouePause() {
    if (audio.paused) {
        audio.play();
    } else {
        audio.pause();
    }   
}
function grands() {
    if (audio.volume<1)
        audio.volume+=0.1;
    
}
function petits() {
    if (audio.volume>0)
        audio.volume-=0.1;
        
        
}
var video = document.getElementById("video");
function playPause() {
    if (video.paused) {
        video.play();
    } else {
        video.pause();
    }
}
function grand() {
    video.width +=60;
}
function petit() {
    video.width -=60;
}
function normal() {
    video.width =420;
}
function getDateTime(){
    return new Date().toLocaleString('fr-FR',{
        dateStyle:'short',
        timeStyle:'medium'
    })
} 
function updateDateTime(){
    document.getElementById('dateheure').textContent = getDateTime();
}
updateDateTime();
setInterval(updateDateTime, 1000);