const form = document.getElementById("feedbackForm");
if (form) {

    form.addEventListener("submit", async (event) => {

        event.preventDefault();

        const name = document.getElementById("name").value;
        const rating = document.getElementById("rating").value;
        const comments = document.getElementById("comments").value;

        try {

            const response = await fetch(
                "http://localhost:4000/api/feedback",
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify({
                        name: name,
                        rating: rating,
                        comments: comments
                    })
                }
            );

            const data = await response.json();

            alert(data.message);

            form.reset();

           
            window.location.href = "feedback.html";

        } catch (error) {

            console.log(error);

            alert("Something went wrong");

        }

    });

}



const feedbackList = document.getElementById("feedbackList");

if (feedbackList) {
    getFeedback();
}


async function getFeedback() {

    try {

        const response = await fetch(
            "http://localhost:4000/api/feedback"
        );

        const feedback = await response.json();

        feedbackList.innerHTML = "";

        feedback.forEach((item) => {

            const div = document.createElement("div");

            div.innerHTML = `
                <h3>Name: ${item.name}</h3>
                <p>Rating: ${item.rating}</p>
                <p>Comments: ${item.comments}</p>
                <hr>
            `;

            feedbackList.appendChild(div);

        });

    } catch (error) {

        console.log(error);

    }

}