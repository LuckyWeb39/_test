import React, { useRef } from 'react';
import ParamEditor from './ParamEditor';
import type { Param, Model } from './ParamEditor';

const sampleParams: Param[] = [
  { id: 1, name: 'Назначение', type: 'string' },
  { id: 2, name: 'Длина', type: 'string' },
  { id: 3, name: 'Материал', type: 'string' }
];

const sampleModel: Model = {
  paramValues: [
    { paramId: 1, value: 'повседневное' },
    { paramId: 2, value: 'макси' }
  ],
  colors: []
};

function App() {
  const editorRef = useRef<ParamEditor>(null);

  const handleGetModel = () => {
    if (editorRef.current) {
      const model = editorRef.current.getModel();
      console.log('Current model:', model);
      alert('Модель в консоли');
    }
  };

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto', padding: '20px' }}>
      <ParamEditor ref={editorRef} params={sampleParams} model={sampleModel} />
      <button
        onClick={handleGetModel}
        style={{
          marginTop: '20px',
          padding: '10px 20px',
          backgroundColor: '#007bff',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer'
        }}
      >
        Показать модель
      </button>
    </div>
  );
}

export default App;
