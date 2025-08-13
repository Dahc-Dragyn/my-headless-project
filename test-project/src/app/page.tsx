import { client } from '@/sanity/client';
import ArticleCard from '@/components/ArticleCard'; // We will create this next

// This query now fetches more data for our cards
const query = `*[_type == "article"]{
  _id,
  title,
  "slug": slug.current,
  mainImage,
  author->{ name }
}`;

export const revalidate = 0;

export default async function HomePage() {
  const articles = await client.fetch(query);

  return (
    <main className="p-4 md:p-8 max-w-4xl mx-auto">
      <h1 className="text-4xl font-bold mb-8 text-center">All Articles</h1>
      {/* This is our responsive grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {articles.map((article: any) => (
          <ArticleCard key={article._id} article={article} />
        ))}
      </div>
    </main>
  );
}