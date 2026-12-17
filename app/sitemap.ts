import { MetadataRoute } from "next";
import { DOMAIN_URL } from "@/constants/url";
import { getAllServiceCategories } from "@/constants/services";
import {
  fetchBlogs,
  fetchCategories,
  fetchAllJobSlugs,
} from "@/lib/apis";
import logger from "@/lib/logger";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = DOMAIN_URL;

  // Static pages
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/services`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/products/fbr-digital-invoicing`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/projects`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blogs`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/careers`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/learn-with-us`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/privacy-policy`,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${baseUrl}/terms-of-service`,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];

  // Static service category pages from constant data
  const serviceCategories = getAllServiceCategories();
  const serviceCategoryPages: MetadataRoute.Sitemap = serviceCategories.map(
    (category) => ({
      url: `${baseUrl}/services/${category.slug}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.9,
    })
  );

  // Dynamic blog pages
  let blogPages: MetadataRoute.Sitemap = [];
  let blogCategoryPages: MetadataRoute.Sitemap = [];

  try {
    const [blogs, categories] = await Promise.all([
      fetchBlogs(),
      fetchCategories(),
    ]);

    // Blog category pages
    if (Array.isArray(categories)) {
      blogCategoryPages = categories.map((category: any) => ({
        url: `${baseUrl}/blogs/${category.slug}`,
        lastModified: category.updated_at
          ? new Date(category.updated_at)
          : new Date(),
        changeFrequency: "weekly" as const,
        priority: 0.8,
      }));
    }

    // Individual blog post pages
    if (Array.isArray(blogs)) {
      blogPages = blogs.map((blog: any) => {
        const primaryCategory =
          blog.categories?.[0]?.category?.slug || "uncategorized";
        return {
          url: `${baseUrl}/blogs/${primaryCategory}/${blog.slug}`,
          lastModified:
            blog.updated_at || blog.publish_date
              ? new Date(blog.updated_at || blog.publish_date)
              : new Date(),
          changeFrequency: "monthly" as const,
          priority: 0.7,
        };
      });
    }
  } catch (error) {
    logger.error("Error fetching blogs for sitemap:", error);
  }

  // Dynamic career job pages
  let careerPages: MetadataRoute.Sitemap = [];
  try {
    const jobs = await fetchAllJobSlugs();
    if (Array.isArray(jobs)) {
      careerPages = jobs.map((job) => ({
        url: `${baseUrl}/careers/${job.slug}`,
        lastModified: new Date(),
        changeFrequency: "weekly" as const,
        priority: 0.8,
      }));
    }
  } catch (error) {
    logger.error("Error fetching careers for sitemap:", error);
  }

  return [
    ...staticPages,
    ...serviceCategoryPages,
    ...blogCategoryPages,
    ...blogPages,
    ...careerPages,
  ];
}
