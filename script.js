// ===== الإعدادات =====
const WHATSAPP = "201030922683"; // حط رقم العيادة هنا

const $ = (id) => document.getElementById(id);

function addButton(parent, text, onClick) {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = text;
    button.onclick = onClick;
    parent.append(button);
    return button;
}

// ===== مراحل الزرعة =====
const steps = [
    ["الاستشارة", "سنة ناقصة، والعضم مكانها ممكن يقل مع الوقت."],
    ["الزرعة", "مسمار تيتانيوم بيتثبت في العضم وبياخد وقت يلتحم."],
    ["الدعامة", "وصلة صغيرة بتتركب فوق الزرعة."],
    ["التاج", "السنة الجديدة، بلونها وشكلها المناسب لسنانك."],
];

function showStep(index) {
    $("t").textContent = steps[index][1];
    document.querySelectorAll("#trip .p").forEach((part) => {
        part.classList.toggle("on", Number(part.dataset.s) <= index);
    });
    [...$("tabs").children].forEach((tab, i) => {
        tab.setAttribute("aria-pressed", i === index);
    });
}

steps.forEach(([name], i) => addButton($("tabs"), name, () => showStep(i)));
showStep(0);

// ===== قبل وبعد =====
const cases = [
    { name: "حالة 01: زرعة سنة واحدة", teeth: 3, missing: [1], implants: [1] },
    {
        name: "حالة 02: كوبري على زرعات",
        teeth: 5,
        missing: [1, 2, 3],
        implants: [1, 3],
    },
    {
        name: "حالة 03: دعم الفك الكامل",
        teeth: 6,
        missing: [0, 1, 2, 3, 4, 5],
        implants: [0, 2, 3, 5],
    },
];

function drawCase(data, after) {
    const width = 480 / data.teeth;
    let roots = "",
        crowns = "",
        metal = "";

    for (let i = 0; i < data.teeth; i++) {
        const x = 80 + width * (i + 0.5);
        const s = Math.min(width / 110, 1);
        const missing = data.missing.includes(i);

        if (!missing) {
            roots += `<path transform="translate(${x} 150) scale(${s} 1)" fill="url(#root)" stroke="#a98a5c"
        d="M-36 0H36C34 45 34 112 20 122C9 126 8 70 0 55C-8 70-9 126-20 122C-34 112-34 45-36 0Z"/>`;
        }
        if (after && data.implants.includes(i)) {
            let threads = "";
            for (let y = 172; y < 268; y += 10) {
                threads += `<path d="M-19 ${y + 5}L19 ${y - 2}V${y + 2}L-19 ${y + 9}Z" fill="url(#metal)" stroke="#4c5a6c" stroke-width=".6"/>`;
            }
            metal += `<g transform="translate(${x} 0) scale(${Math.max(s, 0.75)} 1)">
        <path d="M-15 165H15L12 262Q0 284-12 262Z" fill="url(#metal)"/>${threads}
        <path d="M-17 146H17L15 168H-15Z" fill="url(#metal)" stroke="#4c5a6c"/></g>`;
        }
        if (!missing || after) {
            crowns += `<g transform="translate(${x} 0) scale(${width / 104} 1)">
        <path fill="url(#enamel)" stroke="#bfae8c" d="M-44 148C-52 112-55 78-38 66Q-24 56-10 70Q0 62 12 70Q27 55 40 68C56 84 50 116 43 148Q0 164-44 148Z"/>
        <path fill="none" stroke="#c9b894" stroke-width="2" d="M-24 76Q-8 90 0 78Q10 92 26 76"/></g>`;
        }
    }

    return `<svg viewBox="0 0 640 340" role="img" aria-label="${after ? "بعد" : "قبل"} التعويض">
    <defs>
      <radialGradient id="bg"><stop offset="0" stop-color="#17406c"/><stop offset="1" stop-color="#06182e"/></radialGradient>
      <linearGradient id="enamel" x1="0" x2="1" y2="1"><stop offset="0" stop-color="#fffdf7"/><stop offset=".6" stop-color="#f1e8d2"/><stop offset="1" stop-color="#cfc0a0"/></linearGradient>
      <linearGradient id="root" x1="0" x2="1"><stop offset="0" stop-color="#c9ab78"/><stop offset=".5" stop-color="#f0ddb4"/><stop offset="1" stop-color="#bd9c68"/></linearGradient>
      <linearGradient id="metal" x1="0" x2="1"><stop offset="0" stop-color="#56667a"/><stop offset=".4" stop-color="#f4f7fa"/><stop offset=".7" stop-color="#a3b1c1"/><stop offset="1" stop-color="#4f5f73"/></linearGradient>
      <linearGradient id="gum" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f2a6a8"/><stop offset="1" stop-color="#c96a77"/></linearGradient>
      <pattern id="bone" width="23" height="19" patternUnits="userSpaceOnUse">
        <rect width="23" height="19" fill="#d9c29a"/>
        <ellipse cx="5" cy="5" rx="3.6" ry="2.6" fill="#8d714a"/><ellipse cx="16" cy="9" rx="2.4" ry="3.4" fill="#9c8058"/>
        <ellipse cx="8" cy="15" rx="2.8" ry="1.8" fill="#846843"/><circle cx="20" cy="2" r="1.4" fill="#a68a60"/>
      </pattern>
    </defs>
    <rect width="640" height="340" fill="url(#bg)"/>
    <path d="M70 148Q320 128 570 148L552 270Q540 305 490 308Q320 322 150 308Q100 305 88 270Z" fill="url(#bone)" stroke="#efdcb6" stroke-width="7"/>
    ${roots}${metal}
    <path d="M68 140Q120 126 180 144T320 140T460 144T572 140L568 178Q510 164 450 182T320 172T190 182T72 176Z" fill="url(#gum)" opacity=".88"/>
    ${crowns}
  </svg>`;
}

function setLayer(layer, data, number, after) {
    layer.innerHTML = drawCase(data, after);
    // لو حطيت صورة حقيقية في فولدر images هتظهر مكان الرسمة
    const photo = new Image();
    photo.alt = after ? "بعد التعويض" : "قبل التعويض";
    photo.onload = () => {
        if (layer.dataset.case === String(number)) layer.replaceChildren(photo);
    };
    layer.dataset.case = number;
    photo.src = `images/case${number}-${after ? "after" : "before"}.jpg`;
}

function showCase(index) {
    setLayer($("before"), cases[index], index + 1, false);
    setLayer($("after"), cases[index], index + 1, true);
    [...$("cases").children].forEach((button, i) =>
        button.setAttribute("aria-pressed", i === index),
    );
}

cases.forEach((item, i) => addButton($("cases"), item.name, () => showCase(i)));
showCase(0);

function moveSlider() {
    const value = $("r").value;
    $("before").style.clipPath = `inset(0 ${100 - value}% 0 0)`;
    $("line").style.left = `${value}%`;
}

$("r").oninput = moveSlider;
moveSlider();

// ===== أسئلة حالتك =====
const questions = [
    ["كام سنة ناقصة؟", ["سنة واحدة", "كذا سنة", "الفك كله"]],
    ["من إمتى؟", ["أقل من سنة", "أكتر من سنة", "مش فاكر"]],
    ["تفضّل حاجة", ["ثابتة", "مش فارقة", "مش متأكد"]],
];
const results = [
    "زرعة مفردة",
    "كوبري على زرعات",
    "دعم الفك الكامل أو طقم مثبت",
];
let answers = [];

function showQuiz() {
    const box = $("q");
    const current = answers.length;

    if (current < questions.length) {
        const [title, options] = questions[current];
        box.innerHTML = `<small>الخطوة ${current + 1} من ${questions.length}</small><h3>${title}</h3>`;
        options.forEach((option, i) =>
            addButton(box, option, () => {
                answers.push(i);
                showQuiz();
            }),
        );
    } else {
        box.innerHTML = `<h3>ممكن تناقش مع الدكتور: ${results[answers[0]]}</h3>
      <p>ده مجرد توجيه، والقرار بعد الكشف والأشعة.</p>`;
        addButton(box, "ابدأ من الأول", () => {
            answers = [];
            showQuiz();
        });
    }
}

showQuiz();

// ===== الحجز على واتساب =====
$("send").onclick = () => {
    const name = $("n").value.trim();
    const phone = $("m").value.trim();

    if (!name || phone.replace(/[^0-9٠-٩]/g, "").length < 10) {
        $("err").textContent = "اكتب اسمك ورقم موبايل صحيح.";
        return;
    }

    $("err").textContent = "";
    const note = $("note").value.trim();
    const message = [
        "عايز أحجز استشارة زراعة",
        `الاسم: ${name}`,
        `الموبايل: ${phone}`,
        `الوضع الحالي: ${$("status").value}`,
        note && `ملاحظة: ${note}`,
    ]
        .filter(Boolean)
        .join("\n");
    window.open(
        `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`,
        "_blank",
    );
};

// ===== الخط تحت القسم اللي إنت فيه =====
const subLinks = [...document.querySelectorAll("nav .sub a")];

function markSection() {
    let current = subLinks[0];
    subLinks.forEach((link) => {
        const section = document.querySelector(link.getAttribute("href"));
        if (section.getBoundingClientRect().top <= 150) current = link;
    });
    subLinks.forEach((link) => link.classList.toggle("active", link === current));
}

window.addEventListener("scroll", markSection, { passive: true });
markSection();

// ===== الخط المتموج بيترسم مع السكرول =====
const wave = $("wave");

function drawWave() {
    const top = wave.ownerSVGElement.getBoundingClientRect().top;
    const progress = (window.innerHeight - top) / (window.innerHeight * 0.7);
    wave.style.strokeDashoffset = 1 - Math.min(Math.max(progress, 0), 1);
}

window.addEventListener("scroll", drawWave, { passive: true });
drawWave();

// ===== صور حقيقية في قسم الرحلة =====
const stepPhotos = [
    "images/case1-before.jpg",
    "images/step2.jpg",
    "images/step3.jpg",
    "images/case1-after.jpg",
];
const stepSvg = document.querySelector("#trip svg");
const stepImg = document.createElement("img");
stepImg.className = "step-photo";
stepImg.hidden = true;
stepSvg.after(stepImg);

// لو الصورة مش موجودة، الرسمة بتفضل مكانها
stepImg.onload = () => {
    stepImg.hidden = false;
    stepSvg.style.display = "none";
};
stepImg.onerror = () => {
    stepImg.hidden = true;
    stepSvg.style.display = "";
};

function showPhoto(index) {
    stepImg.alt = steps[index][0];
    stepImg.src = stepPhotos[index];
}

[...$("tabs").children].forEach((tab, i) => {
    tab.addEventListener("click", () => showPhoto(i));
});
showPhoto(0);