
import React from 'react';

interface PostCardProps {
  text: string;
}

const PostCard: React.FC<PostCardProps> = ({ text }) => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md border border-slate-200 w-full">
      <p className="text-slate-500 text-sm font-semibold mb-2">Publicação a analisar:</p>
      <p className="text-slate-800 text-lg italic">"{text}"</p>
    </div>
  );
};

export default PostCard;
