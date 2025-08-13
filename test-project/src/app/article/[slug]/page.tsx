import { client } from '@/sanity/client';
import { PortableText } from '@portabletext/react';
import { urlFor } from '@/sanity/image';
import Image from 'next/image';
import { notFound } from 'next/navigation';

// This is the new query to fetch a single article by its slug
const query = `*[_type == "article" && slug.current == $slug][0]{
  _id,
  title,
  content,
  author->{
    name,
    avatar
  }
}`;

// Define the shape of our data
interface Author {
  name: string;
  avatar: any;
}
interface Article {
  _id: string;
  title: string;
  content: any;
  author: Author;
}

// This function receives the slug from the URL as a prop
export default async function ArticlePage({ params }: { params: { slug: string } }) {
  // Fetch the data for the specific article
  const article: Article = await client.fetch(query, { slug: params.slug });

  // If no article is found, show a 404 page
  if (!article) {
    notFound();
  }

  return (
    <main className="p-8 max-w-2xl mx-auto">
      <article key={article._id}>
        <div className="flex items-center space-x-4 mb-8">
          <Image
            src={urlFor(article.author.avatar).width(50).height(50).url()}
            alt={`Avatar of ${article.author.name}`}
            className="rounded-full bg-gray-200"
            width={50}
            height={50}
          />
          <p className="text-lg font-semibold">{article.author.name}</p>
        </div>

        <h1 className="text-4xl font-bold text-center mb-8">{article.title}</h1>
        <div className="prose prose-lg max-w-none">
          <PortableText value={article.content} />
        </div>
      </article>
    </main>
  );
}