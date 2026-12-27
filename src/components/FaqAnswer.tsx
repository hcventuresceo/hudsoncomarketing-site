import type { FaqBlock } from '../data/faq';

export function FaqAnswer({ blocks }: { blocks: readonly FaqBlock[] }) {
  return (
    <div className="faq-answer">
      {blocks.map((block, index) =>
        block.type === 'paragraph' ? (
          <p key={`p-${index}`}>{block.text}</p>
        ) : (
          <ul key={`ul-${index}`}>
            {block.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        ),
      )}
    </div>
  );
}
