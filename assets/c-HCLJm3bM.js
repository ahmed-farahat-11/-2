/*!
 * Copyright (c) 2025-2026 Medestra Medical Digital Marketing (https://medestra.me)
 * All Rights Reserved. Proprietary & Confidential | Tax Reg. No. 773-830-537
 * Unauthorized copying, scraping, reverse-engineering, or AI cloning is strictly prohibited.
 * See https://medestra.me/COPYRIGHT.txt
 */
import{r as l,j as e}from"./c-DUuaX3fZ.js";import{H as j}from"./m-C7o2Xj4j.js";import"./c-B-0eV2cV.js";import"./c-5TUU8ZJb.js";import"./c-Bd7OQsHt.js";import"./c-BT5qWS0a.js";const r=11,N=()=>{const[s,d]=l.useState(0),[c,o]=l.useState(null),n=l.useCallback(a=>{a<0||a>=r||d(a)},[]);l.useEffect(()=>{const a=i=>{i.key==="ArrowLeft"||i.key===" "||i.key==="PageDown"?(i.preventDefault(),d(t=>Math.min(r-1,t+1))):(i.key==="ArrowRight"||i.key==="PageUp")&&(i.preventDefault(),d(t=>Math.max(0,t-1)))};return window.addEventListener("keydown",a),()=>window.removeEventListener("keydown",a)},[]);const h=a=>{o(a.changedTouches[0].screenX)},x=a=>{if(c===null)return;const i=c-a.changedTouches[0].screenX;Math.abs(i)>50&&(i<0?n(s+1):n(s-1)),o(null)},p=`${(s+1)/r*100}%`;return e.jsxs("div",{dir:"rtl",lang:"ar",className:"dr-salah-root",onTouchStart:h,onTouchEnd:x,children:[e.jsxs(j,{children:[e.jsx("title",{children:"Medestra - خطة إعلانات جوجل | د. صلاح قاري"}),e.jsx("meta",{name:"robots",content:"noindex, nofollow, noarchive"}),e.jsx("link",{href:"https://fonts.googleapis.com/css2?family=Cairo:wght@300;400;600;700;900&display=swap",rel:"stylesheet"})]}),e.jsx("style",{children:`
        .dr-salah-root, .dr-salah-root * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
          cursor: auto !important;
        }
        .dr-salah-root button {
          cursor: pointer !important;
        }
        .dr-salah-root {
          --blue: #00AEEF;
          --red: #FF3B4E;
          --yellow: #FFC629;
          --green: #7AC143;
          --dark: #1A2B48;
          --light: #F7F9FC;
          --gray: #6B7A90;
          font-family: 'Cairo', 'Thmanyah Sans', sans-serif;
          background: var(--light);
          color: var(--dark);
          overflow: hidden;
          height: 100vh;
          width: 100vw;
          position: fixed;
          inset: 0;
          z-index: 99999;
        }
        .dr-salah-root .deck {
          position: relative;
          width: 100%;
          height: 100%;
        }
        .dr-salah-root .slide {
          position: absolute;
          inset: 0;
          padding: 60px 80px 95px;
          display: none;
          flex-direction: column;
          justify-content: center;
          background: var(--light);
          animation: drSalahFade 0.45s ease;
          overflow-y: auto;
        }
        .dr-salah-root .slide.active {
          display: flex;
        }
        @keyframes drSalahFade {
          from { opacity: 0; transform: translateY(15px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .dr-salah-root .brand-bar {
          position: fixed;
          top: 0;
          right: 0;
          left: 0;
          height: 8px;
          display: flex;
          z-index: 101;
        }
        .dr-salah-root .brand-bar span { flex: 1; }
        .dr-salah-root .brand-bar span:nth-child(1) { background: var(--blue); }
        .dr-salah-root .brand-bar span:nth-child(2) { background: var(--red); }
        .dr-salah-root .brand-bar span:nth-child(3) { background: var(--yellow); }
        .dr-salah-root .brand-bar span:nth-child(4) { background: var(--green); }
        .dr-salah-root .cover {
          align-items: center;
          text-align: center;
          background: linear-gradient(135deg, #ffffff 0%, #eaf7fd 100%);
        }
        .dr-salah-root .logo-text {
          font-size: 90px;
          font-weight: 900;
          letter-spacing: -2px;
          direction: ltr;
          margin-bottom: 20px;
          background: linear-gradient(90deg, var(--blue), var(--green));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .dr-salah-root .cover h1 {
          font-size: 38px;
          font-weight: 700;
          color: var(--dark);
          margin-bottom: 8px;
        }
        .dr-salah-root .cover .en-sub {
          font-size: 16px;
          color: var(--gray);
          font-weight: 400;
          direction: ltr;
          margin-bottom: 18px;
        }
        .dr-salah-root .cover p {
          font-size: 19px;
          color: var(--gray);
          max-width: 720px;
          line-height: 1.8;
        }
        .dr-salah-root .cover .en-desc {
          font-size: 14px;
          color: #9aa7b8;
          direction: ltr;
          max-width: 680px;
          line-height: 1.6;
          margin-top: 8px;
        }
        .dr-salah-root .pill {
          display: inline-block;
          margin-top: 32px;
          background: var(--blue);
          color: #fff;
          padding: 12px 34px;
          border-radius: 50px;
          font-weight: 600;
          font-size: 16px;
        }
        .dr-salah-root .slide-title {
          font-size: 32px;
          font-weight: 700;
          margin-bottom: 4px;
          color: var(--dark);
          position: relative;
          padding-right: 22px;
        }
        .dr-salah-root .slide-title::before {
          content: "";
          position: absolute;
          right: 0;
          top: 8px;
          bottom: 8px;
          width: 8px;
          border-radius: 4px;
          background: linear-gradient(180deg, var(--blue), var(--green));
        }
        .dr-salah-root .title-en {
          font-size: 14px;
          color: #9aa7b8;
          font-weight: 400;
          direction: ltr;
          padding-right: 22px;
          margin-bottom: 24px;
        }
        .dr-salah-root .grid {
          display: grid;
          gap: 22px;
        }
        .dr-salah-root .g2 { grid-template-columns: 1fr 1fr; }
        .dr-salah-root .g3 { grid-template-columns: repeat(3, 1fr); }
        .dr-salah-root .card {
          background: #fff;
          border-radius: 18px;
          padding: 26px;
          box-shadow: 0 6px 24px rgba(26, 43, 72, 0.07);
          border-top: 4px solid var(--blue);
          transition: 0.25s;
        }
        .dr-salah-root .card:hover {
          transform: translateY(-4px);
          box-shadow: 0 12px 30px rgba(26, 43, 72, 0.12);
        }
        .dr-salah-root .card.red { border-top-color: var(--red); }
        .dr-salah-root .card.yellow { border-top-color: var(--yellow); }
        .dr-salah-root .card.green { border-top-color: var(--green); }
        .dr-salah-root .card h3 {
          font-size: 18px;
          margin-bottom: 4px;
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .dr-salah-root .card .en-h {
          font-size: 12px;
          color: #9aa7b8;
          direction: ltr;
          margin: 0 0 12px 48px;
        }
        .dr-salah-root .card p {
          color: var(--gray);
          font-size: 15px;
          line-height: 1.8;
        }
        .dr-salah-root .card .en-p {
          color: #a7b3c2;
          font-size: 12px;
          direction: ltr;
          line-height: 1.5;
          margin-top: 6px;
        }
        .dr-salah-root .icon {
          width: 38px;
          height: 38px;
          border-radius: 10px;
          flex-shrink: 0;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          background: rgba(0, 174, 239, 0.12);
          color: var(--blue);
        }
        .dr-salah-root .icon svg {
          width: 20px;
          height: 20px;
          stroke: currentColor;
          fill: none;
          stroke-width: 2;
          stroke-linecap: round;
          stroke-linejoin: round;
        }
        .dr-salah-root .card.red .icon { background: rgba(255, 59, 78, 0.12); color: var(--red); }
        .dr-salah-root .card.yellow .icon { background: rgba(255, 198, 41, 0.18); color: #c99a00; }
        .dr-salah-root .card.green .icon { background: rgba(122, 193, 67, 0.15); color: #5a9120; }
        .dr-salah-root ul.clean {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 14px;
        }
        .dr-salah-root ul.clean li {
          background: #fff;
          padding: 18px 22px;
          border-radius: 14px;
          box-shadow: 0 4px 16px rgba(26, 43, 72, 0.06);
          display: flex;
          gap: 16px;
          align-items: flex-start;
          font-size: 15px;
          line-height: 1.7;
        }
        .dr-salah-root ul.clean li .num {
          width: 30px;
          height: 30px;
          flex-shrink: 0;
          border-radius: 50%;
          background: var(--blue);
          color: #fff;
          font-weight: 700;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 14px;
        }
        .dr-salah-root ul.clean li:nth-child(2) .num { background: var(--red); }
        .dr-salah-root ul.clean li:nth-child(3) .num { background: var(--yellow); color: #5a4400; }
        .dr-salah-root ul.clean li:nth-child(4) .num { background: var(--green); }
        .dr-salah-root ul.clean li b { color: var(--dark); }
        .dr-salah-root ul.clean li .en-p {
          display: block;
          color: #a7b3c2;
          font-size: 12px;
          direction: ltr;
          line-height: 1.5;
          margin-top: 6px;
        }
        .dr-salah-root .kpi-row {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 20px;
          margin-top: 10px;
        }
        .dr-salah-root .kpi {
          background: #fff;
          border-radius: 18px;
          padding: 26px 20px;
          text-align: center;
          box-shadow: 0 6px 24px rgba(26, 43, 72, 0.07);
        }
        .dr-salah-root .kpi .icon { margin: 0 auto 12px; }
        .dr-salah-root .kpi .lbl { font-size: 15px; font-weight: 600; color: var(--dark); }
        .dr-salah-root .kpi .en-l { font-size: 12px; color: #9aa7b8; direction: ltr; margin-top: 4px; }
        .dr-salah-root table {
          width: 100%;
          border-collapse: separate;
          border-spacing: 0 10px;
        }
        .dr-salah-root th {
          background: var(--dark);
          color: #fff;
          padding: 14px;
          font-size: 15px;
          text-align: right;
          font-weight: 600;
        }
        .dr-salah-root th:first-child { border-radius: 0 12px 12px 0; }
        .dr-salah-root th:last-child { border-radius: 12px 0 0 12px; }
        .dr-salah-root th .en-th {
          display: block;
          font-size: 11px;
          font-weight: 400;
          opacity: 0.7;
          direction: ltr;
          margin-top: 2px;
        }
        .dr-salah-root td {
          background: #fff;
          padding: 16px 14px;
          font-size: 15px;
          box-shadow: 0 4px 16px rgba(26, 43, 72, 0.05);
          vertical-align: top;
        }
        .dr-salah-root td:first-child {
          border-radius: 0 12px 12px 0;
          font-weight: 700;
          color: var(--blue);
        }
        .dr-salah-root td:last-child { border-radius: 12px 0 0 12px; }
        .dr-salah-root td .en-td {
          display: block;
          font-size: 12px;
          color: #a7b3c2;
          font-weight: 400;
          direction: ltr;
          margin-top: 3px;
        }
        .dr-salah-root .cta {
          align-items: center;
          text-align: center;
          background: linear-gradient(135deg, var(--dark), #24406b);
          color: #fff;
        }
        .dr-salah-root .cta h1 { font-size: 40px; font-weight: 900; margin-bottom: 6px; }
        .dr-salah-root .cta .en-sub { font-size: 16px; opacity: 0.6; direction: ltr; margin-bottom: 16px; }
        .dr-salah-root .cta p { font-size: 19px; opacity: 0.85; max-width: 660px; line-height: 1.8; }
        .dr-salah-root .cta .en-desc { font-size: 13px; opacity: 0.5; direction: ltr; max-width: 620px; line-height: 1.6; margin-top: 8px; }
        .dr-salah-root .cta .pill { background: var(--green); margin-top: 35px; font-size: 17px; padding: 14px 40px; }
        .dr-salah-root .nav {
          position: fixed;
          bottom: 24px;
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          align-items: center;
          gap: 18px;
          z-index: 99;
          background: #fff;
          padding: 10px 20px;
          border-radius: 50px;
          box-shadow: 0 8px 30px rgba(26, 43, 72, 0.15);
        }
        .dr-salah-root .nav button {
          border: none;
          background: var(--blue);
          color: #fff;
          width: 38px;
          height: 38px;
          border-radius: 50%;
          font-size: 18px;
          transition: 0.2s;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .dr-salah-root .nav button:hover { background: var(--dark); }
        .dr-salah-root .nav button:disabled { opacity: 0.35; cursor: not-allowed !important; }
        .dr-salah-root .nav .counter {
          font-weight: 700;
          font-size: 15px;
          color: var(--dark);
          min-width: 65px;
          text-align: center;
          direction: ltr;
        }
        .dr-salah-root .progress {
          position: fixed;
          top: 8px;
          right: 0;
          height: 4px;
          background: var(--green);
          z-index: 100;
          transition: width 0.3s ease;
        }
        @media (max-width: 900px) {
          .dr-salah-root .slide { padding: 36px 20px 100px; justify-content: flex-start; }
          .dr-salah-root .slide.cover, .dr-salah-root .slide.cta { justify-content: center; }
          .dr-salah-root .logo-text { font-size: 56px; }
          .dr-salah-root .cover h1, .dr-salah-root .cta h1 { font-size: 26px; }
          .dr-salah-root .slide-title { font-size: 23px; }
          .dr-salah-root .g2, .dr-salah-root .g3, .dr-salah-root .kpi-row { grid-template-columns: 1fr; }
          .dr-salah-root .grid { gap: 14px; }
          .dr-salah-root table { font-size: 13px; }
        }
      `}),e.jsxs("div",{className:"brand-bar",children:[e.jsx("span",{}),e.jsx("span",{}),e.jsx("span",{}),e.jsx("span",{})]}),e.jsx("div",{className:"progress",style:{width:p}}),e.jsxs("div",{className:"deck",children:[e.jsxs("section",{className:`slide cover ${s===0?"active":""}`,children:[e.jsx("div",{className:"logo-text",children:"Medestra"}),e.jsx("h1",{children:"خطة التسويق الرقمي لنمو العيادة"}),e.jsx("div",{className:"en-sub",children:"Digital Marketing Plan for Clinic Growth"}),e.jsx("p",{children:"استقطاب مرضى علاج الدوالي في جدة عبر إعلانات جوجل — بتركيز على الحجوزات الفعلية والعائد على الاستثمار، وليس مجرد الضغطات."}),e.jsx("div",{className:"en-desc",children:"Attracting varicose veins patients in Jeddah through Google Ads — focusing on actual bookings and ROI, not just clicks."}),e.jsx("div",{className:"pill",children:"Google Ads · جدة · د. صلاح قاري"})]}),e.jsxs("section",{className:`slide ${s===1?"active":""}`,children:[e.jsx("h2",{className:"slide-title",children:"فهمنا لتحدي العميل"}),e.jsx("div",{className:"title-en",children:"Understanding the Client's Challenge"}),e.jsxs("div",{className:"grid g2",children:[e.jsxs("div",{className:"card red",children:[e.jsxs("h3",{children:[e.jsx("span",{className:"icon",children:e.jsxs("svg",{viewBox:"0 0 24 24",children:[e.jsx("path",{d:"M21 10c0 7-9 12-9 12s-9-5-9-12a9 9 0 0 1 18 0z"}),e.jsx("circle",{cx:"12",cy:"10",r:"3"})]})})," ","سوق تنافسي"]}),e.jsx("div",{className:"en-h",children:"Competitive Market"}),e.jsx("p",{children:"جدة من أكثر مدن المملكة تنافسية في المجال الطبي، والظهور أمام المريض الصحيح يتطلب استهدافاً دقيقاً وليس عشوائياً."}),e.jsx("div",{className:"en-p",children:"Jeddah is one of the most competitive medical markets in the Kingdom — reaching the right patient requires precise targeting."})]}),e.jsxs("div",{className:"card yellow",children:[e.jsxs("h3",{children:[e.jsx("span",{className:"icon",children:e.jsxs("svg",{viewBox:"0 0 24 24",children:[e.jsx("path",{d:"M8 15a4 4 0 0 0 8 0V7a4 4 0 0 0-8 0v8z"}),e.jsx("path",{d:"M12 3v2"})]})})," ","حساسية الخدمة"]}),e.jsx("div",{className:"en-h",children:"Service Sensitivity"}),e.jsx("p",{children:"مريض الدوالي يبحث عن حل دائم ويقلق من المضاعفات، لذا الثقة والطمأنينة هما مفتاح تحويله إلى حجز."}),e.jsx("div",{className:"en-p",children:"Varicose vein patients seek a lasting solution and worry about complications — trust is key to conversion."})]}),e.jsxs("div",{className:"card",children:[e.jsxs("h3",{children:[e.jsx("span",{className:"icon",children:e.jsxs("svg",{viewBox:"0 0 24 24",children:[e.jsx("circle",{cx:"12",cy:"12",r:"9"}),e.jsx("circle",{cx:"12",cy:"12",r:"4"}),e.jsx("circle",{cx:"12",cy:"12",r:"1"})]})})," ","الهدف الحقيقي"]}),e.jsx("div",{className:"en-h",children:"The Real Goal"}),e.jsx("p",{children:"لا نريد زيارات للموقع فقط، بل مرضى جادين يحجزون مواعيد فعلية في العيادة."}),e.jsx("div",{className:"en-p",children:"Not just website visits — but serious patients booking actual appointments."})]}),e.jsxs("div",{className:"card green",children:[e.jsxs("h3",{children:[e.jsx("span",{className:"icon",children:e.jsxs("svg",{viewBox:"0 0 24 24",children:[e.jsx("path",{d:"M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"}),e.jsx("path",{d:"M12 9v4"}),e.jsx("path",{d:"M12 17h.01"})]})})," ","المشكلة الشائعة"]}),e.jsx("div",{className:"en-h",children:"Common Problem"}),e.jsx("p",{children:"معظم العيادات تعاني من إعلانات مكلفة تجلب ضغطات بلا حجوزات — نحن هنا لنغيّر هذه المعادلة."}),e.jsx("div",{className:"en-p",children:"Most clinics suffer from expensive ads that bring clicks without bookings — we're here to change that."})]})]})]}),e.jsxs("section",{className:`slide ${s===2?"active":""}`,children:[e.jsx("h2",{className:"slide-title",children:"لماذا إعلانات جوجل؟"}),e.jsx("div",{className:"title-en",children:"Why Google Ads?"}),e.jsxs("div",{className:"grid g3",children:[e.jsxs("div",{className:"card",children:[e.jsxs("h3",{children:[e.jsx("span",{className:"icon",children:e.jsxs("svg",{viewBox:"0 0 24 24",children:[e.jsx("circle",{cx:"11",cy:"11",r:"7"}),e.jsx("path",{d:"m21 21-4.3-4.3"})]})})," ","نية شرائية عالية"]}),e.jsx("div",{className:"en-h",children:"High Purchase Intent"}),e.jsx("p",{children:"من يكتب «علاج دوالي الساقين جدة» أو «أفضل دكتور دوالي» هو في مرحلة اتخاذ القرار بالفعل."}),e.jsx("div",{className:"en-p",children:'Whoever searches "varicose veins treatment Jeddah" is already in the decision phase.'})]}),e.jsxs("div",{className:"card red",children:[e.jsxs("h3",{children:[e.jsx("span",{className:"icon",children:e.jsxs("svg",{viewBox:"0 0 24 24",children:[e.jsx("circle",{cx:"12",cy:"12",r:"9"}),e.jsx("circle",{cx:"12",cy:"12",r:"5"}),e.jsx("circle",{cx:"12",cy:"12",r:"1"})]})})," ","استهداف دقيق"]}),e.jsx("div",{className:"en-h",children:"Precise Targeting"}),e.jsx("p",{children:"نصل للمريض في اللحظة التي يبحث فيها عن حل، وليس في وقت عشوائي."}),e.jsx("div",{className:"en-p",children:"We reach the patient the moment they search for a solution."})]}),e.jsxs("div",{className:"card green",children:[e.jsxs("h3",{children:[e.jsx("span",{className:"icon",children:e.jsxs("svg",{viewBox:"0 0 24 24",children:[e.jsx("rect",{x:"2",y:"5",width:"20",height:"14",rx:"2"}),e.jsx("path",{d:"M2 10h20"})]})})," ","سيطرة على الميزانية"]}),e.jsx("div",{className:"en-h",children:"Budget Control"}),e.jsx("p",{children:"نحدد ميزانية يومية تناسبك، ولا تدفع إلا عند ضغط العميل المحتمل على الإعلان."}),e.jsx("div",{className:"en-p",children:"We set a daily budget that fits you — you pay only when a potential client clicks."})]})]})]}),e.jsxs("section",{className:`slide ${s===3?"active":""}`,children:[e.jsx("h2",{className:"slide-title",children:"استراتيجيتنا في إدارة الحملات"}),e.jsx("div",{className:"title-en",children:"Our Campaign Management Strategy"}),e.jsxs("ul",{className:"clean",children:[e.jsxs("li",{children:[e.jsx("span",{className:"num",children:"1"}),e.jsxs("div",{children:[e.jsx("b",{children:"حملات البحث (Search Ads):"})," استهداف كلمات دقيقة مثل «علاج الدوالي بالليزر»، «دكتور جراحة أوعية دموية جدة»، «حقن الدوالي»، «تكلفة عملية الدوالي»."]})]}),e.jsxs("li",{children:[e.jsx("span",{className:"num",children:"2"}),e.jsxs("div",{children:[e.jsx("b",{children:"الاستهداف السلبي (Negative Keywords):"})," استبعاد الكلمات غير المرغوبة مثل «علاج منزلي» أو «دوالي الخصية» لضمان عدم إهدار الميزانية."]})]}),e.jsxs("li",{children:[e.jsx("span",{className:"num",children:"3"}),e.jsxs("div",{children:[e.jsx("b",{children:"إعادة الاستهداف (Remarketing):"})," تذكير من زار الموقع ولم يحجز عبر الشبكة الإعلانية."]})]}),e.jsxs("li",{children:[e.jsx("span",{className:"num",children:"4"}),e.jsxs("div",{children:[e.jsx("b",{children:"الأداء الأقصى (Performance Max):"})," تغطية كل قنوات جوجل — يوتيوب، خرائط جوجل، والموقع."]})]})]})]}),e.jsxs("section",{className:`slide ${s===4?"active":""}`,children:[e.jsx("h2",{className:"slide-title",children:"كيف نستهدف مرضى الدوالي تحديداً؟"}),e.jsx("div",{className:"title-en",children:"How We Precisely Target Varicose Vein Patients"}),e.jsxs("div",{className:"grid g3",children:[e.jsxs("div",{className:"card",children:[e.jsxs("h3",{children:[e.jsx("span",{className:"icon",children:e.jsxs("svg",{viewBox:"0 0 24 24",children:[e.jsx("polygon",{points:"1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"}),e.jsx("line",{x1:"8",y1:"2",x2:"8",y2:"18"}),e.jsx("line",{x1:"16",y1:"6",x2:"16",y2:"22"})]})})," ","الاستهداف الجغرافي"]}),e.jsx("div",{className:"en-h",children:"Geo-Targeting"}),e.jsx("p",{children:"التركيز على أحياء جدة الراقية والمحيطة بالعيادة (الروضة، الشاطئ، الزهراء، الحمراء) بنطاق 10–15 كم."}),e.jsx("div",{className:"en-p",children:"Focus on upscale Jeddah districts near the clinic within a 10–15 km radius."})]}),e.jsxs("div",{className:"card red",children:[e.jsxs("h3",{children:[e.jsx("span",{className:"icon",children:e.jsxs("svg",{viewBox:"0 0 24 24",children:[e.jsx("rect",{x:"5",y:"2",width:"14",height:"20",rx:"2"}),e.jsx("line",{x1:"12",y1:"18",x2:"12",y2:"18"})]})})," ","الجوال أولاً"]}),e.jsx("div",{className:"en-h",children:"Mobile First"}),e.jsx("p",{children:"معظم المرضى يبحثون عبر الجوال، لذا نحرص على موقع سريع وسهل الحجز."}),e.jsx("div",{className:"en-p",children:"Most patients search via mobile — we ensure a fast, easy-to-book website."})]}),e.jsxs("div",{className:"card green",children:[e.jsxs("h3",{children:[e.jsx("span",{className:"icon",children:e.jsx("svg",{viewBox:"0 0 24 24",children:e.jsx("path",{d:"M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.3 1.7.6 2.5a2 2 0 0 1-.5 2.1L8 9.6a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.8.3 1.6.5 2.5.6a2 2 0 0 1 1.7 2z"})})})," ","إعلانات الاتصال"]}),e.jsx("div",{className:"en-h",children:"Call Ads"}),e.jsx("p",{children:"تسهيل تواصل المريض المباشر مع العيادة بهدف حجز موعد فوري."}),e.jsx("div",{className:"en-p",children:"Enabling direct patient calls to the clinic for instant booking."})]})]})]}),e.jsxs("section",{className:`slide ${s===5?"active":""}`,children:[e.jsx("h2",{className:"slide-title",children:"أدواتنا لزيادة الحجوزات"}),e.jsx("div",{className:"title-en",children:"Our Tools to Increase Bookings"}),e.jsxs("div",{className:"grid g2",children:[e.jsxs("div",{className:"card",children:[e.jsxs("h3",{children:[e.jsx("span",{className:"icon",children:e.jsxs("svg",{viewBox:"0 0 24 24",children:[e.jsx("rect",{x:"2",y:"3",width:"20",height:"14",rx:"2"}),e.jsx("line",{x1:"8",y1:"21",x2:"16",y2:"21"}),e.jsx("line",{x1:"12",y1:"17",x2:"12",y2:"21"})]})})," ","صفحة هبوط مخصصة"]}),e.jsx("div",{className:"en-h",children:"Dedicated Landing Page"}),e.jsx("p",{children:"لا نرسل المريض للصفحة الرئيسية، بل لصفحة مخصصة عن «علاج الدوالي» تحتوي فيديو للطبيب، شهادات المرضى، وزر حجز واضح."}),e.jsx("div",{className:"en-p",children:"We don't send patients to the homepage, but to a dedicated varicose veins page with doctor video, testimonials, and a clear booking button."})]}),e.jsxs("div",{className:"card green",children:[e.jsxs("h3",{children:[e.jsx("span",{className:"icon",children:e.jsxs("svg",{viewBox:"0 0 24 24",children:[e.jsx("path",{d:"M3 3v18h18"}),e.jsx("path",{d:"m19 9-5 5-4-4-3 3"})]})})," ","تتبع التحويلات"]}),e.jsx("div",{className:"en-h",children:"Conversion Tracking"}),e.jsx("p",{children:"نركب كود تتبع لنعرف بالضبط كم مريض حجز من الإعلان وكم تكلفة الحجز الواحد (Cost Per Lead)."}),e.jsx("div",{className:"en-p",children:"We install tracking code to know exactly how many patients booked and the cost per lead."})]})]})]}),e.jsxs("section",{className:`slide ${s===6?"active":""}`,children:[e.jsx("h2",{className:"slide-title",children:"ماذا ستحصل عليه منا؟"}),e.jsx("div",{className:"title-en",children:"What You Get From Us"}),e.jsxs("ul",{className:"clean",children:[e.jsxs("li",{children:[e.jsx("span",{className:"num",children:"1"}),e.jsxs("div",{children:["إعداد الحملات وتجهيز الكلمات المفتاحية.",e.jsx("span",{className:"en-p",children:"Campaign setup and keyword preparation."})]})]}),e.jsxs("li",{children:[e.jsx("span",{className:"num",children:"2"}),e.jsxs("div",{children:["كتابة إعلانات جذابة (Copywriting) تركز على الألم والحل.",e.jsx("span",{className:"en-p",children:"Compelling copywriting focused on pain and solution."})]})]}),e.jsxs("li",{children:[e.jsx("span",{className:"num",children:"3"}),e.jsxs("div",{children:["تصحيح المسار أسبوعياً (Optimization).",e.jsx("span",{className:"en-p",children:"Weekly optimization and course correction."})]})]}),e.jsxs("li",{children:[e.jsx("span",{className:"num",children:"4"}),e.jsxs("div",{children:["تقرير شهري يوضح عدد الضغطات، عدد المكالمات، وعدد الحجوزات وتكلفتها.",e.jsx("span",{className:"en-p",children:"Monthly report showing clicks, calls, bookings, and their cost."})]})]})]})]}),e.jsxs("section",{className:`slide ${s===7?"active":""}`,children:[e.jsx("h2",{className:"slide-title",children:"مؤشرات النجاح (KPIs)"}),e.jsx("div",{className:"title-en",children:"Key Performance Indicators"}),e.jsxs("div",{className:"kpi-row",children:[e.jsxs("div",{className:"kpi",children:[e.jsx("div",{className:"icon",children:e.jsxs("svg",{viewBox:"0 0 24 24",children:[e.jsx("rect",{x:"3",y:"4",width:"18",height:"18",rx:"2"}),e.jsx("line",{x1:"16",y1:"2",x2:"16",y2:"6"}),e.jsx("line",{x1:"8",y1:"2",x2:"8",y2:"6"}),e.jsx("line",{x1:"3",y1:"10",x2:"21",y2:"10"})]})}),e.jsx("div",{className:"lbl",children:"عدد الحجوزات الفعلية"}),e.jsx("div",{className:"en-l",children:"Actual Bookings"})]}),e.jsxs("div",{className:"kpi",children:[e.jsx("div",{className:"icon",children:e.jsxs("svg",{viewBox:"0 0 24 24",children:[e.jsx("line",{x1:"12",y1:"1",x2:"12",y2:"23"}),e.jsx("path",{d:"M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"})]})}),e.jsx("div",{className:"lbl",children:"تكلفة الحجز (CPL)"}),e.jsx("div",{className:"en-l",children:"Cost Per Lead"})]}),e.jsxs("div",{className:"kpi",children:[e.jsx("div",{className:"icon",children:e.jsx("svg",{viewBox:"0 0 24 24",children:e.jsx("polyline",{points:"22 12 18 12 15 21 9 3 6 12 2 12"})})}),e.jsx("div",{className:"lbl",children:"نسبة النقر (CTR)"}),e.jsx("div",{className:"en-l",children:"Click-Through Rate"})]}),e.jsxs("div",{className:"kpi",children:[e.jsx("div",{className:"icon",children:e.jsxs("svg",{viewBox:"0 0 24 24",children:[e.jsx("polyline",{points:"17 1 21 5 17 9"}),e.jsx("path",{d:"M3 11V9a4 4 0 0 1 4-4h14"}),e.jsx("polyline",{points:"7 23 3 19 7 15"}),e.jsx("path",{d:"M21 13v2a4 4 0 0 1-4 4H3"})]})}),e.jsx("div",{className:"lbl",children:"العائد على الإنفاق (ROAS)"}),e.jsx("div",{className:"en-l",children:"Return on Ad Spend"})]})]})]}),e.jsxs("section",{className:`slide ${s===8?"active":""}`,children:[e.jsx("h2",{className:"slide-title",children:"خطة العمل المقترحة"}),e.jsx("div",{className:"title-en",children:"Proposed Action Plan"}),e.jsxs("table",{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsxs("th",{children:["المرحلة",e.jsx("span",{className:"en-th",children:"Phase"})]}),e.jsxs("th",{children:["المدة",e.jsx("span",{className:"en-th",children:"Duration"})]}),e.jsxs("th",{children:["ما نقوم به",e.jsx("span",{className:"en-th",children:"What We Do"})]})]})}),e.jsxs("tbody",{children:[e.jsxs("tr",{children:[e.jsxs("td",{children:["الإعداد والإطلاق",e.jsx("span",{className:"en-td",children:"Setup & Launch"})]}),e.jsxs("td",{children:["الشهر الأول",e.jsx("span",{className:"en-td",children:"Month 1"})]}),e.jsxs("td",{children:["تجهيز الحملات، الصفحات، والتتبع ثم الإطلاق.",e.jsx("span",{className:"en-td",children:"Prepare campaigns, pages, tracking, then launch."})]})]}),e.jsxs("tr",{children:[e.jsxs("td",{children:["التحسين",e.jsx("span",{className:"en-td",children:"Optimization"})]}),e.jsxs("td",{children:["الشهر الثاني",e.jsx("span",{className:"en-td",children:"Month 2"})]}),e.jsxs("td",{children:["تحسين الأداء بناءً على البيانات الفعلية.",e.jsx("span",{className:"en-td",children:"Improve performance based on real data."})]})]}),e.jsxs("tr",{children:[e.jsxs("td",{children:["التوسع",e.jsx("span",{className:"en-td",children:"Scaling"})]}),e.jsxs("td",{children:["الشهر الثالث",e.jsx("span",{className:"en-td",children:"Month 3"})]}),e.jsxs("td",{children:["التوسع في الكلمات الأكثر ربحية.",e.jsx("span",{className:"en-td",children:"Expand into the most profitable keywords."})]})]})]})]})]}),e.jsxs("section",{className:`slide ${s===9?"active":""}`,children:[e.jsx("h2",{className:"slide-title",children:"لماذا نحن؟"}),e.jsx("div",{className:"title-en",children:"Why Us?"}),e.jsxs("div",{className:"grid g2",children:[e.jsxs("div",{className:"card",children:[e.jsxs("h3",{children:[e.jsx("span",{className:"icon",children:e.jsxs("svg",{viewBox:"0 0 24 24",children:[e.jsx("path",{d:"M3 21h18"}),e.jsx("path",{d:"M5 21V7l7-4 7 4v14"}),e.jsx("path",{d:"M9 21v-4h6v4"}),e.jsx("path",{d:"M10 9h4"}),e.jsx("path",{d:"M10 13h4"})]})})," ","خبرة في المجال الطبي"]}),e.jsx("div",{className:"en-h",children:"Medical Field Experience"}),e.jsx("p",{children:"نفهم حساسية القطاع الطبي ونتعامل معه باحترافية."}),e.jsx("div",{className:"en-p",children:"We understand the sensitivity of the medical sector."})]}),e.jsxs("div",{className:"card red",children:[e.jsxs("h3",{children:[e.jsx("span",{className:"icon",children:e.jsxs("svg",{viewBox:"0 0 24 24",children:[e.jsx("circle",{cx:"11",cy:"11",r:"7"}),e.jsx("path",{d:"m21 21-4.3-4.3"}),e.jsx("path",{d:"M11 8v6"}),e.jsx("path",{d:"M8 11h6"})]})})," ","شفافية في التقارير"]}),e.jsx("div",{className:"en-h",children:"Transparent Reporting"}),e.jsx("p",{children:"تعرف بالضبط أين ذهبت ميزانيتك وماذا أنتجت."}),e.jsx("div",{className:"en-p",children:"You know exactly where your budget went and what it produced."})]}),e.jsxs("div",{className:"card yellow",children:[e.jsxs("h3",{children:[e.jsx("span",{className:"icon",children:e.jsxs("svg",{viewBox:"0 0 24 24",children:[e.jsx("circle",{cx:"12",cy:"12",r:"9"}),e.jsx("circle",{cx:"12",cy:"12",r:"5"}),e.jsx("circle",{cx:"12",cy:"12",r:"1"})]})})," ","نركز على الحجز لا الضغطة"]}),e.jsx("div",{className:"en-h",children:"Bookings, Not Clicks"}),e.jsx("p",{children:"نجاحنا يُقاس بعدد المرضى الجدد في العيادة."}),e.jsx("div",{className:"en-p",children:"Our success is measured by the number of new patients at the clinic."})]}),e.jsxs("div",{className:"card green",children:[e.jsxs("h3",{children:[e.jsx("span",{className:"icon",children:e.jsxs("svg",{viewBox:"0 0 24 24",children:[e.jsx("path",{d:"M21 10c0 7-9 12-9 12s-9-5-9-12a9 9 0 0 1 18 0z"}),e.jsx("circle",{cx:"12",cy:"10",r:"3"})]})})," ","نعرف جمهور جدة"]}),e.jsx("div",{className:"en-h",children:"We Know Jeddah's Audience"}),e.jsx("p",{children:"استهداف دقيق لأحياء وسلوكيات مرضى جدة."}),e.jsx("div",{className:"en-p",children:"Precise targeting of Jeddah patient districts and behaviors."})]})]})]}),e.jsxs("section",{className:`slide cta ${s===10?"active":""}`,children:[e.jsx("div",{className:"logo-text",children:"Medestra"}),e.jsx("h1",{children:"جاهزون لبدء النمو معاً؟"}),e.jsx("div",{className:"en-sub",children:"Ready to Start Growing Together?"}),e.jsx("p",{children:"دعنا نبدأ بتجهيز حملة إعلانات جوجل المخصصة لعيادة د. صلاح قاري وتحويل الباحثين في جدة إلى مراجعين فعليين."}),e.jsx("div",{className:"en-desc",children:"Let's launch a tailored Google Ads campaign for Dr. Salah Qari's clinic and turn Jeddah searches into actual bookings."}),e.jsx("div",{className:"pill",children:"شريكك للنجاح الطبي الرقمي · Medestra"})]})]}),e.jsxs("div",{className:"nav",children:[e.jsx("button",{type:"button",onClick:()=>n(s-1),disabled:s===0,"aria-label":"الشريحة السابقة",title:"السابق",children:"→"}),e.jsxs("div",{className:"counter",children:[s+1," / ",r]}),e.jsx("button",{type:"button",onClick:()=>n(s+1),disabled:s===r-1,"aria-label":"الشريحة التالية",title:"التالي",children:"←"})]})]})};export{N as default};
