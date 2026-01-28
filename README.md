# Food in Bellevue

A modern blog site built with Next.js showcasing the best food, restaurants, cafes, and dining experiences in Bellevue, Washington.

## Features

- **Modern Tech Stack**: Built with Next.js 15, React 19, TypeScript, and Tailwind CSS
- **Markdown-based Content**: Write blog posts in Markdown with frontmatter metadata
- **Dark Mode**: Toggle between light and dark themes with persistent preferences
- **Search Functionality**: Real-time fuzzy search across all blog posts
- **Tag System**: Browse posts by categories/tags
- **Responsive Design**: Mobile-first, fully responsive layout
- **SEO Optimized**: Meta tags, Open Graph tags, and RSS feed
- **Social Sharing**: Share posts on Twitter, Facebook, and LinkedIn
- **Fast Performance**: Static Site Generation (SSG) for optimal loading speeds

## Getting Started

### Prerequisites

- Node.js 18+ (Node.js 20+ recommended for latest Next.js features)
- npm or yarn

### Installation

1. Navigate to the project directory:
   ```bash
   cd testOpencode
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Building for Production

```bash
npm run build
npm start
```

## Project Structure

```
testOpencode/
├── app/                    # Next.js app router
│   ├── page.tsx           # Home page (blog listing)
│   ├── layout.tsx         # Root layout with theme provider
│   ├── blog/
│   │   └── [slug]/        # Individual blog post pages
│   ├── about/             # About/author page
│   ├── tags/              # Tags listing and filtered views
│   └── rss.xml/           # RSS feed
├── components/            # React components
│   ├── Header.tsx
│   ├── Footer.tsx
│   ├── BlogCard.tsx
│   ├── BlogList.tsx
│   ├── SearchBar.tsx
│   ├── ShareButtons.tsx
│   ├── ThemeToggle.tsx
│   └── ThemeProvider.tsx
├── lib/                   # Utility functions
│   ├── posts.ts          # Blog post fetching/filtering
│   └── search.ts         # Search functionality
├── content/              # Markdown blog posts
│   └── posts/
│       ├── best-ramen-bellevue.md
│       ├── hidden-coffee-shops.md
│       └── downtown-lunch-guide.md
└── public/               # Static assets
```

## Adding New Blog Posts

1. Create a new Markdown file in `content/posts/`:
   ```bash
   touch content/posts/my-new-post.md
   ```

2. Add frontmatter and content:
   ```markdown
   ---
   title: "Your Post Title"
   date: "2026-01-26"
   excerpt: "A brief description of your post"
   tags: ["tag1", "tag2"]
   author: "Food Explorer"
   image: "/images/post-image.jpg"
   ---

   # Your Post Content

   Write your blog post content here using Markdown...
   ```

3. The post will automatically appear on the site!

## Customization

### Changing the Blog Name

Update the following files:
- `app/layout.tsx` - Update metadata
- `components/Header.tsx` - Update the header text
- `app/about/page.tsx` - Update about content
- `components/Footer.tsx` - Update footer text

### Adding Images

Place images in the `public/images/` directory and reference them in your posts:
```markdown
image: "/images/your-image.jpg"
```

### Styling

The blog uses Tailwind CSS. Modify styles in:
- Component files directly
- `app/globals.css` for global styles

## Technologies Used

- **Framework**: Next.js 15
- **React**: React 19
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Content**: Markdown with gray-matter
- **Markdown Processing**: remark, remark-html, remark-gfm
- **Theme**: next-themes
- **Search**: Fuse.js
- **Date Formatting**: date-fns

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## Features in Detail

### Dark Mode
Powered by `next-themes`, the dark mode toggle persists user preferences across sessions.

### Search
Uses Fuse.js for fuzzy search across post titles, excerpts, tags, and authors.

### Tags/Categories
Posts can be tagged with multiple categories. Browse all tags at `/tags` or filter by specific tag at `/tags/{tag-name}`.

### RSS Feed
Access the RSS feed at `/rss.xml` for syndication.

### SEO
Every page includes proper meta tags, Open Graph data for social sharing, and semantic HTML.

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out the [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## License

This project is open source and available under the MIT License.

## Author

Built with Next.js for exploring the food scene in Bellevue, Washington.

