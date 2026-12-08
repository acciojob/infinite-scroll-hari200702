//your code here!


const list = document.getElementById("infi-list");

let count = 0;

// Add 10 items initially
function addItems(n) {
    for (let i = 0; i < n; i++) {
        count++;

        const li = document.createElement("li");
        li.innerText = "Item " + count;

        list.appendChild(li);
    }
}


addItems(10);


list.addEventListener("scroll", function() {

    if (list.scrollTop + list.clientHeight >= list.scrollHeight - 1) {
        addItems(2);
    }

});

