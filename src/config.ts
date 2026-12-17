export const siteConfig = {
  name: "Anki Prawira",
  title: "Quality Engineer and SDET",
  bubble: "I catch bugs for a living!",
  description:
    "QA engineer focused on test automation for web, mobile, and APIs. Playwright, Maestro, and CI quality gates.",
  accentColor: "#0071E3",
  social: {
    email: "ankiprawira@gmail.com",
    linkedin: "https://linkedin.com/in/ankiprawira",
    github: "https://github.com/ankiprawira",
  },
  aboutMe:
    "Professional bug catcher, currently automating the job. A Quality engineer and SDET with about 4.5 years on high-traffic products, writing tests for web, mobile, and APIs so the bugs get found before users do.",
  skills: [
    "Python",
    "Java",
    "Playwright",
    "Selenium",
    "Appium",
    "Maestro",
    "Pytest",
    "Cucumber",
    "Karate",
    "Postman",
    "WireMock",
    "GitHub Actions",
    "Jenkins",
  ],
  projects: [
    {
      name: "LLM-powered Quality Gate",
      description:
        "An LLM acts as a quality gate that generates the tests on every pull request. Gemini turns the Swagger spec into Playwright API tests and the page source into checkout flows, then the suite runs in CI and a failure blocks the merge.",
      link: "https://github.com/ankiprawira/sdet-quality-gate",
      skills: ["TypeScript", "Playwright", "Gemini", "GitHub Actions"],
    },
    {
      name: "LLM-based Scenario Runner",
      description:
        "Selenium coverage for a custom flight-booking app, with an LLM quality gate on pull requests. Gemini reads the test diff, picks the new or updated scenarios, and CI runs only those tests.",
      link: "https://github.com/ankiprawira/trip-desk-qe",
      skills: ["Java", "Selenium", "Spring Boot", "PostgreSQL"],
    },
    {
      name: "gRPC Delivery Test Automation",
      description:
        "Black-box BDD QA test suite for a gRPC DeliveryService, built with pytest, pytest-bdd, and a Page Object Model client layer covering orders, server-streaming tracking, and error handling.",
      link: "https://github.com/ankiprawira/grpc-delivery-qa",
      skills: ["Python", "gRPC", "pytest-bdd", "Protobuf"],
    },
  ],
  projectsCta: {
    label: "More on GitHub",
    link: "https://github.com/ankiprawira",
  },
  experience: [
    {
      company: "Ninja Van",
      title: "Software Engineer II, QA",
      dateRange: "May 2026 – Dec 2026",
      bullets: [
        "Migrated web automation from Selenium (Java) to Playwright (Python) and Driver App automation from Appium (Java) to Maestro.",
        "Designed the Maestro mobile framework and cut mobile test execution time by 66%.",
        "Drove automated pull-request scenario checks and moved test cases into the in-house test management system.",
      ],
    },
    {
      company: "ALTO Network",
      title: "Associate Quality Assurance Engineer",
      dateRange: "May 2025 – Apr 2026",
      bullets: [
        "Built Java and Cucumber backend automation and webhook mocks for biller API testing.",
        "Raised biller test coverage and pass rate, and helped standardize service logs to JSON.",
        "Supported onboarding of a synchronous client-to-partner transaction flow.",
      ],
    },
    {
      company: "Traveloka",
      title: "Quality Assurance Engineer",
      dateRange: "Jul 2023 – Apr 2025",
      bullets: [
        "Owned quality for Xperience demand and the pricing tool, including daily automation monitored in Datadog and Grafana.",
        "Doubled daily automation coverage for Xperience Web and Pricing and kept daily runs above 90%.",
        "Cut pricing regression time by 50% with new automation.",
      ],
    },
    {
      company: "Tiket.com",
      title: "Software Quality Assurance Intern",
      dateRange: "Aug 2022 – Mar 2023",
      bullets: [
        "Sole QA for Tiket Live on app and web, covering Things To Do as well.",
        "Ran regression and smoke tests around releases and owned test documentation in Jira.",
        "Helped ship the Page Module for Tiket Live and cleaned up broken tracking data.",
      ],
    },
    {
      company: "Traveloka",
      title: "Quality Assurance Engineer Intern",
      dateRange: "Feb 2022 – Aug 2022",
      bullets: [
        "Built Karate API automation for Xperience, covering 22 endpoints and cutting backend regression effort by 50%.",
        "Took Traveloka Health automation from 0% to 100% coverage on app and web.",
      ],
    },
  ],
  education: [
    {
      school: "Universitas Padjadjaran",
      degree: "Bachelor’s degree in Computer Science",
      dateRange: "2019 – 2023",
      achievements: [
        "GPA 3.66 / 4.00, With Distinction",
        "Coursework in Software Engineering, Software Quality Assurance, and Multimedia Systems",
      ],
    },
  ],
};
