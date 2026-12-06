/* ===== content.js ===== */
/* سِتر — المحتوى (جزء ١: الأساسيات، منع الحمل، الأمراض المنقولة، صحة المرأة، صحة الرجل) */
window.SETR_SECTIONS = [
{
  id: 'basics', icon: '🧬',
  title: { ar: 'الأساسيات', en: 'Basics' },
  intro: {
    ar: 'اللي بيحصل في الجسم بشكل علمي وهادي: البلوغ، الشهوة، والدورة الشهرية. مفيش "طبيعي" واحد — في مدى واسع وكل حد مختلف.',
    en: 'What happens in the body, explained calmly and clinically: puberty, desire and the menstrual cycle. There is no single "normal" — there is a wide range and everyone differs.'
  },
  cards: [
    { t: { ar: 'البلوغ عند البنات', en: 'Puberty in girls' },
      b: { ar: 'بيبدأ عادة بين ٨ و١٣ سنة، وأول دورة (menarche) بين ٩ و١٦ سنة. أول سنتين الدورة ممكن تكون مش منتظمة وده طبيعي. طول الدورة الطبيعي بين ٢١ و٣٥ يوم، والنزيف من ٢ لـ ٧ أيام. لو الدورة وقفت ٣ شهور بعد ما كانت منتظمة، أو النزيف شديد جدًا (مناديل كل ساعة)، ده يستدعي طبيب.',
           en: 'Usually starts between ages 8 and 13, and the first period (menarche) between 9 and 16. Cycles can be irregular for the first two years — that is normal. A normal cycle is 21–35 days, with bleeding lasting 2–7 days. See a doctor if periods stop for 3 months after being regular, or if bleeding is very heavy (a pad an hour).' },
      tags: ['بلوغ'], src: 'WHO' },

    { t: { ar: 'البلوغ عند الولاد', en: 'Puberty in boys' },
      b: { ar: 'بيبدأ بين ٩ و١٤ سنة: تغيّر الصوت، شعر الجسم، نمو العضو التناسلي، وطلعات ليلية (احتلام) — كلها طبيعية ومش علامة على حاجة غلط. نمو الجسم ممكن يكمل لحد ١٨–٢٠ سنة. لو مفيش أي علامات بلوغ لحد ١٤ سنة، يستحسن كشف.',
           en: 'Starts between 9 and 14: voice change, body hair, genital growth and night-time emissions — all normal, not a sign of anything wrong. Growth can continue to 18–20. If there are no signs of puberty by 14, it is worth a check-up.' },
      tags: ['بلوغ'], src: 'NHS' },

    { t: { ar: 'الشهوة: مدى واسع وطبيعي', en: 'Desire: a wide, normal range' },
      b: { ar: 'الرغبة الجنسية بتتغير حسب النوم، الضغط النفسي، الأدوية (مضادات الاكتئاب مثلًا)، الهرمونات، والعلاقة. قلة الرغبة مش مرض في حد ذاتها، وبتتحول لمشكلة لما تسبب ضيق حقيقي لصاحبها. مفيش رقم "مفروض" لعدد المرات.',
           en: 'Libido shifts with sleep, stress, medicines (antidepressants, for example), hormones and the relationship. Low desire is not a disease by itself; it becomes a concern when it causes real distress. There is no "correct" number of times.' },
      tags: ['شهوة'], src: 'NHS' },

    { t: { ar: 'دورة الاستجابة الجنسية', en: 'The sexual response cycle' },
      b: { ar: 'بتتوصف بأربع مراحل: الرغبة، الاستثارة (تسارع النَفَس، تدفق الدم، إفرازات/انتصاب)، الذروة (orgasm)، والرجوع للهدوء. الترتيب مش إلزامي، والوقت مختلف جدًا من شخص لآخر ومن مرة لمرة. بطء الوصول للذروة مش عيب ولا مرض.',
           en: 'Described in four phases: desire, arousal (breathing, blood flow, lubrication/erection), orgasm, and resolution. The order is not fixed, and timing varies hugely between people and between occasions. Taking longer to reach orgasm is neither a fault nor a disorder.' },
      tags: ['أساسيات'], src: 'NHS' },

    { t: { ar: 'النظافة الشخصية — الصح', en: 'Genital hygiene — what is right' },
      b: { ar: '<ul><li>الفرج بيتغسل بماء فاتر من برة بس. المهبل بينضف نفسه.</li><li>الغسول المعطر والدش المهبلي بيقللوا البكتيريا النافعة وبيزودوا الالتهابات والروائح — بلاش.</li><li>ملابس قطنية ومبللة أقل وقت ممكن.</li><li>لغير المختونين: غسل المنطقة تحت القلفة بالماء يوميًا وتجفيفها.</li></ul>',
           en: '<ul><li>Wash the vulva with warm water on the outside only. The vagina cleans itself.</li><li>Scented washes and douching reduce healthy bacteria and increase infections and odour — avoid them.</li><li>Cotton underwear; change out of damp clothing promptly.</li><li>If uncircumcised: wash under the foreskin with water daily and dry it.</li></ul>' },
      tags: ['نظافة'], src: 'NHS' },

    { t: { ar: 'ختان البنات (FGM) — ممنوع قانونًا وضار', en: 'Female genital mutilation — illegal and harmful' },
      warn: true,
      b: { ar: 'ختان البنات ممنوع في مصر قانونًا (تجريم صريح في ٢٠٠٨ وتغليظ العقوبة في ٢٠١٦)، وممنوع عالميًا من منظمة الصحة العالمية. مفيش أي فايدة صحية، وبيسبب ألم، نزيف، صعوبة في التبول، مضاعفات في الولادة، وضرر نفسي طويل المدى. مفيش أي مبرر ديني أو طبي له.',
           en: 'FGM is illegal in Egypt (criminalised in 2008, penalties strengthened in 2016) and condemned by the WHO. There is no health benefit; it causes pain, bleeding, urinary problems, childbirth complications and long-term psychological harm. No religious or medical justification exists.' },
      tags: ['حقوق', 'تحذير'], src: 'WHO' }
  ]
},

{
  id: 'contraception', icon: '🛡',
  title: { ar: 'منع الحمل', en: 'Contraception' },
  intro: {
    ar: 'كل وسيلة ليها فاعلية في الاستخدام العادي وفاعلية لو استُخدمت بشكل مثالي — الفرق بينهم مهم. الوسيلة اللي تناسبك هي اللي تناسب صحتك وظروفك، ومعاها طريقة احتياطية.',
    en: 'Every method has a typical-use and a perfect-use effectiveness — the gap between them matters. The right method is the one that fits your health and your life, with a backup plan.'
  },
  cards: [
    { t: { ar: 'مقارنة سريعة', en: 'Quick comparison' },
      b: { ar: `<table class="tbl"><tr><th>الوسيلة</th><th>الاستخدام العادي</th><th>الاستخدام المثالي</th><th>بتحمي من الأمراض؟</th></tr>
<tr><td>الواقي الذكري</td><td class="eff"><span dir="ltr">87%</span></td><td><span dir="ltr">98%</span></td><td>أيوه</td></tr>
<tr><td>الواقي الأنثوي</td><td class="eff"><span dir="ltr">79%</span></td><td><span dir="ltr">95%</span></td><td>أيوه (أقل من الذكري)</td></tr>
<tr><td>الحبوب المركبة</td><td class="eff"><span dir="ltr">91%</span></td><td><span dir="ltr">99.7%</span></td><td>لأ</td></tr>
<tr><td>حبوب البروجستين</td><td class="eff"><span dir="ltr">91%</span></td><td><span dir="ltr">99.7%</span></td><td>لأ</td></tr>
<tr><td>اللولب النحاسي</td><td class="eff"><span dir="ltr">&gt;99%</span></td><td><span dir="ltr">&gt;99%</span></td><td>لأ</td></tr>
<tr><td>اللولب الهرموني</td><td class="eff"><span dir="ltr">&gt;99%</span></td><td><span dir="ltr">&gt;99%</span></td><td>لأ</td></tr>
<tr><td>كبسولة تحت الجلد</td><td class="eff"><span dir="ltr">&gt;99%</span></td><td><span dir="ltr">&gt;99%</span></td><td>لأ</td></tr>
<tr><td>حقنة كل ٣ شهور</td><td class="eff"><span dir="ltr">94%</span></td><td><span dir="ltr">&gt;99%</span></td><td>لأ</td></tr>
<tr><td>العزل</td><td class="eff"><span dir="ltr">78%</span></td><td><span dir="ltr">96%</span></td><td>لأ</td></tr>
<tr><td>حساب الأيام</td><td class="eff"><span dir="ltr">76-88%</span></td><td><span dir="ltr">&gt;95%</span></td><td>لأ</td></tr></table><p style="margin-top:8px;font-size:12.5px;color:#5d6f6c">النسب من إحصاءات CDC للفشل في أول سنة استخدام. الوسيلة الوحيدة اللي بتحمي من الأمراض المنقولة جنسيًا هي الواقي (وأيضًا الامتناع).</p>`,
           en: `<table class="tbl"><tr><th>Method</th><th>Typical use</th><th>Perfect use</th><th>Protects against STIs?</th></tr>
<tr><td>Male condom</td><td class="eff">87%</td><td>98%</td><td>Yes</td></tr>
<tr><td>Female condom</td><td class="eff">79%</td><td>95%</td><td>Yes (less than male)</td></tr>
<tr><td>Combined pill</td><td class="eff">91%</td><td>99.7%</td><td>No</td></tr>
<tr><td>Progestin-only pill</td><td class="eff">91%</td><td>99.7%</td><td>No</td></tr>
<tr><td>Copper IUD</td><td class="eff">99%+</td><td>99%+</td><td>No</td></tr>
<tr><td>Hormonal IUD</td><td class="eff">99%+</td><td>99%+</td><td>No</td></tr>
<tr><td>Implant</td><td class="eff">99%+</td><td>99%+</td><td>No</td></tr>
<tr><td>Injection (3-monthly)</td><td class="eff">94%</td><td>99%+</td><td>No</td></tr>
<tr><td>Withdrawal</td><td class="eff">78%</td><td>96%</td><td>No</td></tr>
<tr><td>Fertility awareness</td><td class="eff">76–88%</td><td>95%+</td><td>No</td></tr></table><p style="margin-top:8px;font-size:12.5px;color:#5d6f6c">Figures are CDC first-year failure rates. Only condoms (and abstinence) protect against STIs.</p>` },
      tags: ['مقارنة'], src: 'CDC' },

    { t: { ar: 'الواقي الذكري', en: 'Male condom' },
      b: { ar: 'الوسيلة الوحيدة اللي بتحمي من الحمل والأمراض المنقولة جنسيًا مع بعض. يتلبس قبل أي تلامس، ويتشال بعد القذف مباشرة وإحنا ماسكينه من القاعدة. ممنوع يستخدم معاه زيت أو فازلين (بيقطع اللاتكس) — استخدم مادة مزلق مائية. العبوة تتفتح بالإيد مش بالسنان. لو اتقطع، لازم خطة طارئة.',
           en: 'The only method that protects against both pregnancy and STIs. Put it on before any contact, and withdraw holding the base right after ejaculation. Never use oil or petroleum jelly with latex — use water-based lubricant. Open the packet with your fingers, not your teeth. If it breaks, you need a backup plan.' },
      tags: ['واقي'], src: 'WHO' },

    { t: { ar: 'الحبوب المركبة', en: 'Combined pill' },
      b: { ar: 'حبة يوميًا في نفس الميعاد، ٢١ يوم وبعدها ٧ أيام راحة (أو حبوب placebo). الفاعلية عالية جدًا لو منتظمة. مش مناسبة لمدخنين فوق ٣٥، أو اللي عندهم صداع نصفي مع هالة، أو تاريخ جلطات، أو أثناء الرضاعة في أول ٦ أسابيع. لازم وصفة ومراجعة ضغط الدم.',
           en: 'One pill daily at the same time, 21 days then 7 days off (or placebo pills). Very effective when taken consistently. Not suitable for smokers over 35, migraine with aura, a history of clots, or the first 6 weeks of breastfeeding. Needs a prescription and blood-pressure checks.' },
      tags: ['حبوب'], src: 'CDC' },

    { t: { ar: 'لو نسيت حبة؟', en: 'Forgot a pill?' },
      b: { ar: 'الحبة المركبة: لو التأخير أقل من ٢٤ ساعة، خدها فورًا وكمّل عادي. لو أكتر من ٢٤ ساعة، خد الحبة المنسية وكمّل، واستخدم واقي لمدة ٧ أيام. حبوب البروجستين عندها نافذة أضيق (٣ ساعات) — لو عدّت، خدها وكمّل واستخدم واقي ٢ يومين. راجع النشرة أو الصيدلي.',
           en: 'Combined pill: under 24 hours late, take it now and carry on. Over 24 hours, take the missed pill, carry on, and use condoms for 7 days. Progestin-only pills have a narrower 3-hour window — if missed, take it, continue, and use condoms for 2 days. Check the leaflet or ask the pharmacist.' },
      tags: ['حبوب'], src: 'NHS' },

    { t: { ar: 'اللولب (IUD)', en: 'The IUD' },
      b: { ar: 'جهاز صغير بيتحط في الرحم عند الطبيب، وفاعليته أكتر من ٩٩٪ ومش معتمد على الانتظام. النحاسي بيشتغل لحد ١٠ سنين وممكن يستخدم كمنع حمل طارئ خلال ٥ أيام. الهرموني (٥ سنين) بيقلل النزيف وآلام الدورة. اللولب مش بيمنع الحمل نهائي وبيرجع للخصوبة بعد شيله.',
           en: 'A small device placed in the uterus by a clinician; over 99% effective and not dependent on routine. The copper one lasts up to 10 years and can be used as emergency contraception within 5 days. The hormonal one (5 years) reduces bleeding and cramps. It does not cause permanent infertility, and fertility returns after removal.' },
      tags: ['لولب'], src: 'WHO' },

    { t: { ar: 'الكبسولة والحقنة', en: 'Implant and injection' },
      b: { ar: 'الكبسولة: قضيب صغير تحت جلد الذراع، ٣ سنين، أكتر من ٩٩٪. الحقنة كل ٣ شهور (DMPA): فاعلية عالية لكن ممكن تسبب زيادة وزن وتأخير في رجوع الدورة شهور بعد آخر حقنة. الاتنين بيحتاجوا زيارة عيادة.',
           en: 'Implant: a small rod under the skin of the arm, 3 years, over 99%. The 3-monthly injection (DMPA) is highly effective but can cause weight gain and a delay in return of periods for months after the last dose. Both need a clinic visit.' },
      tags: ['هرموني'], src: 'CDC' },

    { t: { ar: 'منع الحمل الطارئ', en: 'Emergency contraception' },
      b: { ar: '<ul><li>حبة ليفونورجيستريل: خلال ٧٢ ساعة، وكل ما تاخدها أسرع تكون أفضل (لحد ١٢٠ ساعة بفاعلية أقل).</li><li>أوليبريستال: خلال ١٢٠ ساعة.</li><li>اللولب النحاسي: خلال ٥ أيام — أعلى فاعلية من الحبوب.</li><li>مش بتمنع الحمل لو كان حصل بالفعل، ومش بتسبب إجهاض.</li><li>مش وسيلة منتظمة، والاستخدام المتكرر بيقلل الفاعلية.</li></ul>',
           en: '<ul><li>Levonorgestrel pill: within 72 hours, and sooner is better (up to 120 hours with lower efficacy).</li><li>Ulipristal: within 120 hours.</li><li>Copper IUD: within 5 days — more effective than pills.</li><li>It does not end an established pregnancy and is not an abortion.</li><li>Not a regular method; repeated use lowers effectiveness.</li></ul>' },
      tags: ['طارئ'], src: 'WHO' },

    { t: { ar: 'العزل وحساب الأيام', en: 'Withdrawal and fertility awareness' },
      b: { ar: 'العزل: السائل اللي بيخرج قبل القذف فيه حيوانات منوية، فالفاعلية في الاستخدام العادي <span dir="ltr">78%</span> بس. حساب الأيام: النافذة الخصبة حوالي ٥ أيام قبل التبويض ويوم التبويض، وصعب تحديدها بدقة لو الدورة مش منتظمة. الاتنين مش بيحموا من الأمراض.',
           en: 'Withdrawal: pre-ejaculate contains sperm, so typical-use effectiveness is only 78%. Fertility awareness: the fertile window is about 5 days before ovulation plus the day of ovulation, and it is hard to pin down with irregular cycles. Neither protects against STIs.' },
      tags: ['طبيعي'], src: 'CDC' },

    { t: { ar: 'بعد الولادة والرضاعة', en: 'After birth and while breastfeeding' },
      b: { ar: 'الرضاعة الطبيعية الكاملة (لو لسه مفيش دورة، والطفل بيرضع ليل ونهار، وأقل من ٦ شهور) بتوفر حماية جيدة بس مش مضمونة ١٠٠٪. حبوب البروجستين واللولب مناسبين أثناء الرضاعة. الوسائل المركبة تُستأنف بعد ٦ أسابيع عادة.',
           en: 'Exclusive breastfeeding (no period yet, feeding day and night, under 6 months) gives good but not perfect protection. Progestin-only pills and the IUD suit breastfeeding. Combined methods are usually restarted after 6 weeks.' },
      tags: ['رضاعة'], src: 'WHO' },

    { t: { ar: 'التعقيم (الربط)', en: 'Sterilisation' },
      b: { ar: 'ربط القناة المنوية عند الرجل عملية بسيطة وفاعليتها عالية جدًا، وربط الأنابيب عند المرأة عملية أكبر. الاتنين بيتحسبوا دائمين، والتراجع عنهم عملية تانية مش مضمونة — فالقرار محتاج تفكير طويل ومشاورة.',
           en: 'Vasectomy is a simple, highly effective procedure; tubal ligation is a bigger operation. Both are considered permanent, and reversal is another operation with no guarantee — so the decision needs real thought and counselling.' },
      tags: ['دائم'], src: 'NHS' }
  ]
},

{
  id: 'stis', icon: '🧪',
  title: { ar: 'الأمراض المنقولة جنسيًا', en: 'Sexually transmitted infections' },
  intro: {
    ar: 'أغلب الأمراض دي مفيش فيها أعراض واضحة، وده اللي بيخليها تنتشر. التحليل هو الطريقة الوحيدة للتأكد، ومعظمها بيتعالج أو بيتحكم فيه بنجاح.',
    en: 'Most of these infections cause no obvious symptoms, which is why they spread. Testing is the only way to know, and most are curable or well controlled.'
  },
  cards: [
    { t: { ar: 'امتى تعمل تحليل؟', en: 'When to get tested' },
      b: { ar: '<ul><li>بعد أي علاقة غير محمية أو شك في الواقي: تحليل.</li><li>كلاميديا وسيلان: تحليل بعد أسبوعين من التعرض (تحليل البول أو مسحة).</li><li>HIV: تحليل الجيل الرابع بعد ٤–٦ أسابيع، وإعادة بعد ٣ شهور للتأكيد.</li><li>الزهري: بعد ٣ شهور.</li><li>مفيش أعراض ≠ مفيش عدوى.</li></ul>',
           en: '<ul><li>After any unprotected contact or a condom accident: get tested.</li><li>Chlamydia and gonorrhoea: test 2 weeks after exposure (urine or swab).</li><li>HIV: 4th-generation test at 4–6 weeks, repeat at 3 months to confirm.</li><li>Syphilis: at 3 months.</li><li>No symptoms does not mean no infection.</li></ul>' },
      tags: ['تحليل'], src: 'CDC' },

    { t: { ar: 'HIV', en: 'HIV' },
      b: { ar: 'بينتقل بالدم والسائل المنوي والإفرازات ولبن الأم، مش بالحضن أو المشاركة في الأكل أو الحمام. العلاج الحديث بيخلي الفيروس غير قابل للكشف في الدم (undetectable) وبالتالي مش بينتقل جنسيًا (U=U). الوقاية: واقي، PrEP لللي في خطر مستمر، وPEP خلال ٧٢ ساعة بعد التعرض (الأفضل خلال ٢٤ ساعة).',
           en: 'Transmitted through blood, semen, vaginal fluid and breast milk — not by hugging, sharing food or toilets. Modern treatment makes the virus undetectable, and undetectable means untransmittable (U=U). Prevention: condoms, PrEP for ongoing risk, and PEP within 72 hours of exposure (ideally within 24).' },
      tags: ['HIV'], src: 'WHO' },

    { t: { ar: 'الزهري (Syphilis)', en: 'Syphilis' },
      b: { ar: 'بيبدأ بقرحة غير مؤلمة في المنطقة التناسلية أو الفم وبتختفي لوحدها — وده مش معناه الشفاء. بعدها طفح ومضاعفات في القلب والأعصاب لو اترك. بيتشفي بالبنسلين، والعلاج مبكر مهم جدًا. الحامل لازم تتحلل لأنه بينتقل للجنين.',
           en: 'Starts with a painless sore on the genitals or mouth that disappears on its own — that does not mean cure. A rash and later heart and nerve complications follow if untreated. It is curable with penicillin, and early treatment matters. Pregnant women must be tested because it passes to the baby.' },
      tags: ['بكتيريا'], src: 'CDC' },

    { t: { ar: 'الكلاميديا والسيلان', en: 'Chlamydia and gonorrhoea' },
      b: { ar: 'أعراض: إفرازات، حرقة في البول، نزيف بين الدورات، ألم في الحوض. عند البنات كتير بتبقى صامتة وبتسبب التهابات حوض وعقم لو اتركت. العلاج مضاد حيوي بوصفة، ولازم الشريك يتعالج كمان، وممنوع العلاقة لحد ما يخلص العلاج.',
           en: 'Symptoms: discharge, burning when passing urine, bleeding between periods, pelvic pain. In women they are often silent and can cause pelvic infection and infertility if left. Treatment is a prescribed antibiotic, the partner must be treated too, and sex should wait until treatment is finished.' },
      tags: ['بكتيريا'], src: 'NHS' },

    { t: { ar: 'الهربس', en: 'Herpes' },
      b: { ar: 'بثور أو تقرحات مؤلمة بتظهر وتختفي، والفيروس بيفضل في الجسم. مش قابل للشفاء لكن بيتحكم فيه بمضادات فيروسية (بتقلل النوبات والانتقال). الواقي بيقلل خطر الانتقال ومش بيمنعه تمامًا. أغلب الناس حاملين لفيروس HSV-1 من الطفولة.',
           en: 'Painful blisters or sores come and go, and the virus stays in the body. It is not curable but is controlled with antivirals (which reduce outbreaks and transmission). Condoms reduce, but do not eliminate, transmission. Most people carry HSV-1 from childhood.' },
      tags: ['فيروس'], src: 'CDC' },

    { t: { ar: 'HPV والتطعيم', en: 'HPV and the vaccine' },
      b: { ar: 'HPV أشهر عدوى منقولة جنسيًا، وأغلب الناس بتتعدي وتخلص منها لوحدها. بعض الأنواع بتسبب ثآليل، وأنواع أخرى بترتبط بسرطان عنق الرحم. التطعيم متاح وفعال (الأفضل قبل بداية النشاط الجنسي، ومفيد لحد ٢٦ سنة). مسحة عنق الرحم (Pap) من ٢١ سنة أو بعد ٣ سنين من بداية النشاط.',
           en: 'HPV is the most common STI; most people clear it on their own. Some types cause warts, others are linked to cervical cancer. The vaccine is available and effective (best before sexual activity starts, useful up to 26). Cervical screening from 21, or 3 years after first sexual activity.' },
      tags: ['فيروس', 'تطعيم'], src: 'WHO' },

    { t: { ar: 'التهاب الكبد B', en: 'Hepatitis B' },
      b: { ar: 'بينتقل جنسيًا وبالدم، وممكن يتحول لالتهاب مزمن وتليف كبد. التطعيم هو أفضل وقاية (٣ جرعات) وهو جزء من تطعيمات الأطفال في مصر. مفيش علاج شافي لكن في أدوية بتتحكم في الفيروس.',
           en: 'Spread sexually and through blood, and can become chronic with liver cirrhosis. Vaccination is the best protection (3 doses) and is part of Egypt\u2019s childhood schedule. There is no cure but antivirals control it.' },
      tags: ['فيروس', 'تطعيم'], src: 'WHO' },

    { t: { ar: 'الالتهابات المهبلية الشائعة', en: 'Common vaginal infections' },
      b: { ar: 'التهاب المهبل الجرثومي (BV) والكانديدا (فطريات) شائعين جدًا ومش دائمًا منقولة جنسيًا. إفرازات سميكة بيضاء مع حكة = فطريات غالبًا. إفرازات رمادية بريحة = BV. الاتنين بيتعالجوا، وممنوع تاخد مضاد حيوي أو لبوس من غير تشخيص لأن ده بيعقّد الحالة.',
           en: 'Bacterial vaginosis and thrush are very common and not always sexually transmitted. Thick white discharge with itching usually means thrush; grey discharge with odour suggests BV. Both are treatable, and self-treating with leftover antibiotics or pessaries without a diagnosis makes things worse.' },
      tags: ['التهاب'], src: 'NHS' },

    { t: { ar: 'الوقاية العملية', en: 'Practical prevention' },
      b: { ar: '<ul><li>واقي في كل علاقة جديدة أو غير محسومة.</li><li>تحليل دوري لو في أكتر من شريك.</li><li>تطعيم HPV وB.</li><li>الكلام مع الشريك عن التحليل مش عيب — هو احترام.</li><li>ممنوع المشاركة في الحقن أو أدوات الحلاقة.</li></ul>',
           en: '<ul><li>A condom with every new or uncertain partner.</li><li>Regular testing with more than one partner.</li><li>HPV and hepatitis B vaccination.</li><li>Talking to a partner about testing is respect, not rudeness.</li><li>Never share needles or razors.</li></ul>' },
      tags: ['وقاية'], src: 'WHO' },

    { t: { ar: 'خطر: مضاد حيوي لوحدك', en: 'Warning: self-prescribed antibiotics' },
      warn: true,
      b: { ar: 'بلاش تاخد مضاد حيوي من غير تشخيص. بيخفي الأعراض وبيخلي التشخيص أصعب، وبيسبب مقاومة بكتيرية تخلي العلاج الحقيقي يفشل. كمان بيقضي على البكتيريا النافعة وبيزود الالتهابات.',
           en: 'Do not take antibiotics without a diagnosis. They mask symptoms, make diagnosis harder, and drive resistance that makes real treatment fail. They also wipe out healthy bacteria and increase infections.' },
      tags: ['تحذير'], src: 'WHO' }
  ]
},

{
  id: 'women', icon: '🌸',
  title: { ar: 'صحة المرأة', en: 'Women\u2019s health' },
  intro: {
    ar: 'حاجات بتتكرر في العيادة والصيدلية كل يوم: إفرازات، ألم، دورة مش منتظمة، والتهابات. الفرق بين الطبيعي واللي محتاج دكتور هو أهم حاجة.',
    en: 'The things that come up every day in clinics and pharmacies: discharge, pain, irregular cycles, infections. Knowing normal from "see a doctor" is the important part.'
  },
  cards: [
    { t: { ar: 'الإفرازات: طبيعي ولا لأ؟', en: 'Discharge: normal or not?' },
      b: { ar: 'الطبيعي: شفاف أو أبيض، بدون ريحة كريهة، بيتغير حسب مرحلة الدورة (أكتر وقت التبويض). محتاج دكتور: ريحة قوية، لون أخضر أو رمادي، حكة أو حرقة، ألم، أو دم غير متعلق بالدورة.',
           en: 'Normal: clear or white, no bad odour, changing with the cycle (more around ovulation). See a doctor for: strong odour, green or grey colour, itching or burning, pain, or bleeding unrelated to the period.' },
      tags: ['إفرازات'], src: 'NHS' },

    { t: { ar: 'ألم أثناء العلاقة', en: 'Pain during sex' },
      b: { ar: 'مش حاجة "لازم تتحملها". أسباب شائعة: جفاف (خصوصًا بعد الولادة أو الرضاعة أو سن اليأس)، التهاب، تشنج عضلات الحوض (vaginismus)، بطانة مهاجرة (endometriosis)، أو تكيس. الحل بيبدأ بتشخيص، ومزلق مائي وترتيب وتيرة أفضل بيساعدوا.',
           en: 'Not something to "put up with". Common causes: dryness (especially after birth, while breastfeeding, or at menopause), infection, pelvic-floor muscle spasm (vaginismus), endometriosis, or cysts. Start with a diagnosis; water-based lubricant and pacing help too.' },
      tags: ['ألم'], src: 'ACOG' },

    { t: { ar: 'بطانة الرحم المهاجرة', en: 'Endometriosis' },
      b: { ar: 'ألم شديد مع الدورة أو العلاقة، وأحيانًا مشكلة في الحمل. التشخيص بيتأخر سنين لأن الألم بيتفسر غلط. لو الألم بيوقف حياتك كل شهر، اطلب تقييم عند دكتور نساء مش مسكن بس.',
           en: 'Severe pain with periods or sex, sometimes trouble conceiving. Diagnosis is often delayed for years because the pain is dismissed. If pain stops your life every month, ask for a gynaecology assessment — not just painkillers.' },
      tags: ['ألم'], src: 'WHO' },

    { t: { ar: 'تكيس المبايض (PCOS)', en: 'PCOS' },
      b: { ar: 'دورة غير منتظمة، حَب الشباب، زيادة شعر، وصعوبة في الحمل أحيانًا. التشخيص بتحليل وموجات صوتية. العلاج بيتظبط حسب الهدف: تنظيم الدورة، علاج حب الشباب، أو مساعدة على الحمل. إنقاص ٥–١٠٪ من الوزن بيحسّن الأعراض بشكل واضح.',
           en: 'Irregular cycles, acne, excess hair, and sometimes difficulty conceiving. Diagnosed by blood tests and ultrasound. Treatment depends on the goal: cycle control, acne, or fertility help. Losing 5–10% of body weight clearly improves symptoms.' },
      tags: ['هرمونات'], src: 'WHO' },

    { t: { ar: 'التهابات المسالك البولية', en: 'Urinary tract infections' },
      b: { ar: 'حرقة، تكرار التبول، وإلحاح. شائعة عند البنات. بتتعالج بمضاد حيوي حسب التشخيص. الإكثار من الماء، التبول بعد العلاقة، والمسح من قدام لورا بيساعدوا في الوقاية. ألم في الظهر مع سخونية = احتمال التهاب كلى، روح للطبيب فورًا.',
           en: 'Burning, frequency and urgency. Common in women. Treated with a prescribed antibiotic. Drinking water, urinating after sex and wiping front to back help prevention. Back pain with fever suggests kidney involvement — see a doctor promptly.' },
      tags: ['التهاب'], src: 'NHS' },

    { t: { ar: 'الدورة الغير منتظمة', en: 'Irregular periods' },
      b: { ar: 'أسباب شائعة: تكيس، اضطراب الغدة الدرقية، ارتفاع البرولاكتين، تغير وزن كبير، ضغط نفسي، أو وسيلة منع حمل. لو الدورة أقرب من ٢١ يوم أو أبعد من ٣٥، أو نزيف بين الدورات، اطلب تقييم.',
           en: 'Common causes: PCOS, thyroid problems, high prolactin, large weight change, stress, or a contraceptive method. If cycles are shorter than 21 days or longer than 35, or there is bleeding between periods, get assessed.' },
      tags: ['دورة'], src: 'ACOG' },

    { t: { ar: 'أعراض لازم دكتور فورًا', en: 'Symptoms that need a doctor now' },
      warn: true,
      b: { ar: 'ألم شديد ومفاجئ في البطن، نزيف غزير بمناديل كل ساعة، دوخة مع نزيف، سخونية مع ألم في الحوض، أو إفرازات بريحة قوية بعد ولادة أو إجهاض. الأسباب ممكن تكون خطيرة وسريعة، ومفيش مجال للانتظار.',
           en: 'Sudden severe abdominal pain, very heavy bleeding (a pad an hour), dizziness with bleeding, fever with pelvic pain, or foul discharge after birth or miscarriage. Causes can be serious and fast-moving; do not wait.' },
      tags: ['طوارئ', 'تحذير'], src: 'NHS' },

    { t: { ar: 'فحص عنق الرحم', en: 'Cervical screening' },
      b: { ar: 'مسحة عنق الرحم (Pap) بتكشف تغيرات قبل السرطان، وبتتعمل من ٢١ سنة أو بعد ٣ سنين من بداية النشاط الجنسي، وكل ٣ سنين لحد ٦٥ (حسب الإرشادات المحلية). مش مؤلمة زي ما بيتقال — ثواني وخلاص.',
           en: 'A Pap smear detects changes before cancer. It starts at 21, or 3 years after first sexual activity, and repeats every 3 years up to 65 (per local guidance). It is not as painful as people fear — seconds and done.' },
      tags: ['فحص'], src: 'WHO' },

    { t: { ar: 'سن اليأس', en: 'Menopause' },
      b: { ar: 'متوسط السن ٥١ سنة (٤٥–٥٥). أعراض: هبات حرارة، جفاف، اضطراب نوم، تغير مزاج. العلاج الهرموني مفيد لناس كتير لو مفيش موانع، ومحتاج قرار مع دكتور. الجفاف بيتحسن بمزلقات ومرطبات موضعية.',
           en: 'Average age 51 (range 45–55). Symptoms: hot flushes, dryness, sleep disturbance, mood change. Hormone therapy helps many people when there are no contraindications, and needs a decision with a doctor. Dryness improves with lubricants and moisturisers.' },
      tags: ['هرمونات'], src: 'NHS' }
  ]
},

{
  id: 'men', icon: '💪',
  title: { ar: 'صحة الرجل', en: 'Men\u2019s health' },
  intro: {
    ar: 'الرجالة بتسكت أكتر، والمشكلة إن أعراض بسيطة زي ضعف الانتصاب ممكن تكون أول إشارة على مشكلة قلب أو سكر. الكلام مع دكتور مش ضعف.',
    en: 'Men talk less about this, and the problem is that a simple symptom like erectile difficulty can be the first sign of heart disease or diabetes. Seeing a doctor is not weakness.'
  },
  cards: [
    { t: { ar: 'ضعف الانتصاب كإشارة تحذير', en: 'Erectile difficulty as a warning' },
      b: { ar: 'المشكلة بتتعلق بضخ الدم، فأي حاجة بتأثر على الأوعية الدموية (سكر، ضغط، كوليسترول، تدخين) ممكن تظهر هنا الأول. لو ظهر فجأة أو مع مجهود، اطلب تقييم قلب وأوعية دموية مش حبوب بس.',
           en: 'Erection depends on blood flow, so anything affecting the vessels (diabetes, blood pressure, cholesterol, smoking) can show up here first. If it appeared suddenly or with exertion, ask for a cardiovascular assessment — not just a pill.' },
      tags: ['قلب'], src: 'NHS' },

    { t: { ar: 'سرعة القذف', en: 'Premature ejaculation' },
      b: { ar: 'شائعة جدًا (حوالي ٣٠٪ من الرجالة في وقت ما) ومش عيب. بتتحسن بتمارين (وقف-وابدأ)، تقنيات تنفس، مزلق، أو دوا بوصفة. القلق نفسه بيزوّدها، فالهدوء والتوقعات الواقعية جزء من الحل.',
           en: 'Very common (about 30% of men at some point) and not a defect. It improves with techniques (stop-start), breathing, lubricant, or prescribed medicine. Anxiety makes it worse, so calm and realistic expectations are part of the fix.' },
      tags: ['أداء'], src: 'NHS' },

    { t: { ar: 'التستوستيرون: الحقيقة', en: 'Testosterone: the facts' },
      b: { ar: 'بيقل مع السن بشكل طبيعي وبطيء. التحليل لازم يتعمل مرتين على الأقل في الصباح، ومش أي تعب معناه نقص. المكملات اللي في الجيم بتوقف إنتاج الجسم الطبيعي وبتقلل الخصوبة — خطر حقيقي.',
           en: 'It declines slowly and naturally with age. Testing should be done at least twice, in the morning, and not every fatigue means deficiency. Gym supplements can shut down the body\u2019s own production and reduce fertility — a real risk.' },
      tags: ['هرمونات'], src: 'NHS' },

    { t: { ar: 'فحص الخصية الذاتي', en: 'Testicular self-check' },
      b: { ar: 'مرة في الشهر بعد الحمام: كتلة صلبة غير مؤلمة، تغير في الحجم، أو ثقل. سرطان الخصية من أكتر الأورام قابلية للشفاء لو اتعرف بدري. أي كتلة = كشف، مش انتظار.',
           en: 'Once a month after a shower: a hard painless lump, a change in size, or heaviness. Testicular cancer is among the most curable cancers when found early. Any lump means a check-up, not waiting.' },
      tags: ['فحص'], src: 'NHS' },

    { t: { ar: 'ألم مفاجئ في الخصية — طوارئ', en: 'Sudden testicular pain — emergency' },
      warn: true,
      b: { ar: 'لو الألم بدأ فجأة وشديد، أو الخصية ارتفعت أو اتصلبت، ده احتمال "التواء الخصية" وبيحتاج جراحة خلال ٦ ساعات للحفاظ عليها. مفيش وقت للانتظار ولا مسكن وخلاص — روح الطوارئ.',
           en: 'If pain starts suddenly and is severe, or the testicle rises or hardens, this may be torsion and needs surgery within about 6 hours to save it. There is no time to wait or just take painkillers — go to emergency.' },
      tags: ['طوارئ', 'تحذير'], src: 'NHS' },

    { t: { ar: 'البروستاتا بعد ٥٠', en: 'Prostate after 50' },
      b: { ar: 'تكرار التبول، ضعف مجرى البول، والتبول الليلي شائعة مع تضخم البروستاتا الحميد. لازم فحص لتفرقة الحميد من غيره. متلازمة الاحتقان مش مرض — الكلام مع دكتور عادي.',
           en: 'Urinary frequency, weak stream and night-time urination are common with benign prostate enlargement. An assessment separates benign from other causes. Talking to a doctor about it is routine.' },
      tags: ['بروستاتا'], src: 'NHS' },

    { t: { ar: 'خصوبة الرجل', en: 'Male fertility' },
      b: { ar: 'الرجل مسؤول عن حوالي ٤٠–٥٠٪ من حالات تأخر الحمل. تحليل السائل المنوي بسيط وأول خطوة. الحرارة، التدخين، الوزن، والستيرويدات بتأثر على النتيجة. التحليل بيتكرر بعد ٣ شهور لو النتيجة مش كويسة.',
           en: 'The man contributes to about 40–50% of difficulty conceiving. A semen analysis is simple and is the first step. Heat, smoking, weight and steroids all affect the result. Repeat the test after 3 months if it is abnormal.' },
      tags: ['خصوبة'], src: 'WHO' },

    { t: { ar: 'الواقي: المقاس والاستخدام', en: 'Condoms: fit and use' },
      b: { ar: 'المقاس الضيق بيقطع والواسع بينزلق. لو حسيت إنه ضيق أو مرتخي، جرّب مقاس مختلف. ممنوع واقي واحد مرتين، وممنوع يتفتح بمقص أو سنان، ولازم يتشال وإحنا ماسكين القاعدة.',
           en: 'Too tight tears, too loose slips. If it feels tight or baggy, try a different size. Never reuse a condom, never open it with scissors or teeth, and always withdraw holding the base.' },
      tags: ['واقي'], src: 'WHO' }
  ]
}
];

;
/* ===== content2.js ===== */
/* سِتر — المحتوى (جزء ٢: العلاقة والموافقة، الخصوبة والحمل، دليل الصيدلية، أسئلة متكررة) */
window.SETR_SECTIONS = window.SETR_SECTIONS.concat([
{
  id: 'relation', icon: '🤝',
  title: { ar: 'العلاقة والموافقة', en: 'Relationship and consent' },
  intro: {
    ar: 'الصحة الجنسية مش بس جسم — هي كمان احترام وموافقة وكلام واضح. الموافقة مش تفصيلة، هي الأساس.',
    en: 'Sexual health is not only the body — it is respect, consent and clear talk. Consent is not a detail; it is the foundation.'
  },
  cards: [
    { t: { ar: 'الموافقة يعني إيه؟', en: 'What consent means' },
      b: { ar: '<ul><li>موافقة حرة وواعية، من غير ضغط أو تهديد أو ترغيب.</li><li>بتتاخد في كل مرة، وممكن تتسحب في أي لحظة.</li><li>السكوت مش موافقة. البكاء مش موافقة. اللبس مش موافقة.</li><li>لو حد قال "لأ" أو "بس كده" — الوقوف واجب.</li><li>السن القانوني للموافقة في مصر ١٨ سنة.</li></ul>',
           en: '<ul><li>Free and informed, without pressure, threat or coercion.</li><li>Given each time, and it can be withdrawn at any moment.</li><li>Silence is not consent. Tears are not consent. Clothing is not consent.</li><li>If someone says no, or "not like that", stopping is required.</li><li>The legal age of consent in Egypt is 18.</li></ul>' },
      tags: ['موافقة'], src: 'WHO' },

    { t: { ar: 'الكلام قبل وبعد', en: 'Talking before and after' },
      b: { ar: 'جمل بسيطة بتفرق: "إيه اللي مريحك؟"، "إيه اللي مش بتحبه؟"، "عايز نوقف؟". الكلام عن وسيلة منع الحمل والتحليل قبل العلاقة مش بيقلل الرومانسية — بيقلل القلق وبيزود الثقة.',
           en: 'Simple lines that change things: "What feels comfortable for you?", "What do you not like?", "Do you want to stop?". Talking about contraception and testing before sex does not kill romance — it lowers anxiety and builds trust.' },
      tags: ['تواصل'], src: 'WHO' },

    { t: { ar: 'خرافات شائعة', en: 'Common myths' },
      b: { ar: '<ul><li>"مش ممكن تحمل أول مرة" — غير صحيح.</li><li>"الغسل بعد العلاقة بيمنع الحمل" — غير صحيح.</li><li>"الواقي بيقلل الإحساس أوي" — الفرق بسيط، والمزلق المائي بيحسّن الإحساس.</li><li>"الحبوب بتسبب عقم" — غير صحيح، الخصوبة بترجع بعد التوقف.</li><li>"العادة السرية بتضر" — مفيش ضرر جسدي، والحد الطبيعي هو اللي مرتاح بيه.</li></ul>',
           en: '<ul><li>"You cannot get pregnant the first time" — false.</li><li>"Washing after sex prevents pregnancy" — false.</li><li>"Condoms kill sensation" — the difference is small, and water-based lubricant improves it.</li><li>"The pill causes infertility" — false; fertility returns after stopping.</li><li>"Masturbation is harmful" — there is no physical harm; the normal amount is whatever is comfortable for you.</li></ul>' },
      tags: ['خرافات'], src: 'NHS' },

    { t: { ar: 'لو حصل اعتداء', en: 'If an assault happens' },
      warn: true,
      b: { ar: 'الاعتداء مش ذنب الضحية، ومهما كان اللبس أو المكان أو العلاقة. خطوات: الأمان أولًا، الاتصال بحد تثق فيه، التوجه لمستشفى أو طبيب خلال ٧٢ ساعة (وقاية من الحمل وHIV وعلاج الإصابات)، عدم غسل الملابس أو الاستحمام لو ممكن قبل الفحص، والإبلاغ. في مصر: خط نجدة المجلس القومي للمرأة ١٥١١٥ ومكتب شكاوى ١٦٠٠٠.',
           en: 'Assault is never the victim\u2019s fault, whatever the clothing, place or relationship. Steps: safety first, call someone you trust, reach a hospital or doctor within 72 hours (pregnancy and HIV prevention, injury care), avoid washing clothes or showering before examination if possible, and report. In Egypt: the National Council for Women hotline 15115 and complaints line 16000.' },
      tags: ['دعم', 'تحذير'], src: 'WHO' },

    { t: { ar: 'الضغط والابتزاز', en: 'Pressure and blackmail' },
      warn: true,
      b: { ar: 'حد يهددك بصور أو بكلام عشان تعمل حاجة = ابتزاز، وده جريمة. متبعتش فلوس، احفظ الأدلة (سكرين شوت)، بلّغ، وكلّم حد تثق فيه. الخوف والصمت هما سلاح المبتز.',
           en: 'Threatening to expose photos or talk to force you into something is blackmail, and it is a crime. Do not send money, keep the evidence (screenshots), report it, and tell someone you trust. Fear and silence are the blackmailer\u2019s weapons.' },
      tags: ['أمان', 'تحذير'], src: 'NHS' },

    { t: { ar: 'التوقعات بعد الجواز', en: 'Expectations after marriage' },
      b: { ar: 'أول شهور الجواز غالبًا فيها تعلّم مش أداء. الكلام عن التوقعات والوقت والرغبة أهم من أي "مفروض". لو في ألم أو قلق مستمر، ده موضوع للطبيب مش للصبر.',
           en: 'The first months of marriage are usually about learning, not performance. Talking about expectations, timing and desire matters more than any "supposed to". If pain or anxiety persists, that is a medical conversation, not something to endure.' },
      tags: ['علاقة'], src: 'ACOG' }
  ]
},

{
  id: 'fertility', icon: '👶',
  title: { ar: 'الخصوبة والحمل', en: 'Fertility and pregnancy' },
  intro: {
    ar: 'الحمل مش بيحصل كل شهر — نسبة النجاح في الشهر حوالي ٢٠–٢٥٪ لو كل حاجة طبيعية. الصبر والمعلومات الصح بيوفروا قلق كبير.',
    en: 'Pregnancy does not happen every month — the chance per cycle is about 20–25% when everything is normal. Patience and correct information save a lot of anxiety.'
  },
  cards: [
    { t: { ar: 'النافذة الخصبة', en: 'The fertile window' },
      b: { ar: 'التبويض بيحصل حوالي ١٤ يوم قبل الدورة الجاية، والحيوان المنوي بيعيش لحد ٥ أيام، فالنافذة الخصبة حوالي ٥ أيام قبل التبويض ويوم التبويض. العلاقة كل يومين في الأسبوع ده كافية. مفيش وضع معين بيفرق.',
           en: 'Ovulation is about 14 days before the next period, and sperm survive up to 5 days, so the fertile window is about 5 days before ovulation plus ovulation day. Sex every other day in that week is enough. No particular position makes a difference.' },
      tags: ['خصوبة'], src: 'ACOG' },

    { t: { ar: 'امتى تطلب مساعدة؟', en: 'When to ask for help' },
      b: { ar: 'بعد ١٢ شهر من المحاولة المنتظمة (أو ٦ شهور لو السن فوق ٣٥). أسرع من كده لو في دورة مش منتظمة، ألم شديد، أو تاريخ عمليات. الفحص للاتنين مع بعض — مش للست بس.',
           en: 'After 12 months of regular trying (6 months if over 35). Sooner if cycles are irregular, there is severe pain, or there is surgical history. Both partners are assessed together — not only the woman.' },
      tags: ['خصوبة'], src: 'WHO' },

    { t: { ar: 'حمض الفوليك', en: 'Folic acid' },
      b: { ar: '٤٠٠ ميكروجرام يوميًا من قبل الحمل (شهر على الأقل) ولحد أول ١٢ أسبوع، بيمنع تشوهات في العمود الفقري للجنين. الجرعة بتزيد لو في تاريخ عائلي أو أدوية معينة — اسأل طبيبك.',
           en: '400 micrograms daily before conception (at least a month) and through the first 12 weeks prevents neural tube defects. The dose is higher with a family history or certain medicines — ask your doctor.' },
      tags: ['حمل'], src: 'WHO' },

    { t: { ar: 'أعراض الحمل المبكرة', en: 'Early pregnancy signs' },
      b: { ar: 'تأخر دورة، غثيان، تعب، تكرار تبول، وألم بسيط في الصدر. اختبار الحمل المنزلي موثوق بعد تأخر الدورة يوم أو يومين، والدم أدق. الأعراض لوحدها مش دليل.',
           en: 'A late period, nausea, tiredness, urinary frequency, tender breasts. A home test is reliable a day or two after a missed period, and a blood test is more precise. Symptoms alone prove nothing.' },
      tags: ['حمل'], src: 'NHS' },

    { t: { ar: 'الإجهاض المبكر', en: 'Early miscarriage' },
      b: { ar: 'بيحصل في حوالي واحدة من كل خمس حالات حمل معروفة، وأغلبها بسبب خلل كروموسومي مش ذنب الأم. مفيش حاجة كانت هتمنعه. يحتاج دعم نفسي وطبي، ومحاولة تانية بعد دورة عادة ممكنة.',
           en: 'It happens in about one in five known pregnancies, mostly because of a chromosomal problem, and it is not the mother\u2019s fault. Nothing would have prevented it. It needs medical and emotional support, and trying again after one normal cycle is possible.' },
      tags: ['حمل'], src: 'ACOG' },

    { t: { ar: 'الحمل بعد الولادة والعلاقة', en: 'Postpartum and sex' },
      b: { ar: 'الجسم محتاج وقت — ٦ أسابيع على الأقل، وبعضهم أكتر. الجفاف وألم التمزق أو الجرح طبيعي في البداية، والمزلق بيساعد. الحمل ممكن يحصل قبل رجوع الدورة، فالمنع مطلوب من أول علاقة.',
           en: 'The body needs time — at least 6 weeks, sometimes more. Dryness and pain from stitches or a tear are normal early on, and lubricant helps. Pregnancy can happen before periods return, so contraception is needed from the first time.' },
      tags: ['بعد الولادة'], src: 'NHS' }
  ]
},

{
  id: 'pharmacy', icon: '💊',
  title: { ar: 'في الصيدلية', en: 'Behind the counter' },
  intro: {
    ar: 'دليل مختصر للصيدلي: إزاي تخدم الزبون اللي بيسأل عن حاجة محرجة باحترافية وخصوصية، وإمتى تحوّله للطبيب.',
    en: 'A short pharmacist\u2019s guide: serving the customer who asks about something sensitive, professionally and privately, and knowing when to refer.'
  },
  cards: [
    { t: { ar: 'الخصوصية أولًا', en: 'Privacy first' },
      b: { ar: 'اطلب من الزبون يكلمك بعيد عن الطابور، وبنبرة عادية من غير تعليق. مفيش ضحك ولا نظرة ولا "بصوت واطي" بيوحي إن في عيب. الخصوصية بتخلي الزبون يقول الحقيقة، والحقيقة هي اللي بتخلي النصيحة صح.',
           en: 'Move the conversation away from the queue, keep a neutral tone, and add no commentary. No laughter, no look, and no lowered voice that implies shame. Privacy is what gets you the truth, and the truth is what makes the advice correct.' },
      tags: ['ممارسة'], src: 'FIP' },

    { t: { ar: 'زبون بيطلب واقي', en: 'A customer asking for condoms' },
      b: { ar: 'قدّم النوع والمقاس بهدوء، واذكر معلومة واحدة مفيدة: بيتلبس قبل التلامس، ممنوع زيوت مع اللاتكس، ومادة مزلق مائية. لو سأل عن الفاعلية: ٨٧٪ في الاستخدام العادي و٩٨٪ لو مستخدم صح. متسألوش عن السبب.',
           en: 'Offer the type and size calmly, and add one useful point: put it on before contact, no oils with latex, use water-based lubricant. If asked about effectiveness: 87% typical use, 98% with correct use. Do not ask why.' },
      tags: ['نصيحة'], src: 'WHO' },

    { t: { ar: 'طلب منع حمل طارئ', en: 'Emergency contraception request' },
      b: { ar: 'الوقت هو العامل الحاسم. اسأل عن وقت العلاقة، ووضّح إن الحبة خلال ٧٢ ساعة (والأفضل أسرع)، واللولب النحاسي خلال ٥ أيام هو الأقوى وبيحتاج إحالة. اشرح إنها مش وسيلة منتظمة، وإن الدورة ممكن تتأخر أو تنزل بقع، وإنها مش إجهاض. لو الزبونة حامل بالفعل متقدمهاش.',
           en: 'Time is the decisive factor. Ask when the contact happened; explain the pill within 72 hours (sooner is better), and the copper IUD within 5 days as the most effective option, which needs referral. Explain it is not a regular method, that the next period may be early, late or spotty, and that it is not an abortion. Do not supply it if she is already pregnant.' },
      tags: ['طارئ'], src: 'WHO' },

    { t: { ar: 'أول علبة حبوب', en: 'First pack of pills' },
      b: { ar: 'اتأكد من الضغط وتاريخ الجلطات والصداع النصفي مع هالة والتدخين فوق ٣٥. اشرح: تبدأ أول يوم من الدورة (أو حسب النوع)، نفس الميعاد كل يوم، وإيه اللي يحصل لو نسيت. وضّح إن الحماية مش كاملة في أول ٧ أيام لو بدأت متأخر.',
           en: 'Check blood pressure, clot history, migraine with aura, and smoking over 35. Explain: start on day one of the period (or per the product), same time daily, and what to do if a pill is missed. Note that protection is not full in the first 7 days if started late.' },
      tags: ['نصيحة'], src: 'CDC' },

    { t: { ar: 'علامات تستدعي إحالة فورية', en: 'Signs that need immediate referral' },
      warn: true,
      b: { ar: 'إفرازات غزيرة بريحة بعد ولادة، ألم بطن شديد ومفاجئ، نزيف غزير، سخونية مع ألم حوضي، ألم خصية مفاجئ، أو قرحة تناسلية. الصيدلي بيساعد بالكشف المبكر — مش بالعلاج العشوائي.',
           en: 'Heavy foul discharge after birth, sudden severe abdominal pain, heavy bleeding, fever with pelvic pain, sudden testicular pain, or a genital ulcer. The pharmacist helps by recognising early — not by treating blindly.' },
      tags: ['إحالة', 'تحذير'], src: 'NHS' },

    { t: { ar: 'الوصفة والحدود', en: 'Prescriptions and limits' },
      b: { ar: 'مضادات الفيروسات والأدوية الهرمونية والـ PDE5 inhibitors محتاجة وصفة ومراجعة تفاعلات (خصوصًا مع أدوية القلب والنيترات — التفاعل ده خطير). متصرفش مضاد حيوي على نصيحة عابرة، ومتشاركش روشتة حد تاني.',
           en: 'Antivirals, hormonal medicines and PDE5 inhibitors need a prescription and interaction review (especially with cardiac medicines and nitrates — that interaction is dangerous). Do not dispense an antibiotic on a passing request, and never dispense from someone else\u2019s prescription.' },
      tags: ['ممارسة'], src: 'FIP' },

    { t: { ar: 'لغة الكلام مع الزبون', en: 'How to phrase it' },
      b: { ar: 'بدل "إنت محتاج دكتور"، قول "الحالة دي محتاجة كشف بسيط عشان نتأكد، وأنا هحجزلك أو أديك العنوان". بدل "ده عيب"، قول "ده شائع وبيتعالج". الكلمة الصح بتخلي الزبون يرجع ويتعالج.',
           en: 'Instead of "you need a doctor", say "this needs a quick check so we are sure — I can point you to one". Instead of "that is a defect", say "this is common and treatable". The right words are what make a customer come back and get treated.' },
      tags: ['تواصل'], src: 'FIP' }
  ]
},

{
  id: 'faq', icon: '❓',
  title: { ar: 'أسئلة بتتكرر', en: 'Frequently asked' },
  intro: {
    ar: 'الأسئلة اللي بتتسأل كل يوم تقريبًا، بإجابات قصيرة ومباشرة.',
    en: 'The questions that come up almost daily, with short direct answers.'
  },
  cards: [
    { t: { ar: 'هل ممكن يحصل حمل من غير إيلاج؟', en: 'Can pregnancy happen without penetration?' },
      b: { ar: 'الاحتمال ضعيف جدًا لكن مش صفر: لو السائل المنوي لمس المنطقة التناسلية الخارجية. أي تلامس مباشر قبل القذف قريب من الفرج فيه احتمال نظري. الواقي بيلغي القلق ده.',
           en: 'Very unlikely but not zero: if semen touches the external genital area. Any direct contact near the vulva before ejaculation carries a theoretical risk. A condom removes the worry.' },
      tags: ['حمل'], src: 'NHS' },

    { t: { ar: 'هل الحبوب بتأخر الحمل بعد ما أوقفها؟', en: 'Do pills delay pregnancy after stopping?' },
      b: { ar: 'لأ. الخصوبة بترجع لمستواها الطبيعي بعد التوقف، وأغلب الناس بتحمل في أول سنة. اللي بيأخر الحمل هو السن أو أسباب تانية مش الحبوب.',
           en: 'No. Fertility returns to its natural level after stopping, and most people conceive within the first year. What delays pregnancy is age or other causes, not the pill.' },
      tags: ['حبوب'], src: 'CDC' },

    { t: { ar: 'العادة السرية: في ضرر؟', en: 'Masturbation: any harm?' },
      b: { ar: 'مفيش ضرر جسدي مثبت، ومفيش علاقة بينها وبين العقم أو ضعف الانتصاب. المشكلة بس لو بقت وسيلة للهروب من مشكلة نفسية أو بتسبب ضيق. الكلام عن "إدمان" غالبًا مش دقيق طبيًا.',
           en: 'No proven physical harm, and no link to infertility or erectile dysfunction. The only concern is if it becomes a way of avoiding a psychological problem or causes distress. Talk of "addiction" is usually not medically precise.' },
      tags: ['خرافات'], src: 'NHS' },

    { t: { ar: 'الدورة مش منتظمة — أعمل إيه؟', en: 'Irregular periods — what now?' },
      b: { ar: 'سجّلي الدورات ٣ شهور، وبعدها كشف: تحليل هرمونات (TSH، برولاكتين)، وموجات صوتية لو محتاج. لو في نزيف بين الدورات أو ألم شديد، الكشف أسرع.',
           en: 'Track cycles for 3 months, then get assessed: hormone tests (TSH, prolactin) and ultrasound if needed. If there is bleeding between periods or severe pain, go sooner.' },
      tags: ['دورة'], src: 'ACOG' },

    { t: { ar: 'ألم أول مرة طبيعي؟', en: 'Is pain the first time normal?' },
      b: { ar: 'انقباض بسيط ممكن، لكن ألم شديد أو مستمر مش طبيعي. الأسباب: قلق وتشنج عضلي، جفاف، أو مشكلة تحتاج كشف. الوقت والترتيب والمزلق والكلام بيفرقوا كتير.',
           en: 'Mild tightness is possible, but severe or persistent pain is not normal. Causes include anxiety and muscle spasm, dryness, or a problem needing assessment. Time, pacing, lubricant and talking make a big difference.' },
      tags: ['ألم'], src: 'ACOG' },

    { t: { ar: 'التحليل قبل الجواز', en: 'Premarital screening' },
      b: { ar: 'في مصر فحص ما قبل الزواج متاح رسميًا وبيغطي أمراض الدم الوراثية وفيروسات الكبد وHIV. هو حق للطرفين ومش عيب — بيحمي الطرفين والأطفال.',
           en: 'Egypt offers official premarital screening covering hereditary blood disorders, hepatitis and HIV. It is a right for both partners, not an embarrassment — it protects them and any children.' },
      tags: ['فحص'], src: 'WHO' },

    { t: { ar: 'الواقي اتقطع — أعمل إيه؟', en: 'The condom broke — what now?' },
      b: { ar: '١) منع حمل طارئ في أسرع وقت (حبة خلال ٧٢ ساعة أو لولب نحاسي خلال ٥ أيام). ٢) تقييم HIV: PEP خلال ٧٢ ساعة لو في خطر. ٣) تحليل للأمراض المنقولة بعد الفترة المناسبة. مفيش داعي للكسوف — التصرف السريع هو الصح.',
           en: '1) Emergency contraception as soon as possible (pill within 72 hours, or copper IUD within 5 days). 2) HIV risk assessment: PEP within 72 hours if there is risk. 3) STI testing after the right interval. No need for embarrassment — acting fast is the right move.' },
      tags: ['طارئ'], src: 'WHO' },

    { t: { ar: 'المزلق: إيه المسموح؟', en: 'Lubricant: what is safe?' },
      b: { ar: 'المائي أو السيليكون آمنين مع الواقي اللاتكسي. الزيوت (فازلين، زيت أطفال، زيت زيتون) بتضعّف اللاتكس وبتزيد احتمال القطع. ممنوع المزلق اللي فيه مواد مخدرة أو منكهات قوية مع الواقي.',
           en: 'Water-based or silicone lubricants are safe with latex condoms. Oils (petroleum jelly, baby oil, olive oil) weaken latex and increase breakage. Avoid numbing or heavily flavoured products with condoms.' },
      tags: ['واقي'], src: 'CDC' }
  ]
}
]);

window.SETR_SOURCES = [
  { name: 'WHO — Sexual and reproductive health', url: 'https://www.who.int/teams/sexual-and-reproductive-health-and-research' },
  { name: 'CDC — Contraception / STI treatment guidelines', url: 'https://www.cdc.gov/contraception/' },
  { name: 'NHS — Sexual health', url: 'https://www.nhs.uk/conditions/sexual-health/' },
  { name: 'ACOG — Patient education', url: 'https://www.acog.org/womens-health/patient-education' },
  { name: 'FIP — Pharmacy practice (counselling)', url: 'https://www.fip.org/' }
];

;
/* ===== qa-config.js ===== */
/* إعداد صندوق الأسئلة — متوصل بمشروع Supabase بتاع Ahmed (bekam).
   المفتاح ده publishable، آمن للنشر. ممنوع تحط هنا service_role key. */
window.SETR_QA_CONFIG = {
  url: 'https://gkwvcmmojjkvkcvgrbcg.supabase.co',
  anonKey: 'sb_publishable_IRfAThra7bguFervoGV5LQ_c_IpWxiv'
};

;
/* ===== qa.js ===== */
/* سِتر — صندوق الأسئلة (يعمل بدون سيرفر؛ يحتاج مشروع Supabase مجاني) */
window.SETR_QA = (function () {
  'use strict';

  const CFG = window.SETR_QA_CONFIG || { url: '', anonKey: '' };
  const $ = (id) => document.getElementById(id);
  const TOKEN_KEY = 'setr_token';
  const online = () => !!(CFG.url && CFG.anonKey);

  function lang() { return localStorage.getItem('setr_lang') || 'ar'; }
  function isAr() { return lang() === 'ar'; }
  function L(obj) { return (obj && (obj[lang()] || obj.ar || obj.en)) || ''; }

  const TXT = {
    ask: { ar: 'اسأل سؤالك', en: 'Ask a question' },
    mine: { ar: 'أجوبتي', en: 'My answers' },
    pub: { ar: 'أسئلة وأجوبة', en: 'Questions & answers' },
    askTitle: { ar: 'اسأل سؤال مجهول', en: 'Ask anonymously' },
    askIntro: {
      ar: 'اكتب سؤالك وهيوصل للدكتور من غير اسم ولا رقم. متكتبش اسمك ولا رقم تليفونك ولا أي حاجة تعرّف عنك. الإجابة بترجعلك هنا على نفس الجهاز، ولو السؤال مفيد ممكن يتنشر في الأسئلة العامة من غير أي بيانات.',
      en: 'Write your question and it reaches the doctor with no name and no number. Do not type your name, phone number or anything that identifies you. The answer comes back here on this device, and if the question is useful it may be published in the public Q&A with no details.'
    },
    rules: {
      ar: 'قواعد سريعة: مفيش أسماء أو أرقام، مفيش أسئلة عن حالة طارئة (روح لدكتور فورًا)، والسؤال تعليمي مش تشخيص. الرد ممكن ياخد يوم أو يومين.',
      en: 'Quick rules: no names or numbers, nothing urgent (see a doctor now), and this is education not a diagnosis. A reply can take a day or two.'
    },
    ph: { ar: 'اكتب سؤالك هنا… (٥ حروف على الأقل)', en: 'Write your question here… (at least 5 characters)' },
    topic: { ar: 'الموضوع (اختياري)', en: 'Topic (optional)' },
    send: { ar: 'ابعت السؤال', en: 'Send question' },
    sending: { ar: 'بيبعت…', en: 'Sending…' },
    sent: { ar: 'وصل السؤال. هتلاقي الجواب في "أجوبتي" على نفس الجهاز.', en: 'Question received. You will find the answer under "My answers" on this device.' },
    tooShort: { ar: 'السؤال قصير جدًا.', en: 'That is too short.' },
    rateLimited: { ar: 'وصلت الحد المسموح دلوقتي. جرّب تاني بعد شوية.', en: 'You have reached the limit for now. Try again later.' },
    offline: { ar: 'صندوق الأسئلة لسه متوصلش بالخدمة. التطبيق شغال عادي، والسؤال مش هيتبعت دلوقتي.', en: 'The question box is not connected yet. The app works, but questions cannot be sent right now.' },
    mineEmpty: { ar: 'لسه مبعتش أي سؤال من الجهاز ده.', en: 'You have not sent any question from this device yet.' },
    waiting: { ar: 'مستني رد الدكتور…', en: 'Waiting for the doctor\u2019s reply…' },
    del: { ar: 'امسح سؤالي', en: 'Delete my question' },
    delDone: { ar: 'اتمسح', en: 'Deleted' },
    pubEmpty: { ar: 'لسه مفيش أسئلة منشورة.', en: 'No published questions yet.' },
    report: { ar: 'بلّغ', en: 'Report' },
    reported: { ar: 'وصل البلاغ، شكرًا.', en: 'Report received, thank you.' },
    err: { ar: 'حصلت مشكلة. جرّب تاني.', en: 'Something went wrong. Try again.' },
    topicNone: { ar: 'بدون موضوع', en: 'No topic' }
  };
  const t = (k) => (TXT[k] ? (TXT[k][lang()] || TXT[k].ar) : k);

  const TOPICS = [
    { v: '', ar: 'بدون موضوع', en: 'No topic' },
    { v: 'contraception', ar: 'منع الحمل', en: 'Contraception' },
    { v: 'sti', ar: 'أمراض منقولة', en: 'STIs' },
    { v: 'women', ar: 'صحة المرأة', en: "Women's health" },
    { v: 'men', ar: 'صحة الرجل', en: "Men's health" },
    { v: 'relation', ar: 'علاقة وموافقة', en: 'Relationship and consent' },
    { v: 'fertility', ar: 'خصوبة وحمل', en: 'Fertility and pregnancy' },
    { v: 'other', ar: 'حاجة تانية', en: 'Something else' }
  ];

  function token() {
    let t0 = localStorage.getItem(TOKEN_KEY);
    if (!t0) {
      t0 = (crypto.randomUUID ? crypto.randomUUID() : String(Date.now()) + Math.random().toString(16).slice(2));
      localStorage.setItem(TOKEN_KEY, t0);
    }
    return t0;
  }

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }
  function toast(msg) {
    const el = $('toast'); if (!el) return;
    el.textContent = msg; el.classList.remove('hidden');
    clearTimeout(toast._t); toast._t = setTimeout(() => el.classList.add('hidden'), 2400);
  }

  const headers = () => ({ 'Content-Type': 'application/json', apikey: CFG.anonKey, Authorization: 'Bearer ' + CFG.anonKey });

  async function rpc(fn, args) {
    const r = await fetch(CFG.url.replace(/\/$/, '') + '/rest/v1/rpc/' + fn, {
      method: 'POST', headers: headers(), body: JSON.stringify(args)
    });
    const text = await r.text();
    if (!r.ok) {
      const err = new Error(text || ('HTTP ' + r.status));
      err.status = r.status; err.body = text;
      throw err;
    }
    return text ? JSON.parse(text) : null;
  }

  async function publicList() {
    const u = CFG.url.replace(/\/$/, '') + '/rest/v1/public_qa?select=id,body,answer,answered_at&order=answered_at.desc&limit=50';
    const r = await fetch(u, { headers: headers() });
    if (!r.ok) throw new Error('HTTP ' + r.status);
    return r.json();
  }

  /* ---------- views ---------- */
  function askView() {
    return '<div class="hero"><h2>' + esc(t('askTitle')) + '</h2><p>' + esc(t('askIntro')) + '</p></div>' +
      (online() ? '' : '<div class="warnbox"><strong>⚠</strong> ' + esc(t('offline')) + '</div>') +
      '<div class="card">' +
      '<div class="body">' +
      '<p class="hint" style="margin-bottom:10px">' + esc(t('rules')) + '</p>' +
      '<textarea id="qaBody" rows="5" maxlength="1200" placeholder="' + esc(t('ph')) + '" style="width:100%;font-family:inherit;font-size:15px;padding:12px;border:1px solid var(--line);border-radius:10px;resize:vertical"></textarea>' +
      '<div class="row" style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-top:10px">' +
      '<select id="qaTopic" style="font-family:inherit;font-size:14px;padding:9px 12px;border:1px solid var(--line);border-radius:10px;background:#fff">' +
      TOPICS.map((x) => '<option value="' + x.v + '">' + esc(L(x)) + '</option>').join('') + '</select>' +
      '<input id="qaHp" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;width:1px;height:1px;opacity:0;pointer-events:none;clip:rect(0 0 0 0);overflow:hidden;border:0;padding:0;margin:0">' +
      '<button class="btn primary" id="qaSend"' + (online() ? '' : ' disabled') + '>' + esc(t('send')) + '</button>' +
      '<span id="qaCount" class="hint" dir="ltr">0 / 1200</span>' +
      '</div></div></div>';
  }

  function mineView() {
    return '<div class="hero"><h2>' + esc(t('mine')) + '</h2><p>' + esc(isAr() ? 'أسئلتك من الجهاز ده وأجوبة الدكتور عليها.' : 'Your questions from this device and the doctor\u2019s answers.') + '</p></div>' +
      '<div id="qaMine"><div class="empty">…</div></div>';
  }

  function pubView() {
    return '<div class="hero"><h2>' + esc(t('pub')) + '</h2><p>' + esc(isAr() ? 'أسئلة اختار الدكتور ينشرها بعد ما جاوبها، من غير أي بيانات شخصية.' : 'Questions the doctor chose to publish after answering, with no personal details.') + '</p></div>' +
      '<div id="qaPub"><div class="empty">…</div></div>';
  }

  function card(q, opts) {
    const ans = q.answer ? '<div class="body" style="margin-top:8px;border-inline-start:3px solid var(--brand);padding-inline-start:10px">' + esc(q.answer) + '</div>' : '';
    const waiting = !q.answer ? '<div class="hint">' + esc(t('waiting')) + '</div>' : '';
    const del = opts && opts.del ? '<button class="btn" data-del="' + esc(q.id) + '" style="font-size:12.5px;padding:6px 12px">' + esc(t('del')) + '</button>' : '';
    const rep = opts && opts.rep ? '<button class="link" data-rep="' + esc(q.id) + '" style="font-size:12px">' + esc(t('report')) + '</button>' : '';
    return '<div class="card"><h3>' + esc(q.body) + '</h3>' + ans + waiting +
      '<div class="meta">' + del + rep + '</div></div>';
  }

  async function loadMine() {
    const box = $('qaMine'); if (!box) return;
    if (!online()) { box.innerHTML = '<div class="empty">' + esc(t('offline')) + '</div>'; return; }
    try {
      const rows = await rpc('my_answers', { p_token: token() });
      box.innerHTML = (rows && rows.length) ? rows.map((q) => card(q, { del: true })).join('') : '<div class="empty">' + esc(t('mineEmpty')) + '</div>';
      box.querySelectorAll('[data-del]').forEach((b) => b.addEventListener('click', async () => {
        try { await rpc('delete_my_question', { p_id: b.dataset.del, p_token: token() }); toast(t('delDone')); loadMine(); }
        catch (e) { toast(t('err')); }
      }));
    } catch (e) { box.innerHTML = '<div class="empty">' + esc(t('err')) + '</div>'; }
  }

  async function loadPub() {
    const box = $('qaPub'); if (!box) return;
    if (!online()) { box.innerHTML = '<div class="empty">' + esc(t('offline')) + '</div>'; return; }
    try {
      const rows = await publicList();
      box.innerHTML = (rows && rows.length) ? rows.map((q) => card(q, { rep: true })).join('') : '<div class="empty">' + esc(t('pubEmpty')) + '</div>';
      box.querySelectorAll('[data-rep]').forEach((b) => b.addEventListener('click', async () => {
        try { await rpc('report_answer', { p_id: b.dataset.rep, p_token: token() }); toast(t('reported')); }
        catch (e) { toast(t('err')); }
      }));
    } catch (e) { box.innerHTML = '<div class="empty">' + esc(t('err')) + '</div>'; }
  }

  function bindAsk() {
    const body = $('qaBody'); if (!body) return;
    const count = $('qaCount');
    body.addEventListener('input', () => { if (count) { count.dir = 'ltr'; count.textContent = body.value.length + ' / 1200'; } });
    const btn = $('qaSend'); if (!btn) return;
    btn.addEventListener('click', async () => {
      const text = body.value.trim();
      if (text.length < 5) { toast(t('tooShort')); return; }
      if ($('qaHp') && $('qaHp').value) { toast(t('sent')); body.value = ''; return; }
      btn.disabled = true; const label = btn.textContent; btn.textContent = t('sending');
      try {
        await rpc('ask_question', { p_body: text, p_topic: ($('qaTopic') || {}).value || '', p_lang: lang(), p_token: token() });
        toast(t('sent')); body.value = ''; if (count) count.textContent = '0 / 1200';
      } catch (e) {
        const b = (e && e.body) || '';
        if (b.indexOf('RATE_LIMIT') >= 0) toast(t('rateLimited'));
        else if (b.indexOf('TOO_SHORT') >= 0) toast(t('tooShort'));
        else toast(t('err'));
      } finally { btn.disabled = !online(); btn.textContent = label; }
    });
  }

  function render(kind) {
    const v = $('view');
    if (kind === 'ask') { v.innerHTML = askView(); bindAsk(); }
    else if (kind === 'mine') { v.innerHTML = mineView(); loadMine(); }
    else if (kind === 'pub') { v.innerHTML = pubView(); loadPub(); }
  }

  const NAV = [
    { kind: 'ask', ar: 'اسأل سؤالك', en: 'Ask a question', svg: '<path d="M4 20l4-1 9-9-3-3-9 9-1 4z"/><path d="M14 6l3 3"/>' },
    { kind: 'mine', ar: 'أجوبتي', en: 'My answers', svg: '<path d="M4 5h16v10H8l-4 4z"/>' },
    { kind: 'pub', ar: 'أسئلة وأجوبة', en: 'Q&A', svg: '<path d="M8 9h8M8 13h5"/><path d="M4 5h16v10H8l-4 4z"/>' }
  ];

  function navButtons() {
    return NAV.map((n) =>
      '<button data-qa="' + n.kind + '"><span class="ico">' +
      '<svg viewBox="0 0 24 24" style="width:13px;height:13px;stroke:currentColor;fill:none;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round">' + n.svg + '</svg>' +
      '</span><span>' + esc(isAr() ? n.ar : n.en) + '</span></button>').join('');
  }

  return { render: render, navButtons: navButtons, online: online, t: t, isAr: isAr };
})();

;
/* ===== app.js ===== */
/* سِتر — منطق التطبيق */
(function () {
  'use strict';

  const S = window.SETR_SECTIONS || [];
  const SOURCES = window.SETR_SOURCES || [];
  const $ = (id) => document.getElementById(id);
  const KEY_LANG = 'setr_lang', KEY_OK = 'setr_ok', KEY_SAVED = 'setr_saved';

  const I18N = {
    ar: {
      tagline: 'صحة جنسية بوعي واحترام — معلومة موثوقة بدون كسوف',
      searchPh: 'دوّر على أي موضوع… (حبوب، تحليل، ألم، واقي)',
      close: 'إلغاء', sources: 'المصادر',
      footNote: 'محتوى تعليمي مبني على مصادر منظمة الصحة العالمية وCDC وNHS — مش تشخيص ومش بديل عن الطبيب.',
      panicTitle: 'الشاشة اتخفت', panicBody: 'دوس في أي مكان أو Esc عشان ترجع.',
      savedTitle: 'المحفوظات', savedEmpty: 'لسه محفظتش حاجة. دوس النجمة جنب أي بطاقة عشان تلاقيها هنا.',
      resultsFor: 'نتايج البحث', noResults: 'مفيش نتايج. جرّب كلمة أبسط.',
      starOn: 'اتحفظ', starOff: 'اتشال', cards: 'بطاقة',
      srcTitle: 'المصادر اللي المحتوى مبني عليها', srcNote: 'المحتوى ملخص تعليمي، والمرجع الأساسي هو المصدر الأصلي والتقييم الطبي.',
      backupTitle: 'نسخة احتياطية', backupNote: 'المحفوظات متخزنة على الجهاز ده بس. لو مسحت بيانات المتصفح أو غيّرت الموبايل، صدّرها الأول.',
      exportBtn: 'صدّر المحفوظات', importBtn: 'استورد نسخة', exportDone: 'اتصدّرت', importDone: 'اتضافت المحفوظات', importFail: 'الملف مش مقروء', importNone: 'مفيش حاجة جديدة',
      gateYes: 'أنا ١٨ سنة أو أكتر — يلا', gateNo: 'مش دلوقتي'
    },
    en: {
      tagline: 'Sexual health with awareness and respect — reliable information, no shame',
      searchPh: 'Search any topic… (pill, test, pain, condom)',
      close: 'Cancel', sources: 'Sources',
      footNote: 'Educational content based on WHO, CDC and NHS sources — not a diagnosis and not a substitute for a doctor.',
      panicTitle: 'Screen hidden', panicBody: 'Click anywhere or press Esc to come back.',
      savedTitle: 'Saved', savedEmpty: 'Nothing saved yet. Tap the star on any card to find it here.',
      resultsFor: 'Search results', noResults: 'No results. Try a simpler word.',
      starOn: 'Saved', starOff: 'Removed', cards: 'cards',
      srcTitle: 'Sources this content is built on', srcNote: 'This is an educational summary; the original source and clinical assessment remain the reference.',
      backupTitle: 'Backup', backupNote: 'Saved cards live on this device only. Export them before clearing browser data or changing phones.',
      exportBtn: 'Export saved', importBtn: 'Import backup', exportDone: 'Exported', importDone: 'Saved cards imported', importFail: 'Could not read that file', importNone: 'Nothing new',
      gateYes: 'I am 18 or older — start', gateNo: 'Not now'
    }
  };

  let lang = localStorage.getItem(KEY_LANG) || 'ar';
  const t = (k) => (I18N[lang][k] != null ? I18N[lang][k] : k);
  const L = (obj) => (obj && (obj[lang] || obj.ar || obj.en)) || '';

  let current = { kind: 'section', id: S[0] ? S[0].id : null };

  function saved() { try { return JSON.parse(localStorage.getItem(KEY_SAVED) || '[]'); } catch (e) { return []; } }
  function setSaved(list) { localStorage.setItem(KEY_SAVED, JSON.stringify(list)); }
  const cardKey = (sid, i) => sid + ':' + i;
  const TAG_EN = {
    'HIV': 'HIV', 'أداء': 'Performance', 'أساسيات': 'Basics', 'ألم': 'Pain', 'أمان': 'Safety',
    'إحالة': 'Referral', 'إفرازات': 'Discharge', 'التهاب': 'Infection', 'بروستاتا': 'Prostate',
    'بعد الولادة': 'Postpartum', 'بكتيريا': 'Bacterial', 'بلوغ': 'Puberty', 'تحذير': 'Warning',
    'تحليل': 'Testing', 'تطعيم': 'Vaccine', 'تواصل': 'Communication', 'حبوب': 'Pills', 'حقوق': 'Rights',
    'حمل': 'Pregnancy', 'خرافات': 'Myths', 'خصوبة': 'Fertility', 'دائم': 'Permanent', 'دعم': 'Support',
    'دورة': 'Cycle', 'رضاعة': 'Breastfeeding', 'شهوة': 'Desire', 'طارئ': 'Emergency contraception',
    'طبيعي': 'Natural', 'طوارئ': 'Urgent', 'علاقة': 'Relationship', 'فحص': 'Screening', 'فيروس': 'Viral',
    'قلب': 'Heart', 'لولب': 'IUD', 'مقارنة': 'Comparison', 'ممارسة': 'Practice', 'موافقة': 'Consent',
    'نصيحة': 'Counselling', 'نظافة': 'Hygiene', 'هرمونات': 'Hormones', 'هرموني': 'Hormonal',
    'واقي': 'Condom', 'وقاية': 'Prevention'
  };
  const tag = (g) => (lang === 'en' ? (TAG_EN[g] || g) : g);

  const AR_NUM = ['١','٢','٣','٤','٥','٦','٧','٨','٩','١٠'];
  const num = (i) => (lang === 'ar' ? (AR_NUM[i] || (i + 1)) : String(i + 1));

  function toast(msg) {
    const el = $('toast'); el.textContent = msg; el.classList.remove('hidden');
    clearTimeout(toast._t); toast._t = setTimeout(() => el.classList.add('hidden'), 1600);
  }

  /* ---------- language ---------- */
  function applyLang() {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.querySelectorAll('[data-i18n]').forEach((el) => { el.textContent = t(el.dataset.i18n); });
    document.querySelectorAll('[data-i18n-ph]').forEach((el) => { el.placeholder = t(el.dataset.i18nPh); });
    $('langBtn').textContent = lang === 'ar' ? 'EN' : 'ع';
    $('gateTitle').textContent = lang === 'ar' ? 'محتوى تعليمي للبالغين' : 'Educational content for adults';
    $('gateBody').textContent = lang === 'ar'
      ? 'التطبيق ده معلومات صحية موثوقة عن الصحة الجنسية، مكتوبة بأسلوب علمي ومحترم. مفيش صور أو محتوى صريح، ومفيش أي حاجة بتتبعت من جهازك. المحتوى مناسب من ١٨ سنة وطالع، ومش بديل عن استشارة دكتور.'
      : 'This app holds reliable sexual-health information, written in a clinical and respectful way. There are no images and nothing explicit, and nothing leaves your device. The content is for adults 18 and over, and is not a substitute for a doctor.';
    $('gateYes').textContent = t('gateYes');
    $('gateNo').textContent = t('gateNo');
    $('gateNote').textContent = lang === 'ar'
      ? 'لو حد تاني بيستخدم الجهاز، استخدم زرار الإخفاء السريع (Esc) واقفل الصفحة بعدها.'
      : 'If someone else uses this device, use the quick-hide button (Esc) and close the page afterwards.';
    localStorage.setItem(KEY_LANG, lang);
    renderNav(); render();
  }
  $('langBtn').addEventListener('click', () => { lang = lang === 'ar' ? 'en' : 'ar'; applyLang(); });

  /* ---------- gate ---------- */
  function showGate() {
    if (localStorage.getItem(KEY_OK) === '1') { $('gate').classList.add('hidden'); return; }
    $('gate').classList.remove('hidden');
  }
  $('gateYes').addEventListener('click', () => { localStorage.setItem(KEY_OK, '1'); $('gate').classList.add('hidden'); });
  $('gateNo').addEventListener('click', () => { $('gate').classList.add('hidden'); toast(lang === 'ar' ? 'ممكن تقفل الصفحة' : 'You can close the page'); });

  /* ---------- panic ---------- */
  function panicOn() { $('panic').classList.remove('hidden'); }
  function panicOff() { $('panic').classList.add('hidden'); }
  $('panicBtn').addEventListener('click', panicOn);
  $('panic').addEventListener('click', panicOff);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { e.preventDefault(); $('panic').classList.contains('hidden') ? panicOn() : panicOff(); }
  });

  /* ---------- nav ---------- */
  function renderNav() {
    $('nav').innerHTML = S.map((s, i) =>
      '<button data-sec="' + s.id + '" class="' + (current.kind === 'section' && current.id === s.id ? 'active' : '') + '">' +
      '<span class="ico">' + num(i) + '</span><span>' + esc(L(s.title)) + '</span></button>').join('') +
      (window.SETR_QA ? '<div class="nav-sep"></div>' + window.SETR_QA.navButtons() : '');
    $('nav').querySelectorAll('[data-sec]').forEach((b) => {
      b.addEventListener('click', () => { current = { kind: 'section', id: b.dataset.sec }; renderNav(); render(); window.scrollTo({ top: 0, behavior: 'smooth' }); });
    });
    $('nav').querySelectorAll('[data-qa]').forEach((b) => {
      b.classList.toggle('active', current.kind === b.dataset.qa);
      b.addEventListener('click', () => { current = { kind: b.dataset.qa }; renderNav(); render(); window.scrollTo({ top: 0, behavior: 'smooth' }); });
    });
    // على الموبايل: خلّي التاب المفتوح في نص الشريط بدل ما يبقى مستخبي على الطرف
    const navEl = $('nav');
    const actEl = navEl.querySelector('.active');
    if (actEl && window.matchMedia('(max-width:880px)').matches) {
      requestAnimationFrame(() => { actEl.scrollIntoView({ inline: 'center', block: 'nearest' }); });
    }
  }

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }

  /* ---------- render ---------- */
  function cardHtml(sid, i, c, showSection) {
    const list = saved();
    const on = list.indexOf(cardKey(sid, i)) >= 0;
    const sec = S.find((x) => x.id === sid);
    return '<div class="card' + (c.warn ? ' warn' : '') + '">' +
      (showSection && sec ? '<div class="chip" style="margin-bottom:8px;display:inline-block">' + esc(L(sec.title)) + '</div>' : '') +
      '<div style="display:flex;justify-content:space-between;gap:10px;align-items:flex-start">' +
      '<h3>' + esc(L(c.t)) + '</h3>' +
      '<button class="star ' + (on ? 'on' : '') + '" data-key="' + cardKey(sid, i) + '" title="' + (on ? t('starOn') : t('starOff')) + '">' + (on ? '★' : '☆') + '</button></div>' +
      '<div class="body">' + L(c.b) + '</div>' +
      '<div class="meta">' + (c.tags || []).map((g) => '<span class="chip">' + esc(tag(g)) + '</span>').join('') +
      (c.src ? '<span class="chip src">' + esc(c.src) + '</span>' : '') + '</div></div>';
  }

  function bindStars() {
    document.querySelectorAll('.star').forEach((b) => {
      b.addEventListener('click', () => {
        const list = saved(); const k = b.dataset.key;
        const idx = list.indexOf(k);
        if (idx >= 0) { list.splice(idx, 1); toast(t('starOff')); } else { list.push(k); toast(t('starOn')); }
        setSaved(list);
        if (current.kind === 'saved') render(); else {
          b.classList.toggle('on'); b.textContent = b.classList.contains('on') ? '★' : '☆';
        }
      });
    });
  }

  /* ---------- backup (export / import saved cards) ---------- */
  function bindBackup() {
    const exp = $('expBtn'), imp = $('impBtn');
    if (exp) exp.addEventListener('click', () => {
      const data = JSON.stringify({ app: 'setr', v: 1, exportedAt: new Date().toISOString(), saved: saved() }, null, 2);
      const blob = new Blob([data], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url; a.download = 'setr-saved.json';
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 4000);
      toast(t('exportDone'));
    });
    if (imp) imp.addEventListener('click', () => {
      const inp = document.createElement('input');
      inp.type = 'file'; inp.accept = 'application/json,.json';
      inp.addEventListener('change', () => {
        const f = inp.files && inp.files[0];
        if (!f) return;
        const rd = new FileReader();
        rd.onload = () => {
          try {
            const obj = JSON.parse(String(rd.result));
            const incoming = Array.isArray(obj) ? obj : (obj && obj.saved) || [];
            const cur = saved(); let added = 0;
            incoming.forEach((k) => { if (typeof k === 'string' && cur.indexOf(k) < 0) { cur.push(k); added++; } });
            setSaved(cur); render();
            toast(added ? t('importDone') : t('importNone'));
          } catch (e) { toast(t('importFail')); }
        };
        rd.readAsText(f);
      });
      inp.click();
    });
  }

  function render() {
    const v = $('view');
    if (current.kind === 'ask' || current.kind === 'mine' || current.kind === 'pub') {
      if (window.SETR_QA) window.SETR_QA.render(current.kind);
      return;
    }
    if (current.kind === 'saved') {
      const list = saved();
      let html = '<div class="hero"><h2>' + t('savedTitle') + '</h2><p>' + list.length + ' ' + t('cards') + '</p></div>';
      html += '<div class="backup"><div><b>' + t('backupTitle') + '</b><span>' + t('backupNote') + '</span></div>' +
        '<div class="backup-actions"><button class="btn" id="expBtn">' + t('exportBtn') + '</button>' +
        '<button class="btn" id="impBtn">' + t('importBtn') + '</button></div></div>';
      if (!list.length) html += '<div class="empty">' + t('savedEmpty') + '</div>';
      else {
        list.forEach((k) => {
          const [sid, i] = k.split(':'); const sec = S.find((x) => x.id === sid);
          if (sec && sec.cards[+i]) html += cardHtml(sid, +i, sec.cards[+i], true);
        });
      }
      v.innerHTML = html; bindStars(); bindBackup(); return;
    }
    if (current.kind === 'search') { return; }
    if (current.kind === 'sources') {
      v.innerHTML = '<div class="hero"><h2>' + t('srcTitle') + '</h2><p>' + t('srcNote') + '</p></div>' +
        SOURCES.map((s) => '<div class="card"><h3>' + esc(s.name) + '</h3><div class="body"><a href="' + esc(s.url) + '" target="_blank" rel="noopener">' + esc(s.url) + '</a></div></div>').join('');
      return;
    }
    const sec = S.find((x) => x.id === current.id) || S[0];
    if (!sec) return;
    const secIndex = S.indexOf(sec);
    v.innerHTML = '<div class="hero"><h2><span class="hero-num">' + num(secIndex) + '</span> ' + esc(L(sec.title)) + '</h2><p>' + esc(L(sec.intro)) + '</p></div>' +
      sec.cards.map((c, i) => cardHtml(sec.id, i, c, false)).join('');
    bindStars();
  }

  /* ---------- search ---------- */
  $('searchToggle').addEventListener('click', () => {
    const bar = $('searchBar');
    bar.classList.toggle('hidden');
    if (!bar.classList.contains('hidden')) $('q').focus();
  });
  $('searchClose').addEventListener('click', () => { $('searchBar').classList.add('hidden'); $('q').value = ''; current = { kind: 'section', id: S[0] && S[0].id }; renderNav(); render(); });
  $('q').addEventListener('input', doSearch);

  function doSearch() {
    const q = ($('q').value || '').trim().toLowerCase();
    if (!q) { current = { kind: 'section', id: S[0] && S[0].id }; renderNav(); render(); return; }
    current = { kind: 'search' };
    const hits = [];
    S.forEach((s) => s.cards.forEach((c, i) => {
      const hay = (L(c.t) + ' ' + L(c.b) + ' ' + (c.tags || []).join(' ') + ' ' + L(s.title)).toLowerCase();
      if (hay.indexOf(q) >= 0) hits.push({ sid: s.id, i: i, c: c });
    }));
    $('view').innerHTML = '<div class="hero"><h2>' + t('resultsFor') + ': ' + esc(q) + '</h2><p>' + hits.length + ' ' + t('cards') + '</p></div>' +
      (hits.length ? hits.map((h) => cardHtml(h.sid, h.i, h.c, true)).join('') : '<div class="empty">' + t('noResults') + '</div>');
    bindStars();
  }

  $('savedToggle').addEventListener('click', () => { current = { kind: 'saved' }; renderNav(); render(); window.scrollTo({ top: 0, behavior: 'smooth' }); });
  $('printBtn').addEventListener('click', () => window.print());
  $('srcBtn').addEventListener('click', () => { current = { kind: 'sources' }; renderNav(); render(); window.scrollTo({ top: 0, behavior: 'smooth' }); });

  /* ---------- boot ---------- */
  applyLang();
  showGate();
  if (window.location.search.indexOf('print=1') >= 0) {
    $('gate').classList.add('hidden');
    document.querySelectorAll('.card').forEach(() => {});
  }
})();
