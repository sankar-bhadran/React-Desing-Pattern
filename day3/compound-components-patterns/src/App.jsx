import { useState } from "react";
import Tab from "./with-pattern/Tab";

function App() {
  const [activeTab, setActiveTab] = useState("1");

  return (
    <div className="flex flex-col items-center">
      <Tab>
        <Tab.TabList>
          <Tab.TabButton
            value="1"
            activeTab={activeTab}
            onChange={setActiveTab}
          >
            Button One
          </Tab.TabButton>

          <Tab.TabButton
            value="2"
            activeTab={activeTab}
            onChange={setActiveTab}
          >
            Button Two
          </Tab.TabButton>

          <Tab.TabButton
            value="3"
            activeTab={activeTab}
            onChange={setActiveTab}
          >
            Button Three
          </Tab.TabButton>
        </Tab.TabList>

        <Tab.TabContent value="1" activeTab={activeTab}>
          Content One
        </Tab.TabContent>

        <Tab.TabContent value="2" activeTab={activeTab}>
          Content Two
        </Tab.TabContent>

        <Tab.TabContent value="3" activeTab={activeTab}>
          Content Three
        </Tab.TabContent>
      </Tab>
    </div>
  );
}

export default App;
