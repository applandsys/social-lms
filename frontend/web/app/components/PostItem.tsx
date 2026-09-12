import { API_URL } from '../../lib/config';
import React, { useState } from 'react';
import Link from 'next/link';
import { MoreHorizontal, Heart, MessageSquare, Share2, Send, Bookmark } from 'lucide-react';
import { getImageUrl, getYoutubeEmbedUrl } from '../../lib/utils';
import { FormattedText } from './FormattedText';

export default function PostItem({ post: initialPost, session }: { post: any, session: any }) {
  const [post, setPost] = useState(initialPost);
  const [showComments, setShowComments] = useState(false);
  const [comments, setComments] = useState<any[]>([]);
  const [newComment, setNewComment] = useState('');
  const [isLoadingComments, setIsLoadingComments] = useState(false);
  const [isLiking, setIsLiking] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const imagesToRender = post.images && post.images.length > 0 
    ? post.images 
    : (post.image ? [post.image] : []);

  const handleLike = async () => {
    if (!session || isLiking) return;
    setIsLiking(true);
    try {
      const res = await fetch(`${API_URL}/posts/${post.id}/like`, {
        method: 'POST',
        credentials: 'include'
      });
      if (res.ok) {
        const { liked } = await res.json();
        setPost((prev: any) => ({
          ...prev,
          likes: liked ? prev.likes + 1 : prev.likes - 1,
          isLiked: liked
        }));
      }
    } catch (error) {
      console.error("Failed to like post:", error);
    } finally {
      setIsLiking(false);
    }
  };

  const handleSave = async () => {
    if (!session || isSaving) return;
    setIsSaving(true);
    try {
      const res = await fetch(`${API_URL}/posts/${post.id}/save`, {
        method: 'POST',
        credentials: 'include'
      });
      if (res.ok) {
        const { saved } = await res.json();
        setPost((prev: any) => ({
          ...prev,
          isSaved: saved
        }));
      }
    } catch (error) {
      console.error("Failed to save post:", error);
    } finally {
      setIsSaving(false);
    }
  };

  const toggleComments = async () => {
    setShowComments(!showComments);
    if (!showComments && comments.length === 0) {
      setIsLoadingComments(true);
      try {
        const res = await fetch(`${API_URL}/posts/${post.id}/comments`, {
          credentials: 'include'
        });
        if (res.ok) {
          const data = await res.json();
          setComments(data);
        }
      } catch (error) {
        console.error("Failed to fetch comments:", error);
      } finally {
        setIsLoadingComments(false);
      }
    }
  };

  const handleAddComment = async () => {
    if (!newComment.trim() || !session) return;
    try {
      const res = await fetch(`${API_URL}/posts/${post.id}/comments`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ content: newComment })
      });
      if (res.ok) {
        const addedComment = await res.json();
        setComments([addedComment, ...comments]);
        setNewComment('');
        setPost((prev: any) => ({ ...prev, comments: prev.comments + 1 }));
      }
    } catch (error) {
      console.error("Failed to add comment:", error);
    }
  };

  return (
    <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 overflow-hidden">
      <div className="p-4 flex justify-between items-start">
        <div className="flex gap-3">
          <Link href={`/profile/${post.author?.id}`}>
            <img src={post.author?.image ? getImageUrl(post.author.image) : `https://api.dicebear.com/7.x/avataaars/svg?seed=${post.author?.name}`} alt={post.author?.name} className="w-10 h-10 rounded-full bg-gray-100 object-cover cursor-pointer hover:opacity-90" />
          </Link>
          <div>
            <Link href={`/profile/${post.author?.id}`}>
              <h4 className="font-bold text-gray-900 dark:text-white text-sm cursor-pointer hover:underline">{post.author?.name}</h4>
            </Link>
            <p className="text-xs text-gray-500">
              {new Date(post.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors">
            <MoreHorizontal className="w-5 h-5" />
          </button>
        </div>
      </div>
      
      {post.backgroundColor && imagesToRender.length === 0 ? (
        <div className={`${post.backgroundColor} p-8 min-h-[300px] flex items-center justify-center`}>
          <p className="text-2xl font-bold text-white text-center"><FormattedText text={post.content} /></p>
        </div>
      ) : (
        <p className="px-4 pb-3 text-sm text-gray-800 dark:text-gray-200"><FormattedText text={post.content} /></p>
      )}
      
      {imagesToRender.length === 1 && (
        <img src={getImageUrl(imagesToRender[0])} alt="Post content" className="w-full h-auto object-cover max-h-[500px]" />
      )}

      {imagesToRender.length === 2 && (
        <div className="grid grid-cols-2 gap-1 max-h-[500px] overflow-hidden">
          <img src={getImageUrl(imagesToRender[0])} alt="Post content" className="w-full h-64 object-cover" />
          <img src={getImageUrl(imagesToRender[1])} alt="Post content" className="w-full h-64 object-cover" />
        </div>
      )}

      {imagesToRender.length === 3 && (
        <div className="grid grid-cols-2 gap-1 max-h-[500px] overflow-hidden">
          <img src={getImageUrl(imagesToRender[0])} alt="Post content" className="w-full h-80 object-cover" />
          <div className="grid grid-rows-2 gap-1 h-80">
            <img src={getImageUrl(imagesToRender[1])} alt="Post content" className="w-full h-full object-cover" />
            <img src={getImageUrl(imagesToRender[2])} alt="Post content" className="w-full h-full object-cover" />
          </div>
        </div>
      )}

      {imagesToRender.length >= 4 && (
        <div className="grid grid-cols-2 grid-rows-2 gap-1 max-h-[500px] overflow-hidden h-96">
          <img src={getImageUrl(imagesToRender[0])} alt="Post content" className="w-full h-full object-cover" />
          <img src={getImageUrl(imagesToRender[1])} alt="Post content" className="w-full h-full object-cover" />
          <img src={getImageUrl(imagesToRender[2])} alt="Post content" className="w-full h-full object-cover" />
          <div className="relative w-full h-full">
            <img src={getImageUrl(imagesToRender[3])} alt="Post content" className="w-full h-full object-cover" />
            {imagesToRender.length > 4 && (
              <div className="absolute inset-0 bg-black/50 flex items-center justify-center text-white text-3xl font-bold cursor-pointer hover:bg-black/60 transition">
                +{imagesToRender.length - 4}
              </div>
            )}
          </div>
        </div>
      )}

      {post.youtubeLink && getYoutubeEmbedUrl(post.youtubeLink) && (
        <div className="w-full aspect-video">
          <iframe 
            src={getYoutubeEmbedUrl(post.youtubeLink)!} 
            title="YouTube video player" 
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
            allowFullScreen
            className="w-full h-full border-0"
          ></iframe>
        </div>
      )}
      
      <div className="px-4 py-3 border-b border-gray-100 dark:border-gray-800 flex justify-between text-xs text-gray-500">
        <span>{post.likes} Ups</span>
        <div className="flex gap-3">
          <span>{post.comments} Discuss</span>
          <span>{post.shares} Shares</span>
        </div>
      </div>
      
      <div className="px-4 py-2 flex justify-between border-b border-gray-100 dark:border-gray-800">
        <button 
          onClick={handleLike}
          className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg transition-colors font-medium text-sm ${post.isLiked ? 'text-blue-600 dark:text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20' : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800'}`}
        >
          <Heart className={`w-5 h-5 ${post.isLiked ? 'fill-current' : ''}`} /> Up
        </button>
        <button 
          onClick={toggleComments}
          className="flex-1 flex items-center justify-center gap-2 py-2 text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg transition-colors font-medium text-sm"
        >
          <MessageSquare className="w-5 h-5" /> Discuss
        </button>
        <button className="flex-1 flex items-center justify-center gap-2 py-2 text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg transition-colors font-medium text-sm">
          <Share2 className="w-5 h-5" /> Share
        </button>
        <button 
          onClick={handleSave}
          className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg transition-colors font-medium text-sm ${post.isSaved ? 'text-blue-600 dark:text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20' : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800'}`}
        >
          <Bookmark className={`w-5 h-5 ${post.isSaved ? 'fill-current' : ''}`} /> {post.isSaved ? 'Saved' : 'Save'}
        </button>
      </div>

      {showComments && (
        <div className="px-4 py-4 bg-gray-50 dark:bg-gray-900/50">
          <div className="flex gap-3 mb-6">
            <img src={session?.user?.image ? getImageUrl(session.user.image) : `https://api.dicebear.com/7.x/avataaars/svg?seed=${session?.user?.name || 'User'}`} alt="Profile" className="w-8 h-8 rounded-full bg-gray-200 object-cover" />
            <div className="flex-1 relative">
              <input 
                type="text"
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter') handleAddComment(); }}
                placeholder="Write a comment..."
                className="w-full bg-white dark:bg-gray-800 rounded-full py-2 pl-4 pr-10 text-sm border border-gray-200 dark:border-gray-700 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
              />
              <button 
                onClick={handleAddComment}
                disabled={!newComment.trim()}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-blue-600 hover:bg-blue-50 rounded-full disabled:opacity-50 disabled:hover:bg-transparent"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>

          {isLoadingComments ? (
            <div className="text-center text-xs text-gray-500 my-4">Loading comments...</div>
          ) : (
            <div className="space-y-4">
              {comments.map((comment) => (
                <div key={comment.id} className="flex gap-3">
                  <Link href={`/profile/${comment.author?.id}`}>
                    <img src={comment.author?.image ? getImageUrl(comment.author.image) : `https://api.dicebear.com/7.x/avataaars/svg?seed=${comment.author?.name}`} alt={comment.author?.name} className="w-8 h-8 rounded-full bg-gray-200 object-cover cursor-pointer hover:opacity-90" />
                  </Link>
                  <div className="flex-1">
                    <div className="bg-gray-100 dark:bg-gray-800 rounded-2xl px-4 py-2 inline-block">
                      <Link href={`/profile/${comment.author?.id}`}>
                        <p className="font-semibold text-xs text-gray-900 dark:text-white hover:underline cursor-pointer">{comment.author?.name}</p>
                      </Link>
                      <p className="text-sm text-gray-800 dark:text-gray-200"><FormattedText text={comment.content} /></p>
                    </div>
                    <p className="text-[10px] text-gray-500 mt-1 ml-2">
                      {new Date(comment.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                </div>
              ))}
              {comments.length === 0 && <p className="text-center text-xs text-gray-500">No comments yet.</p>}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
