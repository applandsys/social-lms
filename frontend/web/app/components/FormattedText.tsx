import React from 'react';
import Link from 'next/link';

export const FormattedText = ({ text }: { text: string }) => {
  if (!text) return null;

  const parts = text.split(/(#[a-zA-Z0-9_]+)/g);

  return (
    <>
      {parts.map((part, index) => {
        if (part.startsWith('#')) {
          const hashtag = part.slice(1);
          return (
            <Link key={index} href={`/hashtag/${hashtag}`} className="text-blue-600 hover:underline cursor-pointer">
              {part}
            </Link>
          );
        }
        return <span key={index}>{part}</span>;
      })}
    </>
  );
};
