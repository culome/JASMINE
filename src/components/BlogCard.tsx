"use client";

import Image from "next/image";
import Link from "next/link";
import MotionWrapper from "./MotionWrapper";

interface Post {
  id: number;
  title: string;
  excerpt: string;
  date: string;
  author: string;
  slug: string;
  image: string;
  category: string;
}

interface BlogCardProps {
  post: Post;
}

export default function BlogCard({ post }: BlogCardProps) {
  return (
    <MotionWrapper
      whileHover={{ y: -5 }}
      transition={{ type: "spring", stiffness: 300 }}
    >
      <Link href={`/blog/${post.slug}`} className="block h-full">
        <article className="bg-white rounded-lg overflow-hidden shadow-md h-full flex flex-col">
          <div className="relative h-48">
            <Image
              src={post.image}
              alt={post.title}
              fill
              className="object-cover"
            />
            <div className="absolute top-4 left-4 bg-ic-purple text-white text-xs font-semibold px-3 py-1 rounded-full">
              {post.category}
            </div>
          </div>

          <div className="p-6 flex flex-col flex-grow">
            <div className="flex justify-between items-center text-sm text-gray-500 mb-3">
              <span>{post.date}</span>
              <span>By {post.author}</span>
            </div>

            <h3 className="text-xl font-bold mb-3 text-ic-purple">{post.title}</h3>
            <p className="text-gray-600 mb-4 flex-grow">{post.excerpt}</p>

            <div className="mt-auto">
              <span className="text-ic-pink font-semibold hover:underline">Read more →</span>
            </div>
          </div>
        </article>
      </Link>
    </MotionWrapper>
  );
}
