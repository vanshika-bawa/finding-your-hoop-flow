# Instagram Video Integration Guide

## 🎥 **Video Section Features**

I've created a complete video section with:
- **Grid Layout**: 3-column responsive video grid
- **Popup Player**: Click to watch videos in full-screen modal
- **Hover Effects**: Beautiful animations and overlays
- **Instagram Integration**: Direct links to your Instagram posts
- **Duration Badges**: Shows video length
- **Responsive Design**: Works on all devices

## 🔧 **How to Add Real Instagram Videos**

### **Option 1: Instagram Basic Display API (Recommended)**

1. **Get Video URLs from Instagram API**:
```javascript
// In your API endpoint
const response = await fetch(
  `https://graph.instagram.com/${userId}/media?fields=id,media_type,media_url,permalink,caption,timestamp,thumbnail_url&access_token=${accessToken}`
);
```

2. **Update Video Data**:
```typescript
// Replace mock data in VideoSection.tsx
const videos: VideoData[] = [
  {
    id: '1',
    title: 'Morning Flow Session',
    description: 'Start your day with gentle movement',
    thumbnail: 'https://scontent-xxx.cdninstagram.com/...', // From API
    videoUrl: 'https://scontent-xxx.cdninstagram.com/...', // From API
    instagramUrl: 'https://www.instagram.com/p/ABC123/', // From API
    duration: '2:30'
  }
];
```

### **Option 2: Manual Video URLs**

1. **Get Video URLs from Instagram**:
   - Right-click on Instagram video → "Copy video address"
   - Or use browser dev tools to find the video URL

2. **Update the Component**:
```typescript
// Replace videoUrl with actual Instagram video URLs
videoUrl: 'https://scontent-xxx.cdninstagram.com/v/t50.2886-16/1234567890_1234567890_n.mp4'
```

### **Option 3: Third-Party Video Hosting**

1. **Upload to Vimeo/YouTube**:
   - Upload your Instagram videos to Vimeo or YouTube
   - Get embed URLs
   - Update videoUrl with embed URLs

2. **Example**:
```typescript
videoUrl: 'https://player.vimeo.com/video/123456789'
// or
videoUrl: 'https://www.youtube.com/embed/ABC123xyz'
```

## 🎨 **Customization Options**

### **Video Player Types**:
```typescript
// For Instagram videos (direct)
<video controls className="w-full h-full">
  <source src={video.videoUrl} type="video/mp4" />
</video>

// For Vimeo embeds
<iframe src={video.videoUrl} className="w-full h-full" />

// For YouTube embeds
<iframe src={video.videoUrl} className="w-full h-full" />
```

### **Auto-play on Scroll**:
```typescript
// Add intersection observer for auto-play
useEffect(() => {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Auto-play video when it comes into view
        entry.target.play();
      }
    });
  });
  
  // Observe video elements
}, []);
```

## 📱 **Mobile Optimization**

The component is already mobile-optimized with:
- **Responsive Grid**: 1 column on mobile, 3 on desktop
- **Touch-friendly**: Large tap targets
- **Fast Loading**: Optimized thumbnails
- **Smooth Animations**: 60fps transitions

## 🚀 **Quick Start**

1. **Replace Mock Data**: Update the `videos` array with your real video data
2. **Add Video URLs**: Get actual video URLs from Instagram or upload to hosting
3. **Update Thumbnails**: Use actual video thumbnails
4. **Test**: Make sure all videos play correctly

## 💡 **Pro Tips**

- **Video Formats**: Instagram videos are usually MP4
- **File Sizes**: Keep videos under 100MB for fast loading
- **Thumbnails**: Use high-quality thumbnails for better UX
- **Captions**: Add engaging titles and descriptions
- **Duration**: Show video length to set expectations

The video section is now live on your homepage! Just replace the mock data with your actual Instagram videos. 🎬✨



