import { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ExternalLink, Heart, MessageCircle } from 'lucide-react';

interface InstagramPost {
  id: string;
  media_type: 'IMAGE' | 'VIDEO' | 'CAROUSEL_ALBUM';
  media_url: string;
  permalink: string;
  caption?: string;
  timestamp: string;
}

export const InstagramFeed = () => {
  const [posts, setPosts] = useState<InstagramPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // For demo purposes - replace with your actual Instagram API call
    // You'll need to set up Instagram Basic Display API
    const fetchInstagramPosts = async () => {
      try {
        setLoading(true);
        // This is a placeholder - you'll need to implement the actual API call
        // const response = await fetch('/api/instagram-posts');
        // const data = await response.json();
        
        // Mock data for now
        const mockPosts: InstagramPost[] = [
          {
            id: '1',
            media_type: 'VIDEO',
            media_url: 'hhttps://www.instagram.com/p/DNgMvyVNx8E/',
            permalink: 'https://www.instagram.com/p/DNgMvyVNx8E/',
            caption: 'Moving in circles in Frankfurt! 🌸 #hulahoop #flow #berlin',
            timestamp: '2024-01-15T10:00:00Z'
          },
          {
            id: '2',
            media_type: 'VIDEO',
            media_url: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=400&fit=crop',
            permalink: 'https://www.instagram.com/vanshikabawa/reel/DG8mepXNiVy/',
            caption: 'Double the fun ✨ #wellness #movement',
            timestamp: '2024-01-14T08:30:00Z'
          },
          {
            id: '3',
            media_type: 'VIDEO',
            media_url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=400&fit=crop',
            permalink: 'https://www.instagram.com/vanshikabawa/reel/CSZFgJrD6n7/',
            caption: 'Hip hop vibes #workshop #community',
            timestamp: '2024-01-13T15:45:00Z'
          }
        ];
        
        setPosts(mockPosts);
        setLoading(false);
      } catch (err) {
        setError('Failed to load Instagram posts');
        setLoading(false);
      }
    };

    fetchInstagramPosts();
  }, []);

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[...Array(3)].map((_, i) => (
          <Card key={i} className="aspect-square bg-muted animate-pulse" />
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground mb-4">{error}</p>
        <Button variant="outline" onClick={() => window.location.reload()}>
          Try Again
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="font-heading font-black text-3xl md:text-4xl text-foreground mb-4">
          Follow the <span 
            style={{
              background: 'linear-gradient(135deg, #ffffff 0%, #e0aaff 50%, #c084fc 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              filter: 'drop-shadow(0 0 10px rgba(255,255,255,0.3))',
              textShadow: '1px 1px 0px #1a1a1a, -1px -1px 0px #1a1a1a, 1px -1px 0px #1a1a1a, -1px 1px 0px #1a1a1a',
            }}
          >Flow</span>
        </h2>
        <p className="text-muted-foreground mb-6">
          See the latest from our community on Instagram
        </p>
        <Button 
          variant="outline" 
          className="group"
          onClick={() => window.open('https://www.instagram.com/vanshikabawa?igsh=bzcxNnNsM2o4cGFu', '_blank')}
        >
          <ExternalLink className="mr-2 w-4 h-4 group-hover:scale-110 transition-transform" />
          Follow @vanshikabawa
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {posts.map((post) => (
          <Card 
            key={post.id} 
            className="group overflow-hidden hover:shadow-berlinGlow transition-all duration-300 cursor-pointer"
            onClick={() => window.open(post.permalink, '_blank')}
          >
            <div className="aspect-square relative overflow-hidden">
              <img
                src={post.media_url}
                alt={post.caption || 'Instagram post'}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
                <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex gap-4">
                  <Heart className="w-6 h-6 text-white" />
                  <MessageCircle className="w-6 h-6 text-white" />
                </div>
              </div>
            </div>
            {post.caption && (
              <div className="p-4">
                <p className="text-sm text-muted-foreground line-clamp-2">
                  {post.caption}
                </p>
              </div>
            )}
          </Card>
        ))}
      </div>
    </div>
  );
};
