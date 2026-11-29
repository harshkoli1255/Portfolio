const db = require('./db');

function seedDatabase() {
  // Guard: If the database already has real (non-demo) projects or content, do not add demo data
  try {
    const hasRealProjects = db.prepare('SELECT COUNT(*) as count FROM projects WHERE is_demo = 0').get();
    if (hasRealProjects && hasRealProjects.count > 0) {
      return;
    }
  } catch {
    // Table may not have is_demo column in legacy schemas
  }

  // Check if profile exists
  const checkProfile = db.prepare('SELECT COUNT(*) as count FROM profile').get();
  if (checkProfile.count === 0) {
    db.prepare(`
      INSERT INTO profile (id, name, title, tagline, bio, location, email, github, twitter, linkedin, status, avatar_url, resume_url, is_demo)
      VALUES (
        1,
        'Developer & Systems Architect',
        'Senior Full-Stack & Creative Systems Engineer',
        'Architecting high-performance digital systems, modern web experiences, and distributed engines.',
        'Welcome to my portfolio. You can configure this biography, personal identity, and all portfolio sections directly from the private admin dashboard.',
        'Global Remote',
        'harshkoli1255@gmail.com',
        'https://github.com',
        'https://x.com',
        'https://www.linkedin.com/in/koliharsh/',
        'AVAILABLE FOR ARCHITECTURE & ENGINEERING ROLES',
        'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80',
        '',
        1
      )
    `).run();
  }

  // Check if projects exist
  const checkProjects = db.prepare('SELECT COUNT(*) as count FROM projects').get();
  if (checkProjects.count === 0) {
    const sampleProjects = [
      {
        title: '[Sample] Distributed Agent Orchestrator',
        slug: 'distributed-agent-orchestrator',
        description: 'Demonstration Project: Multi-agent coordination engine featuring state synchronization and graph visualization.',
        content: `### Demonstration Project
This is sample demonstration content. You can edit this record, import real repositories from your GitHub account, or clear all sample data from the Admin Dashboard.

- **Primary Technologies**: React 19, TypeScript, Tailwind CSS, daisyUI 5, SQLite
- **Architecture**: Microservices event bus with real-time WebSocket state distribution.`,
        tags: JSON.stringify(['AI Agents', 'Distributed Systems', 'React', 'Tailwind CSS']),
        category: 'AI & Systems',
        cover_image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80',
        github_url: 'https://github.com',
        live_url: '',
        github_id: 999901,
        featured: 1,
        published: 1,
        order_index: 1,
        is_demo: 1,
        metrics: JSON.stringify({ stars: 120, status: 'Sample Demo', performance: '120 FPS' })
      },
      {
        title: '[Sample] High-Performance WebGL Shader Suite',
        slug: 'webgl-shader-suite',
        description: 'Demonstration Project: GPU-accelerated procedural shader design suite and visual node editor for generative art.',
        content: `### Demonstration Project
Interactive graphics playground demonstrating real-time GPU compute and procedural rendering.

- **Key Highlights**: Fast WebGL/WebGPU shaders, GLSL node pipeline, customizable visual parameters.`,
        tags: JSON.stringify(['WebGPU', 'Creative Tech', 'TypeScript', 'GLSL']),
        category: 'Creative Tech',
        cover_image: 'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&w=1200&q=80',
        github_url: 'https://github.com',
        live_url: '',
        github_id: 999902,
        featured: 1,
        published: 1,
        order_index: 2,
        is_demo: 1,
        metrics: JSON.stringify({ stars: 340, status: 'Sample Demo', performance: '60 FPS' })
      },
      {
        title: '[Sample] Embedded Columnar Telemetry Engine',
        slug: 'embedded-columnar-telemetry',
        description: 'Demonstration Project: Ultra-lightweight embedded time-series storage engine for micro-edge telemetry.',
        content: `### Demonstration Project
High-throughput storage engine tailored for streaming sensor metrics and system telemetry.`,
        tags: JSON.stringify(['Systems', 'Database', 'Rust', 'Edge Computing']),
        category: 'Backend & Systems',
        cover_image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80',
        github_url: 'https://github.com',
        live_url: '',
        github_id: 999903,
        featured: 1,
        published: 1,
        order_index: 3,
        is_demo: 1,
        metrics: JSON.stringify({ stars: 210, status: 'Sample Demo', performance: '1.4M ops/s' })
      },
      {
        title: '[Sample] Real-time Settlement Gateway',
        slug: 'settlement-gateway',
        description: 'Demonstration Project: Cryptographically verified transaction engine handling high-throughput instant clearing.',
        content: `Sample fintech ledger implementation with deterministic state machine verification.`,
        tags: JSON.stringify(['FinTech', 'Cryptography', 'Go', 'PostgreSQL']),
        category: 'FinTech',
        cover_image: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=1200&q=80',
        github_url: 'https://github.com',
        live_url: '',
        github_id: 999904,
        featured: 0,
        published: 1,
        order_index: 4,
        is_demo: 1,
        metrics: JSON.stringify({ stars: 95, status: 'Sample Demo', performance: '50ms Latency' })
      },
      {
        title: '[Sample] Cloud Infrastructure Synthesizer',
        slug: 'cloud-infrastructure-synthesizer',
        description: 'Demonstration Project: Declarative infrastructure compiler converting high-level schemas into multi-cloud deployments.',
        content: `Demonstration DevOps project.`,
        tags: JSON.stringify(['DevOps', 'TypeScript', 'Docker', 'AWS']),
        category: 'Backend & Systems',
        cover_image: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=1200&q=80',
        github_url: 'https://github.com',
        live_url: '',
        github_id: 999905,
        featured: 0,
        published: 0, // Unpublished draft
        order_index: 5,
        is_demo: 1,
        metrics: JSON.stringify({ stars: 40, status: 'Draft', performance: 'Instant' })
      }
    ];

    const insertStmt = db.prepare(`
      INSERT INTO projects (title, slug, description, content, tags, category, cover_image, github_url, live_url, github_id, featured, published, order_index, is_demo, metrics)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    for (const p of sampleProjects) {
      insertStmt.run(
        p.title, p.slug, p.description, p.content, p.tags, p.category,
        p.cover_image, p.github_url, p.live_url, p.github_id,
        p.featured, p.published, p.order_index, p.is_demo, p.metrics
      );
    }
  }

  // Seed sample open-source contributions with is_demo = 1
  const checkPRs = db.prepare('SELECT COUNT(*) as count FROM open_source_contributions').get();
  if (checkPRs.count === 0) {
    const samplePRs = [
      {
        github_pr_id: 888801,
        title: '[Sample] Optimize memory allocation in streaming pipeline',
        org: 'facebook',
        repo: 'react',
        pr_number: 28410,
        pr_url: 'https://github.com',
        language: 'TypeScript',
        description: 'Sample Contribution: Reduced buffer allocations by 18% during high-frequency component re-renders.',
        date: '2024-08-14',
        status: 'merged',
        featured: 1,
        published: 1,
        order_index: 1,
        is_demo: 1
      },
      {
        github_pr_id: 888802,
        title: '[Sample] Add WebAssembly SIMD hardware acceleration',
        org: 'nodejs',
        repo: 'node',
        pr_number: 49201,
        pr_url: 'https://github.com',
        language: 'C++',
        description: 'Sample Contribution: Implemented SIMD vectorization pass for cryptographic hashing intrinsics.',
        date: '2024-05-22',
        status: 'merged',
        featured: 1,
        published: 1,
        order_index: 2,
        is_demo: 1
      },
      {
        github_pr_id: 888803,
        title: '[Sample] Support responsive container queries in component layout',
        org: 'saadeghi',
        repo: 'daisyui',
        pr_number: 3105,
        pr_url: 'https://github.com',
        language: 'CSS',
        description: 'Sample Contribution: Added container query support for dynamic layout adapters in modern design systems.',
        date: '2024-02-10',
        status: 'merged',
        featured: 0,
        published: 1,
        order_index: 3,
        is_demo: 1
      }
    ];

    const insertPR = db.prepare(`
      INSERT INTO open_source_contributions (
        github_pr_id, title, org, repo, pr_number, pr_url, language, description,
        date, status, featured, published, order_index, is_demo
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    for (const pr of samplePRs) {
      insertPR.run(
        pr.github_pr_id, pr.title, pr.org, pr.repo, pr.pr_number, pr.pr_url,
        pr.language, pr.description, pr.date, pr.status, pr.featured,
        pr.published, pr.order_index, pr.is_demo
      );
    }
  }

  // Seed sample skills with is_demo = 1
  const checkSkills = db.prepare('SELECT COUNT(*) as count FROM skills').get();
  if (checkSkills.count === 0) {
    const sampleSkills = [
      { category: 'Frontend & Creative', name: 'React 19 & Next.js', level: 96, order_index: 1, is_demo: 1 },
      { category: 'Frontend & Creative', name: 'Tailwind CSS v4 & daisyUI 5', level: 95, order_index: 2, is_demo: 1 },
      { category: 'Frontend & Creative', name: 'TypeScript & Modern JS', level: 94, order_index: 3, is_demo: 1 },
      { category: 'Backend & Systems', name: 'Node.js & Express', level: 92, order_index: 4, is_demo: 1 },
      { category: 'Backend & Systems', name: 'SQLite & PostgreSQL', level: 90, order_index: 5, is_demo: 1 },
      { category: 'Backend & Systems', name: 'Go & Rust Systems', level: 82, order_index: 6, is_demo: 1 },
      { category: 'Cloud & Architecture', name: 'Docker, CI/CD & Cloud Edge', level: 88, order_index: 7, is_demo: 1 }
    ];

    const insertSkill = db.prepare('INSERT INTO skills (category, name, level, order_index, is_demo) VALUES (?, ?, ?, ?, ?)');
    for (const s of sampleSkills) {
      insertSkill.run(s.category, s.name, s.level, s.order_index, s.is_demo);
    }
  }

  // Seed sample experiences with is_demo = 1
  const checkExp = db.prepare('SELECT COUNT(*) as count FROM experiences').get();
  if (checkExp.count === 0) {
    const sampleExp = [
      {
        role: '[Sample] Staff Systems Architect',
        company: 'Cloud Scale Dynamics',
        period: '2023 - Present',
        description: 'Sample Experience: Architecting distributed micro-edge infrastructures and high-concurrency event routing.',
        order_index: 1,
        is_demo: 1
      },
      {
        role: '[Sample] Senior Full-Stack Engineer',
        company: 'Hyperion Labs',
        period: '2021 - 2023',
        description: 'Sample Experience: Built reactive design systems and high-throughput web visualization platforms.',
        order_index: 2,
        is_demo: 1
      }
    ];

    const insertExp = db.prepare('INSERT INTO experiences (role, company, period, description, order_index, is_demo) VALUES (?, ?, ?, ?, ?)');
    for (const e of sampleExp) {
      insertExp.run(e.role, e.company, e.period, e.description, e.order_index, e.is_demo);
    }
  }

  // Seed sample education with is_demo = 1
  const checkEdu = db.prepare('SELECT COUNT(*) as count FROM education').get();
  if (checkEdu.count === 0) {
    db.prepare(`
      INSERT INTO education (degree, institution, period, description, order_index, is_demo)
      VALUES (
        '[Sample] B.S. in Computer Science & Engineering',
        'Institute of Technology',
        '2017 - 2021',
        'Focus in Distributed Systems, Computer Graphics, and Algorithms.',
        1,
        1
      )
    `).run();
  }

  // Seed sample achievements with is_demo = 1
  const checkAch = db.prepare('SELECT COUNT(*) as count FROM achievements').get();
  if (checkAch.count === 0) {
    db.prepare(`
      INSERT INTO achievements (title, organization, date, description, proof_url, order_index, is_demo)
      VALUES (
        '[Sample] Outstanding Open Source Contributor Award',
        'Global Open Source Foundation',
        '2024',
        'Recognized for high-impact performance contributions to developer toolchains.',
        'https://github.com',
        1,
        1
      )
    `).run();
  }

  // Seed sample hackathons with is_demo = 1
  const checkHack = db.prepare('SELECT COUNT(*) as count FROM hackathons').get();
  if (checkHack.count === 0) {
    db.prepare(`
      INSERT INTO hackathons (project_name, hackathon, award, date, link, description, order_index, is_demo)
      VALUES (
        '[Sample] NeuroMesh Visualizer',
        'International AI Hackathon',
        'First Place - Systems Track',
        '2024',
        'https://github.com',
        'Real-time neural network weight visualization running on WebGPU.',
        1,
        1
      )
    `).run();
  }

  // Seed sample certifications with is_demo = 1
  const checkCert = db.prepare('SELECT COUNT(*) as count FROM certifications').get();
  if (checkCert.count === 0) {
    db.prepare(`
      INSERT INTO certifications (name, issuer, issue_date, credential_id, credential_url, order_index, is_demo)
      VALUES (
        '[Sample] Certified Kubernetes Application Developer (CKAD)',
        'Cloud Native Computing Foundation',
        '2023',
        'CKAD-98241',
        'https://cncf.io',
        1,
        1
      )
    `).run();
  }

  // Seed sample initial site_settings
  const checkSettings = db.prepare('SELECT COUNT(*) as count FROM site_settings').get();
  if (checkSettings.count === 0) {
    const defaultSettings = [
      ['github_username', 'saadeghi'],
      ['portfolio_title', 'Developer Portfolio // Abyss Nexus'],
      ['accent_color', 'cyan'],
      ['show_terminal', 'true'],
      ['show_open_source', 'true'],
      ['show_experience', 'true'],
      ['show_education', 'true'],
      ['show_achievements', 'true']
    ];

    const insertSetting = db.prepare('INSERT INTO site_settings (key, value) VALUES (?, ?)');
    for (const [k, v] of defaultSettings) {
      insertSetting.run(k, v);
    }
  }
}

module.exports = seedDatabase;
