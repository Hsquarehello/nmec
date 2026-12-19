import { config } from "dotenv";
import { hashPassword } from "../src/lib/auth/password";
import { createPrismaClient } from "../src/lib/db/create-prisma-client";

config({ path: [".env.local", ".env"] });

function requiredEnvironmentValue(name: string) {
  const value = process.env[name]?.trim();

  if (!value) {
    throw new Error(`${name} must be set before seeding the administrator.`);
  }

  return value;
}

async function seedInitialAdmin() {
  const email = requiredEnvironmentValue("INITIAL_ADMIN_EMAIL").toLowerCase();
  const password = requiredEnvironmentValue("INITIAL_ADMIN_PASSWORD");
  const connectionString = requiredEnvironmentValue("DATABASE_URL");

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new Error("INITIAL_ADMIN_EMAIL must be a valid email address.");
  }

  if (password.length < 12 || Buffer.byteLength(password, "utf8") > 1024) {
    throw new Error(
      "INITIAL_ADMIN_PASSWORD must be at least 12 characters and no more than 1024 bytes.",
    );
  }

  const prisma = createPrismaClient(connectionString);

  try {
    const result = await prisma.adminUser.createMany({
      data: [
        {
          email,
          passwordHash: await hashPassword(password),
          role: "ADMIN",
        },
      ],
      skipDuplicates: true,
    });

    if (result.count === 0) {
      console.info("Initial administrator already exists; no changes made.");
    } else {
      console.info("Initial administrator created.");
    }

    await seedDemoActivities(prisma);
    await seedDemoGallery(prisma);
  } finally {
    await prisma.$disconnect();
  }
}

async function seedDemoActivities(
  prisma: ReturnType<typeof createPrismaClient>,
) {
  const adminEmail = process.env.INITIAL_ADMIN_EMAIL?.trim().toLowerCase();
  if (!adminEmail) {
    throw new Error("INITIAL_ADMIN_EMAIL is required to seed demo activities.");
  }

  const admin = await prisma.adminUser.findUnique({
    where: { email: adminEmail },
  });
  if (!admin) {
    throw new Error("The initial administrator must exist before seeding demo activities.");
  }

  const category = await prisma.activityCategory.upsert({
    where: { slug: "school-activities" },
    update: {
      nameMy: "ကျောင်းလှုပ်ရှားမှုများ",
      nameEn: "School Activities",
      isActive: true,
    },
    create: {
      nameMy: "ကျောင်းလှုပ်ရှားမှုများ",
      nameEn: "School Activities",
      slug: "school-activities",
      isActive: true,
    },
  });

  const activities = [
    {
      slug: "community-service-day",
      titleMy: "လူမှုဝန်ထမ်းနေ့",
      titleEn: "Community Service Day",
      descriptionMy: "ကျောင်းသား၊ ဆရာနှင့် ကျောင်းအသိုင်းအဝိုင်းက အဖွဲ့လိုက် ပူးပေါင်းလုပ်ဆောင်သော အဓိပ္ပါယ်ရှိသည့် လူမှုဝန်ထမ်းလှုပ်ရှားမှု။",
      descriptionEn: "Students, teachers and the school community work together in a meaningful community service activity.",
      summaryMy: "ကျောင်းအသိုင်းအဝိုင်းနှင့် ပူးပေါင်းပါဝင်သည့် ဝန်ထမ်းလှုပ်ရှားမှု",
      summaryEn: "A community activity for students and teachers",
      participants: "Students and teachers",
      eventDate: new Date("2026-12-12T00:00:00.000Z"),
      publicId: "demo-community-service-day",
      imageUrl: "/images/hero.png",
    },
    {
      slug: "monastic-youth-gathering",
      titleMy: "ဗုဒ္ဒဘာသာလူငယ်များ အစည်းအဝေး",
      titleEn: "Monastic Youth Gathering",
      descriptionMy: "သင်ယူမှု၊ သတိပြုမှုနှင့် ခင်မင်ရင်းနှီးမှုအပေါင်းအခြေခံသည့် ကျောင်းသားများအတွက် အစုလိုက်အစည်းအဝေးလှုပ်ရှားမှု။",
      descriptionEn: "A school gathering focused on learning, mindfulness, friendship and shared values.",
      summaryMy: "သင်ယူမှုနှင့် ခင်မင်ရင်းနှီးမှုအလေးထားသည့် အစည်းအဝေး",
      summaryEn: "A gathering focused on learning and friendship",
      participants: "Students and youth community",
      eventDate: new Date("2026-12-08T00:00:00.000Z"),
      publicId: "demo-monastic-youth-gathering",
      imageUrl: "/images/home-about.png",
    },
    {
      slug: "buddhist-cultural-day",
      titleMy: "ဗုဒ္ဓဘာသာယဉ်ကျေးမှုနေ့",
      titleEn: "Buddhist Cultural Day",
      descriptionMy: "ရိုးရာဓလေ့၊ ဂီတ၊ အနုပညာနှင့် ကျောင်း၏မျှဝေထားသော တန်ဖိုးများကို ချီးမြှောက်သည့် ယဉ်ကျေးမှုလှုပ်ရှားမှု။",
      descriptionEn: "Celebrating traditions, music, art and the shared values that shape school life.",
      summaryMy: "ရိုးရာနှင့် အနုပညာများကို ကျင်းပသည့် လှုပ်ရှားမှု",
      summaryEn: "A celebration of tradition, music and art",
      participants: "Whole school community",
      eventDate: new Date("2026-12-02T00:00:00.000Z"),
      publicId: "demo-buddhist-cultural-day",
      imageUrl: "/images/hero.png",
    },
  ];

  await prisma.$transaction(async (tx) => {
    for (const activity of activities) {
      const savedActivity = await tx.activity.upsert({
        where: { slug: activity.slug },
        update: {
          titleMy: activity.titleMy,
          titleEn: activity.titleEn,
          descriptionMy: activity.descriptionMy,
          descriptionEn: activity.descriptionEn,
          summaryMy: activity.summaryMy,
          summaryEn: activity.summaryEn,
          participants: activity.participants,
          eventDate: activity.eventDate,
          status: "PUBLISHED",
          isFeatured: true,
          categoryId: category.id,
          createdById: admin.id,
          publishedAt: activity.eventDate,
        },
        create: {
          titleMy: activity.titleMy,
          titleEn: activity.titleEn,
          slug: activity.slug,
          descriptionMy: activity.descriptionMy,
          descriptionEn: activity.descriptionEn,
          summaryMy: activity.summaryMy,
          summaryEn: activity.summaryEn,
          participants: activity.participants,
          eventDate: activity.eventDate,
          status: "PUBLISHED",
          isFeatured: true,
          categoryId: category.id,
          createdById: admin.id,
          publishedAt: activity.eventDate,
        },
      });

      const coverImage = await tx.activityImage.upsert({
        where: { publicId: activity.publicId },
        update: {
          secureUrl: activity.imageUrl,
          altTextMy: activity.titleMy,
          altTextEn: activity.titleEn,
          width: 1200,
          height: 800,
          sortOrder: 0,
        },
        create: {
          activityId: savedActivity.id,
          publicId: activity.publicId,
          secureUrl: activity.imageUrl,
          altTextMy: activity.titleMy,
          altTextEn: activity.titleEn,
          width: 1200,
          height: 800,
          sortOrder: 0,
        },
      });

      await tx.activity.update({
        where: { id: savedActivity.id },
        data: { coverImageId: coverImage.id },
      });
    }
  }, { timeout: 30_000 });

  console.info("Demo activities are ready.");
}

async function seedDemoGallery(prisma: ReturnType<typeof createPrismaClient>) {
  const adminEmail = process.env.INITIAL_ADMIN_EMAIL?.trim().toLowerCase();
  if (!adminEmail) {
    throw new Error("INITIAL_ADMIN_EMAIL is required to seed demo gallery albums.");
  }

  const admin = await prisma.adminUser.findUnique({
    where: { email: adminEmail },
    select: { id: true },
  });
  if (!admin) {
    throw new Error("The initial administrator must exist before seeding demo gallery albums.");
  }

  const category = await prisma.activityCategory.findUnique({
    where: { slug: "school-activities" },
    select: { id: true },
  });
  if (!category) {
    throw new Error("The demo activity category must exist before seeding demo gallery albums.");
  }

  const albums = [
    {
      slug: "demo-community-moments",
      titleMy: "အသိုင်းအဝိုင်း၏ အမှတ်တရများ (နမူနာ)",
      titleEn: "Community Moments (Demo)",
      descriptionMy: "ဤအယ်လ်ဘမ်သည် စာမျက်နှာဒီဇိုင်းကို ကြည့်ရှုရန်အတွက် နမူနာအဖြစ် ထည့်သွင်းထားပါသည်။ ထုတ်ဝေမည့်အခါ အတည်ပြုထားသော ကျောင်းဓာတ်ပုံများနှင့် အစားထိုးပါ။",
      descriptionEn: "This sample album is for previewing the gallery layout. Replace it with approved school photos before publishing the site.",
      publishedAt: new Date("2026-12-10T00:00:00.000Z"),
      images: [
        {
          publicId: "demo-gallery-community-hero",
          secureUrl: "/images/hero.png",
          altTextMy: "ကျောင်းနှင့် ကျောင်းအသိုင်းအဝိုင်း",
          altTextEn: "School and community",
          captionMy: "ကျောင်းနှင့် ကျောင်းအသိုင်းအဝိုင်း အမှတ်တရနမူနာ",
          captionEn: "Sample memory of the school and its community",
        },
        {
          publicId: "demo-gallery-community-campus",
          secureUrl: "/images/home-about.png",
          altTextMy: "ကျောင်းအဆောက်အအုံ",
          altTextEn: "School building",
          captionMy: "ကျောင်းအဆောက်အအုံ ဓာတ်ပုံနမူနာ",
          captionEn: "Sample photo of a school building",
        },
      ],
    },
    {
      slug: "demo-school-spaces",
      titleMy: "ကျောင်းပတ်ဝန်းကျင် (နမူနာ)",
      titleEn: "School Spaces (Demo)",
      descriptionMy: "ဤအယ်လ်ဘမ်သည် ဓာတ်ပုံပြခန်း စာမျက်နှာအတွက် နမူနာအကြောင်းအရာဖြစ်ပါသည်။ အတည်ပြုပြီးသော ကျောင်းအချက်အလက်များ ရရှိပါက အစားထိုးပါ။",
      descriptionEn: "This is sample content for the gallery page. Replace it with confirmed school information and approved photos.",
      publishedAt: new Date("2026-12-05T00:00:00.000Z"),
      images: [
        {
          publicId: "demo-gallery-spaces-campus",
          secureUrl: "/images/home-about.png",
          altTextMy: "ကျောင်းဝင်းနှင့် အဆောက်အအုံ",
          altTextEn: "School grounds and building",
          captionMy: "ကျောင်းဝင်းဓာတ်ပုံနမူနာ",
          captionEn: "Sample view of school grounds",
        },
        {
          publicId: "demo-gallery-spaces-community",
          secureUrl: "/images/hero.png",
          altTextMy: "ကျောင်းနှင့် ကျောင်းအသိုင်းအဝိုင်း",
          altTextEn: "School and community",
          captionMy: "ကျောင်းအသိုင်းအဝိုင်းဓာတ်ပုံနမူနာ",
          captionEn: "Sample photo of the school community",
        },
      ],
    },
  ];

  await prisma.$transaction(async (tx) => {
    for (const albumData of albums) {
      const { images, ...albumFields } = albumData;
      const album = await tx.galleryAlbum.upsert({
        where: { slug: albumFields.slug },
        update: {
          ...albumFields,
          status: "PUBLISHED",
          categoryId: category.id,
          createdById: admin.id,
        },
        create: {
          ...albumFields,
          status: "PUBLISHED",
          categoryId: category.id,
          createdById: admin.id,
        },
      });

      let coverImageId: string | undefined;
      for (const [index, image] of images.entries()) {
        const savedImage = await tx.galleryImage.upsert({
          where: { publicId: image.publicId },
          update: {
            albumId: album.id,
            secureUrl: image.secureUrl,
            altTextMy: image.altTextMy,
            altTextEn: image.altTextEn,
            captionMy: image.captionMy,
            captionEn: image.captionEn,
            width: 1200,
            height: 800,
            format: "png",
            sortOrder: index,
          },
          create: {
            albumId: album.id,
            publicId: image.publicId,
            secureUrl: image.secureUrl,
            altTextMy: image.altTextMy,
            altTextEn: image.altTextEn,
            captionMy: image.captionMy,
            captionEn: image.captionEn,
            width: 1200,
            height: 800,
            format: "png",
            sortOrder: index,
          },
        });

        if (index === 0) coverImageId = savedImage.id;
      }

      if (!coverImageId) {
        throw new Error(`Demo gallery album ${albumFields.slug} needs a cover image.`);
      }

      await tx.galleryAlbum.update({
        where: { id: album.id },
        data: { coverImageId },
      });
    }
  }, { timeout: 30_000 });

  console.info("Demo gallery albums are ready.");
}

seedInitialAdmin().catch((error: unknown) => {
  const errorType = error instanceof Error ? error.name : "Unknown error";
  const errorMessage = error instanceof Error ? error.message : "";
  console.error("Initial administrator seeding failed.", errorType, errorMessage);
  process.exitCode = 1;
});
