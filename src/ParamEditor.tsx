import React from 'react';

interface Color {
  id: number;
  name: string;
}

interface Param {
  id: number;
  name: string;
  type: 'string';
}

interface ParamValue {
  paramId: number;
  value: string;
}

interface Model {
  paramValues: ParamValue[];
  colors: Color[];
}

interface Props {
  params: Param[];
  model: Model;
}

interface State {
  paramValues: ParamValue[];
}

abstract class BaseParamRenderer<T = any> {
  abstract render(
    param: Param,
    value: T,
    onChange: (value: T) => void
  ): React.ReactNode;
}

class StringParamRenderer extends BaseParamRenderer<string> {
  render(
    param: Param,
    value: string,
    onChange: (value: string) => void
  ): React.ReactNode {
    return (
      <input
        type='text'
        value={value}
        onChange={(e) => onChange(e.target.value)}
        style={{
          marginLeft: '10px',
          padding: '4px',
          border: '1px solid #ccc',
          borderRadius: '4px'
        }}
        data-testid={`param-input-${param.id}`}
      />
    );
  }
}

class ParamRendererFactory {
  private static renderers: Record<string, BaseParamRenderer> = {
    string: new StringParamRenderer()
  };

  static getRenderer(type: string): BaseParamRenderer {
    const renderer = this.renderers[type];
    if (!renderer) {
      throw new Error(`Unsupported parameter type: ${type}`);
    }
    return renderer;
  }

  static registerRenderer(type: string, renderer: BaseParamRenderer): void {
    this.renderers[type] = renderer;
  }
}

class ParamEditor extends React.Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = {
      paramValues: [...props.model.paramValues]
    };
  }

  public getModel(): Model {
    return {
      paramValues: this.state.paramValues,
      colors: this.props.model.colors
    };
  }

  private handleParamChange = (paramId: number, value: string) => {
    this.setState((prevState) => {
      const existingIndex = prevState.paramValues.findIndex(
        (pv) => pv.paramId === paramId
      );

      if (existingIndex >= 0) {
        const updatedParamValues = [...prevState.paramValues];
        updatedParamValues[existingIndex] = { paramId, value };
        return { paramValues: updatedParamValues };
      } else {
        return {
          paramValues: [...prevState.paramValues, { paramId, value }]
        };
      }
    });
  };

  private getParamValue = (paramId: number): string => {
    const paramValue = this.state.paramValues.find(
      (pv) => pv.paramId === paramId
    );
    return paramValue ? paramValue.value : '';
  };

  render() {
    return (
      <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
        <h2>Параметры товара</h2>
        {this.props.params.map((param) => {
          const renderer = ParamRendererFactory.getRenderer(param.type);
          return (
            <div
              key={param.id}
              style={{
                marginBottom: '15px',
                display: 'flex',
                alignItems: 'center'
              }}
            >
              <label style={{ minWidth: '120px', fontWeight: 'bold' }}>
                {param.name}:
              </label>
              {renderer.render(param, this.getParamValue(param.id), (value) =>
                this.handleParamChange(param.id, value)
              )}
            </div>
          );
        })}
      </div>
    );
  }
}

export default ParamEditor;
export type { Param, ParamValue, Model, Props, Color };
