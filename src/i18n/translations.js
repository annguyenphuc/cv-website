/* Translation file - Vietnamese translations keep technical terms in English */

export const translations = {
  en: {
    // Navigation
    nav: {
      experience: "experience",
      projects: "projects",
      skills: "skills",
      education: "education",
      activities: "activities",
    },

    // Hero Section
    hero: {
      eyebrow: "HI, THIS IS",
      availability: "Open to a full-time internship · Da Nang",
      tagline: "Making sure software works the way users expect.",
      intro: [
        "I am a final-year Information Technology student driven by a simple goal: making sure software works the way users expect. During my QC internship at Kyanon Digital, I worked on web and messaging integration testing under mentor guidance, building a strong foundation in manual testing, API testing, and SQL.",
        "Right now, I am learning test automation to complement my analytical mindset. I am looking for a full-time onsite Software Testing Intern opportunity in Da Nang where I can learn real-world workflows, refine my bug-tracking skills, and help teams ship reliable products.",
      ],
    },

    // Section Titles
    sections: {
      skills: "Technical skill areas",
      skillsSubtitle:
        "Organized around test design, hands-on testing, API and data checks, and the tools I use.",
      experience: "Experience",
      projects: "Projects",
      education: "Education",
      activities: "Activities & Interests",
      contact: "Contact",
    },

    // Buttons & UI
    ui: {
      viewProjects: "View Projects",
      downloadCv: "Download CV",
      github: "GitHub",
      emailMe: "Email me",
      viewOnGitHub: "View on GitHub",
    },

    // Skills Section
    skills: {
      capabilitiesTab: "CAPABILITIES",
      capabilitiesSubtab: "Skill map",
      toolboxTab: "TOOLBOX",
      toolboxSubtab: "Workflow tools",
      capabilitiesTitle: "Capability map",
      capabilitiesDesc: "Core competencies and working knowledge across testing disciplines",
      toolboxTitle: "Workflow tools",
      toolboxDesc: "Organized by use case and daily workflow",
      techStackTitle: "TECHNOLOGY STACK",
      techStackLabel: "visual map",
    },

    // Capabilities
    capabilities: [
      {
        id: "test-design",
        icon: "clipboard-list",
        title: "Test Design & Techniques",
        badge: "Core",
        description:
          "Designing test cases from requirements, mockups and API specs; raising questions to the BA.",
        chips: [
          "Boundary Value Analysis",
          "Equivalence Partitioning",
          "Decision Table",
          "Error Guessing",
        ],
      },
      {
        id: "manual-testing",
        icon: "monitor-check",
        title: "Manual & Functional Testing",
        badge: "Core",
        description:
          "Web, mobile and messaging integration workflows, regression and end-to-end scenarios.",
        chips: ["GUI", "Functional", "E2E", "Regression"],
      },
      {
        id: "api-testing",
        icon: "plug",
        title: "API Testing",
        badge: "Working",
        description:
          "REST API validation, authentication, authorization, status codes and response bodies.",
        chips: ["Postman", "Validation", "Security basics"],
      },
      {
        id: "bug-reporting",
        icon: "bug",
        title: "Bug Reporting & Collaboration",
        badge: "Working",
        description:
          "Logging and verifying bug fixes with developers; reviewing business flows.",
        chips: ["Bug reporting", "Requirement analysis", "Trello"],
      },
      {
        id: "databases",
        icon: "database",
        title: "Databases & Programming",
        badge: "Working",
        description: "SQL queries, joins and CRUD to verify data; Java core and OOP.",
        chips: ["SQL Server", "Java"],
      },
      {
        id: "automation",
        icon: "bot",
        title: "Test Automation",
        badge: "Learning",
        description: "Building automation fundamentals to complement manual testing.",
        chips: ["Automation (Basic)"],
      },
    ],

    // Work Experience
    workExperience: [
      {
        company: "Kyanon Digital",
        location: "Da Nang, Vietnam",
        period: "Oct 2026 – Dec 2026",
        role: "QC Intern (Trainee Program)",
        bullets: [
          "Executed manual testing for web and messaging integration workflows under mentor guidance, ensuring features met functional requirements.",
          "Designed test cases, reviewed business flows, and logged/verified bug fixes in collaboration with developers and team members.",
        ],
        tags: ["Manual Testing", "Test Case Design", "Bug Reporting", "Collaboration"],
      },
    ],

    // Projects
    projectRole: "Independent QA/QC Tester",
    projects: [
      {
        title: "ShopNova Mobile App Testing (E-Commerce)",
        period: "Dec 2026",
        summary:
          "Designed manual test cases for a mobile shopping app covering Login, Home Search, Product Detail, Checkout and Order Tracking.",
        bullets: [
          "GUI, functional and database test cases, plus end-to-end scenarios from login to order tracking, including guest and multi-payment flows.",
          "Applied Boundary Value Analysis, Equivalence Partitioning and Error Guessing to login security, voucher and payment handling.",
          "Raised questions about unclear or missing requirements, with suggested answers for the BA.",
        ],
        tags: ["Mobile", "E2E", "GUI", "Functional", "SQL"],
      },
      {
        title: "E-Commerce API Testing",
        period: "Nov 2026 – Dec 2026",
        summary:
          "Designed a manual test suite for the REST APIs of an online shopping system, based on the API specification.",
        bullets: [
          "API test cases for validation, authentication, authorization and security, each with expected status code and response body.",
          "Security checks: invalid/expired tokens, role-based access, privilege escalation, basic SQL injection and XSS.",
          "Business-logic cases: stock checking, order cancellation, payment webhook signature and duplicate callbacks.",
        ],
        tags: ["REST API", "Postman-style", "Security", "Validation"],
      },
      {
        title: "FA Management System Testing (Class Management Module)",
        period: "Nov 2026 – Dec 2026",
        summary:
          "Designed manual test cases for the Class Listing and Create/Update Class screens of a web system for managing training classes.",
        bullets: [
          "GUI, functional and database test cases, from high-level to detailed.",
          "Applied Equivalence Partitioning, Boundary Value Analysis and Error Guessing to search, pagination, field validation, file upload and budget calculation.",
          "Raised questions about unclear or conflicting requirements, with suggested answers for the BA.",
        ],
        tags: ["Web", "GUI", "Functional", "SQL"],
      },
      {
        title: "AI Chatbot Testing (E-Commerce)",
        period: "Sep 2026 – Present",
        summary:
          "Manual test suite for an e-commerce AI chatbot to evaluate NLP behavior, conversation flows and system robustness.",
        bullets: [
          "Black-box techniques (Boundary Value Analysis, Error Guessing) for input validation and unexpected behavior.",
          "Evaluated slot filling, context retention (multi-turn) and multi-intent extraction.",
          "Edge cases: basic XSS payloads, regional dialects and synonyms.",
        ],
        tags: ["AI Chatbot", "NLP", "Black-box"],
      },
    ],

    // Education
    education: {
      school: "University of Technology and Education – The University of Da Nang",
      program: "Information Technology",
      period: "2023 – 2027",
      detail: "GPA 3.78/4.0 (6 semesters)",
      achievement:
        "Academic Encouragement Scholarship – Awarded for outstanding academic performance in Semesters 124, 224 and 225.",
    },

    // Activities
    activities: [
      "Amateur football tournaments at local, class and faculty levels.",
      'Volunteering: post-flood cleanup in Quang Nam province; "Green Sunday" campaign organized by the university.',
      "Active member of university sports clubs and regular participant in faculty team-building activities.",
      "Interests: Football, Chinese Chess (Xiangqi), swimming.",
    ],

    activityGallery: {
      title: "Photo highlights",
    },

    // Footer
    footer: {
      copyright: "© 2026 Nguyễn Phúc An",
    },

    // Breadcrumb
    breadcrumb: "~/",
  },

  vi: {
    // Navigation (bỏ dấu /, có dấu tiếng Việt)
    nav: {
      experience: "Kinh nghiệm",
      projects: "Dự án",
      skills: "Kỹ năng",
      education: "Học vấn",
      activities: "Hoạt động",
    },

    // Hero Section
    hero: {
      eyebrow: "XIN CHÀO, TÔI LÀ",
      availability: "Sẵn sàng cho vị trí thực tập toàn thời gian · Đà Nẵng",
      tagline: "Đảm bảo phần mềm hoạt động đúng như người dùng mong đợi.",
      intro: [
        "Tôi là sinh viên năm cuối chuyên ngành Công nghệ Thông tin với mục tiêu đơn giản: đảm bảo phần mềm hoạt động đúng như người dùng mong đợi. Trong thời gian thực tập QC tại Kyanon Digital, tôi đã thực hiện testing cho web và messaging integration dưới sự hướng dẫn của mentor, xây dựng nền tảng vững chắc về Manual Testing, API Testing và SQL.",
        "Hiện tại, tôi đang học Test Automation để bổ sung tư duy phân tích của mình. Tôi đang tìm kiếm cơ hội thực tập Software Testing Intern toàn thời gian tại Đà Nẵng, nơi tôi có thể học hỏi quy trình thực tế, trau dồi kỹ năng bug tracking và giúp team phát triển sản phẩm đáng tin cậy.",
      ],
    },

    // Section Titles
    sections: {
      skills: "Các lĩnh vực kỹ năng",
      skillsSubtitle:
        "Được tổ chức theo thiết kế test, thực hành testing, kiểm tra API & dữ liệu và các công cụ sử dụng.",
      experience: "Kinh nghiệm",
      projects: "Dự án",
      education: "Học vấn",
      activities: "Hoạt động & Sở thích",
      contact: "Liên hệ",
    },

    // Buttons & UI
    ui: {
      viewProjects: "Xem dự án",
      downloadCv: "Tải CV",
      github: "GitHub",
      emailMe: "Gửi email",
      viewOnGitHub: "Xem trên GitHub",
    },

    // Skills Section
    skills: {
      capabilitiesTab: "NĂNG LỰC",
      capabilitiesSubtab: "Bản đồ kỹ năng",
      toolboxTab: "CÔNG CỤ",
      toolboxSubtab: "Công cụ làm việc",
      capabilitiesTitle: "Bản đồ năng lực",
      capabilitiesDesc: "Năng lực cốt lõi và kiến thức thực hành qua các lĩnh vực testing",
      toolboxTitle: "Công cụ làm việc",
      toolboxDesc: "Được sắp xếp theo use case và quy trình hàng ngày",
      techStackTitle: "CÔNG NGHỆ SỬ DỤNG",
      techStackLabel: "sơ đồ trực quan",
    },

    // Capabilities
    capabilities: [
      {
        id: "test-design",
        icon: "clipboard-list",
        title: "Test Design & Techniques",
        badge: "Cốt lõi",
        description:
          "Thiết kế test case từ yêu cầu, mockup và API spec; đặt câu hỏi cho BA.",
        chips: [
          "Boundary Value Analysis",
          "Equivalence Partitioning",
          "Decision Table",
          "Error Guessing",
        ],
      },
      {
        id: "manual-testing",
        icon: "monitor-check",
        title: "Manual & Functional Testing",
        badge: "Cốt lõi",
        description:
          "Web, mobile và messaging integration workflow, regression và end-to-end scenario.",
        chips: ["GUI", "Functional", "E2E", "Regression"],
      },
      {
        id: "api-testing",
        icon: "plug",
        title: "API Testing",
        badge: "Thực hành",
        description:
          "REST API validation, authentication, authorization, status code và response body.",
        chips: ["Postman", "Validation", "Security basics"],
      },
      {
        id: "bug-reporting",
        icon: "bug",
        title: "Bug Reporting & Collaboration",
        badge: "Thực hành",
        description:
          "Log và verify bug fix với developer; review business flow.",
        chips: ["Bug reporting", "Requirement analysis", "Trello"],
      },
      {
        id: "databases",
        icon: "database",
        title: "Databases & Programming",
        badge: "Thực hành",
        description: "SQL query, join và CRUD để verify data; Java core và OOP.",
        chips: ["SQL Server", "Java"],
      },
      {
        id: "automation",
        icon: "bot",
        title: "Test Automation",
        badge: "Đang học",
        description: "Xây dựng nền tảng automation để bổ sung Manual Testing.",
        chips: ["Automation (Basic)"],
      },
    ],

    // Work Experience
    workExperience: [
      {
        company: "Kyanon Digital",
        location: "Đà Nẵng, Việt Nam",
        period: "Tháng 10/2026 – Tháng 12/2026",
        role: "QC Intern (Chương trình đào tạo)",
        bullets: [
          "Thực hiện Manual Testing cho web và messaging integration workflow dưới sự hướng dẫn của mentor, đảm bảo tính năng đáp ứng yêu cầu chức năng.",
          "Thiết kế test case, review business flow, và ghi nhận/xác minh bug fix phối hợp với developer và các thành viên trong team.",
        ],
        tags: ["Manual Testing", "Test Case Design", "Bug Reporting", "Collaboration"],
      },
    ],

    // Projects
    projectRole: "Independent QA/QC Tester",
    projects: [
      {
        title: "ShopNova Mobile App Testing (E-Commerce)",
        period: "Tháng 12/2026",
        summary:
          "Thiết kế test case thủ công cho ứng dụng mua sắm mobile bao gồm Đăng nhập, Tìm kiếm Trang chủ, Chi tiết Sản phẩm, Thanh toán và Theo dõi Đơn hàng.",
        bullets: [
          "GUI, functional và database test case, cộng với các kịch bản end-to-end từ đăng nhập đến theo dõi đơn hàng, bao gồm guest và multi-payment flow.",
          "Áp dụng Boundary Value Analysis, Equivalence Partitioning và Error Guessing cho login security, voucher và payment handling.",
          "Đặt câu hỏi về các yêu cầu chưa rõ hoặc thiếu, với câu trả lời đề xuất cho BA.",
        ],
        tags: ["Mobile", "E2E", "GUI", "Functional", "SQL"],
      },
      {
        title: "E-Commerce API Testing",
        period: "Tháng 11/2026 – Tháng 12/2026",
        summary:
          "Thiết kế bộ test suite thủ công cho REST API của hệ thống mua sắm online, dựa trên API specification.",
        bullets: [
          "API test case cho validation, authentication, authorization và security, mỗi case có expected status code và response body.",
          "Security check: invalid/expired token, role-based access, privilege escalation, basic SQL injection và XSS.",
          "Business-logic case: stock checking, order cancellation, payment webhook signature và duplicate callback.",
        ],
        tags: ["REST API", "Postman-style", "Security", "Validation"],
      },
      {
        title: "FA Management System Testing (Class Management Module)",
        period: "Tháng 11/2026 – Tháng 12/2026",
        summary:
          "Thiết kế test case thủ công cho màn hình Class Listing và Create/Update Class của hệ thống web quản lý lớp đào tạo.",
        bullets: [
          "GUI, functional và database test case, từ high-level đến chi tiết.",
          "Áp dụng Equivalence Partitioning, Boundary Value Analysis và Error Guessing cho search, pagination, field validation, file upload và budget calculation.",
          "Đặt câu hỏi về các yêu cầu chưa rõ hoặc mâu thuẫn, với câu trả lời đề xuất cho BA.",
        ],
        tags: ["Web", "GUI", "Functional", "SQL"],
      },
      {
        title: "AI Chatbot Testing (E-Commerce)",
        period: "Tháng 9/2026 – Hiện tại",
        summary:
          "Test suite thủ công cho AI chatbot e-commerce để đánh giá NLP behavior, conversation flow và system robustness.",
        bullets: [
          "Black-box technique (Boundary Value Analysis, Error Guessing) cho input validation và unexpected behavior.",
          "Đánh giá slot filling, context retention (multi-turn) và multi-intent extraction.",
          "Edge case: basic XSS payload, regional dialect và synonym.",
        ],
        tags: ["AI Chatbot", "NLP", "Black-box"],
      },
    ],

    // Education
    education: {
      school: "Trường Đại học Sư phạm Kỹ thuật – Đại học Đà Nẵng",
      program: "Công nghệ Thông tin",
      period: "2023 – 2027",
      detail: "GPA 3.78/4.0 (6 học kỳ)",
      achievement:
        "Học bổng Khuyến khích Học tập – Trao tặng cho thành tích học tập xuất sắc các học kỳ 124, 224 và 225.",
    },

    // Activities
    activities: [
      "Tham gia các giải đấu bóng đá nghiệp dư cấp địa phương, lớp và khoa.",
      'Hoạt động tình nguyện: dọn dẹp sau lũ lụt tại tỉnh Quảng Nam; chiến dịch "Chủ nhật Xanh" do trường tổ chức.',
      "Thành viên tích cực của các câu lạc bộ thể thao và thường xuyên tham gia hoạt động team building của khoa.",
      "Sở thích: Bóng đá, Cờ Tướng (Xiangqi), bơi lội.",
    ],

    activityGallery: {
      title: "Hình ảnh nổi bật",
    },

    // Footer
    footer: {
      copyright: "© 2026 Nguyễn Phúc An",
    },

    // Breadcrumb
    breadcrumb: "~/ > trang chủ",
  },
};

// Helper function to get nested translation
export function getTranslation(lang, path) {
  const keys = path.split(".");
  let value = translations[lang];

  for (const key of keys) {
    if (value && typeof value === "object") {
      value = value[key];
    } else {
      return path; // Return path if not found
    }
  }

  return value;
}
