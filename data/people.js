// Bang Lab — people. Newest members go at the END of "members" (admin stays last).
// When someone leaves: delete their line from "members" and add a line at the TOP of "alumni".
// Photos: img/people/<name>.jpg (about 500 px wide). Leave photo: "" to show initials.

window.LAB = window.LAB || {};

LAB.members = [
    { name: "Trinh Nguyen", ko: "응웬티찐", role: "Postdoctoral fellow, Ph.D.", email: "trinh.nguyen@snu.ac.kr", photo: "img/people/nguyen.jpg" },
    { name: "Wonwoo Choi", ko: "최원우", role: "PhD student, M.S.", email: "cow9903@snu.ac.kr", photo: "img/people/choi.jpg" },
    { name: "Ye-Eun Ra", ko: "라예은", role: "MS/PhD student", email: "rye0909@snu.ac.kr", photo: "img/people/ra.jpg" },
    { name: "Hyun Ki Shin", ko: "신현기", role: "MS/PhD student", email: "egl2718@snu.ac.kr", photo: "img/people/shin.jpg" },
    { name: "Yu-Kyung Kim", ko: "김유경", role: "MS/PhD student", email: "kim.60@snu.ac.kr", photo: "img/people/kim.jpg" },
    { name: "SeungTaek Park", ko: "박승택", role: "MS/PhD student", email: "ybstjg@snu.ac.kr", photo: "img/people/parkst.jpg" },
    { name: "Junehee Park", ko: "박준희", role: "MS/PhD student", email: "creamsoda@snu.ac.kr", photo: "img/people/parkjh.jpg" },
    { name: "Eunsoo Lee", ko: "이은수", role: "MS/PhD student", email: "sl1101@snu.ac.kr", photo: "img/people/lee.jpg" },
    { name: "Haewon Bae", ko: "배해원", role: "MS/PhD student", email: "haewon1703@snu.ac.kr", photo: "img/people/bae.jpg" },
    { name: "Suhyun Kwon", ko: "권수현", role: "Lab administrator", email: "rabinnewya@snu.ac.kr", phone: "02-740-8314", photo: "" }
  ];

// years: time in the lab. now: where they went next (leave "" if unknown).
LAB.alumni = [
    { name: "Duhyun Ko, Ph.D.", role: "Postdoctoral fellow", years: "2022–2023", now: "Harvard T.H. Chan School of Public Health" },
    { name: "Sebum Lee, M.S.", role: "M.S. student", years: "2023–2026", now: "" },
    { name: "Jeremy Kwon", role: "Fulbright visiting scholar", years: "2024–2025", now: "" },
    { name: "Mingyu Cho", role: "Undergraduate researcher", years: "2024–2025", now: "M.D. student, Seoul National University College of Medicine" }
  ];
