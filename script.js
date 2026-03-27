const body = document.body;
const lightToggle = document.querySelector(".lightToggle");
if (lightToggle) {
  lightToggle.addEventListener("click", (e) => {
    e.preventDefault();
    body.classList.toggle("dark");
    const icon = lightToggle.querySelector("i");
    if (body.classList.contains("dark")) {
      icon.classList.remove("fa-moon");
      icon.classList.add("fa-sun");
      localStorage.setItem("icon", icon);
    } else {
      icon.classList.remove("fa-sun");
      icon.classList.add("fa-moon");
      localStorage.setItem("icon", icon);
    }
  });
}

const revenueCtx = document.getElementById("revenueChart").getContext("2d");
new Chart(revenueCtx, {
  type: "pie",
  data: {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    datasets: [
      {
        label: "Revenue ($)",
        data: [1200, 1900, 2500, 3200, 4000],
        backgroundColor: [
          "rgba(76, 175, 80, 0.2)",
          "#fff",
          "#345",
          "#431",
          "#efccfe",
          "#675",
        ],
        fill: true,
        tension: 0.3,
      },
    ],
  },
  options: { responsive: true },
});

const expenseCtx = document.getElementById("expenseChart").getContext("2d");
new Chart(expenseCtx, {
  type: "pie",
  data: {
    labels: ["Food", "Rent", "Transport", "Savings"],

    datasets: [
      {
        label: "Expense ($)",
        data: ["1200", "2000", "500", "600"],
        backgroundColor: ["#FF6384", "#36A2EB", "#FFCE56", "#4C4F50"],
      },
    ],
  },
  options: { responsive: true },
});

const earnChartCtx = document.getElementById("earnChart");
new Chart(earnChartCtx, {
  type: "pie",
  data: {
    labels: ["Company", "Freelance", "Fiver", "TiktokAds", "YoutubePayment"],

    datasets: [
      {
        label: "Earn ($)",
        data: ["8000", "8000", "2300", "50000", "45000"],
        backgroundColor: ["#efc", "#ce6523", "#1234ee", "#dd2377", "#178987"],
      },
    ],
  },
  options: {
    responsive: true,
  },
});

const savingChart = document
  .getElementById("savingGoalTextChart")
  .getContext("2d");
let target = 85;

let SavingChart = new Chart(savingChart, {
  type: "doughnut",
  data: {
    labels: ["Achieved", "Remaining"],

    datasets: [
      {
        data: [0, 100],
        backgroundColor: ["#27ae60", "#eee"],
        borderWidth: 0,
      },
    ],
  },
  options: {
    cutout: "70%",
    plugins: {
      legend: { display: false },
    }
  }
});

let current = 0;
let interval = setInterval(() => {
  if (current >= target) {
    clearInterval(interval);
  } else {
    current++;
    savingChart.data.datasets[0].data = [current, 100 - current];
    savingChart.update();
    document.getElementById("savingGoalText").textContent =
      current + "% achieved";
  }
}, 30);
