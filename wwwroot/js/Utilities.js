function my_function(message) {
    console.log("from utilities " + message);
}

function dotnetStaticInvocation() {
    DotNet.invokeMethodAsync("BlazorMovies.Client", "GetCurrentCount")
        .then(result => {
            console.log("count from javascript " + result);
        });
}

function dotnetInstanceInvocation(dotnetHelper) {
    dotnetHelper.invokeMethodAsync("IncrementCount");
}

function initializeInactivityTimer(dotnetHelper, timeout) {
    //alert("test timeout : " + ((timeout * 60 * 1000) - 5000));
    var timer;
    document.onmousemove = resetTimer;
    document.onkeypress = resetTimer;
    function resetTimer() {
        clearTimeout(timer);
        //convert timer value to milisecond
        timer = setTimeout(logout, ((timeout*60*1000)-5000));
    }
    function logout() {
        //alert("test");
        dotnetHelper.invokeMethodAsync("Logout");
    }
}

function showAlert(title, message) {
    alert(title, message);
}

function setNumericDigitLimit(container, maxDigits) {
    const input = container?.querySelector("input");
    if (!input || input.dataset.digitLimitInitialized === "true") {
        return;
    }

    input.dataset.digitLimitInitialized = "true";
    let lastValidValue = input.value;

    const digitCount = value => (value.match(/\d/g) || []).length;
    const prospectiveValue = insertedText => {
        const start = input.selectionStart ?? input.value.length;
        const end = input.selectionEnd ?? start;
        return input.value.substring(0, start) + insertedText + input.value.substring(end);
    };

    input.addEventListener("beforeinput", event => {
        if (!event.inputType?.startsWith("insert")) {
            return;
        }

        const insertedText = event.data ?? "";
        if (insertedText && digitCount(prospectiveValue(insertedText)) > maxDigits) {
            event.preventDefault();
        }
    }, true);

    input.addEventListener("paste", event => {
        const pastedText = event.clipboardData?.getData("text") ?? "";
        if (digitCount(prospectiveValue(pastedText)) > maxDigits) {
            event.preventDefault();
        }
    }, true);

    input.addEventListener("input", event => {
        if (digitCount(input.value) > maxDigits) {
            input.value = lastValidValue;
            event.stopImmediatePropagation();
            return;
        }

        lastValidValue = input.value;
    }, true);
}
