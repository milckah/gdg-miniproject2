function startTest() {

    let score = 0;

    let sleep = Number(prompt("How many hours do you sleep?"));
    let music = prompt("Do you enjoy music? (yes/no)");
    let tired = prompt("Do you get tired? (yes/no)");

    if (sleep >= 4) {
        score++;
    }

    if (music.toLowerCase() === "yes") {
        score++;
    }

    if (tired.toLowerCase() === "yes") {
        score++;
    }

    if (score >= 3) {
        alert("You are definitely human!");
    } else if (score >= 1) {
        alert("Half human, half robot!");
    } else {
        alert("Robot detected!");
    }
}