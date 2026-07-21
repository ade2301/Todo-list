let list = []

let errorMessage = document.getElementById('error');
const addItem = () => {
    let numbers = [1, 2, 3, 4, 5,6, 7, 8, 9, 0]
    let item = document.getElementById('input1').value;
    if (item == "" ) {
        errorMessage.innerHTML = "Please enter a valid text"
        errorMessage.style.color="red"
    } else {
        document.getElementById('input1').value = "";


        let itemCheck = list.find((lookOut) => item.toLowerCase() == lookOut.toLowerCase())

        if (itemCheck) {
            errorMessage.innerHTML = "Item already exists";

            errorMessage.style.color="red"
        } else {
            list.push(item)
            errorMessage.innerHTML="Task sucessfully added"
            errorMessage.style.color="green"
            console.log(list);
            updateUI();

        }
    }
}
function updateUI(){
    let display = document.getElementById("show");
    display.innerHTML = "";
    list.forEach((item, index) => {
        display.innerHTML += `
            <div class = "flex">
                <span>${index + 1}.</span>
                <p>${item}</p>
                <button class="delete" onclick="deleteItem(${index})" style="background-color: red;">Delete</button>
            </div>
        `
    })

}
function deleteItem(params) {
    const confirmDel = confirm("Are you sure you want to delete this task?")
    if (confirmDel) {
        list.splice(params, 1)
        updateUI()
    }else{
        updateUI()
    }
    
}

