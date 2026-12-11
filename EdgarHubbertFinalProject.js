//Home Page Code

// Change Text 

function changeMission()
{
    document.getElementById("mission").innerHTML = "Every Space Force career field translates to the civilian world. Due to this fact, I can have a higher salary in the commercial, state, or government defense sectors after I separate from the Space Force."
}

//Change Heading Colors

function changeHeadingColors(color)
{
    document.getElementById("firstHeading").style.color = color;
    document.getElementById("secondHeading").style.color = color; 
    document.getElementById("yHeading").style.color = color;
    document.getElementById("customHeading").style.color = color;
    document.getElementById("linkHeading").style.color = color;
}

// Change Homepage Background color

function changeBackground()
{
    let color = document.getElementById("backgroundSelect").value;

    document.body.style.backgroundColor = color;
}

// Change homepage text color 

function changeTextColor()
{
    let color = document.getElementById("textColorSelect").value;

    document.body.style.color = color;
}

// Change homepage image

function changeImage()
{
    let image = document.getElementById("imageSelect").value;

    document.getElementById("mainImage").src = image;
}

// ********************************************** 

// Space Force Quiz Page

function gradeQuiz()
{
    
    // Start at 0

    let score = 0;

    // Correct Answers

    const answers = {
        q1: "D",
        q2: "A",
        q3: "A",
        q4: "C",
        q5: "B",
        q6: "B",
        q7: "A",
        q8: "C",
        q9: "B",
        q10: "A"
    };

    for (let key in answers)
    {
        let selected = document.querySelector(`input[name="${key}"]:checked`);

        if(selected && selected.value === answers[key])
        {
            score++;
        }
    }

    let studentName = document.getElementById("name").value;

    // If the user doesn't enter their name

    if(studentName == "")
    {
        document.getElementById("quizGrade").innerHTML = "Here is your score: " + score + "/10";
    }
    
    else
    {
        document.getElementById("quizGrade").innerHTML = studentName + ", here is your score: " + score + "/10";
    }

}
//******************************************************

// Air Force Quiz Page 

function gradeQuiz2()
{
    // Start at 0
 
    let score = 0;

    // Correct Answers 

    const answers = {
        q1: "A",
        q2: "A",
        q3: "A",
        q4: "A",
        q5: "A",
        q6: "C",
        q7: "C",
        q8: "A",
        q9: "D",
        q10: "D"
    };

    for (let key in answers)
    {
        let selected = document.querySelector(`input[name="${key}"]:checked`);

        if(selected && selected.value === answers[key])
        {
            score++;
        }
    }

    let studentName = document.getElementById("name").value;

    // If user doesn't enter their name

    if(studentName == "")
    {
        document.getElementById("result2").innerHTML = "Here is your score: " + score + "/10";
    }

    else
    {
        document.getElementById("result2").innerHTML = studentName + ", here is your score: " + score + "/10";
    }
}

// Clock and Date Code for all Pages 

function updateClock()
{
    document.getElementById("clock").innerHTML = new Date().toLocaleString();
}

setInterval(updateClock, 1000); // Update the clock every second.

updateClock(); // Call the function once to display the clock immediately on page load.