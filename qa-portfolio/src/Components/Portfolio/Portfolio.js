// File: src/App.js
import React from "react";
import "../Portfolio/Portfolio.css";


export default function Portfolio() {
  return (
    <div className="wrap">
      <header className="hero">
        <div className="hero-left">
          <div className="avatar">RP</div>
          <div>
            <h1>Rahul Prajapati</h1>
            <p className="tag">QA Automation Engineer • UI • API • DB Testing</p>
          </div>
        </div>
        <div className="hero-right">
          <a href="mailto:rahulprajapat41437@gmail.com" className="btn">Contact</a>
        </div>
      </header>

      <main className="container">
        <section className="about card">
          <h2>About Me</h2>
          <p>I am a QA Automation Engineer with <strong>2 years 5 months</strong> experience specializing in Selenium (Java), API testing (Postman & Rest Assured), and functional end-to-end testing. I focus on building stable, scalable, and maintainable automation frameworks that improve test coverage and product reliability.

I have hands-on experience in
✔ UI Automation using Selenium WebDriver, TestNG, Cucumber & POM
✔ API Testing (Manual + Automation) using Postman & Rest Assured
✔ Database Testing with JDBC, MySQL & MongoDB
✔ Test Case Design, Functional Testing, Regression & Defect Management
✔ Tools: JIRA, Confluence, DBeaver, VS Code, IntelliJ, MS Office, Slack

I actively collaborate with developers, product owners, and scrum teams to deliver high-quality releases on time. Strong believer in Agile/Scrum, continuous improvement, and early bug detection to reduce production defects.

I am passionate about improving product quality, enhancing automation coverage, and contributing to efficient QA processes that support smooth and reliable software delivery.</p>
        </section>

        <section className="skills grid">
          <div className="card">
            <h3>Automation</h3>
            <p>Selenium WebDriver (Java), TestNG, POM, Cucumber (BDD)</p>
          </div>
          <div className="card">
            <h3>API & DB</h3>
            <p>REST Assured, Postman, JDBC, MySQL, MongoDB</p>
          </div>
          <div className="card">
            <h3>Tools & Process</h3>
            <p>JIRA, Confluence, DBeaver, Git, IntelliJ, Agile/Scrum</p>
          </div>
          <div className="card">
            <h3>Functional Testing</h3>
            <p>Regression &amp; Sanity (UI), Smoke, Exploratory testing; test case design and execution.</p>
          </div>
        </section>

        <section className="projects">
          <h2>Projects</h2>
          <div className="project-list">
            <article className="project card">
              <h4>Automation Framework — Selenium + Java</h4>
              <p>Built modular POM framework with parallel execution, reports (Allure), and CI integration.</p>
              <a href="https://github.com/rahulprajapati" className="link">View on GitHub</a>
            </article>

            <article className="project card">
              <h4>API Suite — REST Assured</h4>
              <p>Automated smoke & regression API tests with schema validation and auth flows.</p>
              <a href="#" className="link">Postman Collection</a>
            </article>
          </div>
        </section>

        <section className="experience card">
          <h2>Experience</h2>
          <div className="exp-row">
            <div>
              <h3>Famulus Technologies</h3>
              <p className="muted">QA Automation Engineer • India • 2 years 5 months</p>
            </div>
            <ul>
              <li>Developed Selenium automation framework with POM & TestNG</li>
              <li>Implemented API automation using REST Assured and Postman</li>
              <li>Performed DB validations using JDBC & MongoDB</li>
              <li>Created comprehensive test cases and logged detailed bugs in JIRA</li>
            </ul>
          </div>
        </section>

        <section className="contact card" id="contact">
          <h2>Contact</h2>
          <p>Email: <a href="mailto:rahulprajapat41437@gmail.com">rahulprajapat41437@gmail.com</a></p>
          <p>LinkedIn: <a href="https://linkedin.com/in/rahulprajapati">linkedin.com/in/rahulprajapati</a></p>
          <p>GitHub: <a href="https://github.com/RahulPrajapat7">github.com/rahulprajapati</a></p>
        </section>
      </main>

      <footer className="footer">Built with ❤️ • Rahul Prajapati</footer>
    </div>
  );
}

