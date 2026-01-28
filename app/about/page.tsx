export const metadata = {
  title: 'About | Food in Bellevue',
  description: 'Learn more about Food in Bellevue and the food explorer behind it',
};

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl md:text-5xl font-bold mb-6">About Food in Bellevue</h1>
      
      <div className="prose prose-lg dark:prose-invert max-w-none">
        <p className="text-xl text-gray-600 dark:text-gray-400 mb-8">
          Your trusted guide to discovering the best food experiences in Bellevue, Washington.
        </p>

        <h2>Our Mission</h2>
        <p>
          Food in Bellevue is dedicated to exploring and sharing the diverse culinary landscape 
          of Bellevue. From hidden coffee shops to the best ramen spots, we&apos;re here to help you 
          discover amazing food experiences in our city.
        </p>

        <h2>What We Cover</h2>
        <ul>
          <li><strong>Restaurant Reviews:</strong> Honest, detailed reviews of Bellevue&apos;s dining scene</li>
          <li><strong>Hidden Gems:</strong> Discovering lesser-known spots that deserve attention</li>
          <li><strong>Food Guides:</strong> Comprehensive guides to help you navigate specific cuisines or neighborhoods</li>
          <li><strong>Local Insights:</strong> Tips and recommendations from someone who knows the area</li>
        </ul>

        <h2>About the Author</h2>
        <p>
          Hi, I&apos;m Food Explorer! I&apos;ve been living in Bellevue for years and have developed a 
          passion for the local food scene. As the city has grown, so has its culinary diversity. 
          I created this blog to share my discoveries and help others find great places to eat.
        </p>

        <p>
          When I&apos;m not exploring new restaurants, you can find me trying out new recipes at home, 
          attending local food events, or simply enjoying a good cup of coffee while working remotely 
          from one of Bellevue&apos;s many cafes.
        </p>

        <h2>Why Bellevue?</h2>
        <p>
          Bellevue has transformed into a food destination in its own right. With a diverse population 
          and thriving tech scene, the city attracts talented chefs and restaurateurs from around the 
          world. From authentic Asian cuisine to innovative fusion restaurants, Bellevue offers 
          incredible variety within a compact, walkable downtown area.
        </p>

        <h2>Get in Touch</h2>
        <p>
          Have a restaurant recommendation? Disagree with one of my reviews? Want to suggest a topic 
          for a future post? I&apos;d love to hear from you!
        </p>

        <div className="bg-gray-100 dark:bg-gray-900 rounded-lg p-6 mt-8">
          <h3 className="mt-0">Connect With Us</h3>
          <p className="mb-0">
            Follow along on our food journey and join the conversation about Bellevue&apos;s amazing 
            dining scene. Check out our latest posts and don&apos;t forget to share your own experiences!
          </p>
        </div>
      </div>
    </div>
  );
}
