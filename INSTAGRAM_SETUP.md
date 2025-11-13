# Instagram Feed Setup Guide

## Option 1: Instagram Basic Display API (Recommended)

### Step 1: Create Instagram App
1. Go to [Facebook Developers](https://developers.facebook.com/)
2. Create a new app
3. Add "Instagram Basic Display" product
4. Get your App ID and App Secret

### Step 2: Get Access Token
1. Use Instagram Basic Display API to get user access token
2. Exchange short-lived token for long-lived token (60 days)

### Step 3: Create API Endpoint
Create `/api/instagram-posts.js`:

```javascript
export default async function handler(req, res) {
  const accessToken = process.env.INSTAGRAM_ACCESS_TOKEN;
  const userId = process.env.INSTAGRAM_USER_ID;
  
  try {
    const response = await fetch(
      `https://graph.instagram.com/${userId}/media?fields=id,media_type,media_url,permalink,caption,timestamp&access_token=${accessToken}`
    );
    const data = await response.json();
    res.status(200).json(data.data);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch Instagram posts' });
  }
}
```

### Step 4: Environment Variables
Add to your `.env.local`:
```
INSTAGRAM_ACCESS_TOKEN=your_long_lived_token
INSTAGRAM_USER_ID=your_user_id
```

## Option 2: Third-Party Services (Easier)

### SnapWidget (Free tier available)
1. Go to [SnapWidget](https://snapwidget.com/)
2. Create Instagram widget
3. Get embed code
4. Add to your component

### Elfsight (Paid)
1. Go to [Elfsight](https://elfsight.com/instagram-feed-instashow/)
2. Create widget
3. Get embed code

## Option 3: Simple Embed (Quickest)

Add this to your component:

```jsx
<div className="instagram-embed">
  <iframe
    src="https://www.instagram.com/yourusername/embed/"
    width="100%"
    height="400"
    frameBorder="0"
    scrolling="no"
    allowTransparency={true}
  />
</div>
```

## Current Implementation

The component I created uses mock data for now. To connect real Instagram:

1. Set up Instagram Basic Display API
2. Replace the mock data in `InstagramFeed.tsx` with real API calls
3. Add your Instagram username to the follow button

## Styling Notes

The component is styled to match your Berlin theme:
- Uses your gradient colors
- Hover effects with neon glow
- Responsive grid layout
- Modern card design
