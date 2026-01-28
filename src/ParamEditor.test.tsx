import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import ParamEditor from './ParamEditor';
import type { Param, Model } from './ParamEditor';

describe('ParamEditor', () => {
  const mockParams: Param[] = [
    { id: 1, name: 'Назначение', type: 'string' },
    { id: 2, name: 'Длина', type: 'string' },
    { id: 3, name: 'Цвет', type: 'string' }
  ];

  const mockModel: Model = {
    paramValues: [
      { paramId: 1, value: 'повседневное' },
      { paramId: 2, value: 'макси' }
    ],
    colors: []
  };

  it('отображает все поля параметров', () => {
    render(<ParamEditor params={mockParams} model={mockModel} />);

    expect(screen.getByText('Назначение:')).toBeInTheDocument();
    expect(screen.getByText('Длина:')).toBeInTheDocument();
    expect(screen.getByText('Цвет:')).toBeInTheDocument();
  });

  it('корректно инициализирует значения из model.paramValues', () => {
    render(<ParamEditor params={mockParams} model={mockModel} />);

    const назначениеInput = screen.getByTestId(
      'param-input-1'
    ) as HTMLInputElement;
    const длинаInput = screen.getByTestId('param-input-2') as HTMLInputElement;
    const цветInput = screen.getByTestId('param-input-3') as HTMLInputElement;

    expect(назначениеInput.value).toBe('повседневное');
    expect(длинаInput.value).toBe('макси');
    expect(цветInput.value).toBe('');
  });

  it('корректно обновляет значения при изменении', async () => {
    const user = userEvent.setup();
    let editorRef: ParamEditor | null = null;

    render(
      <ParamEditor
        ref={(ref) => {
          editorRef = ref;
        }}
        params={mockParams}
        model={mockModel}
      />
    );

    const цветInput = screen.getByTestId('param-input-3');

    await user.clear(цветInput);
    await user.type(цветInput, 'красный');

    expect((цветInput as HTMLInputElement).value).toBe('красный');

    if (editorRef) {
      const updatedModel = editorRef.getModel();
      const цветValue = updatedModel.paramValues.find((pv) => pv.paramId === 3);
      expect(цветValue?.value).toBe('красный');
    }
  });

  it('getModel() возвращает корректную структуру после изменений', async () => {
    const user = userEvent.setup();
    let editorRef: ParamEditor | null = null;

    render(
      <ParamEditor
        ref={(ref) => {
          editorRef = ref;
        }}
        params={mockParams}
        model={mockModel}
      />
    );

    const назначениеInput = screen.getByTestId('param-input-1');
    const цветInput = screen.getByTestId('param-input-3');

    await user.clear(назначениеInput);
    await user.type(назначениеInput, 'спортивное');

    await user.clear(цветInput);
    await user.type(цветInput, 'синий');

    if (editorRef) {
      const result = editorRef.getModel();

      expect(result.paramValues).toHaveLength(3);
      expect(result.paramValues.find((pv) => pv.paramId === 1)?.value).toBe(
        'спортивное'
      );
      expect(result.paramValues.find((pv) => pv.paramId === 2)?.value).toBe(
        'макси'
      );
      expect(result.paramValues.find((pv) => pv.paramId === 3)?.value).toBe(
        'синий'
      );
      expect(result.colors).toEqual(mockModel.colors);
    }
  });

  it('обрабатывает пустую модель', () => {
    const emptyModel: Model = {
      paramValues: [],
      colors: []
    };

    render(<ParamEditor params={mockParams} model={emptyModel} />);

    const назначениеInput = screen.getByTestId(
      'param-input-1'
    ) as HTMLInputElement;
    const длинаInput = screen.getByTestId('param-input-2') as HTMLInputElement;
    const цветInput = screen.getByTestId('param-input-3') as HTMLInputElement;

    expect(назначениеInput.value).toBe('');
    expect(длинаInput.value).toBe('');
    expect(цветInput.value).toBe('');
  });

  it('сохраняет существующие значения при добавлении новых', async () => {
    const user = userEvent.setup();
    let editorRef: ParamEditor | null = null;

    render(
      <ParamEditor
        ref={(ref) => {
          editorRef = ref;
        }}
        params={mockParams}
        model={mockModel}
      />
    );

    const цветInput = screen.getByTestId('param-input-3');
    await user.type(цветInput, 'зеленый');

    if (editorRef) {
      const result = editorRef.getModel();

      expect(result.paramValues.find((pv) => pv.paramId === 1)?.value).toBe(
        'повседневное'
      );
      expect(result.paramValues.find((pv) => pv.paramId === 2)?.value).toBe(
        'макси'
      );
      expect(result.paramValues.find((pv) => pv.paramId === 3)?.value).toBe(
        'зеленый'
      );
    }
  });
});
