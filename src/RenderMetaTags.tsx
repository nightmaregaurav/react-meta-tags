import React from "react";

interface MetaTagsProps {
  title?: string;
  description?: string;
  image?: string;
  currentUrl?: string;
  keywords?: string;
}

const RenderMetaTags = (
  {
    title = "Portfolio CMS",
    description = "Website Created With Portfolio CMS Provided By Gaurav Nyaupane (NightmareGaurav).",
    image = "favicon.ico",
    currentUrl = window.location.href,
    keywords = "portfolio, personal website, cms, gaurav nyaupane, nightmaregaurav",
  }: MetaTagsProps
) => {
  keywords = keywords.split(",").map(keyword => keyword.trim()).join(", ") + `, ${title}`;

  return (
    <>
      {/* Primary Meta Tags */}
      <meta charSet="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <meta charSet="utf-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <meta name="title" content={title} />
      <meta name="description" content={description} />
      <meta name="author" content={title} />
      <meta name="keywords" content={keywords} />
      <meta name="robots" content="index, follow" />
      <meta name="theme-color" content="#ffffff" />

      {/* Canonical URL */}
      <link rel="canonical" href={currentUrl} />

      {/* Open Graph */}
      <meta property="og:type" content="website" />
      <meta property="og:url" content={currentUrl} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="og:site_name" content={title} />
      <meta property="og:locale" content="en_US" />
      <meta property="og:updated_time" content={new Date().toISOString()} />

      {/* Twitter */}
      <meta property="twitter:card" content="summary_large_image" />
      <meta property="twitter:url" content={currentUrl} />
      <meta property="twitter:title" content={title} />
      <meta property="twitter:description" content={description} />
      <meta property="twitter:image" content={image} />

      {/* JSON-LD Structured Data */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebPage",
          "name": title,
          "description": description,
          "image": image,
          "url": currentUrl,
          "author": {
            "@type": "Person",
            "name": title
          }
        })}
      </script>
    </>
  );
};

export default RenderMetaTags;
