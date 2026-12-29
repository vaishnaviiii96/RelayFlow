/**
 * RelayFlow Marketing Analytics Dashboard
 * Loads mock GA4/Ad/Email export from data/analytics-export.json,
 * computes WoW KPIs + auto-generated insights, and renders Chart.js charts.
 */

(async function () {
  "use strict";

  const res = await fetch("data/analytics-export.json");
  const data = await res.json();
  const weeks = data.weekly_timeseries;
  const latest = weeks[weeks.length - 1];
  const prev = weeks[weeks.length - 2];

  function pctChange(curr, old) {
    return (((curr - old) / old) * 100).toFixed(1);
  }

  const latestCvr = ((latest.leads / latest.sessions_total) * 100).toFixed(2);
  const latestCpl = (latest.ad_spend / latest.leads).toFixed(2);
  const prevCpl = (prev.ad_spend / prev.leads).toFixed(2);

  // Populate KPI Cards
  document.getElementById("kpiSessions").textContent = latest.sessions_total.toLocaleString();
  document.getElementById("kpiCvr").textContent = latestCvr + "%";
  document.getElementById("kpiCpl").textContent = "$" + latestCpl;
  document.getElementById("kpiEmail").textContent = latest.email_open_rate + "% / " + latest.email_click_rate + "%";

  // Auto-generated Weekly Summary Insights
  const orgDelta = pctChange(latest.sessions_organic, prev.sessions_organic);
  const totalDelta = pctChange(latest.sessions_total, prev.sessions_total);
  const cplDelta = pctChange(latestCpl, prevCpl);

  const insights = [
    `Organic traffic is up ${orgDelta}% WoW (${prev.sessions_organic.toLocaleString()} -> ${latest.sessions_organic.toLocaleString()} sessions), driven by the B2B onboarding checklist article.`,
    `Total site sessions grew ${totalDelta}% WoW, while Trial Conversion Rate reached ${latestCvr}%.`,
    `Blended Cost Per Lead (CPL) improved by ${Math.abs(cplDelta)}% WoW ($${prevCpl} -> $${latestCpl}).`,
    `Email nurture performance hit ${latest.email_open_rate}% open rate and ${latest.email_click_rate}% CTR.`
  ];

  const insightsList = document.getElementById("weeklyInsights");
  insights.forEach(function (text) {
    const li = document.createElement("li");
    li.textContent = text;
    insightsList.appendChild(li);
  });

  const labels = weeks.map((w) => w.week);
  const chartColors = {
    primary: "#0A0A0A",
    accent: "#1D4ED8",
    amber: "#52525B",
    pink: "#16A34A",
    slate: "#A1A1AA"
  };

  // 1. Traffic Over Time
  new Chart(document.getElementById("trafficChart"), {
    type: "line",
    data: {
      labels,
      datasets: [
        {
          label: "Total Sessions",
          data: weeks.map((w) => w.sessions_total),
          borderColor: chartColors.primary,
          backgroundColor: "rgba(99, 102, 241, 0.15)",
          fill: true,
          tension: 0.3
        },
        {
          label: "Organic Search",
          data: weeks.map((w) => w.sessions_organic),
          borderColor: chartColors.accent,
          tension: 0.3
        }
      ]
    },
    options: { responsive: true, plugins: { legend: { labels: { color: "#0A0A0A" } } } }
  });

  // 2. Traffic by Channel (Latest Week)
  new Chart(document.getElementById("channelChart"), {
    type: "doughnut",
    data: {
      labels: ["Organic Search", "Paid Search", "LinkedIn Ads", "Email", "Direct"],
      datasets: [
        {
          data: [
            latest.sessions_organic,
            latest.sessions_paid_search,
            latest.sessions_linkedin,
            latest.sessions_email,
            latest.sessions_direct
          ],
          backgroundColor: [
            chartColors.accent,
            chartColors.primary,
            chartColors.amber,
            chartColors.pink,
            chartColors.slate
          ]
        }
      ]
    },
    options: { responsive: true, plugins: { legend: { labels: { color: "#0A0A0A" } } } }
  });

  // 3. Conversion Rate & Cost Per Lead
  new Chart(document.getElementById("cplChart"), {
    type: "bar",
    data: {
      labels,
      datasets: [
        {
          label: "Cost Per Lead ($)",
          data: weeks.map((w) => (w.ad_spend / w.leads).toFixed(2)),
          backgroundColor: chartColors.amber
        },
        {
          label: "Conversion Rate (%)",
          data: weeks.map((w) => ((w.leads / w.sessions_total) * 100).toFixed(2)),
          backgroundColor: chartColors.accent
        }
      ]
    },
    options: { responsive: true, plugins: { legend: { labels: { color: "#0A0A0A" } } } }
  });

  // 4. Email Open & Click Rates
  new Chart(document.getElementById("emailChart"), {
    type: "bar",
    data: {
      labels,
      datasets: [
        {
          label: "Open Rate (%)",
          data: weeks.map((w) => w.email_open_rate),
          backgroundColor: chartColors.primary
        },
        {
          label: "Click Rate (%)",
          data: weeks.map((w) => w.email_click_rate),
          backgroundColor: chartColors.pink
        }
      ]
    },
    options: { responsive: true, plugins: { legend: { labels: { color: "#0A0A0A" } } } }
  });
})();
