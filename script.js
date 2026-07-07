// Password (change this to anything you want)
const correctPassword = "Simi786";

function unlock() {
    const password = document.getElementById("password").value.trim();
    const error = document.getElementById("error");

    if (password === correctPassword) {
        // Hide password screen
        document.getElementById("lockScreen").style.display = "none";

        // Start music after user interaction (works in most browsers)
        const music = document.getElementById("bgMusic");
        if (music) {
            music.play().catch(() => {});
        }

    } else {
        error.textContent = "? Incorrect password. Only Simi can enter ??";
        document.getElementById("password").value = "";
    }
}

// Allow Enter key to unlock
document.getElementById("password").addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
        unlock();
    }
});