const topic = {
  id: 'lazy-loading',
  title: 'Lazy Loading',
  section: 'performance',
  sectionTitle: 'Performance Optimization',
  difficulty: 'intermediate',
  estimatedMinutes: 25,
  content: [
    {
      type: 'text',
      body: 'Lazy loading is a strategy that defers loading resources until they are actually needed. In React applications, this applies to components, images, and other assets. Instead of loading everything up front, you load content as the user scrolls into view or interacts with the page. This reduces the initial page weight, speeds up time-to-interactive, and saves bandwidth for content the user may never see.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Lazy Loading Images with Native Browser Support',
      code: `function ImageGallery({ images }) {
  return (
    <div className="gallery">
      {images.map((img) => (
        <div key={img.id} className="gallery-item">
          {/* Native lazy loading: browser defers loading until
              the image is near the viewport */}
          <img
            src={img.url}
            alt={img.alt}
            loading="lazy"
            width={img.width}
            height={img.height}
          />
          <p>{img.caption}</p>
        </div>
      ))}
    </div>
  );
}`,
      explanation:
        'The loading="lazy" attribute on <img> and <iframe> elements is a native browser feature. The browser automatically defers downloading the resource until it is close to the viewport. Always provide width and height to prevent layout shifts when the image loads. This is the simplest form of lazy loading and requires no JavaScript.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Intersection Observer Hook for Custom Lazy Loading',
      code: `import { useState, useRef, useEffect } from 'react';

function useIntersectionObserver(options = {}) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          // Once visible, stop observing
          observer.unobserve(element);
        }
      },
      {
        threshold: 0.1,     // Trigger when 10% visible
        rootMargin: '200px', // Start loading 200px before viewport
        ...options,
      }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return [ref, isVisible];
}

// Usage: lazy load a heavy component when it scrolls into view
function LazySection({ children }) {
  const [ref, isVisible] = useIntersectionObserver();

  return (
    <div ref={ref} style={{ minHeight: 200 }}>
      {isVisible ? children : <div className="placeholder">Loading...</div>}
    </div>
  );
}

function Page() {
  return (
    <div>
      <HeroSection />
      <ContentSection />
      {/* These heavy sections load only when scrolled into view */}
      <LazySection>
        <DataVisualization />
      </LazySection>
      <LazySection>
        <CommentsSection />
      </LazySection>
    </div>
  );
}`,
      explanation:
        'The Intersection Observer API lets you detect when an element enters the viewport. The custom hook returns a ref to attach to a container element and a boolean indicating visibility. rootMargin of 200px starts loading slightly before the element is visible for a smoother experience. Once visible, we stop observing since the content should stay loaded.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Image Component with Placeholder and Fade-In',
      code: `import { useState, useRef, useEffect } from 'react';

function LazyImage({ src, alt, width, height, placeholder }) {
  const [loaded, setLoaded] = useState(false);
  const [inView, setInView] = useState(false);
  const imgRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: '300px' }
    );

    if (imgRef.current) {
      observer.observe(imgRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={imgRef}
      style={{
        width,
        height,
        backgroundColor: '#e0e0e0',
        overflow: 'hidden',
        position: 'relative',
      }}
    >
      {/* Low-res placeholder or skeleton */}
      {!loaded && (
        <div
          style={{
            width: '100%',
            height: '100%',
            background: placeholder
              ? \`url(\${placeholder}) center/cover\`
              : 'linear-gradient(135deg, #e0e0e0, #f5f5f5)',
          }}
        />
      )}

      {/* Actual image: only set src when in viewport */}
      {inView && (
        <img
          src={src}
          alt={alt}
          onLoad={() => setLoaded(true)}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            opacity: loaded ? 1 : 0,
            transition: 'opacity 0.3s ease-in-out',
            position: loaded ? 'static' : 'absolute',
            top: 0,
            left: 0,
          }}
        />
      )}
    </div>
  );
}`,
      explanation:
        'This component combines Intersection Observer with a loading state for a polished experience. A placeholder (low-res image or gradient) shows until the real image loads. The real image src is only set when the element enters the viewport. Once loaded, the image fades in with a CSS transition. This avoids layout shifts and provides visual feedback.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Loading Skeletons',
      code: `function SkeletonCard() {
  return (
    <div className="card skeleton">
      <div className="skeleton-image" style={{ width: '100%', height: 200, background: '#e0e0e0', borderRadius: 8 }} />
      <div className="skeleton-text" style={{ width: '80%', height: 20, background: '#e0e0e0', margin: '12px 0', borderRadius: 4 }} />
      <div className="skeleton-text" style={{ width: '60%', height: 16, background: '#e0e0e0', borderRadius: 4 }} />
    </div>
  );
}

// Add a shimmer animation via CSS
// .skeleton > div {
//   animation: shimmer 1.5s infinite;
//   background: linear-gradient(90deg, #e0e0e0 25%, #f0f0f0 50%, #e0e0e0 75%);
//   background-size: 200% 100%;
// }
// @keyframes shimmer {
//   0% { background-position: 200% 0; }
//   100% { background-position: -200% 0; }
// }

function FeedPage() {
  const [posts, setPosts] = useState(null);

  useEffect(() => {
    fetch('/api/posts')
      .then((r) => r.json())
      .then(setPosts);
  }, []);

  if (!posts) {
    // Show skeleton placeholders while loading
    return (
      <div className="feed">
        {Array.from({ length: 5 }).map((_, i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
    );
  }

  return (
    <div className="feed">
      {posts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </div>
  );
}`,
      explanation:
        'Skeleton screens are placeholder UI that mirrors the shape of the actual content. They feel faster than a blank loading spinner because the user can anticipate the layout. A shimmer animation gives visual feedback that content is loading. Show the same number of skeletons as you expect items for the most natural transition.',
    },
    {
      type: 'tip',
      body: 'Combine native loading="lazy" on images with explicit width and height attributes (or CSS aspect-ratio) to prevent Cumulative Layout Shift (CLS). Without dimensions, the page layout jumps when images load, hurting both user experience and Core Web Vitals scores.',
    },
    {
      type: 'warning',
      body: 'Do not lazy-load content above the fold (the part of the page visible without scrolling). Images and components that appear in the initial viewport should load immediately. Lazy loading them actually hurts performance because it adds delay to content the user sees right away.',
    },
  ],
  quiz: [
    {
      id: 'lazy-loading-q1',
      difficulty: 'basic',
      question: 'What is the simplest way to lazy-load images in a browser?',
      options: [
        'Use a JavaScript library like lazysizes',
        'Add the loading="lazy" attribute to the <img> tag',
        'Use CSS visibility: hidden until the image loads',
        'Wrap every image in a React.lazy() call',
      ],
      correctIndex: 1,
      explanation:
        'The loading="lazy" HTML attribute is a native browser feature that defers downloading images until they are near the viewport. It requires no JavaScript and is supported in all modern browsers.',
    },
    {
      id: 'lazy-loading-q2',
      difficulty: 'intermediate',
      question: 'What does the rootMargin option in IntersectionObserver do?',
      options: [
        'It sets the CSS margin of the observed element',
        'It expands or shrinks the detection area around the viewport, allowing you to trigger loading before the element is actually visible',
        'It sets the minimum size for the observed element',
        'It determines how fast the observer checks for intersections',
      ],
      correctIndex: 1,
      explanation:
        'rootMargin works like CSS margin around the root (viewport). A value like "200px" means the observer triggers 200 pixels before the element scrolls into view. This gives images and content a head start on loading so they appear ready by the time the user scrolls to them.',
    },
    {
      id: 'lazy-loading-q3',
      difficulty: 'intermediate',
      question: 'Why are skeleton screens preferred over plain loading spinners?',
      options: [
        'Skeleton screens load faster than spinners',
        'They give users a visual preview of the page layout, making the perceived loading time feel shorter',
        'Loading spinners cause memory leaks',
        'Skeleton screens require less JavaScript code',
      ],
      correctIndex: 1,
      explanation:
        'Skeleton screens mirror the shape and layout of the content being loaded. Research shows that users perceive this as faster because they can anticipate the layout and content type. A spinner provides no structural information and can feel slower even with the same actual load time.',
    },
    {
      id: 'lazy-loading-q4',
      difficulty: 'advanced',
      question: 'Why should you NOT lazy-load images that appear above the fold?',
      options: [
        'The loading="lazy" attribute does not work on visible elements',
        'It adds unnecessary delay to content the user sees immediately, hurting Largest Contentful Paint (LCP) and perceived performance',
        'Above-the-fold images are too small to benefit from lazy loading',
        'Browsers automatically ignore lazy loading for above-the-fold content',
      ],
      correctIndex: 1,
      explanation:
        'Content above the fold is visible immediately when the page loads. Lazy loading it adds extra delay because the browser first renders the placeholder, then observes it, then starts the download. For above-the-fold images, eager loading (the default) or preloading is better for performance and LCP scores.',
    },
  ],
};

export default topic;
