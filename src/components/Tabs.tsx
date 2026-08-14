import { useRef, useState } from "react";
import type { KeyboardEvent } from "react";

type Tab = {
  id: string;
  label: string;
  content: string;
};

type TabsProps = {
  tabs: Tab[];
};

function Tabs({ tabs }: TabsProps) {
  const [activeTab, setActiveTab] = useState(0);

  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  function changeTab(index: number) {
    setActiveTab(index);
    tabRefs.current[index]?.focus();
  }

  function handleKeyDown(
    event: KeyboardEvent<HTMLButtonElement>,
    index: number
  ) {
    if (event.key === "ArrowRight") {
      event.preventDefault();

      const nextIndex = index === tabs.length - 1 ? 0 : index + 1;

      changeTab(nextIndex);
    }

    if (event.key === "ArrowLeft") {
      event.preventDefault();

      const previousIndex = index === 0 ? tabs.length - 1 : index - 1;

      changeTab(previousIndex);
    }
  }

  const selectedTab = tabs[activeTab];

  return (
    <div>
      <div role="tablist" aria-label="Information tabs">
        {tabs.map((tab, index) => (
          <button
            key={tab.id}
            ref={(element) => {
              tabRefs.current[index] = element;
            }}
            type="button"
            role="tab"
            aria-selected={activeTab === index}
            aria-controls={`panel-${tab.id}`}
            id={`tab-${tab.id}`}
            tabIndex={activeTab === index ? 0 : -1}
            onClick={() => changeTab(index)}
            onKeyDown={(event) => handleKeyDown(event, index)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div
        role="tabpanel"
        id={`panel-${selectedTab.id}`}
        aria-labelledby={`tab-${selectedTab.id}`}
        tabIndex={0}
      >
        {selectedTab.content}
      </div>
    </div>
  );
}

export default Tabs;