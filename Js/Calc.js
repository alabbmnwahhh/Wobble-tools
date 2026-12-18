const allbtns = document.querySelectorAll(".key");
const p = document.querySelector(".p");
const del = document.querySelector(".del");
const ondel = document.querySelector(".ondel");
const eql = document.querySelector(".eql");

let intext = "";

// عرض الرقم
function show() {
  p.textContent = intext || "0";
}

// جلب آخر رقم
function getLastNumber() {
  return intext.match(/-?\d*\.?\d+$/);
}

// الأزرار
allbtns.forEach(function(key) {
  key.addEventListener("click", function() {
    let value = key.textContent;

    if (value === "%") {
      percent();
    }
    else if (value === "±") {
      toggleSign();
    }
    else {
      addValue(value);
    }

    show();
  });
});

// إضافة الأرقام والعمليات
function addValue(value) {
  let last = intext.slice(-1);
  let operators = ["+", "-", "×", "÷"];

  if (operators.includes(value)) {
    if (operators.includes(last)) {
      if (value === "-" && last !== "-") {
        intext += value;
      } else {
        intext = intext.slice(0, -1) + value;
      }
    } else {
      intext += value;
    }
    return;
  }

  if (value === ".") {
    let match = intext.match(/\d*\.?\d+$/);

    if (match && match[0].includes(".")) return;

    if (!match) intext += "0";
  }

  intext += value;
}

// النسبة المئوية
function percent() {
  let match = getLastNumber();

  if (!match) return;

  let start = intext.slice(0, -match[0].length);

  intext = start + String(Number(match[0]) / 100);
}

// تبديل السالب والموجب
function toggleSign() {
  let match = getLastNumber();

  if (!match) {
    if (!intext || ["+", "-", "×", "÷"].includes(intext.slice(-1))) {
      intext += "-";
    }
    return;
  }

  let start = intext.slice(0, -match[0].length);
  let number = Number(match[0]);

  intext = start + String(-number);
}

// C حذف آخر حرف
ondel.addEventListener("click", function() {
  intext = intext.slice(0, -1);
  show();
});

// AC حذف الكل
del.addEventListener("click", function() {
  intext = "";
  show();
});

// حساب العمليات بدون eval
function calculate(source) {
  let s = source.replace(/×/g, "*").replace(/÷/g, "/");

  let parts = s.match(/\d+\.?\d*|\.\d+|[()+\-*/]/g) || [];

  if (parts.join("") !== s || !parts.length) {
    throw Error("خطأ");
  }

  let i = 0;

  function primary() {
    if (parts[i] === "+") {
      i++;
      return primary();
    }

    if (parts[i] === "-") {
      i++;
      return -primary();
    }

    if (parts[i] === "(") {
      i++;
      let value = expression();

      if (parts[i] !== ")") throw Error("خطأ");

      i++;
      return value;
    }

    let n = parts[i++];

    if (!n || !/^(\d+\.?\d*|\.\d+)$/.test(n)) {
      throw Error("خطأ");
    }

    return Number(n);
  }

  function term() {
    let value = primary();

    while (parts[i] === "*" || parts[i] === "/") {
      let op = parts[i++];
      let next = primary();

      if (op === "/" && next === 0) {
        throw Error("لا يمكن القسمة على صفر");
      }

      value = op === "*" ? value * next : value / next;
    }

    return value;
  }

  function expression() {
    let value = term();

    while (parts[i] === "+" || parts[i] === "-") {
      let op = parts[i++];
      let next = term();

      value = op === "+" ? value + next : value - next;
    }

    return value;
  }

  let answer = expression();

  if (i !== parts.length || !Number.isFinite(answer)) {
    throw Error("خطأ");
  }

  return Number(answer.toPrecision(12));
}

// زر =
eql.addEventListener("click", function() {
  try {
    intext = String(calculate(intext));
    show();
  }
  catch {
    p.textContent = "Error";
  }
});
