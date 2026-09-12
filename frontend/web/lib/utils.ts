export const getImageUrl = (url: string | null) => {
    if (!url) return "/placeholder.png";
    
    const publicUrl = process.env.NEXT_PUBLIC_R2_PUBLIC_URL;
    const devUrl = process.env.NEXT_PUBLIC_R2_DEV_URL;

    if (publicUrl && devUrl) {
      return url.replace(publicUrl, devUrl);
    }
    
    return url;
};

export const getYoutubeEmbedUrl = (url: string | null) => {
  if (!url) return null;
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
  const match = url.match(regExp);
  return (match && match[2].length === 11) ? `https://www.youtube.com/embed/${match[2]}` : null;
};
