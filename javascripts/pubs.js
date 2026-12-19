const LongPubsSection = document.getElementById("pubs-long");
const ShortPubsSection = document.getElementById("pubs-short");
const MYNAME = "Ashley Ge Zhang";
// 
/**Pub data structure
 * {
 *  title: string,
 *  authors: string[],
 *  venue: string,
 *  abstractHTML: string,
 * optional
 *  imgPath: string,
 *  pdf: string,
 *  slides: string,
 *  award: string,
 *  video: string
 * }
 */

/**
 * Long publications stored in `longPubs`. 
 * Update from the beginning. 
 * See data structure above for details. 
 */
const longPubs = [
    {
        title: "TeachPilot:  Instructor-Programmable Classifiers for Scalable, Low-Cost AI Feedback in Programming Courses",
        authors: [MYNAME, "Yue Shen", "Yan Chen", "Steve Oney"],
        venue: "CHI 2027",
        abstractHTML: "",
        // optional
        imgPath: "./images/TeachPilot.png",
    },
    {
        title: "Editrail: Understanding AI Usage by Visualizing Student-AI Interaction in Code",
        authors: [MYNAME, "Yan-Ru Jhou", "Yinuo Yang", "Shamita Rao", "Maryam Arab", "Yan Chen", "Steve Oney"],
        venue: "UIST 2026",
        abstractHTML: "Programming instructors have different philosophies on how to incorporate AI into their courses. Some instructors encourage students to use AI tools, while others discourage their use. However, it is difficult for instructors to understand how students are using AI tools in their programming exercises. Editrail enables instructors to explore and understand student-AI interactions in programming exercises.",
        // optional
        pdf: "/assets/pubs/26-UIST-Editrail.pdf",
        imgPath: "./images/Editrail.jpg",
        video: "https://youtu.be/a5htifv2bHA?si=AyEDv_NX_zw1Z8Ff",
        // slides: "/assets/pubs/25-VLHCC-ConvoMap-slides.pdf",
    },
    {
        title: "CodeStream: Augmenting Timelines with Code Annotation for Navigating Large Coding Histories",
        authors: [MYNAME, "Yan-Ru Jhou", "Yinuo Yang", "Shamita Rao", "Maryam Arab", "Yan Chen", "Steve Oney"],
        venue: "CHI 2026",
        abstractHTML: "Timelines are a common way to visualize code histories, but existing timeline visualizations of code or document histories show only when and where edits occurred, not what changed. Without this context, it is difficult to answer key questions about how students invested effort or to infer their intentions. We present CodeStream, a visualization system that augments timelines with situational code annotations, whose granularity and visibility dynamically adapt to scale and interaction state.",
        // optional
        pdf: "/assets/pubs/26-CHI-CodeStream.pdf",
        imgPath: "./images/CodeStream.png",
        slides: "/assets/pubs/26-CHI-CodeStream-slides.pdf",
        video: "https://youtu.be/ThFmHHu7cP8?si=y9wKifvbcCa3Y9oA",
    },
    {
        title: "ConvoMap: Interactive Visualizations for Exploring Complex Conversations in Multi-Agent Systems",
        authors: [MYNAME, "Victor Soares Bursztyn", "Gromit Chan", "Shunan Guo", "Eunyee Koh", "Steve Oney", "Jane Hoffswell"],
        venue: "VL/HCC 2025",
        abstractHTML: "Developers often face challenges in understanding and debugging LLM-based multi-agent systems, due to the complexity of the system and the text-heavy outputs from agents. To address this issue, We build ConvoMap, a system that enables developers to explore and understand complex conversations in multi-agent systems through interactive visualizations.",
        // optional
        pdf: "/assets/pubs/25-VLHCC-ConvoMap.pdf",
        imgPath: "./images/ConvoMap.png",
        slides: "/assets/pubs/25-VLHCC-ConvoMap-slides.pdf",
    },
    {
        title: "SPARK: Real-Time Monitoring of Multi-Faceted Programming Exercises",
        authors: ["Yinuo Yang", MYNAME, "Steve Oney", "April Yi Wang"],
        venue: "VL/HCC 2025",
        abstractHTML: "SPARK enables instructors to monitor students' progress in multi-faceted, non-linear programming exercises in real-time. It provides an easy way for instructors to customize criterias for monitoring progress and identifying potential misunderstandings.",
        // optional
        pdf: "/assets/pubs/25-VLHCC-SPARK.pdf",
        award: "Honorable Mention Award",
        imgPath: "./images/SPARK.jpg",
    },
    {
        title: "CFlow: Supporting Semantic Flow Analysis of Students' Code in Programming Problems at Scale", 
        authors: [MYNAME, "Xiaohang Tang", "Steve Oney", "Yan Chen"],
        venue: "L@S 2024",
        abstractHTML: "Introdced CFlow, a system for creating understandable and navigable representations of code at scale. CFlow is able to represent thousands of code samples in a visualization that resembles a single code sample. This is in contrast to prior tools that either limit their focus on isolated statements (and thus discard the surrounding context of those statements) or cluster entire code samples (which can lead to large numbers of clusters -- for example, if there are n code features and m implementations of each, there can be m^n clusters).",
        imgPath: "./images/CFlow.jpg",
        pdf: "/assets/pubs/24-L@S-CFlow.pdf",
        award: "Best Paper Award",
        slides: "/assets/pubs/24-L@S-CFlow-slides.pdf",
    },
    {
        title: "RunEx: Augmenting Regular-Expression Code Search with Runtime Values",
        authors: [MYNAME, "Yan Chen", "Steve Oney"],
        venue: "VL/HCC 2023",
        abstractHTML: "Introduced RunEx, a novel code search tool for programming instructors, where they can effortlessly generate queries with minimal prior knowledge of code search and rapidly search through a large code corpus. RunEx consists of a syntax that augments regular expression with runtime values, and a user interface that enables instructors to construct runtime and syntax-based queries.",
    // optional
        imgPath: "./images/RunEx.png",
        pdf: "/assets/pubs/23-VLHCC-RunEx.pdf",
        slides: "/assets/pubs/23-VLHCC-RunEx-slides.pdf"
        // award: string,
        // video: string
    }, 
    {
        title: "VizProg: Identifying Misunderstandings by Visualizing Students' Coding Progress",
        authors: [MYNAME, "Yan Chen", "Steve Oney"],
        venue: "CHI 2023",
        abstractHTML: `Proposed a VizProg, a system that visualizing students' progress in in-class programming exercises by encoding their status into a 2-D map view. A comparison experiment showed that VizProg helped instructors identify more misunderstandings accurately than the baseline system (a real-time version of <a href="https://roc-hci.com/wp-content/uploads/overcode-visualizing-programming-solutions_TOCHI-2015.pdf">OverCode</a>). 
        </p>`,
        imgPath: "./images/VizProg.png",
        pdf: "/assets/pubs/23-CHI-VizProg.pdf",
        slides: "/assets/pubs/23-CHI-VizProg-slides.pdf",
        award: "Honorable Mention Award",
        video: "https://youtu.be/nc6njbX0lVY",
    },
    {
        title: "Colaroid: A Literate Programming Approach for Authoring Explorable Multi-Stage Tutorials",
        authors: ["April Wang", "Andrew Head", MYNAME, "Steve Oney", "Christopher Brooks"],
        venue: "CHI 2023",
        abstractHTML: "Colaroid allows users to create web programming tutorials in augmented computational notebooks, where each cell represents a snapshot of the project. In each cell, users can check the complete source code context, highlighted code differences, and the executed outputs. Users can also load and tinker with any stage of the project in a linked IDE.",
        // optional
        imgPath: "./images/Colaroid.png",
        pdf: "https://aprilwang.me/assets/pubs/CHI23_Colaroid.pdf",
        award: "Honorable Mention Award",
        video: "https://youtu.be/Oy1PRi8vov8"
    },
    {
        title: "CORAL: COde RepresentAtion Learning with Weakly-Supervised Transformers for Analyzing Data Analysis",
        authors: [MYNAME+"*", "Mike Merrill*", "Yang Liu", "Jeffrey Heer", "Tim Althoff"],
        venue: "EPJ Data Science 2022",
        abstractHTML: "Proposed a novel weakly supervised transformer-based architecture for computing joint representations of code to uncover common data analysis patterns from a set of 118,000 Jupyter Notebooks.",
        // optional
        imgPath: "./images/task_diagram.jpg",
        pdf: "https://arxiv.org/pdf/2008.12828.pdf",
        // award: string,
        // video: string
    },
    {
        title: "Mining Collective Data Science Knowledge from Code on the Web to Suggest Alternative Data Analysis Approaches",
        authors: ["Mike Merril", MYNAME, "Tim Althoff"],
        venue: "KDD 2021",
        abstractHTML: "Proposed a graph neural network model to support novice data analysts in exploring alternative approaches by identifying decision points and suggesting alternatives in computational notebooks for data science.",
        // optional
        imgPath: "./images/moray_diagram.jpg",
        pdf: "https://dl.acm.org/doi/pdf/10.1145/3447548.3467455",
        // award: string,
        // video: string
    }
   
];
const shortPubs = [
    {
        title: "Demonstration of CFlow: Supporting Semantic Flow Analysis of Students' Code in Programming Problems at Scale",
        authors: [MYNAME, "Xiaohang Tang", "Steve Oney", "Yan Chen"],
        venue: "L@S 2024 Demonstration",
        abstractHTML: "A demonstration of my research full paper, CFlow, at L@S 2024.",
        imgPath: "./images/CFlow.jpg",
        pdf: "/assets/pubs/24-L@SDemo-CFlow.pdf"
    },
    {
        title: "How Pairing by Code Similarity Influences Discussions in Peer Learning",
        authors: ["Shiyu Xu", MYNAME, "Steve Oney"],
        venue: "CHI 2023 Late-Breaking Work",
        abstractHTML: "Peer learning has been widely used in programming courses as a means of promoting active learning and enhancing students' programming skills. We investigated in what ways and to what extent groupding students with similar or different solutions affect the discussions that take place within groups.",
        // optional
        imgPath: "images/how-pairing-LBW23.jpg",
        pdf: "/assets/pubs/23-CHILBW-Pairing.pdf",
        // award: string,
        // video: string
    }
   
];

function createTitleSpan(title){
    const titleSpan = document.createElement('span');
    titleSpan.classList.add('title');
    const titleNode = document.createElement('strong');
    titleNode.innerText = title;
    titleSpan.appendChild(titleNode);
    return titleSpan;
}

function createImgDiv(imgPath){
    const imgDiv = document.createElement('div');
    imgDiv.classList.add('paper-img');
    const img = document.createElement('img');
    img.src = imgPath;
    imgDiv.appendChild(img);
    return imgDiv;
}

function createAuthorsSpan(authors){
    const authorsSpan = document.createElement('span');
    authorsSpan.classList.add('author-list');
    for (const [index, author] of authors.entries()) {
        var authorNode;
        if (author === MYNAME || author === MYNAME+"*"){
            authorNode = document.createElement("strong");
        }else{
            authorNode = document.createElement("span");
        }
        authorNode.classList.add('author');
        if (index === 0){authorNode.classList.add('no-before');}
        authorNode.innerText = author;   
        authorsSpan.appendChild(authorNode);             

    }
    return authorsSpan;
}

function createVenueSpan(venue){
    const venueSpan = document.createElement('span');
    venueSpan.classList.add('venue');
    const venueNode = document.createTextNode(venue);
    venueSpan.appendChild(venueNode);
    return venueSpan;
}

function createAwardSpan(award){
    const awardSpan = document.createElement('span');
    awardSpan.classList.add('award');
    awardSpan.innerText = award;
    return awardSpan;
}

function createPdfSpan(pdf){
    const pdfSpan = document.createElement('span');
    pdfSpan.classList.add('link');

    const pdfIcon = document.createElement('a');
    pdfIcon.className = "fa fa-file-pdf-o";
    pdfIcon.href = pdf;

    const tag = document.createElement('span');
    tag.innerText = 'PDF';
    pdfIcon.appendChild(tag);
    pdfSpan.appendChild(pdfIcon);

    return pdfSpan;
}

function createSlidesSpan(slides){
    const slidesSpan = document.createElement('span');
    slidesSpan.classList.add('link');

    const slidesIcon = document.createElement('a');
    slidesIcon.className = "fa fa-slideshare";
    slidesIcon.href = slides;

    const tag = document.createElement('span');
    tag.innerText = 'Slides';
    slidesIcon.appendChild(tag);
    slidesSpan.appendChild(slidesIcon);

    return slidesSpan;
}

function createVideoSpan(video){
    const videoSpan = document.createElement('span');
    videoSpan.classList.add("link");

    const videoIcon = document.createElement('a');
    videoIcon.className = "fa fa-youtube-play";
    videoIcon.href = video;

    const tag = document.createElement('span');
    tag.innerText = 'Video';
    videoIcon.appendChild(tag);
    videoSpan.appendChild(videoIcon);

    return videoSpan;
}

function createPaperElement(paperItem){
    const container = document.createElement('div');
    container.classList.add('paper-item');
    container.classList.add('container');

    // paper image
    const imgDiv = createImgDiv(paperItem.imgPath);

    // paper info
    const textDiv = document.createElement('div');
    textDiv.classList.add('paper-text');
    const textContent = document.createElement('p');

    const titleSpan = createTitleSpan(paperItem.title);
    const authorsSpan = createAuthorsSpan(paperItem.authors);
    const venueSpan = createVenueSpan(paperItem.venue);


    // paper links
    const linkSpan = document.createElement('span');
    if ('pdf' in paperItem){
        const pdfSpan = createPdfSpan(paperItem.pdf);
        linkSpan.appendChild(pdfSpan);
    }
    if ('slides' in paperItem){
        const slidesSpan = createSlidesSpan(paperItem.slides);
        linkSpan.appendChild(slidesSpan);
    }
    if ('video' in paperItem){
        const videoSpan = createVideoSpan(paperItem.video);
        linkSpan.appendChild(videoSpan);
    }

    // paper abstract
    const abstractSpan = document.createElement('span');
    abstractSpan.innerHTML = paperItem.abstractHTML;

    textContent.appendChild(titleSpan);
    textContent.appendChild(document.createElement('br'));
    textContent.appendChild(authorsSpan);
    textContent.appendChild(document.createElement('br'));
    textContent.appendChild(venueSpan);
    if ('award' in paperItem){
        const awardSpan = createAwardSpan(paperItem.award);
        textContent.appendChild(awardSpan);
    }
    textContent.appendChild(document.createElement('br'));
    textContent.appendChild(linkSpan);
    textContent.appendChild(document.createElement('br'));
    textContent.appendChild(abstractSpan);

    textDiv.appendChild(textContent);

    container.appendChild(imgDiv);
    container.appendChild(textDiv);
    
    return container;
}



for (var item of longPubs){
    const itemElement = createPaperElement(item);
    LongPubsSection.appendChild(itemElement);
}

for (var item of shortPubs){
    const itemElement = createPaperElement(item);
    ShortPubsSection.appendChild(itemElement);
}