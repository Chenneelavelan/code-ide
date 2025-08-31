export const IDESupportedLanguages: Record<string, string> = {
  typescript: "1.32.3",   
  javascript: "1.32.3",  
  java: "15.0.2",            
  python: "3.10.0",
  bash: "5.2.0"      
}; 

export const IDELanguagesBoilerPlateValues: Record<string, string> = {
    typescript: `function greet(name: string): void {
  console.log("Hello, " + name + "!");
}

greet("World");`,

    javascript: `function greet(name) {
  console.log("Hello, " + name + "!");
}

greet("World");`,

    java: `class Main {
    public static void main(String[] args) {
        System.out.println("Hello, World!");
    }
}`,

    python: `def greet(name: str) -> None:
    print(f"Hello, {name}!")

greet("World")`,

    bash: `#!/bin/bash
echo "Hello, World!"`
};

