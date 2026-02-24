// Job Application Tracker down btn 
let interviewList = [];
let rejectedList = [];
let currentStatus = "all";
const totalCounter = document.getElementById("total-counter");
const interviewCounter = document.getElementById("interview-counter");
const rejectedCounter = document.getElementById("rejected-counter");

// Available Jobs down btn
const allJobButton = document.getElementById("all-job-button");
const interviewJobButton = document.getElementById("interview-job-button");
const rejectedJobButton = document.getElementById("rejected-job-button");

// filtering
const filteringSection =document.getElementById("filtering-section");

// no Available Job
const noAvailableJob = document.getElementById("no-available-job");

// main Container
const mainContainer = document.querySelector("main");

// jobs all card section
const jobCounter = document.getElementById("job-counter");
const jobsAllCardSection = document.getElementById("jobs-all-card");





// Job Application Tracker $ jobs counter
function allJobsCardCounter(){
    const allJobsCard = jobsAllCardSection.querySelectorAll(".jobs-card");
    const totalCard = allJobsCard.length;
    totalCounter.innerText = totalCard;

    interviewCounter.innerText = interviewList.length
    rejectedCounter.innerText = rejectedList.length
    // jobs counter
    jobCounter.innerText = totalCard;
};
allJobsCardCounter()



// Button toggle 
function buttonToggleStyle (id){
    allJobButton.classList.remove("bg-blue-500", "text-white");
    interviewJobButton.classList.remove("bg-blue-500", "text-white");
    rejectedJobButton.classList.remove("bg-blue-500", "text-white");



    allJobButton.classList.add("bg-white", "text-black");
    interviewJobButton.classList.add("bg-white", "text-black");
    rejectedJobButton.classList.add("bg-white", "text-black");


    const selectButton = document.getElementById(id);
    currentStatus = id;


    selectButton.classList.remove("bg-white", "text-black");
    selectButton.classList.add("bg-blue-500", "text-white");


    if(id === "interview-job-button"){
        jobsAllCardSection.classList.add("hidden");
        filteringSection.classList.remove("hidden");

        renderInterview()
    }
    
    else if(id === "all-job-button"){
        jobsAllCardSection.classList.remove("hidden");
        filteringSection.classList.add("hidden"); 
        noAvailableJob.classList.add("hidden");   
    }

    else if(id === "rejected-job-button"){
         jobsAllCardSection.classList.add("hidden");
         filteringSection.classList.remove("hidden");
         
         renderRejected()
    }
    
}


// Jobs cards

mainContainer.addEventListener("click", function(event){


    // Delete btn
    if(event.target.closest(".delete-btn")){
        const parentNode = event.target.closest(".jobs-card");
        const cardName = parentNode.querySelector(".cardName").innerText;

        parentNode.remove();

        allJobsCardCounter();

    }


    // Interview btn
    if(event.target.classList.contains("interview-btn")){
           const parentNode = event.target.parentNode.parentNode;

   const cardName = parentNode.querySelector(".cardName").innerText;
   const cardReact = parentNode.querySelector(".cardReact").innerText;
   const cardRemote = parentNode.querySelector(".cardRemote").innerText;

   const cardNotApplied = parentNode.querySelector(".cardNotApplied").innerHTML=`<button class="interview-btn text-1xl font-bold text-green-500 py-3 px-5 bg-white rounded-lg border-2 border-green-500">INTERVIEW</button>`;
   const cardBuild = parentNode.querySelector(".cardBuild").innerText;

   
   const jobCardInfo ={
        cardName, 
        cardReact, 
        cardRemote,
        cardNotApplied, 
        cardBuild
   }



   const jobCardInfoExist =interviewList.find(item => item.cardName === jobCardInfo.cardName);
   
   if(!jobCardInfoExist){
    interviewList.push(jobCardInfo)
   }

   rejectedList = rejectedList.filter(item => item.cardName !== jobCardInfo.cardName);

   if(currentStatus === "rejected-job-button"){

       renderRejected();
    }

   allJobsCardCounter();

    }


    // Rejected btn
    else if(event.target.classList.contains("rejected-btn")){
           const parentNode = event.target.parentNode.parentNode;

   const cardName = parentNode.querySelector(".cardName").innerText;
   const cardReact = parentNode.querySelector(".cardReact").innerText;
   const cardRemote = parentNode.querySelector(".cardRemote").innerText;

   const cardNotApplied = parentNode.querySelector(".cardNotApplied").innerHTML=`<button class="interview-btn text-1xl font-bold text-green-500 py-3 px-5 bg-white rounded-lg border-2 border-green-500">REJECTED</button>`;
   const cardBuild = parentNode.querySelector(".cardBuild").innerText;

   
   const jobCardInfo ={
        cardName, 
        cardReact, 
        cardRemote,
        cardNotApplied, 
        cardBuild
   }



   const jobCardInfoExist =rejectedList.find(item => item.cardName === jobCardInfo.cardName);
   
   if(!jobCardInfoExist){
    rejectedList.push(jobCardInfo)
   }

    interviewList = interviewList.filter(item => item.cardName !== jobCardInfo.cardName);
   if(currentStatus === "interview-job-button"){

       renderInterview()
    }

    allJobsCardCounter()

    }
})



// filtering Interview Btn & rejected Btn
// Interview Btn
function renderInterview(){
    filteringSection.innerHTML = ""

    for(const interview of interviewList){
        console.log(interview);
        const div = document.createElement("div");
        div.className = "jobs-card p-5 bg-white rounded-lg "
        div.innerHTML =`
            <div class="flex justify-between">
                <div>
                    <h2 class="cardName text-2xl font-bold">${interview.cardName}</h2>
                    <p class="cardReact text-slate-500">${interview.cardReact}</p>
                </div>
                <button class="w-10 h-10 bg-slate-200 rounded-full cursor-pointer"><i class="fa-solid fa-trash-can"></i></button>
            </div>

            <!-- card paragraph -->
            <p class="cardRemote pt-5 text-slate-500">${interview.cardRemote}</p>

            <!-- card Not Applied button -->
            <p class="cardNotApplied text-1xl font-bold  mt-5 rounded-lg">${interview.cardNotApplied}</p>

            <!-- card paragraph -->
            <p class="cardBuild pt-2 text-slate-500">${interview.cardBuild}</p>

            <!-- card button -->
            <div class="mt-5 space-x-2">
                <button class="interview-btn text-1xl font-bold text-green-500 py-3 px-5 bg-white rounded-lg cursor-pointer border-2 border-green-500 hover:bg-green-200">INTERVIEW</button>

                <button class="rejected-btn text-1xl font-bold text-red-500 py-3 px-5 bg-white rounded-lg cursor-pointer border-2 border-red-500 hover:bg-red-200">REJECTED</button>
            </div>
        `
        filteringSection.appendChild(div)
    }

    if(filteringSection.children.length === 0){
        noAvailableJob.classList.remove("hidden");
    }
    else{
        noAvailableJob.classList.add("hidden");
    }
}


// rejected Btn
function renderRejected(){
    filteringSection.innerHTML = ""
    for(const rejected of rejectedList){
        console.log(rejected);
        const div = document.createElement("div");
        div.className = "jobs-card p-5 bg-white rounded-lg "
        div.innerHTML =`
            <div class="flex justify-between">
                <div>
                    <h2 class="cardName text-2xl font-bold">${rejected.cardName}</h2>
                    <p class="cardReact text-slate-500">${rejected.cardReact}</p>
                </div>
                <button class="w-10 h-10 bg-slate-200 rounded-full cursor-pointer"><i class="fa-solid fa-trash-can"></i></button>
            </div>

            <!-- card paragraph -->
            <p class="cardRemote pt-5 text-slate-500">${rejected.cardRemote}</p>

            <!-- card Not Applied button -->
            <p class="cardNotApplied text-1xl font-bold  mt-5 rounded-lg">${rejected.cardNotApplied}</p>

            <!-- card paragraph -->
            <p class="cardBuild pt-2 text-slate-500">${rejected.cardBuild}</p>

            <!-- card button -->
            <div class="mt-5 space-x-2">
                <button class="interview-btn text-1xl font-bold text-green-500 py-3 px-5 bg-white rounded-lg cursor-pointer border-2 border-green-500 hover:bg-green-200">INTERVIEW</button>

                <button class="rejected-btn text-1xl font-bold text-red-500 py-3 px-5 bg-white rounded-lg cursor-pointer border-2 border-red-500 hover:bg-red-200">REJECTED</button>
            </div>
        `
        filteringSection.appendChild(div)
    }

        if(filteringSection.children.length === 0){
        noAvailableJob.classList.remove("hidden");
    }
    else{
        noAvailableJob.classList.add("hidden");
    }

};



