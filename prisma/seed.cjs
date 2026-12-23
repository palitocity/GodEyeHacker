const {PrismaClient} = require('@prisma/client');
const bcrypt = require('bcryptjs');

const db = new PrismaClient();

async function main() {
  const email = process.env.ADMIN_EMAIL || 'admin@godeyehacker.local';
  const password = process.env.ADMIN_PASSWORD || 'ChangeMeNow!2026';
  const admin = await db.adminUser.upsert({
    where: {email},
    update: {},
    create: {
      name: 'Security Administrator',
      email,
      passwordHash: await bcrypt.hash(password, 12),
      role: 'SUPER_ADMIN',
    },
  });

  const categoryNames = [
    'Account Security',
    'Social Media Security',
    'Financial Fraud',
    'Cryptocurrency Fraud',
    'Cybersecurity',
    'Online Scams',
  ];
  for (const name of categoryNames) {
    const slug = name.toLowerCase().replaceAll(' ', '-');
    await db.blogCategory.upsert({
      where: {slug},
      update: {},
      create: {
        name,
        slug,
        description: `Professional guidance and intelligence about ${name.toLowerCase()}.`,
      },
    });
  }

  const categories = await db.blogCategory.findMany();
  const titles = [
    'What to Do After an Account Compromise',
    'Building Stronger Account Security',
    'Recognizing Social Engineering',
    'Understanding Cryptocurrency Transaction Tracing',
    'Preserving Evidence After Online Fraud',
    'A Practical Guide to Multi-Factor Authentication',
  ];
  for (let index = 0; index < titles.length; index++) {
    const title = titles[index];
    const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    await db.blogPost.upsert({
      where: {slug},
      update: {},
      create: {
        title,
        slug,
        excerpt: 'A practical intelligence brief with clear steps to improve your response and digital security.',
        content: 'A fast, careful response can limit the impact of a digital security incident.\n\nStart by using the provider\'s official recovery channel. Preserve notices and screenshots, review active sessions, and secure the associated email account. Never share passwords or one-time codes with anyone.\n\nAfter access is restored, enable multi-factor authentication, revoke unknown sessions, and review recovery details. Document what happened and monitor linked services for suspicious activity.',
        status: 'PUBLISHED',
        publishedAt: new Date(Date.now() - index * 86400000),
        authorId: admin.id,
        categoryId: categories[index].id,
      },
    });
  }

  for (let index = 1; index <= 5; index++) {
    const reference = `GEH-2026-DEMO00${index}`;
    await db.contactRequest.upsert({
      where: {reference},
      update: {},
      create: {
        reference,
        fullName: `Demo Client ${index}`,
        email: `client${index}@example.test`,
        country: 'Example Country',
        serviceType: ['Email Account Recovery', 'Digital Fraud Investigation', 'Cybersecurity Consultation'][index % 3],
        subject: `Demonstration security request ${index}`,
        message: 'This is fictional seed data used to demonstrate the contact management workflow. No real person or incident is represented.',
        preferredContactMethod: 'Email',
        authorizationConfirmed: true,
        recoveryDisclaimerConfirmed: true,
        status: index === 1 ? 'NEW' : index === 2 ? 'IN_PROGRESS' : 'RESOLVED',
        priority: index === 1 ? 'HIGH' : 'NORMAL',
        activities: {create: {action: 'Request received', details: 'Development seed data'}},
      },
    });
  }
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => db.$disconnect());
