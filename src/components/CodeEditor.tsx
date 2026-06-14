import CodeMirror from '@uiw/react-codemirror';
import { javascript } from '@codemirror/lang-javascript';
import { python } from '@codemirror/lang-python';
import { oneDark } from '@codemirror/theme-one-dark';
import type { Language } from '@/types';

export function CodeEditor({
  value,
  onChange,
  readOnly = false,
  language = 'javascript',
}: {
  value: string;
  onChange?: (v: string) => void;
  readOnly?: boolean;
  language?: Language;
}) {
  const langExtension = language === 'python' ? python() : javascript();
  return (
    <CodeMirror
      value={value}
      onChange={onChange}
      theme={oneDark}
      extensions={[langExtension]}
      height="100%"
      editable={!readOnly}
      readOnly={readOnly}
      basicSetup={{
        lineNumbers: true,
        highlightActiveLine: !readOnly,
        bracketMatching: true,
        closeBrackets: !readOnly,
        autocompletion: !readOnly,
        tabSize: language === 'python' ? 4 : 2,
      }}
    />
  );
}
