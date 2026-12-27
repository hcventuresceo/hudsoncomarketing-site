import type { FaqBlock, FaqListItem } from '../data/faq';

function ListItem({ item }: { item: FaqListItem }) {
  if (typeof item === 'string') return <li>{item}</li>;
  return (
    <li>
      <strong className="faq-price-label">{item.label}</strong>
      {': '}
      {item.text}
    </li>
  );
}

export function FaqAnswer({ blocks }: { blocks: readonly FaqBlock[] }) {
  return (
    <div className="faq-answer">
      {blocks.map((block, index) =>
        block.type === 'paragraph' ? (
          <p key={`p-${index}`}>{block.text}</p>
        ) : (
          <ul key={`ul-${index}`}>
            {block.items.map((item) => (
              <ListItem key={typeof item === 'string' ? item : item.label} item={item} />
            ))}
          </ul>
        ),
      )}
    </div>
  );
}
