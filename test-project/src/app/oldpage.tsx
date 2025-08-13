import { client } from '@/sanity/client';
import Link from 'next/link';

// This query fetches only the data needed for the article list
const query = `*[_type == "article"]{
  _id,
  title,
  "slug": slug.current
}`;

// The interface matches the data from our query
interface Article {
  _id: string;
  title: string;
  slug: string;
}

export const revalidate = 0;

export default async function HomePage() {
  const articles: Article[] = await client.fetch(query);

  return (
    <main className="p-8 max-w-2xl mx-auto">
      <h1 className="text-4xl font-bold mb-8 text-center">All Articles</h1>
      <ul className="space-y-4">
        {articles.map((article) => (
          <li key={article._id} className="text-2xl border-b pb-2">
            <Link href={`/article/${article.slug}`} className="hover:text-blue-600 transition-colors">
              {article.title}
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}