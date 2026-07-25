function updateDateTime() {
    const now = new Date();

    document.getElementById("datetime").innerHTML =
        now.toLocaleDateString("en-GB") +
        " | " +
        now.toLocaleTimeString();
}

setInterval(updateDateTime, 1000);
updateDateTime();


const API_KEY = "f94d4dd18aca16b34ec93e0a9c55c5a6";


// LIVE MATCHES
fetch("https://v3.football.api-sports.io/fixtures?live=all", {
    method: "GET",
    headers: {
        "x-apisports-key": API_KEY
    }
})
.then(response => response.json())
.then(data => {

    let html = "<h2>🔴 Live Football Matches</h2>";

    if (data.response.length === 0) {
        html += "<p>No live matches at the moment.</p>";
    } else {

        data.response.forEach(match => {

            html += `
            <div class="news-card">
                <h3>${match.teams.home.name} vs ${match.teams.away.name}</h3>
                <p>Score: ${match.goals.home} - ${match.goals.away}</p>
                <p>Time: ${match.fixture.status.elapsed}'</p>
            </div>
            `;

        });
    }

    document.getElementById("live-news").innerHTML = html;

})
.catch(error => {

    console.log(error);

    document.getElementById("live-news").innerHTML =
    "<p>Unable to load live matches.</p>";

});



// PREMIER LEAGUE TABLE
fetch("https://v3.football.api-sports.io/standings?league=39&season=2024", {
    method: "GET",
    headers: {
        "x-apisports-key": API_KEY
    }
})
.then(response => response.json())
.then(data => {

    const teams = data.response[0].league.standings[0];

    let table = `
    <table border="1" cellpadding="8">
        <tr>
            <th>Pos</th>
            <th>Team</th>
            <th>Points</th>
        </tr>
    `;

    teams.forEach(team => {

        table += `
        <tr>
            <td>${team.rank}</td>
            <td>${team.team.name}</td>
            <td>${team.points}</td>
        </tr>
        `;

    });

    table += "</table>";

    document.getElementById("league-table").innerHTML = table;

})
.catch(error => {

    console.log(error);

    document.getElementById("league-table").innerHTML =
    "Unable to load league table.";

});


const today = new Date().toISOString().split("T")[0];

fetch('https://v3.football.api-sports.io/fixtures?date=${today}', {
    headers: {
        "x-apisports-key": API_KEY
    }
})
.then(response => response.json())
.then(data => {

    let html = "";

    if (!data.response || data.response.length === 0) {
        html = "<p>No fixtures today.</p>";
    } else {

        data.response.forEach(match => {

            html += `
            <div class="news-card">
                <h3>${match.teams.home.name} vs ${match.teams.away.name}</h3>
                <p>🏆 ${match.league.name}</p>
                <p>🕒 ${match.fixture.date}</p>
            </div>
            `;

        });
    }

    document.getElementById("fixtures-list").innerHTML = html;

})
.catch(error => {
    console.log(error);

    document.getElementById("fixtures-list").innerHTML =
    "<p>Unable to load today's fixtures.</p>";
});