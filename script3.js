import './style.css'
import { portfolioData } from './data.js'

// HOME
document.querySelector("#home-title").textContent = portfolioData.name
document.querySelector("#home-role").textContent = portfolioData.role

// ABOUT
document.querySelector("#about-text").textContent = portfolioData.about

// CONTACT
const emailEl = document.querySelector("#email")
const phoneEl = document.querySelector("#phone")
const githubEl = document.querySelector("#github")
const linkedinEl = document.querySelector("#linkedin")

if (emailEl) {
  emailEl.textContent = portfolioData.contact.email
  emailEl.href = "mailto:" + portfolioData.contact.email
}

if (phoneEl) {
  phoneEl.textContent = portfolioData.contact.phone
  phoneEl.href = "tel:" + portfolioData.contact.phone
}

if (githubEl) githubEl.href = portfolioData.contact.github
if (linkedinEl) linkedinEl.href = portfolioData.contact.linkedin

// SKILLS
const skillsContainer = document.querySelector("#skills-container")
portfolioData.skills.forEach(skill => {
  const span = document.createElement("span")
  span.className = "bg-blue-500 px-4 py-2 rounded"
  span.textContent = skill
  skillsContainer.appendChild(span)
})

// PROJECTS
const projectContainer = document.querySelector("#projects-container")
portfolioData.projects.forEach(project => {
  const div = document.createElement("div")
  div.className = "bg-gray-700 p-5 rounded hover:scale-105 transition duration-300"

  div.innerHTML = `
  <h3 class="text-xl font-bold text-blue-400 mb-2">${project.title}</h3>

  <ul class="text-sm text-left list-disc ml-5 space-y-1">
    ${project.points.map(p => `<li>${p}</li>`).join("")}
  </ul>

  <p class="mt-3 text-xs text-gray-300">
    <span class="font-semibold text-white">Tech:</span> ${project.tech}
  </p>
`
  projectContainer.appendChild(div)
})

// EDUCATION
const eduContainer = document.querySelector("#education-container")
portfolioData.education.forEach(e => {
  eduContainer.innerHTML += `
    <div class="bg-gray-700 p-4 rounded mb-3">
      <h3 class="font-bold">${e.title}</h3>
      <p>${e.place}</p>
      <p>${e.year}</p>
    </div>
  `
})

// INTERNSHIP (SAFE)
const internContainer = document.querySelector("#internship-container")
if (internContainer && portfolioData.internship) {
  portfolioData.internship.forEach(i => {
    internContainer.innerHTML += `
      <div class="bg-gray-700 p-4 rounded mb-3">
        <h3 class="font-bold">${i.role}</h3>
        <p>${i.company}</p>
        <p>${i.desc}</p>
      </div>
    `
  })
}

// SUMMER TRAINING
const trainingContainer = document.querySelector("#training-container")
if (trainingContainer && portfolioData.summerTraining) {
  portfolioData.summerTraining.forEach(t => {
    trainingContainer.innerHTML += `
      <div class="bg-gray-700 p-5 rounded mb-4 hover:scale-105 transition duration-300">
        <h3 class="text-xl font-bold">${t.title}</h3>
        <p>${t.org}</p>
        <p>${t.duration}</p>
        <p class="mt-2">${t.desc}</p>

        <a href="${t.certificate}" target="_blank"
           class="inline-block mt-3 bg-blue-500 px-4 py-2 rounded hover:bg-blue-600">
           View Certificate
        </a>
      </div>
    `
  })
}

// CERTIFICATES
const certContainer = document.querySelector("#cert-container")
portfolioData.certificates.forEach(c => {
  certContainer.innerHTML += `
    <a href="${c.file}" target="_blank"
       class="bg-blue-500 px-4 py-2 rounded hover:bg-blue-600">
       ${c.name}
    </a>
  `
})

// EXTRACURRICULAR
const extraContainer = document.querySelector("#extra-container")
portfolioData.extracurricular.forEach(e => {
  extraContainer.innerHTML += `<p>${e}</p>`
})