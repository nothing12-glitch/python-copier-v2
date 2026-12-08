/** Monaco Editor wrapper for Preact */

import { useEffect, useRef } from 'preact/hooks';
import * as monaco from 'monaco-editor';
import Editor from '@monaco-editor/react';

export interface MonacoEditorProps {
  value: string;
  onChange: (value: string) => void;
  language?: string;
  theme?: 'vs-dark' | 'vs' | 'hc-black';
  height?: string;
  minimap?: boolean;
  lineNumbers?: 'on' | 'off' | 'relative' | 'interval';
  fontSize?: number;
  tabSize?: number;
  wordWrap?: 'off' | 'on' | 'wordWrapColumn' | 'bounded';
  readOnly?: boolean;
  placeholder?: string;
  automaticLayout?: boolean;
}

export function MonacoEditor({
  value,
  onChange,
  language = 'python',
  theme = 'vs-dark',
  height = '400px',
  minimap = false,
  lineNumbers = 'on',
  fontSize = 14,
  tabSize = 4,
  wordWrap = 'on',
  readOnly = false,
  placeholder = '',
  automaticLayout = true,
}: MonacoEditorProps) {
  const editorRef = useRef<any>(null);
  const isProgrammaticChange = useRef(false);

  const handleEditorMount = (editor: any, monacoInstance: any) => {
    editorRef.current = editor;

    // Set up theme
    monacoInstance.editor.defineTheme('python-copier-dark', {
      base: 'vs-dark',
      inherit: true,
      rules: [
        { token: 'comment', foreground: '6A9955', fontStyle: 'italic' },
        { token: 'keyword', foreground: 'C586C0' },
        { token: 'string', foreground: 'CE9178' },
        { token: 'number', foreground: 'B5CEA8' },
        { token: 'function', foreground: 'DCDCAA' },
        { token: 'class', foreground: '4EC9B0' },
        { token: 'variable', foreground: '9CDCFE' },
        { token: 'operator', foreground: 'D4D4D4' },
      ],
      colors: {
        'editor.background': '#1E1E1E',
        'editor.lineHighlightBackground': '#2D2D2D',
        'editorLineNumber.foreground': '#858585',
        'editorCursor.foreground': '#AEAFAD',
        'editor.selectionBackground': '#264F78',
        'editor.inactiveSelectionBackground': '#3A3D41',
      },
    });

    // Set up custom theme if needed
    if (theme === 'vs-dark') {
      monacoInstance.editor.setTheme('python-copier-dark');
    }
  };

  const handleChange = (newValue: string, event: any) => {
    if (!isProgrammaticChange.current) {
      onChange(newValue);
    }
  };

  const setValue = (newValue: string) => {
    if (editorRef.current) {
      isProgrammaticChange.current = true;
      editorRef.current.setValue(newValue);
      isProgrammaticChange.current = false;
    }
  };

  // Sync value from props
  useEffect(() => {
    if (editorRef.current && editorRef.current.getValue() !== value) {
      setValue(value);
    }
  }, [value]);

  return (
    <Editor
      height={height}
      language={language}
      theme={theme}
      value={value}
      onChange={handleChange}
      onMount={handleEditorMount}
      options={{
        minimap: { enabled: minimap },
        lineNumbers,
        fontSize,
        tabSize,
        wordWrap,
        readOnly,
        placeholder,
        automaticLayout,
        scrollBeyondLastLine: false,
        renderLineHighlight: 'all',
        bracketPairColorization: { enabled: true },
        guides: { bracketPairs: true },
        suggest: { snippetsPreventQuickSuggestions: false },
        quickSuggestions: { other: true, comments: false, strings: false },
        parameterHints: { enabled: true },
        hover: { enabled: true },
        folding: true,
        matchBrackets: 'always',
        autoClosingBrackets: 'always',
        autoClosingQuotes: 'always',
        formatOnPaste: true,
        formatOnType: true,
      }}
    />
  );
}

export default MonacoEditor;