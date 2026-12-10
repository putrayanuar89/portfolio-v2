import type { MDXComponents } from 'mdx/types';

const components: MDXComponents = {
  h2: (props) => <h3 className="article-heading" {...props} />,
  h3: (props) => <h4 className="article-subheading" {...props} />,
  ul: (props) => <ul className="article-list" {...props} />
};

export function useMDXComponents(): MDXComponents {
  return components;
}
