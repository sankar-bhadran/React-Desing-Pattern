const Tab = ({ children }) => {
  return <div className="border-2 border-white max-w-2xl">{children}</div>;
};

function TabList({ children }) {
  return <div className="flex gap-3 p-1.5">{children}</div>;
}

function TabButton({ children, value, activeTab, onChange }) {
  return (
    <button
      onClick={() => onChange(value)}
      className={`px-4 py-2 text-white rounded
        ${
          activeTab === value ? "bg-blue-500" : "bg-gray-500 hover:bg-blue-400"
        }`}
    >
      {children}
    </button>
  );
}

function TabContent({ children, value, activeTab }) {
  if (activeTab !== value) return null;

  return <div className="border-2 border-green-600 p-3">{children}</div>;
}

Tab.TabList = TabList;
Tab.TabButton = TabButton;
Tab.TabContent = TabContent;

export default Tab;
