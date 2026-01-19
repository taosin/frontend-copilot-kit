import { render, screen, fireEvent } from '@testing-library/react';
import Button from './Button';

describe('Button', () => {
  it('应该正确渲染', () => {
    render(<Button label="点击我" />);
    expect(screen.getByText('点击我')).toBeInTheDocument();
  });

  it('应该响应点击事件', () => {
    const handleClick = jest.fn();
    render(<Button label="点击我" onClick={handleClick} />);
    
    fireEvent.click(screen.getByText('点击我'));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('应该在禁用状态下不响应点击', () => {
    const handleClick = jest.fn();
    render(<Button label="点击我" onClick={handleClick} disabled />);
    
    const button = screen.getByText('点击我');
    expect(button).toBeDisabled();
    
    fireEvent.click(button);
    expect(handleClick).not.toHaveBeenCalled();
  });

  it('应该应用不同的变体样式', () => {
    const { rerender } = render(<Button label="按钮" variant="primary" />);
    expect(screen.getByText('按钮')).toHaveClass('btn-primary');

    rerender(<Button label="按钮" variant="secondary" />);
    expect(screen.getByText('按钮')).toHaveClass('btn-secondary');

    rerender(<Button label="按钮" variant="danger" />);
    expect(screen.getByText('按钮')).toHaveClass('btn-danger');
  });
});
