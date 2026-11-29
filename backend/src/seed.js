const {
  Profile,
  Project,
  OpenSourceContribution,
  Skill,
  Experience,
  Education,
  SiteSetting,
  getNextId,
} = require('./db');

async function seedDatabase() {
  try {
    const hasRealProjects = await Project.countDocuments({ is_demo: 0 });
    if (hasRealProjects > 0) {
      return;
    }
  } catch {
    // Ignore
  }

  const checkProfile = await Profile.countDocuments();
  if (checkProfile === 0) {
    await Profile.create({
      id: 1,
      name: 'Harsh Koli',
      title: 'Developer & Open Source Contributor',
      tagline: 'Full-Stack Developer & Open Source Contributor',
      bio: 'Software Developer skilled in full-stack development, real-time systems, secure authentication, and machine learning.',
      location: 'India',
      email: 'harshkoli1255@gmail.com',
      github: 'https://github.com/harshkoli1255',
      twitter: 'https://x.com',
      linkedin: 'https://www.linkedin.com/in/koliharsh/',
      status: 'AI & ML Engineering Student · Open to internships & open-source collaboration',
      avatar_url: '',
      resume_url: '/Harsh_Koli_Resume.pdf',
      is_demo: 0,
    });
  }

  const checkSettings = await SiteSetting.countDocuments();
  if (checkSettings === 0) {
    const defaults = {
      theme: JSON.stringify({
        accentColor: '#3B82F6',
        backgroundTone: '#040814',
        cardRadius: '24px',
        glassBlur: '16px',
      }),
      hero: JSON.stringify({
        badge: 'System Active // V8',
        headingLine1: 'Harsh',
        headingLine2: 'Koli',
        ctaPrimary: 'Explore Projects',
        ctaSecondary: 'Download CV',
      }),
      seo: JSON.stringify({
        siteTitle: 'Harsh Koli — Full-Stack Developer & Open Source Contributor',
        metaDescription: 'Software Developer building real-time systems, full-stack web apps, and machine learning solutions.',
      }),
    };
    for (const [key, value] of Object.entries(defaults)) {
      await SiteSetting.updateOne({ key }, { $set: { key, value } }, { upsert: true });
    }
  }

  const checkEdu = await Education.countDocuments();
  if (checkEdu === 0) {
    const id = await getNextId('education');
    await Education.create({
      id,
      degree: 'Bachelor of Engineering in Artificial Intelligence and Machine Learning',
      institution: 'Rathinam Institute of Technology',
      period: '2025 – 2029',
      description: 'Est. CGPA: 7.01/10',
      order_index: 1,
      is_demo: 0,
    });
  }

  // Keep references to unused models silent if empty
  void Skill;
  void Experience;
  void OpenSourceContribution;
}

module.exports = seedDatabase;
