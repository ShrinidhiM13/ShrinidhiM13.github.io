import { Column, Heading, Meta, Schema } from "@once-ui-system/core";
import { notFound } from "next/navigation";
import { isRouteEnabled } from "@/utils/routes";
import { Posts } from "@/components/blog/Posts";
import { type TagCount, TagFilter, type TagFilterPost } from "@/components/blog/TagFilter";
import { getSortedPosts } from "@/utils/utils";
import { baseURL, blog, features, person } from "@/resources";
import { canonicalAlternates } from "@/utils/seo";

export async function generateMetadata() {
  const metadata = Meta.generate({
    title: blog.title,
    description: blog.description,
    baseURL: baseURL,
    image: "/images/og/home.jpg",
    path: blog.path,
    alternates: canonicalAlternates(blog.path),
  });
  return { ...metadata, alternates: { canonical: metadata.openGraph.url } };
}

function getTagFilterData() {
  const posts: TagFilterPost[] = getSortedPosts(["src", "app", "blog", "posts"]).map((post) => ({
    slug: post.slug,
    metadata: {
      title: post.metadata.title,
      publishedAt: post.metadata.publishedAt,
      image: post.metadata.image,
      tag: post.metadata.tag,
    },
  }));
  const counts = new Map<string, number>();
  for (const post of posts) {
    const tag = post.metadata.tag;
    if (tag) counts.set(tag, (counts.get(tag) ?? 0) + 1);
  }
  const tags: TagCount[] = [...counts]
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
  return { posts, tags };
}

export default function Blog() {
  if (!isRouteEnabled("/blog")) notFound();
  const filter = (features.tagFilter ?? true) ? getTagFilterData() : null;
  const listing = (
    <Column fillWidth flex={1} gap="16">
      <Posts range={[1]} columns="1" />
    </Column>
  );

  return (
    <Column maxWidth="m" paddingTop="24" gap="m">
      <Schema
        as="blogPosting"
        baseURL={baseURL}
        title={blog.title}
        description={blog.description}
        path={blog.path}
        image="/images/og/home.jpg"
        author={{
          name: person.name,
          url: `${baseURL}/blog`,
          image: `${baseURL}${person.avatar}`,
        }}
      />
      <Heading textVariant="heading-strong-xl">{blog.label}</Heading>
      {filter && filter.tags.length > 1 ? (
        <TagFilter tags={filter.tags} posts={filter.posts}>
          {listing}
        </TagFilter>
      ) : (
        listing
      )}
    </Column>
  );
}
