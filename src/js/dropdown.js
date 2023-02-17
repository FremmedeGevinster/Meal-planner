let selectButton = document.querySelectorAll(".select");
let selectText = document.querySelectorAll(".selectText");
let content = document.querySelectorAll(".content");
let search = document.querySelector(".search");
let inputItem = document.querySelector(".inputItem");
let option = document.querySelectorAll(".options")
let deleteButton = document.querySelectorAll(".delete");
let num = 0;



search.addEventListener("keyup", searchItem);

let defaultName = ["Total meals", "Select Diet", "Select Allergy"];
let itemArr = [];
let mealsArr = ["1","2","3","4","5","6","7"];
let dietArray = ["Vegan", "Vegetarian", "Pescetarian", "Gluten Free", "Grain Free", "Dairy Free", "High Protein", "Low Sodium", "Low Carb", "Paleo", "Primal", "ketogenic"];
let allergyArray = ["Dairy", "Egg", "Gluten", "Peanut", "Sesame", "Seafood", "Shellfish", "Soy", "Sulfite", "Tree Nut", "Wheat"];
itemArr.push(mealsArr); itemArr.push(dietArray); itemArr.push(allergyArray);

deleteButton.forEach(button => {
    button.addEventListener("click", function() {
        selectText[this.classList[1]].innerHTML = ``;
    });
});

selectButton.forEach(button => {
    button.addEventListener("click", function() {
        button.classList.toggle("active");
        content[this.classList[1]].classList.toggle("active");
    });
});

function addArrayToDropDown(number, arr) {
    option[number].innerHTML = "";
    arr.forEach(item => {
        let li = `<li onclick="updateName(this, ${number})">${item}</li>`;
        option[number].insertAdjacentHTML("beforeend",li);
    });
}

function addSpecificValues(arr, number=2) {
    option[number].innerHTML = "";
    arr.forEach(allergy => {
        let li;
        if (arr[0] == [`<p class="sorry">Sorry, found no allergies</p>`]) {
            li = `<li>${allergy}</li>`;
        } else {
            li = `<li onclick="updateName(this, ${number})">${allergy}</li>`;
        }
        option[number].insertAdjacentHTML("beforeend",li);
    })
}

function updateName(item, number) {
    inputItem.value="";
    selectButton[number].classList.toggle("active");
    content[number].classList.toggle("active");
    addArrayToDropDown(number, itemArr[number]);
    if (number != 2) {
        selectText[number].innerHTML = item.innerHTML;
        return;
    }
    if (selectText[number].innerHTML == "") {
        selectText[number].innerHTML = item.innerHTML;
        return;
    }
    if (!alreadyExists(item.innerHTML, number)) {
        selectText[number].innerHTML += ", " + item.innerHTML;
    }
}

function alreadyExists(name, number) {
    let split = selectText[number].innerHTML.split(", ");
    let exists = false;
    split.forEach(data => {
        if (name == data) {
            exists = true;
        }
    });
    return exists;
}

function searchItem() {
    let inputValue = inputItem.value.toLowerCase();
    let results = allergyArray.filter(element => {
        return element.toLowerCase().startsWith(inputValue);
    });
    if (results.length == 0) {
        addSpecificValues([`<p class="sorry">Sorry, found no allergies</p>`]);
    } else {
        addSpecificValues(results);
    }
}

function startDropDown() {
    for (let i = 0; i < itemArr.length; i++) {
        addArrayToDropDown(i,itemArr[i]);
    }
}
startDropDown();