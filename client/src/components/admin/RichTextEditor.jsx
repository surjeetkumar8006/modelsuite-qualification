import { useRef, useEffect } from 'react';

const RichTextEditor = ({ value, onChange, placeholder }) => {
  const editorRef = useRef(null);

  // Sync value from parent to editor only if different to prevent cursor jump issues
  useEffect(() => {
    if (editorRef.current && editorRef.current.innerHTML !== value) {
      editorRef.current.innerHTML = value || '';
    }
  }, [value]);

  const handleInput = () => {
    if (editorRef.current) {
      onChange(editorRef.current.innerHTML);
    }
  };

  const execCommand = (e, command, arg = null) => {
    e.preventDefault(); // Prevents loss of focus or button defaults
    document.execCommand(command, false, arg);
    handleInput();
    if (editorRef.current) {
      editorRef.current.focus();
    }
  };

  return (
    <div className="rich-text-editor-container">
      {/* Toolbar */}
      <div className="rich-text-toolbar">
        <button
          type="button"
          onClick={(e) => execCommand(e, 'bold')}
          title="Bold"
          style={{ fontWeight: 'bold' }}
        >
          B
        </button>
        <button
          type="button"
          onClick={(e) => execCommand(e, 'italic')}
          title="Italic"
          style={{ fontStyle: 'italic' }}
        >
          I
        </button>
        <button
          type="button"
          onClick={(e) => execCommand(e, 'underline')}
          title="Underline"
          style={{ textDecoration: 'underline' }}
        >
          U
        </button>
        <div style={{ width: '1px', background: 'rgba(255,255,255,0.1)', height: '18px', margin: '0 4px' }} />
        <button
          type="button"
          onClick={(e) => execCommand(e, 'insertUnorderedList')}
          title="Bullet List"
        >
          • List
        </button>
        <button
          type="button"
          onClick={(e) => execCommand(e, 'insertOrderedList')}
          title="Numbered List"
        >
          1. List
        </button>
        <div style={{ width: '1px', background: 'rgba(255,255,255,0.1)', height: '18px', margin: '0 4px' }} />
        <button
          type="button"
          onClick={(e) => execCommand(e, 'formatBlock', 'h3')}
          title="Heading"
        >
          H3
        </button>
        <button
          type="button"
          onClick={(e) => execCommand(e, 'formatBlock', 'p')}
          title="Paragraph"
        >
          Normal
        </button>
      </div>

      {/* Editable Content Area */}
      <div
        ref={editorRef}
        contentEditable
        onInput={handleInput}
        className="rich-text-content"
        placeholder={placeholder || 'Describe the task deliverables...'}
      />
    </div>
  );
};

export default RichTextEditor;
