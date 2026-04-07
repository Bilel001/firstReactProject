import { EXAMPLES } from '../Data.js';
import { useState } from 'react';
import Section from './Section.jsx';
import Tabs from './Tabs.jsx';
import TabButton from './TabButton.jsx';

export default function Examples() {

    const [selectedTopic, setSelectedTopic] = useState(null);

    const handleSelect = (selectedButton) => {
        setSelectedTopic(selectedButton);
        console.log(selectedButton);
        //console.log(selectedTopic);
    }

    /* Object.values(EXAMPLES).map(example => (
        <TabButton
            key={example.title}
            onSelect={() => handleSelect(example.title)}
            isSelected={selectedTopic === example.title}>
            {example.title}
        </TabButton>

    )) */

    return (
        <Section id='examples' title="EXAMPLES">

            <Tabs 
            
            buttons={
                <>
                    <TabButton
                        onClick={() => handleSelect("components")}
                        isSelected={selectedTopic === "components"}
                    >
                        Components
                    </TabButton>
                    <TabButton
                        onClick={() => handleSelect("jsx")}
                        isSelected={selectedTopic === "jsx"}
                    >
                        JSX
                    </TabButton>
                    <TabButton
                        onClick={() => handleSelect("props")}
                        isSelected={selectedTopic === "props"}
                    >
                        Props
                    </TabButton>
                    <TabButton
                        onClick={() => handleSelect("state")}
                        isSelected={selectedTopic === "state"}
                    >
                        State
                    </TabButton>
                </>
            } >

            </Tabs>

            {!selectedTopic ?
                (<p>Please Select a Topic</p>)
                : (<div id='tab-content'>
                    <h3>{EXAMPLES[selectedTopic].title}</h3>
                    <p>{EXAMPLES[selectedTopic].description}</p>
                    <pre>
                        <code>{EXAMPLES[selectedTopic].code}</code>
                    </pre>
                </div>)
            }
        </Section>
    )
}