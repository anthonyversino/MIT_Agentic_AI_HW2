const projectList = document.getElementById("project-list");
const detailTitle = document.getElementById("detail-title");
const detailTags = document.getElementById("detail-tags");
const detailOverview = document.getElementById("detail-overview");
const stepTitle = document.getElementById("step-title");
const stepProgress = document.getElementById("step-progress");
const stepMedia = document.getElementById("step-media");
const stepText = document.getElementById("step-text");
const productCallout = document.getElementById("product-callout");
const codeCallout = document.getElementById("code-callout");
const codeSection = document.getElementById("code-section");
const disclaimer = document.getElementById("disclaimer");
const prevStep = document.getElementById("prev-step");
const nextStep = document.getElementById("next-step");
const projectDetail = document.getElementById("project-detail");

let currentProject = PROJECTS[0];
let currentStepIndex = 0;

const acronymMap = {
  IRC: "International Residential Code",
  IBC: "International Building Code",
  ESR: "Evaluation Service Report",
  ICC: "International Code Council",
};

function annotateAcronyms(text) {
  if (!text) {
    return "";
  }
  return text.replace(/\b(IRC|IBC|ESR|ICC)\b/g, (match) => {
    return `<span data-tooltip="${acronymMap[match]}">${match}</span>`;
  });
}

function renderProjectList() {
  projectList.innerHTML = "";
  PROJECTS.forEach((project) => {
    const button = document.createElement("button");
    button.className = "pill-button";
    const tags = project.tags.join(" | ");
    button.innerHTML = `<strong>${project.name}</strong><br /><span>${tags}</span>`;
    button.addEventListener("click", () => {
      selectProject(project.id);
    });
    projectList.appendChild(button);
  });
}

function renderTags(tags) {
  detailTags.innerHTML = "";
  tags.forEach((tag) => {
    const span = document.createElement("span");
    span.className = "detail-tag";
    span.textContent = tag;
    detailTags.appendChild(span);
  });
}

function renderOverview(overview) {
  detailOverview.innerHTML = "";
  const cards = [
    { title: "Description", content: overview.description },
    { title: "Typical Applications", content: overview.applications },
    { title: "Skill Level", content: overview.skillLevel },
    {
      title: "Required Tools",
      list: overview.tools,
    },
    { title: "Safety Notes", content: overview.safetyNotes },
  ];

  cards.forEach((card) => {
    const div = document.createElement("div");
    div.className = "overview-card";
    if (card.list) {
      const items = card.list.map((tool) => `<li>${tool}</li>`).join("");
      div.innerHTML = `<h4>${card.title}</h4><ul>${items}</ul>`;
    } else {
      div.innerHTML = `<h4>${card.title}</h4><p>${card.content}</p>`;
    }
    detailOverview.appendChild(div);
  });
}

function updateControls() {
  prevStep.disabled = currentStepIndex === 0;
  nextStep.disabled = currentStepIndex === currentProject.steps.length - 1;
}

function renderStep(step, index, total) {
  stepTitle.textContent = step.title;
  stepText.innerHTML = annotateAcronyms(step.text);
  stepProgress.textContent = `Step ${index + 1} of ${total}`;

  stepMedia.innerHTML = `
    <div class="media-label" style="padding:16px;color:#b8b8b8;">
      ${step.imageLabel}
    </div>
  `;

  if (step.product) {
    const benefits = step.product.benefits
      .map((benefit) => `<li>${benefit}</li>`)
      .join("");
    productCallout.innerHTML = `
      <h4>${step.product.name}</h4>
      <p>${step.product.reason}</p>
      <ul>${benefits}</ul>
      <a class="product-link" href="${step.product.linkUrl}" target="_blank" rel="noreferrer">${step.product.linkLabel}</a>
    `;
  } else {
    productCallout.innerHTML = "";
  }

  if (step.codeInsight) {
    const refs = step.codeInsight.references
      .map(
        (ref) =>
          `<li><a href="${ref.url}" target="_blank" rel="noreferrer">${ref.label}</a></li>`
      )
      .join("");
    const support = step.codeInsight.grkSupport
      .map((item) => `<li>${item}</li>`)
      .join("");
    codeCallout.innerHTML = `
      <details open>
        <summary>
          <span class="code-label"><span></span>Code Insight</span>
        </summary>
        <p>${annotateAcronyms(step.codeInsight.body)}</p>
        <strong>Relevant References</strong>
        <ul>${refs}</ul>
        <strong>How GRK Supports This Requirement</strong>
        <ul>${support}</ul>
        <em>${step.codeInsight.caution}</em>
        <div class="mini-disclaimer">${DISCLAIMER}</div>
      </details>
    `;
  } else {
    codeCallout.innerHTML = "";
  }

  updateControls();
  projectDetail.classList.remove("fade-in");
  void projectDetail.offsetWidth;
  projectDetail.classList.add("fade-in");
}

function renderCodeSection(data) {
  const references = data.references
    .map(
      (ref) =>
        `<li><a href="${ref.url}" target="_blank" rel="noreferrer">${ref.label}</a></li>`
    )
    .join("");
  const checkpoints = data.checkpoints.map((item) => `<li>${item}</li>`).join("");
  const risks = data.risks.map((item) => `<li>${item}</li>`).join("");
  const support = data.support.map((item) => `<li>${item}</li>`).join("");

  codeSection.innerHTML = `
    <h3>Code Considerations for This Project</h3>
    <p>${annotateAcronyms(data.where)}</p>
    <strong>Common Inspection Checkpoints</strong>
    <ul>${checkpoints}</ul>
    <strong>High-Risk Failure Areas</strong>
    <ul>${risks}</ul>
    <strong>How GRK Supports Compliance</strong>
    <ul>${support}</ul>
    <strong>External References</strong>
    <ul>${references}</ul>
  `;
}

function selectProject(id) {
  const selected = PROJECTS.find((project) => project.id === id);
  if (!selected) {
    return;
  }
  currentProject = selected;
  currentStepIndex = 0;
  detailTitle.textContent = selected.name;
  renderTags(selected.tags);
  renderOverview(selected.overview);
  renderStep(selected.steps[currentStepIndex], currentStepIndex, selected.steps.length);
  renderCodeSection(selected.codeConsiderations);
  disclaimer.textContent = DISCLAIMER;
  projectDetail.scrollIntoView({ behavior: "smooth" });
}

prevStep.addEventListener("click", () => {
  if (currentStepIndex > 0) {
    currentStepIndex -= 1;
    renderStep(
      currentProject.steps[currentStepIndex],
      currentStepIndex,
      currentProject.steps.length
    );
  }
});

nextStep.addEventListener("click", () => {
  if (currentStepIndex < currentProject.steps.length - 1) {
    currentStepIndex += 1;
    renderStep(
      currentProject.steps[currentStepIndex],
      currentStepIndex,
      currentProject.steps.length
    );
  }
});

const cardButtons = document.querySelectorAll(".project-card");
cardButtons.forEach((card) => {
  card.addEventListener("click", () => {
    const id = card.dataset.project;
    if (id) {
      selectProject(id);
    }
  });
});

const ctaButtons = document.querySelectorAll("[data-scroll]");
ctaButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const targetId = button.getAttribute("data-scroll");
    const target = document.getElementById(targetId);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  });
});

renderProjectList();
selectProject("deck");
