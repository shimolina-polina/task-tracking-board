import React from 'react';
import { useAutocomplete, type AutocompleteOption } from '../model/autocomplete';
import styled from 'styled-components';

export interface AutocompleteProps {
  options: AutocompleteOption[];
  onSelect?: (option: AutocompleteOption | string | null) => void;
  allowCustom?: boolean;
  placeholder?: string;
  disabled?: boolean;
  showCustomHint?: boolean;
  className?: string;
}

export const Autocomplete: React.FC<AutocompleteProps> = ({
  options,
  onSelect,
  allowCustom = true,
  placeholder = 'Выберите вариант или введите свой...',
  disabled = false,
  showCustomHint = true,
  className,
}) => {
  const {
    inputValue,
    filteredOptions,
    isOpen,
    highlightedIndex,
    isCustomValue,
    handleInputChange,
    handleOptionSelect,
    handleInputFocus,
    handleInputBlur,
    handleKeyDown,
    clearInput,
    setHighlightedIndex,
  } = useAutocomplete({ options, onSelect, allowCustom });

  const showCustomOption = allowCustom && inputValue.trim() && 
    !filteredOptions.some(opt => opt.label.toLowerCase() === inputValue.toLowerCase());

  return (
    <AutocompleteContainer className={className}>
      <InputWrapper>
        <Input
          type="text"
          value={inputValue}
          onChange={(e) => handleInputChange(e.target.value)}
          onFocus={handleInputFocus}
          onBlur={handleInputBlur}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          disabled={disabled}
          hasCustomValue={isCustomValue}
        />
        {inputValue && (
          <ClearButton onClick={clearInput} type="button">
            ×
          </ClearButton>
        )}
      </InputWrapper>

      {isOpen && (filteredOptions.length > 0 || showCustomOption) && (
        <OptionsList>
          {filteredOptions.map((option, index) => (
            <OptionItem
              key={option.id}
              highlighted={index === highlightedIndex}
              onMouseDown={() => handleOptionSelect(option)}
              onMouseEnter={() => setHighlightedIndex(index)}
            >
              <OptionLabel>{option.label}</OptionLabel>
              <OptionHint>Выбрать</OptionHint>
            </OptionItem>
          ))}
        </OptionsList>
      )}

      {isOpen && !inputValue && filteredOptions.length === 0 && (
        <NoOptions>Введите значение или выберите из списка</NoOptions>
      )}

      {showCustomHint && isCustomValue && inputValue && (
        <CustomValueHint>
          ✓ Используется ваше значение
        </CustomValueHint>
      )}
    </AutocompleteContainer>
  );
};

const AutocompleteContainer = styled.div`
  position: relative;
  width: 100%;
`;

const InputWrapper = styled.div`
  position: relative;
  display: flex;
  align-items: center;
`;

const Input = styled.input<{ hasCustomValue: boolean }>`
  width: 100%;
  padding: 8px 12px;
  border: 1px solid ${props => props.hasCustomValue ? '#10b981' : '#d1d5db'};
  border-radius: 6px;
  font-size: 14px;
  outline: none;
  transition: all 0.2s;
  background-color: ${props => props.hasCustomValue ? '#f0fdf4' : 'white'};

  &:focus {
    border-color: #3b82f6;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
  }

  &:disabled {
    background-color: #f3f4f6;
    cursor: not-allowed;
  }
`;

const ClearButton = styled.button`
  position: absolute;
  right: 8px;
  background: none;
  border: none;
  font-size: 18px;
  cursor: pointer;
  color: #6b7280;
  padding: 0;
  width: 20px;
  height: 20px;
  display: flex;
  align-items: center;
  justify-content: center;

  &:hover {
    color: #374151;
  }
`;

const OptionsList = styled.ul`
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  background: white;
  border: 1px solid #e5e7eb;
  border-radius: 6px;
  margin-top: 4px;
  max-height: 200px;
  overflow-y: auto;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
  z-index: 1000;
  padding: 0;
  list-style: none;
`;

const OptionItem = styled.li<{ highlighted: boolean }>`
  padding: 8px 12px;
  cursor: pointer;
  background-color: ${props => props.highlighted ? '#f3f4f6' : 'transparent'};
  color: #374151;
  display: flex;
  justify-content: space-between;
  align-items: center;
  transition: all 0.2s;

  &:hover {
    background-color: #f3f4f6;
  }
`;

const OptionLabel = styled.span`
  font-weight: 500;
`;

const OptionHint = styled.span`
  font-size: 12px;
  color: #6b7280;
`;

const NoOptions = styled.div`
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  padding: 12px;
  background: white;
  border: 1px solid #e5e7eb;
  border-radius: 6px;
  margin-top: 4px;
  color: #6b7280;
  font-size: 14px;
`;

const CustomValueHint = styled.div`
  margin-top: 4px;
  font-size: 12px;
  color: #059669;
  display: flex;
  align-items: center;
  gap: 4px;
`;