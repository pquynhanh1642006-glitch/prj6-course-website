interface TagProps {
  text: string;
}

function Tag({ text }: TagProps) {
  return <span className="catalog-tag">{text}</span>;
}

export default Tag;