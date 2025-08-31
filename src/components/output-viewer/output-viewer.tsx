

type OutputViewerProps = {
    output: string,
    isError: boolean
}

export function OutputViewer({ output, isError }: OutputViewerProps) {


    return (
        <div className={"flex-1 flex flex-col justify-start w-[100%] h-[100%] p-4 g-1 border-2 border-primary-300 rounded-md " + (isError ? "border-orange-700" : "")}>
            {
                output ?
                    output.split('\n').map((line) => {
                        return <span key={line} className="text-white">{line}</span>
                    })
                :
                <span className="text-gray-400">Type Something and Press Execute Code button</span>
            }
            
        </div>
    )
}