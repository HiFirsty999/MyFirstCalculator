let Result = document.getElementById("ResultOutput");

let Input = "";

function AddInput(Num) {
    Input = Input + Num;
    Result.value = Input;
}

function Calculate() {
    try {
        let Ans = eval(Input);
        Input = Ans
        Result.value = Input
    } catch (error) {
        Result.value = "Err"
    }
}

function ClearInput() {
    Input = "";
    Result.value = Input;
}