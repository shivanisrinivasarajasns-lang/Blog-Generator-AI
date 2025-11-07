# AI Blog Generator

A clean, elegant website for bloggers that uses AI to generate blog content based on user topics. Features include customizable blog generation with tone and word count options, AI-powered image generation, and trending topic suggestions.

## Features

- **Ask Bar**: Enter any topic to generate a blog post
- **AI Questions**: Customize your blog with:
  - Word count selection (500, 1000, 1500, 2000+ words)
  - Tone selection (Professional, Casual, Friendly, Inspirational)
  - Picture preference (include animated images or not)
- **AI Blog Generation**: Uses OpenAI GPT to generate high-quality blog content
- **Image Generation**: Creates beautiful, stylized images using DALL-E based on your topic
- **Trending Topics**: Browse and select from trending topics across categories:
  - Lifestyle
  - Productivity
  - Time Management
  - Health
  - School
  - Careers
  - Mindset

## Setup Instructions

### 1. Get Your OpenAI API Key

1. Visit [OpenAI Platform](https://platform.openai.com/)
2. Sign up or log in to your account
3. Navigate to API Keys section
4. Create a new API key
5. Copy the API key (you'll need it in the next step)

### 2. Configure API Key

1. Open `script.js` file
2. Find the line: `const OPENAI_API_KEY = 'your-api-key-here';`
3. Replace `'your-api-key-here'` with your actual API key:
   ```javascript
   const OPENAI_API_KEY = 'sk-your-actual-api-key-here';
   ```

### 3. Run the Website

#### Option A: Simple Local Server

1. Open the project folder in your terminal
2. For Python 3:
   ```bash
   python -m http.server 8000
   ```
3. For Node.js (if you have http-server installed):
   ```bash
   npx http-server -p 8000
   ```
4. Open your browser and navigate to `http://localhost:8000`

#### Option B: Direct File Opening

1. Simply open `index.html` in your web browser
2. Note: Some browsers may have CORS restrictions for API calls when opening files directly

#### Option C: VS Code Live Server

1. Install the "Live Server" extension in VS Code
2. Right-click on `index.html`
3. Select "Open with Live Server"

## Usage

### Generating a Blog

1. **Enter a Topic**: Type your topic in the ask bar or click on a trending suggestion
2. **Customize Settings**: 
   - Select your desired word count
   - Choose the tone for your blog
   - Decide if you want an AI-generated image
3. **Generate**: Click "Generate Blog" and wait for the AI to create your content
4. **View Results**: Your blog will appear with formatted text and an image (if selected)

### Using Trending Topics

1. Click the "💡 Trending Topics" button in the top right corner
2. Browse through different categories
3. Click on any topic to automatically populate the ask bar and start generation

## API Costs

**Important**: This application uses OpenAI's API, which charges based on usage:

- **GPT-4**: Approximately $0.03 per 1,000 input tokens and $0.06 per 1,000 output tokens
- **DALL-E 3**: $0.040 per image (1024x1024)

**Cost-saving tips**:
- Start with shorter word counts for testing
- Only generate images when necessary
- Consider using GPT-3.5-turbo instead of GPT-4 for lower costs (modify the model in `script.js`)

## Customization

### Changing the Color Scheme

Edit `styles.css` and modify the CSS variables in the `:root` selector:

```css
:root {
    --primary-green: #E8F5E9;
    --secondary-green: #C8E6C9;
    --accent-green: #A5D6A7;
    --dark-green: #2E7D32;
    /* ... */
}
```

### Adding More Trending Topics

Edit `script.js` and add topics to the `trendingTopics` object:

```javascript
const trendingTopics = {
    // ... existing categories
    yourCategory: [
        'Topic 1',
        'Topic 2',
        // ...
    ]
};
```

### Using GPT-3.5 Instead of GPT-4

In `script.js`, change the model in the `generateBlog` function:

```javascript
model: 'gpt-3.5-turbo', // Instead of 'gpt-4'
```

## Troubleshooting

### API Key Issues

- **Error**: "Invalid API key"
  - Solution: Double-check your API key in `script.js`
  - Make sure there are no extra spaces or quotes
  - Verify your API key is active on OpenAI's platform

### CORS Errors

- **Error**: "CORS policy" when opening `index.html` directly
  - Solution: Use a local server (see Setup Instructions)
  - Or deploy the website to a hosting service

### API Rate Limits

- **Error**: "Rate limit exceeded"
  - Solution: Wait a few minutes before making another request
  - Check your OpenAI account usage limits
  - Consider upgrading your OpenAI plan

### Image Generation Fails

- The app will automatically fall back to a placeholder image if DALL-E generation fails
- Check your API key has access to DALL-E
- Verify you have sufficient credits in your OpenAI account

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge

## Security Notes

⚠️ **Important**: Never commit your API key to version control (Git). The API key is stored in `script.js` for simplicity, but in a production environment, you should:

1. Use environment variables
2. Implement a backend server to handle API calls
3. Store API keys securely on the server side

## License

This project is open source and available for personal and commercial use.

## Support

For issues or questions:
1. Check the troubleshooting section above
2. Review OpenAI's API documentation: https://platform.openai.com/docs
3. Ensure your API key has the necessary permissions

## Future Enhancements

Potential features to add:
- Save generated blogs locally
- Export blogs as PDF or Markdown
- Edit generated content
- Multiple language support
- Integration with real social media APIs for trending topics
- User accounts and blog history
- Custom prompt templates

---

**Enjoy creating amazing blog content with AI!** 🚀

