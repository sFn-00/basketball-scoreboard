let countHome=0
let countGuest=0

let homeScoreEl = document.getElementById("home-score")
let guestScoreEl = document.getElementById("guest-score")


function addOne(who){
    if(who==="home"){
        countHome +=1
        homeScoreEl.textContent = countHome
        console.log(countHome)
    }
    if(who==="guest"){
        countGuest += 1
        guestScoreEl.textContent = countGuest
        console.log(countGuest)
    }
}

function addTwo(who){
    if(who==="home"){
        countHome +=2
        homeScoreEl.textContent = countHome
        console.log(countHome)
    }
    if(who==="guest"){
        countGuest += 2
        guestScoreEl.textContent = countGuest
        console.log(countGuest)
    }
}


function addThree(who){
    if(who==="home"){
        countHome +=3
        homeScoreEl.textContent = countHome
        console.log(countHome)
    }
    if(who==="guest"){
        countGuest += 3
        guestScoreEl.textContent = countGuest
        console.log(countGuest)
    }
}