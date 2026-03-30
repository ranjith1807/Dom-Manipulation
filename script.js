
let count = 0;
const countDisplay = document.getElementById('count');
const clearBtn = document.getElementById('clearBtn');
const errorMsg = document.getElementById('error-msg');


function updateUI() {
    countDisplay.innerText = count;
    
    if (count > 0) {
        clearBtn.style.display = 'inline-block';
    } else {
        clearBtn.style.display = 'none';
    }
}


function increment() {
    count++;
    errorMsg.style.display = 'none'; 
    updateUI();
}

function decrement() {
    if (count > 0) {
        count--;
        errorMsg.style.display = 'none';
        updateUI();
    } else {
       
        errorMsg.style.display = 'block';
    }
}


function clearCount() {
    count = 0;
    errorMsg.style.display = 'none';
    updateUI();
}