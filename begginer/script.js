// script.js

function toggleDetails(id) {

    // Get all project detail sections
    let allProjects = document.querySelectorAll(".project-details");

    // Hide other project details
    allProjects.forEach(project => {

        if(project.id !== id){
            project.style.display = "none";
        }

    });

    // Selected project
    let details = document.getElementById(id);

    // Toggle selected project
    if(details.style.display === "block"){

        details.style.display = "none";

    }
    else{

        details.style.display = "block";

    }

}