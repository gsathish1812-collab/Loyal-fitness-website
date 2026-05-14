// ─── NAVBAR TOGGLE ───────────────────────────────────────────────
let menu = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

menu.onclick = () => {
    menu.classList.toggle('bx-x');
    navbar.classList.toggle('active');
}

window.onscroll = () => {
    menu.classList.remove('bx-x');
    navbar.classList.remove('active');
}

// ─── TYPING TEXT ─────────────────────────────────────────────────
const typed = new Typed('.multiple-text', {
    strings: ['Physical Fitness', 'Weight Gain', 'Strength Training', 'Fat Loss', 'Weight Lifting', 'Running'],
    typeSpeed: 60,
    backSpeed: 60,
    backDelay: 1000,
    loop: true,
});

// ─── SELECT PLAN FROM PRICING ─────────────────────────────────────
function selectPlan(planName) {
    document.getElementById("plan").value = planName;

    // Scroll smoothly to the join form
    document.getElementById("join").scrollIntoView({ behavior: "smooth" });

    // Highlight the plan field briefly so user notices it was filled
    const planField = document.getElementById("plan");
    planField.style.outline = "2px solid #45ffc4";
    setTimeout(() => planField.style.outline = "", 1500);
}

// ─── FORM VALIDATION + LOCAL STORAGE ─────────────────────────────
document.getElementById("gymForm").addEventListener("submit", function (e) {
    e.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let plan = document.getElementById("plan").value.trim();

    // Check all fields filled
    if (name === "" || email === "" || plan === "") {
        showMessage("Please fill all fields and select a plan!", "error");
        return;
    }

    // Improved email validation using regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showMessage("Please enter a valid email address!", "error");
        return;
    }

    // Save to localStorage
    localStorage.setItem("username", name);
    localStorage.setItem("useremail", email);
    localStorage.setItem("userplan", plan);
    localStorage.setItem("usertrial", document.getElementById("trial").value);
    showMessage(`Welcome, ${name}! You're registered for the ${plan} plan. 🎉`, "success");

    // Clear input fields after register
    document.getElementById("name").value = "";
    document.getElementById("email").value = "";
    document.getElementById("plan").value = "";
});

// ─── SHOW MESSAGE (replaces plain alert) ─────────────────────────
// Place a <div id="formMsg"></div> just below your form's submit button in HTML
function showMessage(msg, type) {
    const msgBox = document.getElementById("formMsg");
    if (!msgBox) {
        alert(msg); // fallback if div not added yet
        return;
    }
    msgBox.textContent = msg;
    msgBox.style.display = "block";
    msgBox.style.padding = "10px 16px";
    msgBox.style.borderRadius = "8px";
    msgBox.style.marginTop = "12px";
    msgBox.style.fontSize = "1.5rem";
    msgBox.style.fontWeight = "600";
    msgBox.style.color = type === "success" ? "#000" : "#fff";
    msgBox.style.background = type === "success" ? "#45ffc4" : "#e74c3c";

    // Auto-hide after 4 seconds
    setTimeout(() => {
        msgBox.style.display = "none";
    }, 4000);
}

// ─── BMI CALCULATOR ──────────────────────────────────────────────
function calculateBMI() {
    let weight = parseFloat(document.getElementById("weight").value);
    let height = parseFloat(document.getElementById("height").value);

    // Validate: must be filled and positive numbers
    if (isNaN(weight) || isNaN(height) || weight <= 0 || height <= 0) {
        document.getElementById("result").innerHTML =
            '<span style="color:#e74c3c;">⚠ Please enter valid positive numbers.</span>';
        return;
    }

    // Validate realistic ranges
    if (weight < 10 || weight > 300) {
        document.getElementById("result").innerHTML =
            '<span style="color:#e74c3c;">⚠ Enter a realistic weight (10–300 kg).</span>';
        return;
    }
    if (height < 50 || height > 250) {
        document.getElementById("result").innerHTML =
            '<span style="color:#e74c3c;">⚠ Enter a realistic height (50–250 cm).</span>';
        return;
    }

    let heightM = height / 100;
    let bmi = weight / (heightM * heightM);
    let category = getBMICategory(bmi);

    document.getElementById("result").innerHTML =
        `Your BMI is <strong>${bmi.toFixed(1)}</strong> — 
         <span style="color:${category.color};">${category.label}</span><br>
         <small style="font-size:1.2rem; opacity:0.8;">${category.tip}</small>`;

    // Clear inputs
    document.getElementById("weight").value = "";
    document.getElementById("height").value = "";
}

// ─── BMI CATEGORY HELPER ─────────────────────────────────────────
function getBMICategory(bmi) {
    if (bmi < 18.5) return {
        label: "Underweight",
        color: "#f39c12",
        tip: "Consider a nutrition plan to gain healthy weight."
    };
    if (bmi < 25) return {
        label: "Normal weight",
        color: "#45ffc4",
        tip: "Great! Keep maintaining your healthy lifestyle."
    };
    if (bmi < 30) return {
        label: "Overweight",
        color: "#e67e22",
        tip: "A mix of cardio and diet changes can help."
    };
    return {
        label: "Obese",
        color: "#e74c3c",
        tip: "We recommend consulting a fitness trainer or doctor."
    };
}