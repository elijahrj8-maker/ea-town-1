// What an EA is and how to become one: the video, then the same steps in writing with the official links. Checked on irs.gov December 27, 2026.
(function () {
  "use strict";
  var el = SIE.el, root = document.getElementById("become"), first = LEARN.next(SIE.bests()) || LEARN.order()[0];
  var IRS = "https://www.irs.gov/tax-professionals/";
  var video = el("video", { controls: "", playsinline: "", preload: "metadata", poster: "media/become-an-ea.jpg", src: "media/become-an-ea.mp4", "aria-label": "What an enrolled agent is and how to become one", width: 540, height: 960 });
  function part(icon, title, body, url, link) {
    return el("li", { class: "card" }, [el("span", { class: "mark" }, SIE.icon(icon)), el("div", {}, [el("h2", {}, title)].concat(body.map(function (t) { return el("p", {}, t); }), url ? el("p", {}, el("a", { href: url }, link)) : []))]);
  }
  var PARTS = [
    part("star", "What an EA is", ["An enrolled agent is a tax expert licensed by the IRS. It's the highest credential the IRS awards.", "EAs, CPAs and lawyers can represent any taxpayer, on any tax matter, before any IRS office. Most other tax preparers can't."], IRS + "enrolled-agents/enrolled-agent-information", "Read about EAs on irs.gov"),
    part("town", "What they do", ["They prepare tax returns for people and businesses, help clients plan ahead, answer IRS letters and audits, set up payment plans, and handle appeals.", "The license is for dealing with the IRS. Tax Court has its own rules about who can represent people there."]),
    part("sun", "Why people become one", ["The IRS rules don't ask for a college degree or work experience. You need to be 18 or older.", "It's a federal license, so it isn't tied to one state. You can work for a tax or accounting firm, or run your own business. Pay depends on where you work, your clients and your experience, and no license guarantees a job. If you'll prepare returns on your own, check your state's rules too."]),
    part("check", "Step 1: Get a PTIN", ["This is your preparer tax ID number, and you need it before you can sign up for the exam. Applying online takes about 15 minutes and costs $18.75."], IRS + "ptin-requirements-for-tax-return-preparers", "Get a PTIN on irs.gov"),
    part("exam", "Step 2: Pass three exams", ["Part 1 is individuals, Part 2 is businesses, and Part 3 is representing clients and the rules of the job. Take them in any order, on different days if you like.", "Each has 100 multiple-choice questions, lasts 3.5 hours and costs $317. A company called PSI gives the exam. Use the link on the IRS page to book it, and bring a government photo ID that matches your name exactly.", "Testing usually runs from May through February, with four tries per part. There's no testing in March and April. When you pass one part, you have three years to pass the others."], IRS + "enrolled-agents/become-an-enrolled-agent", "See the steps and book on irs.gov"),
    part("review", "Step 3: Send Form 23", ["Apply within one year of passing your last exam. You can do it online at Pay.gov. The fee is $140."], IRS + "enrolled-agents/become-an-enrolled-agent", "Find Form 23 on irs.gov"),
    part("alert", "Step 4: Pass the IRS check", ["The IRS checks that you've filed your own tax returns and don't owe tax without a payment plan. It also checks for a criminal record. A recent felony for a tax crime or dishonesty can be a problem.", "This usually takes about 60 days. You aren't an EA until the IRS approves you."]),
    part("calendar", "Then keep your license", ["Take at least 72 hours of approved classes every three years. That means at least 16 hours each year, including 2 on ethics. Renew your PTIN every year and your EA status every three years."], IRS + "enrolled-agents/maintain-your-enrolled-agent-status", "See the renewal rules"),
    part("cards", "What it costs", ["$18.75 for the PTIN, $951 for three exams and $140 for Form 23. That's $1,109.75 in fees if you pass each part on the first try. Study materials and extra tries cost more."]),
    part("play", "Start with Part 1", ["This site teaches Part 1, one story at a time. It can't promise you'll pass."], SIE.link(first), "Go to your next lesson")];
  root.append(el("div", { class: "wrap title" }, [el("h1", {}, "What is an EA, and how do you become one?"), el("p", {}, "Follow Mia from a scary IRS letter to her own license, in two and a half minutes.")]),
    el("div", { class: "wrap stage" }, [el("div", { class: "screen" }, video), el("div", { class: "side" }, [el("ol", { class: "how-steps" }, PARTS),
      el("p", { class: "muted" }, "Fees and rules checked on irs.gov on December 27, 2026. They can change, so check irs.gov before you pay for anything. " + TOWN.disclaimer)])]));
})();
