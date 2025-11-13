import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog';
import { Play, X, Instagram } from 'lucide-react';

interface VideoData {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  videoUrl: string;
  instagramUrl: string;
  duration: string;
}

export const VideoSection = () => {
  const [selectedVideo, setSelectedVideo] = useState<VideoData | null>(null);

  // Mock video data - replace with your actual Instagram videos
  const videos: VideoData[] = [
    {
      id: '1',
      title: 'Morning Flow Session',
      description: 'Start your day with gentle movement and mindfulness',
      thumbnail: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&h=600&fit=crop',
      videoUrl: 'https://player.vimeo.com/video/123456789', // Replace with actual video URL
      instagramUrl: 'https://www.instagram.com/p/example1/',
      duration: '2:30'
    },
    {
      id: '2',
      title: 'Advanced Hoop Tricks',
      description: 'Learn some impressive moves to wow your friends',
      thumbnail: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=600&fit=crop',
      videoUrl: 'https://player.vimeo.com/video/123456790',
      instagramUrl: 'https://www.instagram.com/p/example2/',
      duration: '4:15'
    },
    {
      id: '3',
      title: 'Flow Meditation',
      description: 'Combine movement with mindfulness for inner peace',
      thumbnail: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=600&fit=crop',
      videoUrl: 'https://player.vimeo.com/video/123456791',
      instagramUrl: 'https://www.instagram.com/p/example3/',
      duration: '5:45'
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-heading font-black text-4xl md:text-5xl text-foreground mb-6 tracking-tight">
            Watch the <span 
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
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            See the magic of hula hoop flow in action. Click to watch full videos or visit Instagram for more.
          </p>
        </div>

        {/* Video Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {videos.map((video) => (
            <div key={video.id} className="group relative">
              {/* Video Card */}
              <div className="relative overflow-hidden rounded-2xl bg-card shadow-soft hover:shadow-berlinGlow transition-all duration-300">
                {/* Thumbnail */}
                <div className="relative aspect-[9/16] overflow-hidden">
                  <img
                    src={video.thumbnail}
                    alt={video.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  
                  {/* Play Button Overlay */}
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button
                          size="lg"
                          className="bg-white/20 backdrop-blur-sm border border-white/30 hover:bg-white/30 text-white"
                          onClick={() => setSelectedVideo(video)}
                        >
                          <Play className="w-6 h-6 mr-2" />
                          Watch Now
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-4xl w-full p-0 bg-black border-none">
                        <div className="relative">
                          {/* Close Button */}
                          <Button
                            variant="ghost"
                            size="sm"
                            className="absolute top-4 right-4 z-10 bg-black/50 text-white hover:bg-black/70"
                            onClick={() => setSelectedVideo(null)}
                          >
                            <X className="w-4 h-4" />
                          </Button>
                          
                          {/* Video Player */}
                          <div className="aspect-video">
                            <iframe
                              src={video.videoUrl}
                              className="w-full h-full"
                              frameBorder="0"
                              allow="autoplay; fullscreen; picture-in-picture"
                              allowFullScreen
                            />
                          </div>
                          
                          {/* Video Info */}
                          <div className="p-6 bg-gradient-to-r from-background to-muted/50">
                            <h3 className="font-heading font-bold text-xl text-foreground mb-2">
                              {video.title}
                            </h3>
                            <p className="text-muted-foreground mb-4">
                              {video.description}
                            </p>
                            <div className="flex items-center justify-between">
                              <span className="text-sm text-muted-foreground">
                                Duration: {video.duration}
                              </span>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => window.open(video.instagramUrl, '_blank')}
                                className="group"
                              >
                                <Instagram className="w-4 h-4 mr-2 group-hover:scale-110 transition-transform" />
                                View on Instagram
                              </Button>
                            </div>
                          </div>
                        </div>
                      </DialogContent>
                    </Dialog>
                  </div>
                  
                  {/* Duration Badge */}
                  <div className="absolute top-4 right-4 bg-black/70 text-white text-xs px-2 py-1 rounded-full">
                    {video.duration}
                  </div>
                </div>
                
                {/* Video Info */}
                <div className="p-6">
                  <h3 className="font-heading font-semibold text-lg text-foreground mb-2">
                    {video.title}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4">
                    {video.description}
                  </p>
                  
                  {/* Action Buttons */}
                  <div className="flex gap-3">
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button
                          variant="flow"
                          size="sm"
                          className="flex-1"
                          onClick={() => setSelectedVideo(video)}
                        >
                          <Play className="w-4 h-4 mr-2" />
                          Play
                        </Button>
                      </DialogTrigger>
                    </Dialog>
                    
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => window.open(video.instagramUrl, '_blank')}
                      className="group"
                    >
                      <Instagram className="w-4 h-4 group-hover:scale-110 transition-transform" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <p className="text-muted-foreground mb-6">
            Want to see more? Follow me on Instagram for daily flow inspiration!
          </p>
          <Button
            variant="outline"
            size="lg"
            onClick={() => window.open('https://www.instagram.com/vanshikabawa?igsh=bzcxNnNsM2o4cGFu', '_blank')}
            className="group"
          >
            <Instagram className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />
            Follow @vanshikabawa
          </Button>
        </div>
      </div>
    </section>
  );
};



