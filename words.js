"use strict";
const copy = {
  en: {
    brand: "Artist Review",
    step: (i, n) => "Drawing " + i + " of " + n,
    progress: (a, n) => a + " of " + n + " answers",
    progressLabel: "Review progress",
    help: "How to review",
    instructions:
      "Imagine laying the drawing over the guide. Estimate each answer by eye. Think of 90% as 9 parts out of 10, and 95% as 19 out of 20. Choose Yes, No or Hard to tell. After the last drawing, download your answers and send the file to the person who shared this link.",
    guide: "Target guide",
    drawing: "Drawing to review",
    legend:
      "Dark green marks the target path. Pale green shows the allowed area. Blue dots mark the ends and corners.",
    probe: " The orange dot marks the inside point.",
    questions: "What do you see?",
    yes: "Yes",
    no: "No",
    unsure: "Hard to tell",
    note: "Add a drawing note (optional)",
    back: "Back",
    next: "Next drawing",
    finish: "Finish review",
    missing:
      "Choose an answer for each question. Use Hard to tell if you are unsure.",
    finalStep: "Finish your review",
    finalTitle: "Your advice as an artist",
    finalIntro:
      "The drawings are reviewed. You can add advice in either language, then download one file to send back.",
    feedback1:
      "Which drawing habit needs the most practice, and what exercise would you suggest? (optional)",
    feedback2:
      "Was there something important about line quality, balance or expression that the questions missed? Mention a drawing number if useful. (optional)",
    name: "Your name, initials or a nickname",
    attest: "I looked at the drawings and made these judgments myself.",
    download: "Download my answers",
    complete: (name) =>
      `Your file is ready. Find ${name} in your downloads and send it as an attachment to the person who shared this link.`,
    focusedFinish:
      "Your twelve answers are ready. Confirm your review and download the file to send back.",
    focusedIntents: {
      "parallel-strokes":
        "For this drawing, look at the thickness of the three lines. The small blue dot in the guide gives you a unit of width.",
      "wide-rectangle":
        "Compare the width and height of each rectangle. A larger or smaller rectangle can still have the same proportions.",
    },
    needName: "Enter a name, initials or a nickname to go with your review.",
    needAttest: "Please confirm that these are your own judgments.",
    saved: "Your progress is saved in this browser on this device.",
    unsaved: "Keep this tab open. This browser could not save your progress.",
    privacy:
      "Your answers stay in this browser until you download and share the file.",
    titles: {
      "wide-rectangle": "Wide rectangle",
      "horizontal-line": "Horizontal line",
      "parallel-strokes": "Parallel strokes",
      "triangle-landmarks": "Triangle",
      "diagonal-line": "Diagonal line",
      "rectangle-outline": "Rectangle outline",
    },
    intents: {
      "wide-rectangle":
        "Look for a closed rectangle about twice as wide as it is tall.",
      "horizontal-line":
        "Look for a thin, continuous line between the two guide dots.",
      "parallel-strokes":
        "Look for three evenly placed horizontal strokes of similar width.",
      "triangle-landmarks":
        "Look for three connected sides that reach the guide corners.",
      "diagonal-line":
        "Look for a thin sloping line that joins the two guide dots.",
      "rectangle-outline":
        "Look for four connected sides around a clear center.",
    },
    coverage: (n) =>
      "Does the ink follow at least " +
      n +
      "% of the green path? Ink within the pale band counts.",
    adherence: (n) =>
      "Does at least " +
      n +
      "% of the actual ink stay inside the pale green band?",
    landmarks:
      "Does a mark reach every blue endpoint or corner, within the pale band?",
    width:
      "Use a blue dot as one unit of width. Along at least 90% of the three lines, are the strokes two to four dots thick?",
    closure:
      "Is the orange point on clear paper, fully enclosed by ink? Look for any open route to the edge going up, down, left or right.",
    proportion:
      "Is the drawing’s overall width-to-height proportion within about 5% of the guide’s 2-to-1 shape?",
  },
  am: {
    brand: "የሥዕል ግምገማ",
    step: (i, n) => "ሥዕል " + i + " ከ" + n,
    progress: (a, n) => "ከ" + n + " ጥያቄዎች " + a + " ተመልሰዋል",
    progressLabel: "የግምገማው ሂደት",
    help: "እንዴት ልገምግም?",
    instructions:
      "ሥዕሉን በናሙናው ላይ እንዳስቀመጡት አድርገው ያነጻጽሩ። በዓይንዎ ይገምቱ። 90% ማለት ከ10 እኩል ክፍሎች 9ኙ፣ 95% ደግሞ ከ20 ክፍሎች 19ኙ ማለት ነው። ለእያንዳንዱ ጥያቄ «አዎ»፣ «አይ» ወይም «ለመለየት ይከብዳል» ይምረጡ። በመጨረሻ መልሶችዎን አውርደው አገናኙን ለላከልዎት ሰው ፋይሉን ይላኩ።",
    guide: "ናሙና",
    drawing: "የሚገመገመው ሥዕል",
    legend:
      "ጥቁር አረንጓዴው መስመር የታሰበውን አቅጣጫ ያሳያል። ፈዛዛው አረንጓዴ የተፈቀደውን ስፋት ያሳያል። ሰማያዊ ነጥቦች ጫፎቹንና ማዕዘኖቹን ያመለክታሉ።",
    probe: " ብርቱካናማው ነጥብ በቅርጹ ውስጥ ያለውን ቦታ ያሳያል።",
    questions: "ምን ይመለከታሉ?",
    yes: "አዎ",
    no: "አይ",
    unsure: "ለመለየት ይከብዳል",
    note: "ስለዚህ ሥዕል ማስታወሻ ይጨምሩ (ከፈለጉ)",
    back: "ተመለስ",
    next: "ቀጣይ ሥዕል",
    finish: "ግምገማውን ያጠናቁ",
    missing: "እባክዎ ለእያንዳንዱ ጥያቄ መልስ ይምረጡ። እርግጠኛ ካልሆኑ «ለመለየት ይከብዳል» የሚለውን ይምረጡ።",
    finalStep: "የመጨረሻ ደረጃ",
    finalTitle: "እንደ ሠዓሊ የሚሰጡት ምክር",
    finalIntro:
      "ሥዕሎቹን ገምግመዋል። ከፈለጉ በአማርኛ ወይም በእንግሊዝኛ ምክርዎን ይጨምሩ። ከዚያ መልሶችዎን በአንድ ፋይል አውርደው ይላኩ።",
    feedback1:
      "በእርስዎ አስተያየት የትኛው የሥዕል ክህሎት የበለጠ ልምምድ ይፈልጋል? ምን ዓይነት ልምምድ ይመክራሉ? (ከፈለጉ)",
    feedback2:
      "ስለ መስመሮቹ ባሕርይ፣ ስለ ሚዛን ወይም ስሜትን ስለመግለጽ በጥያቄዎቹ ያልተነሳ ጠቃሚ ነገር አለ? ካስፈለገ የሥዕሉን ቁጥር ይጥቀሱ። (ከፈለጉ)",
    name: "ስምዎ፣ የስምዎ መነሻ ፊደላት ወይም ቅጽል ስም",
    attest: "ሥዕሎቹን ራሴ ተመልክቼ የራሴን ግምገማ ሰጥቻለሁ።",
    download: "መልሶቼን አውርድ",
    complete: (name) =>
      `ፋይሉ ዝግጁ ነው። ${name} የተሰኘውን ፋይል ካወረዷቸው ፋይሎች መካከል ያግኙት። አገናኙን ለላከልዎት ሰው በመልእክት አያይዘው ይላኩት።`,
    focusedFinish:
      "አሥራ ሁለቱንም ጥያቄዎች መልሰዋል። ግምገማው የራስዎ መሆኑን ያረጋግጡ። ከዚያ ፋይሉን አውርደው ይላኩ።",
    focusedIntents: {
      "parallel-strokes":
        "በዚህ ሥዕል የሦስቱን መስመሮች ውፍረት ይመልከቱ። ለማነጻጸር በናሙናው ላይ ያለውን ትንሽ ሰማያዊ ነጥብ ስፋት እንደ መለኪያ ይጠቀሙ።",
      "wide-rectangle":
        "የእያንዳንዱን አራት ማዕዘን ስፋት ከቁመቱ ጋር ያነጻጽሩ። አንዱ ከሌላው ቢያንስም ወይም ቢበልጥም ምጥጥናቸው ተመሳሳይ ሊሆን ይችላል።",
    },
    needName: "እባክዎ ስምዎን፣ የስምዎን መነሻ ፊደላት ወይም ቅጽል ስም ያስገቡ።",
    needAttest: "እባክዎ የሰጡት ግምገማ የራስዎ መሆኑን ያረጋግጡ።",
    saved: "መልሶችዎ በዚህ መሣሪያ ላይ በዚህ አሳሽ ውስጥ ይቀመጣሉ።",
    unsaved: "ይህ አሳሽ መልሶችዎን ማስቀመጥ አልቻለም። ይህን ገጽ ክፍት ያድርጉት።",
    privacy: "መልሶችዎን አውርደው እስኪያጋሯቸው ድረስ በዚህ አሳሽ ውስጥ ይቆያሉ።",
    titles: {
      "wide-rectangle": "ሰፊ አራት ማዕዘን",
      "horizontal-line": "አግድም መስመር",
      "parallel-strokes": "ትይዩ መስመሮች",
      "triangle-landmarks": "ሦስት ማዕዘን",
      "diagonal-line": "ሰያፍ መስመር",
      "rectangle-outline": "የአራት ማዕዘን ቅርጽ",
    },
    intents: {
      "wide-rectangle": "ስፋቱ ከቁመቱ በሁለት እጥፍ ገደማ የሚበልጥ፣ የተዘጋ አራት ማዕዘን ይመልከቱ።",
      "horizontal-line": "ሁለቱን ነጥቦች የሚያገናኝ ቀጭን፣ ያልተቋረጠ መስመር ይመልከቱ።",
      "parallel-strokes":
        "ተመሳሳይ ውፍረት ያላቸውን፣ በእኩል ርቀት የተቀመጡ ሦስት አግድም መስመሮች ይመልከቱ።",
      "triangle-landmarks": "የናሙናውን ሦስት ማዕዘኖች የሚያገናኙ ሦስት ጎኖች ይመልከቱ።",
      "diagonal-line": "ሁለቱን ነጥቦች የሚያገናኝ ቀጭን ሰያፍ መስመር ይመልከቱ።",
      "rectangle-outline": "ባዶ ቦታን የሚከቡ አራት የተገናኙ ጎኖች ይመልከቱ።",
    },
    coverage: (n) =>
      "የተሳለው መስመር ቢያንስ " +
      n +
      "% የሚሆነውን የናሙናውን መስመር ይከተላል? በፈዛዛው አረንጓዴ ስፋት ውስጥ ያለውም ይቆጠራል።",
    adherence: (n) =>
      "በሥዕሉ ላይ ካለው ቀለም ቢያንስ " + n + "% የሚሆነው በናሙናው ፈዛዛ አረንጓዴ ስፋት ውስጥ ይወድቃል?",
    landmarks: "የተሳለው መስመር በፈዛዛው ስፋት ውስጥ ሆኖ ሁሉንም ሰማያዊ ጫፎች ወይም ማዕዘኖች ይደርሳል?",
    width:
      "የአንድን ሰማያዊ ነጥብ ስፋት እንደ መለኪያ ይውሰዱ። በሦስቱ መስመሮች ርዝመት ውስጥ ቢያንስ 90% በሚሆነው ክፍል፣ የመስመሮቹ ውፍረት ከሁለት እስከ አራት ነጥቦችን ያህላል?",
    closure:
      "በብርቱካናማው ነጥብ ቦታ ወረቀቱ ባዶ ሆኖ በመስመር ሙሉ በሙሉ ተከብቧል? ወደ ላይ፣ ታች፣ ግራ ወይም ቀኝ በመሄድ ወደ ውጭ የሚያወጣ ክፍተት ይፈልጉ።",
    proportion:
      "የሥዕሉ ስፋት ከቁመቱ ጋር ሲነጻጸር በናሙናው ካለው የሁለት ለአንድ ምጥጥን ጋር ይቀራረባል? እስከ 5% ገደማ ልዩነት ይፈቀዳል።",
  },
};
