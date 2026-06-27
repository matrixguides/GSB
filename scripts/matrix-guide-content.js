/**
 * Static Matrix UI Guide content.
 *
 * The entry HTML keeps only the page shell, while this module keeps the sidebar and panel markup in one
 * reviewable content source. The renderer inserts this trusted, local markup before interactions bind.
 */

/**
 * Guide markup used by scripts/matrix-guide.js to populate the sidebar and step panels.
 */
window.MATRIX_GUIDE_CONTENT = {
  sidebarHtml: `
<div class="sidebar-group">
  <div class="sidebar-group-title">Getting Started</div>
  <button class="sidebar-item" data-target="01">
    <span class="step-num">01</span> Introduction
  </button>
  <button class="sidebar-item" data-target="02">
    <span class="step-num">02</span> Settings: Language & Notifications
  </button>
  <button class="sidebar-item" data-target="03">
    <span class="step-num">03</span> Settings: AI Access — Lead Agent
  </button>
  <button class="sidebar-item" data-target="04">
    <span class="step-num">04</span> Settings: AI Access — Worker Agent
  </button>
</div>
<div class="sidebar-group">
  <div class="sidebar-group-title">Creating a Workspace</div>
  <button class="sidebar-item" data-target="05">
    <span class="step-num">05</span> Create a New Workspace
  </button>
  <button class="sidebar-item" data-target="06">
    <span class="step-num">06</span> Choose Workspace Type
  </button>
  <button class="sidebar-item" data-target="07">
    <span class="step-num">07</span> Choose Domains
  </button>
  <button class="sidebar-item" data-target="08">
    <span class="step-num">08</span> Describe Your Company Goal
  </button>
  <button class="sidebar-item" data-target="09">
    <span class="step-num">09</span> Wait for Generation
  </button>
</div>
<div class="sidebar-group">
  <div class="sidebar-group-title">Managing Your Workspace</div>
  <button class="sidebar-item" data-target="10">
    <span class="step-num">10</span> Set Up Tools & Departments
  </button>
  <button class="sidebar-item" data-target="11">
    <span class="step-num">11</span> Add Files
  </button>
</div>
  `,
  panelsHtml: `
<div class="content-panel" data-section="01">
    <div class="panel-eyebrow">01 — GETTING STARTED</div>
    <h2 class="panel-title">What is Matrix?</h2>
    <p class="panel-lede">
      Matrix is a platform for building autonomous AI agent companies — workspaces where specialized
      agents collaborate to complete real work.
    </p>
    <p class="intro-hero">
      Set up AI models, define your company goal, and deploy agents that work autonomously. This guide
      walks you through every step.
    </p>
    <div class="intro-cards">
      <div class="intro-card">
        <div class="intro-card-icon beginner">&#9656;</div>
        <div class="intro-card-title">First-time users</div>
        <p>Follow the guide in order — from initial settings to full deployment. Each step builds on the last.</p>
      </div>
      <div class="intro-card">
        <div class="intro-card-icon power">&#9881;</div>
        <div class="intro-card-title">Power users</div>
        <p>Use the sidebar to jump directly to any section. Key configuration steps are marked with step numbers.</p>
      </div>
    </div>
    <div class="intro-checklist">
      <div class="intro-checklist-title">What you'll learn</div>
      <div class="checklist-items">
        <div class="checklist-item"><span class="checklist-num">02</span> Configure language & notifications</div>
        <div class="checklist-item"><span class="checklist-num">03</span> Set up Lead Agent model</div>
        <div class="checklist-item"><span class="checklist-num">04</span> Set up Worker Agent model</div>
        <div class="checklist-item"><span class="checklist-num">05</span> Create a new workspace</div>
        <div class="checklist-item"><span class="checklist-num">08</span> Write an effective company goal</div>
        <div class="checklist-item"><span class="checklist-num">10</span> Configure tools & deploy</div>
      </div>
    </div>
  </div>
<div class="content-panel" data-section="02">
    <div class="panel-eyebrow">02 — GETTING STARTED</div>
    <h2 class="panel-title">Language & Notifications</h2>
    <p class="panel-lede">Configure your workspace language and notification preferences before you start building.</p>
    <figure class="screenshot-figure">
    <img
      src="assets/images/settings-language-notifications.jpg"
      alt="Matrix Settings panel showing language selector and notification toggles"
      class="screenshot-img lightbox-trigger"
      loading="lazy"
    >
    <figcaption>Language selector (top) and notification toggles (below) in the Settings panel.</figcaption>
  </figure>
    <ul class="bullet-list">
  <li>Set interface language — menus, labels, and agent responses adapt</li>
  <li>Configure notification channels and frequency</li>
  <li>Silence non-critical alerts during off-hours</li>
</ul>
  </div>
<div class="content-panel" data-section="03">
    <div class="panel-eyebrow">03 — GETTING STARTED</div>
    <h2 class="panel-title">AI Access — Lead Agent</h2>
    <p class="panel-lede">
      Configure the AI model that powers your workspace's lead agent — the CEO that delegates and
      coordinates all other agents.
    </p>
    <figure class="screenshot-figure">
    <img
      src="assets/images/ai-access-lead-agent.jpg"
      alt="AI Access panel showing Lead Agent model selection and configuration options"
      class="screenshot-img lightbox-trigger"
      loading="lazy"
    >
    <figcaption>AI Access panel showing Lead Agent model selection and configuration options.</figcaption>
  </figure>
    <ul class="bullet-list">
  <li>The Lead Agent reads your company goal and decomposes it into objectives</li>
  <li>It delegates work to specialized worker agents</li>
  <li>Choose a model with strong reasoning and long context — this is the brain that plans and orchestrates</li>
</ul>
    <div class="callout">
    <div class="callout-label">Example</div>
    <p>
      For a content marketing company, the Lead Agent analyzes your goal ("publish weekly SEO
      articles"), breaks it into research, writing, and SEO tasks, then dispatches each to worker
      agents.
    </p>
  </div>
  </div>
<div class="content-panel" data-section="04">
    <div class="panel-eyebrow">04 — GETTING STARTED</div>
    <h2 class="panel-title">AI Access — Worker Agent</h2>
    <p class="panel-lede">
      Configure the model for worker agents — the specialists that execute individual tasks delegated
      by the Lead Agent.
    </p>
    <figure class="screenshot-figure">
    <img
      src="assets/images/ai-access-worker-agent.jpg"
      alt="Worker Agent configuration panel with model selection and per-agent settings"
      class="screenshot-img lightbox-trigger"
      loading="lazy"
    >
    <figcaption>Worker Agent configuration — model selection and per-agent settings.</figcaption>
  </figure>
    <ul class="bullet-list">
  <li>Worker agents handle focused, task-level execution: writing code, drafting copy, researching</li>
  <li>They don't need the same strategic reasoning as the Lead Agent</li>
  <li>Configure different models per worker type, or use one cost-effective model for all</li>
</ul>
    <div class="callout">
    <div class="callout-label">Example</div>
    <p>
      A research workspace might pair a high-reasoning Lead Agent with cheaper worker models for data
      gathering. A coding workspace might use a code-specialized model for the developer worker.
    </p>
  </div>
  </div>
<div class="content-panel" data-section="05">
    <div class="panel-eyebrow">05 — CREATING A WORKSPACE</div>
    <h2 class="panel-title">Create a New Workspace</h2>
    <p class="panel-lede">
      Start from the Matrix home screen. Click "Create New Workspace" to begin the setup wizard.
    </p>
    <figure class="screenshot-figure">
    <img
      src="assets/images/create-new-workspace.jpg"
      alt="Matrix home screen with Create New Workspace button"
      class="screenshot-img lightbox-trigger"
      loading="lazy"
    >
    <figcaption>Matrix home screen — the 'Create New Workspace' button starts the setup wizard.</figcaption>
  </figure>
    <ul class="bullet-list">
  <li>A workspace is the container for your entire agent company — agents, goals, tools, files, and memory</li>
  <li>The creation wizard has five steps: type, domains, goal, generation, setup</li>
  <li>You can create multiple workspaces for different projects</li>
</ul>
    <div class="callout">
    <div class="callout-label">Fast path</div>
    <p>
      If you've created workspaces before, move through the wizard quickly. The only step that
      significantly impacts outcomes is the company goal description.
    </p>
  </div>
  </div>
<div class="content-panel" data-section="06">
    <div class="panel-eyebrow">06 — CREATING A WORKSPACE</div>
    <h2 class="panel-title">Choose Your Workspace Type</h2>
    <p class="panel-lede">Matrix offers three workspace types, each suited to different needs.</p>
    <figure class="screenshot-figure">
    <img
      src="assets/images/workspace-type-selector.jpg"
      alt="Workspace type selector showing Company, Personal, and Quick options"
      class="screenshot-img lightbox-trigger"
      loading="lazy"
    >
    <figcaption>Workspace type selector — Company, Personal, or Quick.</figcaption>
  </figure>
    <div class="type-cards">
      <div class="type-card">
        <div class="type-card-label">Company</div>
        <p>Multi-agent, departments, delegation. Best for complex goals.</p>
      </div>
      <div class="type-card">
        <div class="type-card-label">Personal</div>
        <p>Single-user, focused setup. Best for individual projects.</p>
      </div>
      <div class="type-card">
        <div class="type-card-label">Quick</div>
        <p>Minimal setup, rapid prototyping. Best for testing ideas.</p>
      </div>
    </div>
    <div class="callout">
    <div class="callout-label">Example</div>
    <p>
      A startup building an automated content pipeline should choose "Company." A solo developer
      automating their deployment should choose "Personal."
    </p>
  </div>
  </div>
<div class="content-panel" data-section="07">
    <div class="panel-eyebrow">07 — CREATING A WORKSPACE</div>
    <h2 class="panel-title">Choose Domains</h2>
    <p class="panel-lede">
      Select the knowledge domains your workspace should understand. This pre-configures agent
      capabilities and context.
    </p>
    <figure class="screenshot-figure">
    <img
      src="assets/images/domain-selection.jpg"
      alt="Domain selection grid with web development, marketing, research options"
      class="screenshot-img lightbox-trigger"
      loading="lazy"
    >
    <figcaption>Domain selection grid — choose the knowledge areas your workspace operates in.</figcaption>
  </figure>
    <ul class="bullet-list">
  <li>Domains tell Matrix what kind of work your agents will do</li>
  <li>Selecting "Web Development" pre-loads code execution, frameworks, and tools</li>
  <li>Selecting "Marketing" configures agents with copywriting, SEO, and analytics context</li>
  <li>Select multiple domains for cross-disciplinary workspaces</li>
</ul>
    <div class="callout">
    <div class="callout-label">Example</div>
    <p>
      For an AI-powered SaaS company, select both "Web Development" (build the product) and
      "Marketing" (growth). Agents will be pre-configured for both code deployment and customer
      acquisition.
    </p>
  </div>
  </div>
<div class="content-panel" data-section="08">
    <div class="panel-eyebrow">08 — CREATING A WORKSPACE</div>
    <h2 class="panel-title">Describe Your Company Goal</h2>
    <p class="panel-lede">
      This is the most important step. The detail and clarity of your goal description directly
      determines how well your agents perform.
    </p>
    <figure class="screenshot-figure">
    <img
      src="assets/images/company-goal.jpg"
      alt="Goal description textarea with detail guidance"
      class="screenshot-img lightbox-trigger"
      loading="lazy"
    >
    <figcaption>Goal description input — the detail here shapes your entire workspace.</figcaption>
  </figure>
    <ul class="bullet-list">
  <li>The company goal is the master prompt for your Lead Agent</li>
  <li>Include: what to build, workflow, decision-making, quality standards, constraints</li>
  <li>More specific = better agent performance</li>
</ul>
    <div class="callout">
    <div class="callout-label">For first-time users</div>
    <p>
      Write your goal as if explaining a project to a new hire. "Build a blog about AI tools. Research
      trending topics weekly, write SEO-optimized articles, and publish them automatically."
    </p>
  </div>
    <div class="callout">
    <div class="callout-label">For power users</div>
    <p>
      Structure with explicit delegation directives. "Objective: automated content pipeline. Lead
      Agent decomposes into: (1) Research Agent, (2) Writer Agent, (3) SEO Agent. Cadence: biweekly."
    </p>
  </div>
  </div>
<div class="content-panel" data-section="09">
    <div class="panel-eyebrow">09 — CREATING A WORKSPACE</div>
    <h2 class="panel-title">Wait for Generation</h2>
    <p class="panel-lede">
      Matrix generates your workspace — configuring agents, tools, and department structure based on
      your inputs.
    </p>
    <figure class="screenshot-figure">
    <img
      src="assets/images/workspace-generation.jpg"
      alt="Workspace generation loading screen with progress indicator"
      class="screenshot-img lightbox-trigger"
      loading="lazy"
    >
    <figcaption>Workspace generation in progress — agents and tools being configured.</figcaption>
  </figure>
    <ul class="bullet-list">
  <li>Generation typically takes a few minutes</li>
  <li>Matrix creates departments, assigns agents, configures tools</li>
  <li>Don't close the window — you'll land on your workspace dashboard when done</li>
</ul>
    <div class="callout">
    <div class="callout-label">What's happening</div>
    <p>
      Matrix is reading your goal, creating a department topology, assigning agent models, and
      initializing each department's memory and skills.
    </p>
  </div>
  </div>
<div class="content-panel" data-section="10">
    <div class="panel-eyebrow">10 — MANAGING YOUR WORKSPACE</div>
    <h2 class="panel-title">Set Up Tools & Departments</h2>
    <p class="panel-lede">
      Your workspace is generated. Now configure tools, wallets, and department structure before
      deploying.
    </p>
    <figure class="screenshot-figure">
    <img
      src="assets/images/workspace-dashboard.jpg"
      alt="Workspace dashboard showing tools, wallets, departments, and deploy controls"
      class="screenshot-img lightbox-trigger"
      loading="lazy"
    >
    <figcaption>Workspace dashboard — tools, wallets, departments, and deploy controls.</figcaption>
  </figure>
    <div class="sub-sections">
      <div class="sub-section">
        <div class="sub-label">Tools</div>
        <p>Connect code execution, web search, email, file storage, API access. Per-department access.</p>
      </div>
      <div class="sub-section">
        <div class="sub-label">Wallets</div>
        <p>Set up wallets for spending operations. Configure per-department limits.</p>
      </div>
      <div class="sub-section">
        <div class="sub-label">Departments</div>
        <p>Review auto-generated structure. Create, edit missions, restructure topology.</p>
      </div>
      <div class="sub-section">
        <div class="sub-label">Deploy</div>
        <p>When ready, deploy to activate all agents and start the execution loop.</p>
      </div>
    </div>
    <div class="callout">
    <div class="callout-label">Example</div>
    <p>
      After generation, the Research department might need web search but not code execution, while
      Development needs both. Adjust tool access per department before deploying.
    </p>
  </div>
  </div>
<div class="content-panel" data-section="11">
    <div class="panel-eyebrow">11 — MANAGING YOUR WORKSPACE</div>
    <h2 class="panel-title">Add Files</h2>
    <p class="panel-lede">Upload documents, images, code, and data files to give your agents the context they need.</p>
    <figure class="screenshot-figure">
    <img
      src="assets/images/file-upload.jpg"
      alt="File upload interface for adding reference materials"
      class="screenshot-img lightbox-trigger"
      loading="lazy"
    >
    <figcaption>File upload interface — add reference materials for your agents.</figcaption>
  </figure>
    <ul class="bullet-list">
  <li>Files give agents reference material: brand guidelines, existing code, templates, spreadsheets</li>
  <li>Upload at workspace level for shared access, or department level for domain-specific resources</li>
  <li>Supported: text documents, images, code files, spreadsheets, archives</li>
</ul>
    <div class="callout">
    <div class="callout-label">Example</div>
    <p>
      For a content marketing workspace, upload your brand style guide (PDF), existing blog posts
      (markdown), and SEO keyword research (CSV). The Writer Agent references the style guide; the SEO
      Agent uses the keyword research.
    </p>
  </div>
  </div>
  `,
};
