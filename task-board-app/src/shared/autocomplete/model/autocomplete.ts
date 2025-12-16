import { useState, useCallback } from 'react';

export interface AutocompleteOption {
  id: number;
  label: string;
  value: string;
}

export interface UseAutocompleteProps {
  options: AutocompleteOption[];
  onSelect?: (option: AutocompleteOption | string | null) => void;
  allowCustom?: boolean;
  delay?: number;
}

export const useAutocomplete = ({ 
  options, 
  onSelect, 
  allowCustom = true
}: UseAutocompleteProps) => {
  const [inputValue, setInputValue] = useState('');
  const [filteredOptions, setFilteredOptions] = useState<AutocompleteOption[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [selectedOption, setSelectedOption] = useState<AutocompleteOption | string | null>(null);
  const [highlightedIndex, setHighlightedIndex] = useState(-1);

  const filterOptions = useCallback((value: string) => {
    if (!value.trim()) {
      setFilteredOptions(options.slice(0, 5)); // Показываем первые 5 опций при пустом инпуте
      return;
    }

    const filtered = options.filter(option =>
      option.label.toLowerCase().includes(value.toLowerCase()) ||
      option.value.toLowerCase().includes(value.toLowerCase())
    ).slice(0, 10); // Ограничиваем количество suggestions

    setFilteredOptions(filtered);
  }, [options]);

  const handleInputChange = useCallback((value: string) => {
    setInputValue(value);
    filterOptions(value);
    setIsOpen(true);
    setHighlightedIndex(-1);
    
    // Если разрешены кастомные значения, сразу сообщаем об изменении
    if (allowCustom && value.trim()) {
      onSelect?.(value);
    }
  }, [filterOptions, allowCustom, onSelect]);

  const handleOptionSelect = useCallback((option: AutocompleteOption) => {
    setInputValue(option.label);
    setSelectedOption(option);
    setIsOpen(false);
    setHighlightedIndex(-1);
    onSelect?.(option);
  }, [onSelect]);

  const handleCustomValue = useCallback(() => {
    if (inputValue.trim() && allowCustom) {
      const customValue = inputValue.trim();
      setSelectedOption(customValue);
      setIsOpen(false);
      onSelect?.(customValue);
    }
  }, [inputValue, allowCustom, onSelect]);

  const handleInputFocus = useCallback(() => {
    if (inputValue) {
      filterOptions(inputValue);
    } else {
      setFilteredOptions(options.slice(0, 5)); // Показываем рекомендации при фокусе
    }
    setIsOpen(true);
  }, [inputValue, filterOptions, options]);

  const handleInputBlur = useCallback(() => {
    setTimeout(() => {
      setIsOpen(false);
      // При потере фокуса сохраняем кастомное значение
      if (inputValue.trim() && allowCustom && !selectedOption) {
        handleCustomValue();
      }
    }, 200);
  }, [inputValue, allowCustom, selectedOption, handleCustomValue]);

  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (!isOpen) return;

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setHighlightedIndex(prev =>
          prev < filteredOptions.length - 1 ? prev + 1 : prev
        );
        break;
      case 'ArrowUp':
        e.preventDefault();
        setHighlightedIndex(prev => prev > 0 ? prev - 1 : -1);
        break;
      case 'Enter':
        e.preventDefault();
        if (highlightedIndex >= 0 && filteredOptions[highlightedIndex]) {
          handleOptionSelect(filteredOptions[highlightedIndex]);
        } else if (allowCustom && inputValue.trim()) {
          handleCustomValue();
        }
        break;
      case 'Escape':
        setIsOpen(false);
        setHighlightedIndex(-1);
        break;
      case 'Tab':
        if (allowCustom && inputValue.trim()) {
          handleCustomValue();
        }
        break;
    }
  }, [isOpen, filteredOptions, highlightedIndex, handleOptionSelect, allowCustom, inputValue, handleCustomValue]);

  const clearInput = useCallback(() => {
    setInputValue('');
    setSelectedOption(null);
    setFilteredOptions(options.slice(0, 5));
    setIsOpen(false);
    onSelect?.(null);
  }, [onSelect, options]);

  const isCustomValue = typeof selectedOption === 'string';

  return {
    inputValue,
    filteredOptions,
    isOpen,
    selectedOption,
    highlightedIndex,
    isCustomValue,
    handleInputChange,
    handleOptionSelect,
    handleCustomValue,
    handleInputFocus,
    handleInputBlur,
    handleKeyDown,
    clearInput,
    setHighlightedIndex,
  };
};