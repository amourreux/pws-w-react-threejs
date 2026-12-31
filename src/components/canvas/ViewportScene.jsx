import { Component, Suspense, useEffect, useRef, useState } from 'react';

class SceneBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}

export default function ViewportScene({ children }) {
  const container = useRef(null);
  const [nearViewport, setNearViewport] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setNearViewport(true);
        observer.disconnect();
      }
    }, { rootMargin: '200px' });
    observer.observe(container.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={container} className="orange-art relative">
      {nearViewport && (
        <SceneBoundary>
          <Suspense fallback={null}>{children}</Suspense>
        </SceneBoundary>
      )}
    </div>
  );
}
