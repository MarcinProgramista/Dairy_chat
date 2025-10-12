// src/components/ui/ErrorMessage/ErrorMessage.jsx
import styled from "styled-components";
import { AlertCircle } from "lucide-react";

const ErrorMessage = ({ message, onClose }) => {
  if (!message) return null; // nic nie pokazuj, jeśli brak błędu

  return (
    <ErrorContainer>
      <IconWrapper>
        <AlertCircle size={20} />
      </IconWrapper>
      <Text>{message}</Text>
      {onClose && <CloseButton onClick={onClose}>×</CloseButton>}
    </ErrorContainer>
  );
};

export default ErrorMessage;

// 💅 styled-components
const ErrorContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  background-color: #ffe6e6;
  border: 1px solid #ffb3b3;
  color: #a30000;
  padding: 0.75rem 1rem;
  border-radius: 8px;
  font-size: 0.95rem;
  margin: 10px 0;
  animation: fadeIn 0.3s ease-in-out;

  @keyframes fadeIn {
    from {
      opacity: 0;
      transform: translateY(-5px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
`;

const IconWrapper = styled.div`
  margin-right: 0.5rem;
  display: flex;
  align-items: center;
`;

const Text = styled.span`
  flex-grow: 1;
`;

const CloseButton = styled.button`
  background: transparent;
  border: none;
  color: #a30000;
  font-size: 1.2rem;
  cursor: pointer;
  padding: 0 0.25rem;
  transition: color 0.2s;

  &:hover {
    color: #ff0000;
  }
`;
