import type {MetadataRoute} from "next";
export const dynamic="force-static";
export default function sitemap():MetadataRoute.Sitemap{return process.env.NEXT_PUBLIC_SITE_URL?[{url:new URL("/",process.env.NEXT_PUBLIC_SITE_URL).href,changeFrequency:"monthly",priority:1}]:[]}
