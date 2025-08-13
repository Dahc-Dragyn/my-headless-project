import Link from 'next/link';
import Image from 'next/image';
import { urlFor } from '@/sanity/image';

export default function ArticleCard({ article }: { article: any }) {
  return (
    <Link
      href={`/article/${article.slug}`}
      className="block bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden"
    >
      <div className="relative w-full h-48">
        {article.mainImage ? (
          <Image
            src={urlFor(article.mainImage).width(400).height(300).url()}
            alt={`Cover image for ${article.title}`}
            fill
            className="object-cover"
          />
        ) : (
          <div className="w-full h-full bg-gray-200"></div> 
        )}
      </div>
      <div className="p-4">
        <h2 className="text-xl font-bold mb-2">{article.title}</h2>
        <p className="text-gray-600">By {article.author?.name || 'Anonymous'}</p>
      </div>
    </Link>
  );
}