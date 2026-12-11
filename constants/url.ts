export const DOMAIN_URL = "https://softechsol.com";
export const FAVICON_URL = `${DOMAIN_URL}/favicon.png`;
export const socialMediaLinks = {
  linkedin: "https://www.linkedin.com/in/softechsol",
  facebook: "https://www.facebook.com/people/Softechsol/61583512628054/",
  instagram: "https://www.instagram.com/softechsol_/#",
  phone: "+923139749670",
  email: "info@softechsol.com",
  address: "7-A Main Gulberg , 54660, Lahore, Pakistan",
  usPhoneNumber: "+1 (551) 201-4984",
  usAddress: "Big Walker Lookout Tower, Wytheville, VA",
};

// Uploaded files are served by this app's own /api/storage route. The old admin host
// (admin.softechsol.com) no longer responds, so images requested from it fail with 504.
export const STORAGE_URL = DOMAIN_URL;
export function resolveStorageUrl(url: string | null | undefined): string {
  if (!url) return "/placeholder.svg";
  const parsedUrl = /^https?:\/\//i.test(url) ? new URL(url) : null;
  if (parsedUrl && parsedUrl.hostname !== "admin.softechsol.com") return url;
  const localPath = parsedUrl?.pathname || url;
  const storagePath = localPath.startsWith("/storage/")
    ? `/api${localPath}`
    : localPath;
  return storagePath.startsWith("/") ? storagePath : `/${storagePath}`;
}
export const MAP_URL =
  "https://www.google.com/maps/place/SoftechSol/@31.5322118,74.3430832,17z/data=!3m1!4b1!4m6!3m5!1s0x391905ec2650cd03:0xe9c6537c9213997!8m2!3d31.5322118!4d74.3456581!16s%2Fg%2F11yv0spykc?entry=ttu&g_ep=EgoyMDI1MTIwOS4wIKXMDSoASAFQAw%3D%3D";
