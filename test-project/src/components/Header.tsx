import Link from 'next/link';
import Image from 'next/image';
import { urlFor } from '@/sanity/image';

interface Props {
  logo: any;
  title: string;
}

export default function Header({ logo, title }: Props) {
  return (
    <header className="bg-white p-4 shadow-md">
      <div className="max-w-4xl mx-auto flex justify-between items-center">
        <Link href="/" className="flex items-center space-x-3">
          {logo && (
            <Image
              src={urlFor(logo).width(40).height(40).url()}
              alt={`${title} logo`}
              className="rounded-full"
              width={40}
              height={40}
            />
          )}
          <span className="text-2xl font-bold hover:text-blue-600 transition-colors">
            {title}
          </span>
        </Link>
        {/* You could add navigation links here in the future */}
      </div>
    </header>
  );
}