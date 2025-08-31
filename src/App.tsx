import { useState } from 'react';
import './App.css'
import { CodeEditor } from './components/code-editor/code-editor'
import { OutputViewer } from './components/output-viewer/output-viewer'
import { executeCode } from './helpers/executor';
import { IDESupportedLanguages } from './helpers/code-languages';

function App() {

  const [code, setCode] = useState("");
  const [output, setOutput] = useState("");

  let supportedLanguages = Object.keys(IDESupportedLanguages);
  const [language, setLanguage] = useState(supportedLanguages[0]);

  const [isError, setErrorState] = useState(false);

  async function executeCodeAndShowOutput() {
    try {
       let out = await executeCode(code, language, IDESupportedLanguages[language]) as any;
       setOutput(out.run.stdout);
       setErrorState(false);
    }
    catch {
      setErrorState(true);
    }
  }

  return (
    <div className="bg-gray-900 w-[100%] p-2 justify-between flex gap-2">
        <CodeEditor code={code} setCode={setCode} language={language} setLanguage={setLanguage} supportedLanguages={supportedLanguages}></CodeEditor>
        <div className="output-container flex flex-col flex-1 w-[100%] h-[100%] p-4 gap-3">
          <div className="flex flex-col w-[100%] gap-2 items-start justify-between text-white">
            <span>Output: </span>
            <button className='flex items-center justify-center px-4 py-2 rounded-xl bg-green-500 cursor-pointer hover:bg-green-400' onClick={() => {executeCodeAndShowOutput()}}>Execute Code</button>
          </div>
          <OutputViewer output={output} isError={isError}></OutputViewer>
        </div>
    </div>
  )
}

export default App
