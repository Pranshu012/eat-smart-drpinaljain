/* =========================================================
   BMI calculator + Case-History intake (lead magnet)
   Depends on waUrl() and CONFIG from main.js.
   ========================================================= */
(function () {
  const $ = (id) => document.getElementById(id);
  if (!$("bmi-calc")) return; // not on this page

  let unit = "metric";
  let lastBMI = null;

  /* ---- Unit toggle ---- */
  const setUnit = (u) => {
    unit = u;
    document.querySelectorAll("[data-unit]").forEach((b) =>
      b.classList.toggle("active", b.getAttribute("data-unit") === u));
    document.querySelectorAll(".unit-metric").forEach((e) => e.classList.toggle("hidden", u !== "metric"));
    document.querySelectorAll(".unit-imperial").forEach((e) => e.classList.toggle("hidden", u !== "imperial"));
  };
  document.querySelectorAll("[data-unit]").forEach((b) =>
    b.addEventListener("click", () => setUnit(b.getAttribute("data-unit"))));
  setUnit("metric");

  /* ---- Category logic (WHO) ---- */
  function categorise(bmi) {
    if (bmi < 18.5) return { label: "Underweight", color: "#3d84c6",
      msg: "You're below the healthy range. The goal here isn't loss — it's building strength with nourishing, energy-dense home food." };
    if (bmi < 25) return { label: "Healthy weight", color: "#4f8f63",
      msg: "You're in the healthy range. A personalized plan can help you feel your best, protect your energy and prevent future issues." };
    if (bmi < 30) return { label: "Overweight", color: "#c98a26",
      msg: "You're a little above the healthy range. Small, sustainable changes — not crash diets — can bring this back gently." };
    return { label: "Obese", color: "#cc5f34",
      msg: "You're above the healthy range. This is very common and very workable with the right food plan — no starving, no shakes." };
  }

  function positionMarker(bmi) {
    const pct = Math.max(2, Math.min(98, ((bmi - 15) / (40 - 15)) * 100));
    const m = $("bmi-marker");
    if (m) m.style.left = pct + "%";
  }

  /* ---- Calculate BMI ---- */
  $("bmi-calc").addEventListener("click", () => {
    let h, w; // metres, kg
    if (unit === "metric") {
      const cm = parseFloat($("height-cm").value);
      w = parseFloat($("weight-kg").value);
      h = cm / 100;
    } else {
      const ft = parseFloat($("height-ft").value) || 0;
      const inch = parseFloat($("height-in").value) || 0;
      const lb = parseFloat($("weight-lb").value);
      h = (ft * 12 + inch) * 0.0254;
      w = lb * 0.453592;
    }
    const err = $("bmi-error");
    if (!h || !w || h <= 0 || w <= 0 || h > 2.6 || w > 400) {
      if (err) err.classList.remove("hidden");
      return;
    }
    if (err) err.classList.add("hidden");

    const bmi = w / (h * h);
    lastBMI = Math.round(bmi * 10) / 10;
    const cat = categorise(bmi);

    $("bmi-value").textContent = lastBMI.toFixed(1);
    const catEl = $("bmi-category");
    catEl.textContent = cat.label;
    catEl.style.color = cat.color;
    $("bmi-message").textContent = cat.msg;
    positionMarker(bmi);
    $("bmi-result").classList.remove("hidden");
    $("bmi-result").scrollIntoView({ behavior: "smooth", block: "nearest" });

    // pre-fill case-history if empty
    const goal = $("ch-goal");
    if (goal && cat.label === "Obese") goal.value = "weight-loss";
  });

  /* ---- Case-history intake ---- */
  const CONDITION_TIP = {
    "obesity":  "For weight, we build a home-food plan around your routine — no crash dieting, no meal-replacement shakes.",
    "pcod":     "For PCOD/PCOS, the focus is balancing meals to support hormones, insulin and regular cycles — gently and sustainably.",
    "thyroid":  "For thyroid, we plan meals that work with your reports to steady energy, digestion and weight.",
    "diabetes": "For blood sugar, we design familiar Indian meals that keep your numbers steady without fear at every meal.",
    "hormonal": "For hormonal balance, we settle meals, sleep and stress-linked eating so the symptoms you've normalised finally ease.",
    "general":  "We start with your goals and everyday routine, then build a natural, home-cooked plan you can actually enjoy."
  };
  const CONDITION_LABEL = {
    obesity: "weight / obesity", pcod: "PCOD / PCOS", thyroid: "thyroid",
    diabetes: "diabetes / blood sugar", hormonal: "hormonal balance", general: "general wellness"
  };

  const chSubmit = $("ch-submit");
  if (chSubmit) {
    chSubmit.addEventListener("click", (e) => {
      e.preventDefault();
      const name = ($("ch-name").value || "").trim();
      const age = ($("ch-age").value || "").trim();
      const genderEl = document.querySelector('input[name="ch-gender"]:checked');
      const gender = genderEl ? genderEl.value : "";
      const condition = $("ch-condition").value;
      const goal = $("ch-goal").value;

      const err = $("ch-error");
      if (!name || !condition || !goal) { if (err) err.classList.remove("hidden"); return; }
      if (err) err.classList.add("hidden");

      const bmiLine = lastBMI ? `My BMI is about ${lastBMI.toFixed(1)}. ` : "";
      // On-page personalized next step
      $("ch-greeting").textContent = `Thanks, ${name.split(" ")[0]} — here's your next step`;
      $("ch-tip").textContent = CONDITION_TIP[condition] || CONDITION_TIP.general;
      $("ch-summary").innerHTML =
        `Based on what you shared${lastBMI ? ` (BMI ${lastBMI.toFixed(1)})` : ""}, a personalized plan for ` +
        `<strong>${CONDITION_LABEL[condition]}</strong> focused on <strong>${goal.replace(/-/g, " ")}</strong> ` +
        `is the right starting point. Send your details to Dr. Pinal and she'll take it from there.`;

      // WhatsApp deep link, pre-filled with the intake summary
      const msg =
        `Hi Dr. Pinal, I just used the BMI & Case History tool on your website.\n\n` +
        `Name: ${name}\n` +
        (age ? `Age: ${age}\n` : "") +
        (gender ? `Gender: ${gender}\n` : "") +
        `Main concern: ${CONDITION_LABEL[condition]}\n` +
        `Goal: ${goal.replace(/-/g, " ")}\n` +
        bmiLine +
        `\nI'd like to book a consultation.`;

      const wa = $("ch-wa");
      wa.setAttribute("href", waUrl(msg));
      wa.setAttribute("target", "_blank");
      wa.setAttribute("rel", "noopener");

      const form = $("ch-form");
      if (form) {
        if (CONFIG.googleFormUrl) {
          form.setAttribute("href", CONFIG.googleFormUrl);
          form.classList.remove("hidden");
        } else {
          form.classList.add("hidden");
        }
      }

      $("ch-result").classList.remove("hidden");
      $("ch-result").scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
  }
})();
