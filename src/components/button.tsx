import styled, { css } from "styled-components";

type ButtonProps = {
  $variant?: "primary" | "secondary" | "danger";
  disabled?: boolean;
};

export const Button = styled.button<ButtonProps>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.5rem 1.25rem;
  border-radius: 0.5rem;
  font-size: 1rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease-in-out;
  border: none;

  ${({ $variant }) =>
    $variant === "secondary"
      ? css`
          background-color: #f1f1f1;
          color: #333;

          &:hover:not(:disabled) {
            background-color: #e2e2e2;
          }
        `
      : $variant === "danger"
      ? css`
          background-color: #dc3545;
          color: white;

          &:hover:not(:disabled) {
            background-color: #bb2d3b;
          }
        `
      : css`
          background-color: #0d6efd;
          color: white;

          &:hover:not(:disabled) {
            background-color: #0b5ed7;
          }
        `}

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;
Button.displayName = "Button";