import { useId, useState } from "react";

type DisclosureProps = {
  title: string;
  content: string;
};

function Disclosure({ title, content }: DisclosureProps) {
  const [isOpen, setIsOpen] = useState(false);

  const contentId = useId();

  function toggleDisclosure() {
    setIsOpen(!isOpen);
  }

  return (
    <div>
      <button
        type="button"
        onClick={toggleDisclosure}
        aria-expanded={isOpen}
        aria-controls={contentId}
      >
        {title}
      </button>

      {isOpen && (
        <div id={contentId}>
          {content}
        </div>
      )}
    </div>
  );
}

export default Disclosure;