import { useState } from "react";
import { IDELanguagesBoilerPlateValues, IDESupportedLanguages } from "../../helpers/code-languages";
import { Dropdown, DropdownItem } from "flowbite-react";
import Editor from "@monaco-editor/react";

type CodeEditorProps = {
    code: string,
    setCode: Function,
    language: string,
    setLanguage: Function,
    supportedLanguages: string[]
};

export function CodeEditor({code, setCode, language, setLanguage, supportedLanguages}: CodeEditorProps) {

    function titleCase(word: string) {
        return word.toLowerCase().split(" ").map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" ")
    }

    function changeLang(lang: string) {
        setLanguage(lang); 
        changeBoilerplate(lang)
    }

    function changeBoilerplate(lang: string) {
        setCode(IDELanguagesBoilerPlateValues[lang]);
    }
 
    return (
        <div className="flex-1 flex flex-col h-[100%] bg-amber-100 p-4 gap-4 w-[100%]">
            <div className="flex flex-col items-start gap-1">
                <span>Language: </span>
                    <Dropdown label={titleCase(language)}
                    placement="bottom-start" 
                    className="w-40 flex items-center justify-between" // aligns to left edge of button
                    >
                        {supportedLanguages.map((lang) => {
                            return (
                            <DropdownItem
                                key={lang}
                                className={`w-40 ${language === lang ? 'bg-blue-500' : ''}`}
                                onClick={() => changeLang(lang)}>
                                    {titleCase(lang)}
                                </DropdownItem>
                            )
                        })}
                    </Dropdown>
            </div>
             <Editor
                height="100%"                
                language={language}
                value={code}                 
                onChange={(newValue) => setCode(newValue || "")}
                theme="vs-dark"       
            />
        </div>
    )
}